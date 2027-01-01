#!/usr/bin/env python3
"""Collect four weeks of US Treasury demand/flow evidence from primary sources.

Public sources:
  * TreasuryDirect auction results JSON  — issuance/auction demand
  * Federal Reserve H.4.1 (weekly)       — custody holdings for foreign official accounts
  * FiscalData DTS                       — Treasury General Account balance
  * NY Fed markets API                   — ON RRP take-up
  * Treasury TIC MFH                     — major foreign holders
  * CFTC financial-futures CoT           — Treasury futures positioning
  * Treasury daily par yield curve       — level/curve context

Output: one JSON document with dated series for four-week comparisons.
"""
from __future__ import annotations

import csv
import html as html_mod
import io
import json
import math
import os
import tempfile
import zipfile
import re
import subprocess
import sys
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

SITE = Path(os.getenv('TD_SITE', Path(__file__).resolve().parents[2]))
OUT = SITE / 'assets/data/treasury-demand'
CACHE = Path(os.getenv('TD_CACHE', Path.home() / '.hermes/cache/scratch/td-cache'))
KST = ZoneInfo('Asia/Seoul')
ET = ZoneInfo('America/New_York')
NOW = datetime.now(KST)
TODAY = NOW.date()
CUTOFF = NOW.astimezone(ET).date()
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0 Safari/537.36'


def curl(url: str, *, timeout: int = 60) -> bytes:
    proc = subprocess.run(['curl', '-q', '-fsSL', '-w', '%{http_code}', '--max-time', str(timeout), '-A', UA, url],
                          capture_output=True, timeout=timeout + 15)
    if proc.returncode or proc.stdout[-3:] != b'200':
        raise RuntimeError(f'curl failed rc={proc.returncode} status={proc.stdout[-3:]!r} for {url}: {proc.stderr[-300:]!r}')
    return proc.stdout[:-3]


def atomic_write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as f:
        tmp = Path(f.name)
        try:
            f.write(data)
            f.close()
            tmp.replace(path)
        finally:
            tmp.unlink(missing_ok=True)


class Conflict(ValueError):
    pass


def unique(rows, *keys):
    result = {}
    for row in rows:
        key = tuple(row[k] for k in keys)
        if result.setdefault(key, row) != row:
            raise Conflict(f'conflicting observations {key}')
    return [result[k] for k in sorted(result)]


def annual(name, url, parse, year, key, age):
    path = CACHE / name
    def checked(raw):
        rows = parse(raw, year)
        if not rows:
            raise ValueError('empty archive')
        last = date.fromisoformat(rows[-1][key])
        if (min(CUTOFF, date(year, 12, 31)) - last).days > age:
            raise ValueError(f'stale archive {last}')
        return rows

    if path.is_file() and 0 <= datetime.now(KST).timestamp() - path.stat().st_mtime < 6 * 3600:
        try:
            return checked(path.read_bytes())
        except Exception as exc:
            print(f'ignoring cache {name}: {exc}', file=sys.stderr)
    raw = curl(url)
    rows = checked(raw)
    atomic_write(path, raw)
    return rows


def num(value):
    if value is not None and type(value) not in (int, float, str):
        raise ValueError('invalid numeric input')
    if value is None or str(value).strip() in ('', 'null', 'N/A', 'ND'):
        return None
    n = float(value)
    if not math.isfinite(n):
        raise ValueError('non-finite number')
    return n


# ---------------------------------------------------------------- auctions
def unique_auctions(rows):
    result = {}
    for r in rows:
        # Older snapshots do not carry the CUSIP.
        key = (r['date'], r.get('cusip') or (r['type'], r['term']))
        if result.setdefault(key, r) != r:
            raise Conflict(f'conflicting auction {key}')
    return sorted(result.values(), key=lambda r: r['date'])


