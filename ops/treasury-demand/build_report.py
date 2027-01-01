#!/usr/bin/env python3
"""Render the four-week US Treasury demand report from the collected series.

Design goals (fixed so each edition is comparable):
  * four layers of evidence, never a single indicator;
  * every number traceable to a primary source file under assets/data/treasury-demand;
  * levels and flows kept apart, and the TIC vintage stated where it is used;
  * a verdict only when at least three layers agree, otherwise "관찰";
  * all prose computed from the data, so a thin sample cannot be described as a trend.
"""
from __future__ import annotations

import json
import statistics as stats
from datetime import date, datetime, timedelta
import sys
from pathlib import Path

from collect import SITE, KST, TODAY, validate
DATA = SITE / 'assets/data/treasury-demand'
# Reopenings are published under their remaining term, not the nominal tenor.
LABELS = {'9-Year 10-Month': '10년(재개방)', '19-Year 10-Month': '20년',
          '29-Year 10-Month': '30년', '1-Year 10-Month': '2년(재개방)'}
ORDER = ['2-Year', '3-Year', '5-Year', '7-Year', '9-Year 10-Month',
         '19-Year 10-Month', '29-Year 10-Month']


def load_latest() -> tuple[Path, dict]:
    path = DATA / f'{TODAY}.json'
    return path, validate(json.loads(path.read_text(encoding='utf-8')), TODAY)


def svg_line(points: list[tuple[str, float]], *, width=560, height=150, stroke='#1f6feb',
             fill='#1f6feb22', label_fmt='{:.0f}') -> str:
    if len(points) < 2 or any(v is None for _, v in points):
        return '<p><em>차트 미확인</em></p>'
    values = [v for _, v in points]
    lo, hi = min(values), max(values)
    span = (hi - lo) or 1.0
    pad = 26
    step = (width - 2 * pad) / max(len(points) - 1, 1)
    coords = [(pad + i * step, pad + (1 - (v - lo) / span) * (height - 2 * pad)) for i, (_, v) in enumerate(points)]
    grid = []
    for frac in (0, 0.5, 1):
        value = lo + span * frac
        y = pad + (1 - frac) * (height - 2 * pad)
        grid.append(f'<line x1="{pad}" y1="{y:.1f}" x2="{width-pad}" y2="{y:.1f}" stroke="#d0d7de" stroke-width="1" stroke-dasharray="3 3"/>')
        grid.append(f'<text x="4" y="{y+3:.1f}" font-size="9" fill="#57606a">{label_fmt.format(value)}</text>')
    path = ' '.join(f'{"M" if i == 0 else "L"}{x:.1f},{y:.1f}' for i, (x, y) in enumerate(coords))
    area = path + f' L{coords[-1][0]:.1f},{height-pad} L{coords[0][0]:.1f},{height-pad} Z'
    labels = (f'<text x="{coords[0][0]:.1f}" y="{height-6}" font-size="9" fill="#57606a" text-anchor="start">{points[0][0]}</text>'
              f'<text x="{coords[-1][0]:.1f}" y="{height-6}" font-size="9" fill="#57606a" text-anchor="end">{points[-1][0]}</text>')
    dots = ''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="2.4" fill="{stroke}"/>' for x, y in coords)
    return (f'<svg viewBox="0 0 {width} {height}" width="100%" role="img">'
            f'{"".join(grid)}<path d="{area}" fill="{fill}" stroke="none"/>'
            f'<path d="{path}" fill="none" stroke="{stroke}" stroke-width="2"/>{dots}{labels}</svg>')


NA = '미확인'


def fmt(value, spec=',.1f', unit='B'):
    return NA if value is None else f'{value:{spec}}{unit}'


def pct(value):
    return fmt(value, '.1f', '%')


def contracts(value, signed=False):
    return fmt(None if value is None else value / 1000, '+,.0f' if signed else ',.0f', 'k')


def endpoints(rows, key='date'):
    if not rows:
        return {}, {}
    last = rows[-1]
    target = date.fromisoformat(last[key]) - timedelta(days=28)
    # TFF reporting weekdays shift around holidays. Show both actual dates.
    before, after = {'as_of': (2, 2), 'week_ended': (0, 0)}.get(key, (3, 0))
    candidates = [(date.fromisoformat(r[key]) - target).days for r in rows]
    base = min(((abs(n), i) for i, n in enumerate(candidates) if -before <= n <= after), default=None)
    return (rows[base[1]] if base else {}), last


def delta(pair, key):
    a, b = (r.get(key) for r in pair)
    return None if a is None or b is None else round(b - a, 8)


def dates(pair, key='date'):
    return ' → '.join(r.get(key, NA) for r in pair)


def total(rows):
    if rows and all(r.get('offering_bn') is not None for r in rows):
        return round(sum(r['offering_bn'] for r in rows), 1)


def tic_vintage(d):
    months = (d.get('tic') or {}).get('months')
    if not months:
        return NA
    vintage = datetime.strptime(months[0], '%b %Y')
    lag = (TODAY.year - vintage.year) * 12 + TODAY.month - vintage.month
    return ', '.join(months) + (' · 최신 월 미확인' if lag > 3 else '')


def tga_average(rows, pair):
    balances = [r.get('balance_bn') for r in rows if pair[0] and r['date'] > pair[0]['date']]
    return stats.mean(balances) if balances and None not in balances else None


def main() -> int:
    path, d = load_latest()
    recent_from, prior_from = d['window']['recent_from'], d['window']['prior_from']
    auctions = d['auctions']
    recent = [a for a in auctions if a['date'] >= recent_from]
    prior = [a for a in auctions if prior_from <= a['date'] < recent_from]

    def coupons(rows):
        return [a for a in rows if a['type'] in ('Note', 'Bond')
                and 'TIPS' not in (a['security'] or '') and 'FRN' not in (a['security'] or '')
                and 'Floating' not in (a['security'] or '')]

    def stat(rows, term):
        subset = [a for a in coupons(rows) if a['term'] == term]
        if not subset:
            return None
        btc = [a['btc'] for a in subset if a.get('btc') is not None]
        ind = [a['indirect_pct'] for a in subset if a.get('indirect_pct') is not None]
        dlr = [a['dealer_pct'] for a in subset if a.get('dealer_pct') is not None]
        return {'n': len(subset), 'offer': total(subset),
                'btc': round(stats.mean(btc), 2) if len(btc) == len(subset) else None,
                'ind': round(stats.mean(ind), 1) if len(ind) == len(subset) else None,
                'dlr': round(stats.mean(dlr), 1) if len(dlr) == len(subset) else None,
                'date': subset[0]['date'], 'security': subset[0]['security']}

    recent_coupons = coupons(recent)
    prior_coupons = coupons(prior)
    terms = sorted({a['term'] for a in recent_coupons},
                   key=lambda t: (ORDER.index(t) if t in ORDER else 99, t))
    stats_by_term = {t: stat(recent, t) for t in terms}
    prior_terms = {a['term'] for a in prior_coupons}
    table_rows = [(LABELS.get(t, t), stats_by_term[t], stat(prior, t) if t in prior_terms else None) for t in terms]

    bills = [a for a in recent if a['type'] == 'Bill']
    tips = [a for a in recent if a['type'] == 'TIPS' or 'TIPS' in (a['security'] or '')]
    bill_offer, coupon_offer, tips_offer = map(total, (bills, recent_coupons, tips))
    custody, tga, rrp, yields = d['custody'], d['tga'], d['rrp'], d['yields']
    cot_series = d['cot']['series']
    pairs = {m: endpoints(cot_series.get(m), 'as_of') for m in ('2Y', '5Y', '10Y', 'Bond', 'Ultra Bond')}
    ten = pairs['10Y']
    cust = endpoints(custody, 'week_ended')
    custody_4w = delta(cust, 'level_bn')
    tg, rp, curve = map(endpoints, (tga, rrp, yields))
    tga_delta = delta(tg, 'balance_bn')
    rrp_last = rp[1].get('accepted_bn')
    tga_avg = tga_average(tga, tg)

    comparisons = [(r['btc'] - p['btc'], r['dlr']) for _, r, p in table_rows
                   if p and None not in (r['btc'], p['btc'], r['dlr'])]
    l1 = NA
    if len(comparisons) >= 3:
        l1 = '중립'
        if all(diff >= 0 and dealer < 10 for diff, dealer in comparisons):
            l1 = '개선'
        elif all(diff < 0 and dealer > 18 for diff, dealer in comparisons):
            l1 = '약함'
    core = [pairs[m] for m in ('2Y', '5Y', '10Y')]
    am = [delta(p, 'asset_mgr_net') for p in core]
    lev = [delta(p, 'lev_money_net') for p in core]
    l2 = NA
    if None not in am + lev and len({dates(p, 'as_of') for p in core}) == 1:
        l2 = '중립'
        if all(x > 0 and p[0]['asset_mgr_net'] > 0 for x, p in zip(am, core)):
            l2 = '개선'
        elif all(x < 0 for x in am) and all(x > 0 and p[0]['lev_money_net'] < 0 for x, p in zip(lev, core)):
            l2 = '약함'
    l3 = NA
    changes = [r.get('wow_change_bn') for r in custody[-3:]]
    if (custody_4w is not None and len(changes) == 3 and None not in changes
            and all((date.fromisoformat(b['week_ended']) - date.fromisoformat(a['week_ended'])).days == 7
                    for a, b in zip(custody[-3:], custody[-2:]))):
        l3 = '중립'
        if custody_4w <= -20 and all(x < 0 for x in changes):
            l3 = '약함'
        elif custody_4w > 0 and all(x > 0 for x in changes[-2:]):
            l3 = '개선'
    l4 = '중립' if None not in (rrp_last, delta(rp, 'accepted_bn'), tga_delta, bill_offer) else NA
    votes = [l1, l2, l3, l4]
    verdict = next((v for v in ('개선', '약함') if votes.count(v) >= 3), '관찰')

    def auction_table():
        if not table_rows and not bills:
            return NA
        lines = ['| 만기 | 4주 발행 | 응찰률 | 간접 | 딜러 | 직전 4주 응찰률 | 직전 4주 딜러 |',
                 '|---|---:|---:|---:|---:|---:|---:|']
        for label, r, p in table_rows:
            head = (f"| {label} | {fmt(r['offer'])} ({r['n']}회) | {fmt(r['btc'], '.2f', '')} | "
                    f"{pct(r['ind'])} | {pct(r['dlr'])} ")
            lines.append(head + (f"| {fmt(p['btc'], '.2f', '')} ({p['n']}회) | {pct(p['dlr'])} |" if p else '| — | — |'))
        lines.append(f'| Bills(합계) | {fmt(bill_offer)} | — | — | — | — | — |')
        return '\n'.join(lines)

    def cot_table():
        lines = ['| 시장 | 비교일 → 기준일 | 자산운용 순포지션 | 4주 변화 | 레버리지 순포지션 | 4주 변화 |',
                 '|---|---|---:|---:|---:|---:|']
        for m, pair in pairs.items():
            cells = [m, dates(pair, 'as_of')]
            for key in ('asset_mgr_net', 'lev_money_net'):
                cells.extend([contracts(pair[1].get(key)), contracts(delta(pair, key), True)])
            lines.append('| ' + ' | '.join(cells) + ' |')
        return '\n'.join(lines)

    rates = []
    for key, label in [('m2', '2년'), ('m5', '5년'), ('m10', '10년'), ('m30', '30년'), ('s2s10', '2s10s')]:
        unit = 'bp' if key == 's2s10' else '%'
        change = fmt(delta(curve, key), '+.2f', 'bp' if unit == 'bp' else '%p')
        rates.append(f"{label} {fmt(curve[1].get(key), '.2f', unit)} (변화 {change})")
    calendar = [f"- {r['date']} {r['security']} · {fmt(r.get('offering_bn'))}" for r in d.get('upcoming') or []]
    weeks = ' → '.join(f"{r['week_ended']} {fmt(r.get('wow_change_bn'), '+.1f')}" for r in custody)
    tic = tic_vintage(d)
    stamp = datetime.fromisoformat(d['generated_at']).astimezone(KST)
    yield_chart = svg_line([(r['date'][5:], r.get('m10')) for r in yields if r['date'] >= recent_from],
                           stroke='#0969da', label_fmt='{:.2f}')
    cust_chart = svg_line([(r['week_ended'][5:], r.get('level_bn')) for r in custody], stroke='#bf3989')
    extra = []
    for label, rows, key in [('TGA', tga, 'balance_bn'), ('RRP', rrp, 'accepted_bn')]:
        if sum('<svg' in chart for chart in (yield_chart, cust_chart, *extra)) < 2:
            chart = svg_line([(r['date'][5:], r.get(key)) for r in rows if r['date'] >= recent_from])
            if '<svg' in chart:
                extra.append(f'{chart}\n\n<sub>{label} (B)</sub>')

    body = f"""---
layout: post
title: "미국 국채 수요 4주 리포트 — 경매·포지셔닝·해외 보관·유동성 ({TODAY})"
date: {stamp:%Y-%m-%d %H:%M:%S} +0900
categories: [us-treasury-demand]
tags: [미국국채, 재무부경매, TIC, RRP, TGA, CoT, 유동성]
permalink: /us-treasury-demand/{TODAY}/
description: "미국 국채 수요를 발행시장·포지셔닝·해외 공적 보관·단기 유동성 4계층으로 교차 확인한 4주 리포트"
---

> 수집 기준 {stamp:%Y-%m-%d %H:%M:%S} KST · 최근 창 {recent_from}부터, 직전 창 {prior_from}부터. 공개 자료에 기반한 관찰 기록입니다.

## 1. 이번 4주 한 줄 판정

**{verdict}** · 세 계층 이상이 같은 방향일 때만 방향을 판정합니다.

- 명목 쿠폰 발행 {fmt(coupon_offer)} · 같은 만기 비교 가능 여부는 아래 표에 표시합니다.
- 자산운용 10년물 순포지션 {contracts(ten[1].get('asset_mgr_net'))} · 4주 변화 {contracts(delta(ten, 'asset_mgr_net'), True)} ({dates(ten, 'as_of')})
- 해외 공적 보관 4주 변화 {fmt(custody_4w, '+,.1f')} ({dates(cust, 'week_ended')})

## 2. 4계층 스코어보드

| 계층 | 이번 4주 판정 | 근거 |
|---|---|---|
| L1 발행시장 | {l1} | 비교 가능 만기 {len(comparisons) if recent_coupons else NA} |
| L2 포지셔닝 | {l2} | 자산운용 2·5·10년 순포지션 변화 {' / '.join(contracts(x, True) for x in am)} |
| L3 해외 공적 | {l3} | custody 4주 {fmt(custody_4w, '+,.1f')} |
| L4 단기 유동성 | {l4} | RRP {fmt(rrp_last)}, TGA {fmt(tg[1].get('balance_bn'))} |

## 3. L1 — 발행시장

{auction_table()}

- 최근 경매 {recent[-1]['date'] if recent else NA} · 명목 쿠폰 {fmt(coupon_offer)}, TIPS {fmt(tips_offer)}, bill {fmt(bill_offer)}
- 같은 만기의 직전 4주 평균과 비교합니다. 단일 경매는 추세로 해석하지 않습니다. 직전 표본이 없는 만기(—)는 다음 호에서 두 창을 합쳐 판정합니다.

## 4. L2 — 포지셔닝·가격

{cot_table()}

- CFTC TFF 순포지션은 롱에서 숏을 뺀 값입니다. k는 천 계약입니다. 레버리지 숏에는 베이시스 거래와 헤지가 포함될 수 있습니다.
- 미 재무부 금리 ({dates(curve)}) · {', '.join(rates)}

{yield_chart}

<sub>10년물 par yield, 최근 4주 (%)</sub>

## 5. L3 — 자금 흐름과 해외 공적 계정

{cust_chart}

- H.4.1 custody 잔고 **{fmt(cust[1].get('level_bn'))}** ({cust[1].get('week_ended', NA)} 기준) · 4주 변화 {fmt(custody_4w, '+,.1f')}
- 주간 증감 · {weeks or NA}
- 액면가 기준 보관액은 수탁기관 이동에도 변하므로 감소만으로 매도를 판단하기 어렵습니다.
- TIC MFH 확보 월 · {tic} (월간 시차로 참고용, 판정 제외)

## 6. L4 — 단기 유동성

- ON RRP ({dates(rp)}) · {fmt(rp[0].get('accepted_bn'))} → {fmt(rrp_last)}
- TGA ({dates(tg)}) · {fmt(tg[0].get('balance_bn'))} → {fmt(tg[1].get('balance_bn'))}, 관측일 평균 {fmt(tga_avg)}, 변화 {fmt(tga_delta, '+,.1f')}
- bill 발행 {fmt(bill_offer)} · TGA와 RRP 변동만으로 쿠폰 매수 여부를 판단하기 어렵습니다.

{chr(10).join(extra)}

## 7. 교차 판정과 시나리오

다음 2주 동안 자산운용과 해외 보관이 엇갈리면 주체 교체 가능성을, 둘 다 약해지고 경매까지 부진하면 실수요 이탈 가능성을 점검합니다. 세 계층이 동반 개선되면 약화 가설을 재검토합니다.

## 8. 다음 2주 체크리스트

{chr(10).join(calendar) or '- 경매 일정 미확인'}

- H.4.1 보관액, TFF 순포지션과 TIC 신규 공개분을 확인합니다.

## 9. 방법론과 한계

- 4주 변화는 각 최신 관측일에서 28일 전과 비교합니다. 일별 자료는 최대 3일 앞선 거래일, TFF는 전후 2일 이내 가장 가까운 보고일을 허용합니다. B는 십억 달러입니다.
- L1은 비교 가능한 만기 3개 이상에서 모두 응찰률이 직전 평균 이상이고 딜러가 10% 미만이면 개선, 모두 평균 미만이고 딜러가 18% 초과면 약함으로 봅니다.
- L2는 2·5·10년 자산운용 순롱 동반 확대를 개선, 동반 감소와 레버리지 순숏 축소를 약화로 봅니다.
- L3은 4주 증가와 2주 연속 증가, 또는 4주 20B 이상 감소와 3주 연속 감소를 봅니다. L4는 유동성 배경으로만 사용합니다. 미확인 항목은 투표에서 제외합니다.

## 10. 원자료

- TreasuryDirect 경매 결과·예정, 연준 H.4.1, FiscalData DTS, 뉴욕 연은 RRP, CFTC TFF, 미 재무부 일별 금리·TIC
- [스냅샷 {path.name}](/assets/data/treasury-demand/{path.name})

*다음 주간호 예정일은 {TODAY + timedelta(days=7)}입니다.*
"""
    post = SITE / '_posts' / f'{TODAY}-us-treasury-demand-4week.md'
    post.parent.mkdir(parents=True, exist_ok=True)
    post.write_text(body, encoding='utf-8')

    landing = SITE / 'treasury-demand.md'
    landing.write_text("""---
layout: page
title: 미국 국채 수급 모니터
permalink: /treasury-demand/
---

발행시장 경매, 포지셔닝, 해외 공적 보관, 단기 유동성을 **4계층으로 교차 확인**하는 미국 국채 수요 리포트입니다. 한 지표로 결론을 내리지 않고, 3계층 이상이 같은 방향일 때만 신호로 인정합니다.

{% assign posts = site.categories["us-treasury-demand"] %}
{% if posts and posts.size > 0 %}
{% for post in posts %}
- {{ post.date | date: "%Y-%m-%d" }} — [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
{% else %}
아직 공개된 리포트가 없습니다.
{% endif %}

## 이 리포트가 보는 것

- **L1 발행시장** — 테너별 응찰률·간접·딜러 낙찰 비중(직전 4주 평균 대비)
- **L2 포지셔닝·가격** — CFTC TFF 자산운용/레버리지 순포지션, 커브와 레벨
- **L3 자금 흐름** — H.4.1 해외 공적 보관(주간, 액면가), TIC MFH(월간, 시차 명시)
- **L4 단기 유동성** — ON RRP, TGA, bill 발행

자료는 모두 공개 원천에서 수집하며, 각 수치의 스냅샷 JSON을 함께 공개합니다.
""", encoding='utf-8')

    config = SITE / '_config.yml'
    text = config.read_text(encoding='utf-8') if config.exists() else ''
    if text and 'treasury-demand.md' not in text:
        text = text.replace('  - us-policy-intel.md', '  - us-policy-intel.md\n  - treasury-demand.md')
        config.write_text(text, encoding='utf-8')

    print(json.dumps({'post': str(post), 'landing': str(landing), 'terms': terms,
                      'custody_4w': custody_4w, 'coupon_offer_bn': coupon_offer,
                      'tips_offer_bn': tips_offer, 'bill_offer_bn': bill_offer,
                      'tga_delta': tga_delta, 'rrp_last': rrp_last,
                      'l1': l1, 'l2': l2, 'l3': l3, 'l4': l4, 'verdict': verdict}, ensure_ascii=False, allow_nan=False))
    return 0