def covered_auctions(rows, today, expected):
    start = today - timedelta(days=56)
    rows = unique_auctions([r for r in rows if r['date'] >= start.isoformat()])
    # Weekly bill sales provide a coverage check independent of coupon timing.
    weeks = {(date.fromisoformat(r['date']) - start).days // 7 for r in rows if r['type'] == 'Bill'}
    if not set(range(8)) <= weeks or (expected is not None and len(rows) != expected):
        return []
    return rows


def auctions(days: int = 56) -> list[dict]:
    raw = json.loads(curl(f'https://www.treasurydirect.gov/TA_WS/securities/auctioned?format=json&days={days}'))
    rows = []
    for r in raw:
        offering = num(r.get('offeringAmount'))
        if offering is None or offering <= 0 or not r.get('securityTerm') or not r.get('securityType'):
            raise ValueError('invalid auction')
        def share(key: str) -> float | None:
            v = num(r.get(key))
            return round(v / offering * 100, 2) if v is not None and offering else None
        rows.append({
            'date': date.fromisoformat((r.get('competitiveAuctionCloseDate') or r.get('auctionDate') or '')[:10]).isoformat(),
            'cusip': r.get('cusip'),
            'security': r.get('securityDescription') or r.get('securityTerm'),
            'type': r.get('securityType'),
            'term': r.get('securityTerm'),
            'offering_bn': round(offering / 1e9, 2),
            'btc': num(r.get('bidToCoverRatio')),
            'high_yield': num(r.get('highYield')),
            'median_yield': num(r.get('medianYield')),
            'indirect_pct': share('indirectBiddersCompetitiveParAwarded'),
            'direct_pct': share('directBiddersCompetitiveParAwarded'),
            'dealer_pct': share('primaryDealersCompetitiveParAwarded'),
            'soma_pct': share('somaParAwarded'),
        })
    return unique_auctions(rows)


def upcoming():
    raw = json.loads(curl('https://www.treasurydirect.gov/TA_WS/securities/upcoming?format=json&days=21'))
    rows = []
    for r in raw:
        day = date.fromisoformat(r['competitiveAuctionCloseDate'][:10])
        if TODAY <= day < TODAY + timedelta(days=14):
            amount = num(r.get('offeringAmount'))
            rows.append({'date': day.isoformat(), 'security': r.get('securityDescription') or r['securityTerm'],
                         'offering_bn': amount / 1e9 if amount is not None else None})
    return sorted(rows, key=lambda r: r['date'])


# ---------------------------------------------------------------- H.4.1
def h41_custody() -> list[dict]:
    """Weekly marketable Treasury securities held in custody for foreign official accounts.

    The release index does not link the weekly archives, so the Thursday dates are
    probed directly. Values are millions of dollars at face value; a change is a
    flow, not a valuation effect.
    """
    out = []
    today = CUTOFF
    thursday = today - timedelta(days=(today.weekday() - 3) % 7)
    for k in range(6):
        day = thursday - timedelta(days=7 * k)
        # Holiday releases may move to Friday or the following Monday.
        for offset in (0, 1, 4):
            release = day + timedelta(days=offset)
            if release > today:
                continue
            try:
                html = curl(f'https://www.federalreserve.gov/releases/h41/{release:%Y%m%d}/h41.htm').decode()
                break
            except (RuntimeError, subprocess.TimeoutExpired):
                continue
        else:
            continue
        text = re.sub(r'\s+', ' ', html_mod.unescape(re.sub(r'<[^>]+>', ' ', html)))
        m = re.search(r'Marketable U\.S\. Treasury securities\s*1?\s*([\d,]+)\s*([+-])\s*([\d,]+)', text)
        week = re.search(r'Week ended ([A-Za-z]+\.? \d+, \d{4})', text)
        if not m or not week:
            continue
        month, rest = week[1].split(' ', 1)
        ended = datetime.strptime(f'{month[:3]} {rest}', '%b %d, %Y').date()
        if not 0 <= (day - ended).days <= 3:
            continue
        level = float(m.group(1).replace(',', '')) / 1000
        change = float(m.group(3).replace(',', '')) / 1000
        if m.group(2) == '-':
            change = -change
        out.append({'week_ended': ended.isoformat(), 'released': release.isoformat(), 'level_bn': round(level, 1), 'wow_change_bn': round(change, 1)})
    return sorted(out, key=lambda r: r['week_ended'])


# ---------------------------------------------------------------- FiscalData TGA
def tga(days: int = 40) -> list[dict]:
    start = (CUTOFF - timedelta(days=days)).isoformat()
    url = ('https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/dts/operating_cash_balance'
           f'?filter=record_date:gte:{start}&sort=record_date'
           '&fields=record_date,account_type,open_today_bal,close_today_bal&page%5Bsize%5D=500')
    payload = json.loads(curl(url))
    rows = []
    for r in payload['data']:
        if 'Closing Balance' not in r.get('account_type', ''):
            continue
        # The closing-balance rows carry the value in open_today_bal and leave
        # close_today_bal null; accept either so the series cannot silently empty.
        bal = num(r.get('close_today_bal'))
        if bal is None:
            bal = num(r.get('open_today_bal'))
        rows.append({'date': date.fromisoformat(r['record_date']).isoformat(), 'balance_bn': round(bal / 1000, 1) if bal is not None else None})
    return rows


# ---------------------------------------------------------------- ON RRP
def rrp(days: int = 40) -> list[dict]:
    """ON RRP take-up per operation day (NY Fed markets API, last N results)."""
    cutoff = (CUTOFF - timedelta(days=days)).isoformat()
    payload = json.loads(curl('https://markets.newyorkfed.org/api/rp/reverserepo/all/results/last/45.json'))
    daily: dict[str, float] = {}
    for op in payload.get('repo', {}).get('operations', []):
        day = op.get('operationDate')
        if date.fromisoformat(day).isoformat() < cutoff:
            continue
        amt = num(op.get('totalAmtAccepted'))
        prev = daily.get(day, 0)
        daily[day] = None if amt is None or prev is None else prev + amt / 1e9
    return [{'date': k, 'accepted_bn': round(v, 1) if v is not None else None} for k, v in sorted(daily.items())]


# ---------------------------------------------------------------- TIC MFH
def tic_mfh() -> dict:
    """Latest published Major Foreign Holders table (month-end holdings, 2-month lag)."""
    text = curl('https://ticdata.treasury.gov/resource-center/data-chart-center/tic/Documents/mfhhis01.txt').decode('utf-8', 'replace')
    lines = [l.rstrip('\n') for l in text.splitlines() if l.strip()]
    months: list[str] = []
    for k, line in enumerate(lines[:14]):
        cols = [c.strip() for c in line.split('\t') if c.strip()]
        if len(cols) >= 3 and all(re.fullmatch(r'[A-Z][a-z]{2}', c) for c in cols[:3]):
            years = [c.strip() for c in lines[k + 1].split('\t') if c.strip()] if k + 1 < len(lines) else []
            years = [y for y in years if re.fullmatch(r'\d{4}', y)]
            months = [f'{c} {y}' for c, y in zip(cols[:2], years)]
            break
    rows = []
    for line in lines:
        cols = [c.strip().strip('"') for c in line.split('\t')]
        if len(cols) < 4 or not cols[0] or cols[0] in ('Country',):
            continue
        try:
            latest, prior = num(cols[1]), num(cols[2])
        except ValueError:
            continue
        if latest is None or prior is None:
            continue
        rows.append({'country': cols[0], 'latest_bn': round(latest, 1), 'prior_bn': round(prior, 1),
                     'change_bn': round(latest - prior, 1)})
    if not rows or not months or datetime.strptime(months[0], '%b %Y').date() > CUTOFF:
        raise ValueError('invalid TIC vintage')
    return {'months': months, 'rows': rows[:20]}


MARKETS = {'UST 2Y NOTE': '2Y', 'UST 5Y NOTE': '5Y', 'UST 10Y NOTE': '10Y',
           'UST BOND': 'Bond', 'ULTRA UST BOND': 'Ultra Bond'}
TENORS = {'2 Yr': 'm2', '5 Yr': 'm5', '10 Yr': 'm10', '30 Yr': 'm30'}


def csv_rows(raw, required):
    text = raw.decode('utf-8-sig')
    reader = csv.DictReader(io.StringIO(text), strict=True)
    fields = reader.fieldnames or []
    if '<' in text or not required.issubset(fields) or len(fields) != len(set(fields)):
        raise ValueError('invalid CSV header/body')
    for row in reader:
        if None in row or None in row.values():
            raise ValueError('invalid CSV width')
        yield row


def parse_yields(raw, year):
    rows = []
    for r in csv_rows(raw, {'Date', *TENORS}):
        day = datetime.strptime(r['Date'], '%m/%d/%Y').date()
        if day.year != year:
            raise ValueError('wrong yield year')
        values = {key: num(r[col]) for col, key in TENORS.items()}
        if day <= CUTOFF and day.weekday() < 5 and any(v is not None for v in values.values()):
            rows.append({'date': day.isoformat(), **values})
    return unique(rows, 'date')


def parse_tff(raw, year):
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        name, = [n for n in archive.namelist() if n.lower().endswith('.txt')]
        body = archive.read(name)
    categories = {'Asset_Mgr': 'asset_mgr_net', 'Lev_Money': 'lev_money_net', 'Dealer': 'dealer_net'}
    required = {'Market_and_Exchange_Names', 'Report_Date_as_YYYY-MM-DD', 'Open_Interest_All'}
    required.update(f'{c}_Positions_{side}_All' for c in categories for side in ('Long', 'Short'))
    rows = []
    for r in csv_rows(body, required):
        name, _, exchange = r['Market_and_Exchange_Names'].upper().partition(' - ')
        if name not in MARKETS or 'CHICAGO' not in exchange:
            continue
        day = date.fromisoformat(r['Report_Date_as_YYYY-MM-DD'])
        if day.year != year:
            raise ValueError('wrong TFF year')
        row = {'market': MARKETS[name], 'as_of': day.isoformat(), 'open_interest': int(r['Open_Interest_All'])}
        for cat, key in categories.items():
            long, short = (r[f'{cat}_Positions_{side}_All'].strip() for side in ('Long', 'Short'))
            row[key] = int(long) - int(short) if long and short else None
        if day <= CUTOFF and (row['asset_mgr_net'] is not None or row['lev_money_net'] is not None):
            rows.append(row)
    return unique(rows, 'as_of', 'market')


def annual_window(pattern, filename, parser, key, age, days):
    start = CUTOFF - timedelta(days=days)
    rows = []
    for year in range(start.year, TODAY.year + 1):
        try:
            rows.extend(annual(filename.format(year), pattern.format(year), parser, year, key, age))
        except Conflict:
            raise
        except Exception as exc:
            print(f'{filename.format(year)} unavailable: {exc}', file=sys.stderr)
    return [r for r in rows if start.isoformat() <= r[key] <= CUTOFF.isoformat()]


def yields():
    url = ('https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/'
           '{0}/all?type=daily_treasury_yield_curve&field_tdr_date_value={0}&page&_format=csv')
    rows = annual_window(url, 'yields-{}-all.csv', parse_yields, 'date', 3, 40)
    for r in rows:
        r['s2s10'] = spread(r)
    return fresh(rows, 'date', 3, CUTOFF)


def spread(r):
    if r.get('m2') is not None and r.get('m10') is not None:
        return round((r['m10'] - r['m2']) * 100, 1)


def cot(weeks=6):
    url = 'https://www.cftc.gov/files/dea/history/fut_fin_txt_{}.zip'
    rows = annual_window(url, 'fut_fin_txt_{}.zip', parse_tff, 'as_of', 10, weeks * 7 + 7)
    rows = fresh(rows, 'as_of', 10, CUTOFF)
    dates = sorted({r['as_of'] for r in rows})[-weeks:]
    series = {}
    for r in rows:
        if r['as_of'] in dates:
            series.setdefault(r['market'], []).append(r)
    return {'report_dates': dates, 'series': series, 'unit': 'futures contracts, net = long - short'}


def window(day):
    return {'recent_from': (day - timedelta(days=28)).isoformat(),
            'prior_from': (day - timedelta(days=56)).isoformat(), 'through': day.isoformat()}


def fresh(rows, key, age, cutoff):
    rows = [r for r in rows if date.fromisoformat(r[key]) <= cutoff]
    rows = sorted(rows, key=lambda r: r[key])
    if rows and (cutoff - date.fromisoformat(rows[-1][key])).days <= age:
        return rows
    return []


def check_numbers(rows, fields):
    for row in rows or []:
        for key in fields:
            value = row.get(key)
            if value is not None and (type(value) not in (int, float) or not math.isfinite(value)):
                raise ValueError(f'invalid numeric observation: {key}')


def validate(d, today):
    json.dumps(d, allow_nan=False)
    if 'auction_count' in d and (type(d['auction_count']) is not int or d['auction_count'] < 0):
        raise ValueError('invalid auction_count')
    check_numbers(d.get('auctions'), ('offering_bn', 'btc', 'high_yield', 'median_yield',
                                      'indirect_pct', 'direct_pct', 'dealer_pct', 'soma_pct'))
    check_numbers(d.get('upcoming'), ('offering_bn',))
    check_numbers(d.get('custody'), ('level_bn', 'wow_change_bn'))
    check_numbers(d.get('tga'), ('balance_bn',))
    check_numbers(d.get('rrp'), ('accepted_bn',))
    check_numbers(d.get('yields'), (*TENORS.values(), 's2s10'))
    check_numbers((d.get('tic') or {}).get('rows'), ('latest_bn', 'prior_bn', 'change_bn'))
    for rows in ((d.get('cot') or {}).get('series') or {}).values():
        check_numbers(rows, ('open_interest', 'asset_mgr_net', 'lev_money_net', 'dealer_net'))
    stamp = datetime.fromisoformat(d['generated_at'])
    if (not stamp.tzinfo or stamp.astimezone(KST).date() != today or stamp > datetime.now(KST)
            or d['window'] != window(today)):
        raise ValueError('invalid snapshot date/window')
    cutoff = stamp.astimezone(ET).date()
    for name, age in [('auctions', 5), ('custody', 6), ('tga', 5), ('rrp', 3), ('yields', 3)]:
        key = 'week_ended' if name == 'custody' else 'date'
        rows = fresh(d.get(name) or [], key, age, cutoff)
        if name == 'custody':
            rows = [r for r in rows if date.fromisoformat(r.get('released', r[key])) <= cutoff]
            rows = fresh(rows, key, age, cutoff)
        if name == 'auctions':
            d[name] = covered_auctions(rows, today, d.get('auction_count'))
            d['auction_count'] = len(d[name])
        else:
            d[name] = unique(rows, key)
    d['upcoming'] = [r for r in d.get('upcoming') or [] if today <= date.fromisoformat(r['date']) < today + timedelta(days=14)]
    for r in d['yields']:
        r['s2s10'] = spread(r)
    series = (d.get('cot') or {}).get('series') or {}
    for market in list(series):
        series[market] = unique(fresh(series[market] or [], 'as_of', 10, cutoff), 'as_of')
    dates = sorted({r['as_of'] for pts in series.values() for r in pts})
    # A missing market in the newest report must not silently use a previous week.
    series = {m: pts for m, pts in series.items() if pts and pts[-1]['as_of'] == dates[-1]}
    d['cot'] = {**(d.get('cot') or {}), 'series': series, 'report_dates': dates}
    if not (any(r.get('btc') is not None and r['date'] >= d['window']['recent_from'] for r in d['auctions'])
            or any(rows and rows[-1].get(key) is not None for rows, key in
                   [(d['custody'], 'level_bn'), (d['tga'], 'balance_bn'), (d['rrp'], 'accepted_bn')])
            or any(d['yields'] and d['yields'][-1].get(k) is not None for k in TENORS.values())
            or any(pts and pts[-1].get('asset_mgr_net') is not None for pts in series.values())):
        raise ValueError('no usable current observations')
    return d


def main():
    data = {'generated_at': NOW.isoformat(), 'window': window(TODAY)}
    for name, source in [('auctions', auctions), ('custody', h41_custody), ('tga', tga), ('rrp', rrp),
                         ('tic', tic_mfh), ('cot', cot), ('yields', yields), ('upcoming', upcoming)]:
        try:
            data[name] = source()
        except Conflict:
            raise
        except Exception as exc:
            print(f'{name} unavailable: {exc}', file=sys.stderr)
            data[name] = {} if name in ('tic', 'cot') else []
    validate(data, TODAY)
    path = OUT / f'{TODAY}.json'
    atomic_write(path, (json.dumps(data, ensure_ascii=False, indent=1, allow_nan=False) + '\n').encode())
    print(json.dumps({'path': str(path), **{k: len(v) for k, v in data.items() if isinstance(v, list)},
                      'cot_markets': len(data['cot']['series']), 'tic_months': data['tic'].get('months')}))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