def summary(day, post_url, landing, s_landing, s_post, svg, linked):
    _, d = load_latest()
    if str(TODAY) != day:
        raise ValueError('wrong edition')
    cust = endpoints(d['custody'], 'week_ended')
    ten = endpoints(d['cot']['series'].get('10Y'), 'as_of')
    tg, rp, curve = (endpoints(d[k]) for k in ('tga', 'rrp', 'yields'))
    ok = s_landing == s_post == '200' and int(svg or 0) >= 2 and int(linked or 0) >= 1
    missing = []
    if not d['auctions'] or any(r.get(k) is None for r in d['auctions']
                                for k in ('btc', 'dealer_pct', 'indirect_pct', 'offering_bn')):
        missing.append('경매')
    for label, pair, key in [('TGA', tg, 'balance_bn'), ('RRP', rp, 'accepted_bn')]:
        if delta(pair, key) is None:
            missing.append(label + ' 4주 변화')
    if tga_average(d['tga'], tg) is None:
        missing.append('TGA 평균')
    if any(r.get('wow_change_bn') is None or r.get('level_bn') is None for r in d['custody']):
        missing.append('custody 주간 증감')
    if not d.get('upcoming'):
        missing.append('경매 일정')
    elif any(r.get('offering_bn') is None for r in d['upcoming']):
        missing.append('예정 경매 금액 일부')
    if NA in tic_vintage(d):
        missing.append('TIC 최신 월')
    if any(not rows or delta(endpoints(rows, 'as_of'), 'asset_mgr_net') is None
           or delta(endpoints(rows, 'as_of'), 'lev_money_net') is None
           for rows in (d['cot']['series'].get(m) for m in ('2Y', '5Y', '10Y', 'Bond', 'Ultra Bond'))):
        missing.append('TFF 일부' if d['cot']['series'] else 'TFF')
    if any(delta(curve, k) is None for k in ('m2', 'm5', 'm10', 'm30')) or any(
            r.get('m10') is None for r in d['yields'] if r['date'] >= d['window']['recent_from']):
        missing.append('금리 일부' if d['yields'] else '금리')
    suffix = ' · ' + ', '.join(label + ' 미확인' for label in missing) if missing else ''
    print('국채 수급 주간호 발행 ' + ('완료' if ok else '확인 필요') + suffix)
    print(f'- 리포트: {post_url} (HTTP {s_post}, 차트 {svg}개)')
    print(f'- 목록: {landing} (HTTP {s_landing}, 신규 글 링크 {"있음" if int(linked or 0) >= 1 else "없음"})')
    print(f"- custody 4주 {fmt(delta(cust, 'level_bn'))} / 잔고 {fmt(cust[1].get('level_bn'))} ({dates(cust, 'week_ended')})")
    print(f"- 자산운용 10년 순포지션 4주 {contracts(delta(ten, 'asset_mgr_net'), True)} ({dates(ten, 'as_of')})"
          f" · 10년 금리 {fmt(curve[1].get('m10'), '.2f', '%')} ({curve[1].get('date', NA)})")
    print(f"- TGA {fmt(tg[1].get('balance_bn'))} ({tg[1].get('date', NA)}) / RRP {fmt(rp[1].get('accepted_bn'))} ({rp[1].get('date', NA)})")
    if not ok:
        print('주의: 발행 확인이 끝나지 않았습니다. GitHub Pages 빌드 상태를 확인하세요.')
        return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(summary(*sys.argv[2:]) if sys.argv[1:2] == ['--summary'] else main())
