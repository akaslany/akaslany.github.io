import io
import json
import tempfile
import unittest
import zipfile
from contextlib import redirect_stdout
from datetime import date, timedelta
from pathlib import Path
from unittest.mock import patch

import build_report as report
import collect as c

DAY = date(2027, 1, 2)
HEADER = b'Date,2 Yr,5 Yr,10 Yr,30 Yr\n'
PREV = HEADER + b'12/31/2026,0,,5,6\n12/03/2026,1,2,3,4\n'


def archive(day):
    columns = ['Market_and_Exchange_Names', 'Report_Date_as_YYYY-MM-DD', 'Open_Interest_All']
    columns += [f'{cat}_Positions_{side}_All' for cat in ('Asset_Mgr', 'Lev_Money', 'Dealer')
                for side in ('Long', 'Short')]
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, 'w') as z:
        z.writestr('tff.txt', ','.join(columns) + f'\nUST 10Y NOTE - CHICAGO BOARD OF TRADE,{day},10,9,2,1,7,2,3\n')
    return buf.getvalue()


class Treasury(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.data = self.root / 'data'
        self.data.mkdir()
        (self.root / '_config.yml').write_text('  - treasury-demand.md')
        for mod, kw in [(c, dict(TODAY=DAY, CUTOFF=DAY - timedelta(days=1), CACHE=self.root, OUT=self.data)),
                        (report, dict(TODAY=DAY, SITE=self.root, DATA=self.data))]:
            p = patch.multiple(mod, **kw)
            p.start()
            self.addCleanup(p.stop)
        self.snap = {'generated_at': '2027-01-02T07:00:00+09:00', 'window': c.window(DAY),
                     'yields': c.parse_yields(PREV, 2026),
                     'rrp': [{'date': '2026-12-31', 'accepted_bn': 0}],
                     'tga': [{'date': '2026-12-30', 'balance_bn': 30}],
                     'custody': [{'week_ended': '2026-12-30', 'level_bn': 98, 'wow_change_bn': None}]}

    def test_status(self):
        with patch.object(c.subprocess, 'run') as run:
            run.return_value.returncode = 0
            run.return_value.stdout = PREV + b'404'
            with self.assertRaises(RuntimeError):
                c.curl('example')

    def test_rollover_poison_and_warm_cache(self):
        old = self.root / 'yields-2026-all.csv'
        old.write_bytes(b'<html>bad')
        with patch.object(c, 'curl', side_effect=[b'\xef\xbb\xbf' + PREV, RuntimeError('404')]) as get:
            rows = c.yields()
            self.assertEqual(rows[-1]['s2s10'], 500)
            self.assertIsNone(rows[-1]['m5'])
            self.assertTrue(all(call.args[0].count(str(year)) == 2 for call, year in zip(get.call_args_list, (2026, 2027))))
        with patch.object(c, 'curl', return_value=b'<html>') as get:
            self.assertEqual(rows, c.yields())
            self.assertEqual(get.call_count, 1)
        self.assertFalse((self.root / 'yields-2027-all.csv').exists())

    def test_invalid(self):
        for raw in [HEADER, b'<html>', b'bad\n', HEADER+b'12/31/2025,1,2,3,4',
                    HEADER+b'12/32/2026,1,2,3,4', HEADER+b'12/31/2026,1,2,3',
                    HEADER+b'12/31/2026,1,2,Inf,4', HEADER+b'12/31/2026,1,2,NaN,4',
                    HEADER+b'12/31/2026,,,,', HEADER+b'10/01/2026,1,2,3,4']:
            with self.subTest(raw=raw), patch.object(c, 'curl', return_value=raw), self.assertRaises(ValueError):
                c.annual('bad', '', c.parse_yields, 2026, 'date', 3)
        self.assertFalse((self.root / 'bad').exists())
        with self.assertRaises(c.Conflict):
            c.parse_yields(PREV + b'12/31/2026,1,2,3,4', 2026)

    def test_new_year_and_cutoff(self):
        c.TODAY = c.CUTOFF = date(2027, 1, 5)
        with patch.object(c, 'curl', side_effect=[PREV, HEADER+b'01/04/2027,1,2,,4\n01/06/2027,1,2,3,4']):
            rows = c.yields()
            self.assertEqual([r['date'] for r in rows], ['2026-12-03', '2026-12-31', '2027-01-04'])
            self.assertIsNone(rows[-1]['s2s10'])
        with patch.object(c, 'curl', side_effect=[archive('2026-12-28'), archive('2027-01-05')]):
            cot = c.cot()
            self.assertEqual(cot['report_dates'], ['2026-12-28', '2027-01-05'])
            self.assertEqual(cot['series']['10Y'][-1]['lev_money_net'], -6)

    def test_tff_404_bad_cache(self):
        (self.root / 'fut_fin_txt_2026.zip').write_bytes(b'bad')
        with patch.object(c, 'curl', side_effect=[archive('2026-12-28'), RuntimeError('404')]):
            self.assertEqual(c.cot()['report_dates'], ['2026-12-28'])
        self.assertFalse((self.root / 'fut_fin_txt_2027.zip').exists())

    def test_midyear(self):
        c.TODAY = c.CUTOFF = date(2026, 7, 4)
        with patch.object(c, 'curl', return_value=HEADER+b'07/02/2026,1,2,3,4') as get:
            self.assertEqual(c.yields()[0]['s2s10'], 200)
            self.assertEqual(get.call_count, 1)

    def render(self):
        (self.data / f'{DAY}.json').write_text(json.dumps(self.snap))
        out = io.StringIO()
        with redirect_stdout(io.StringIO()):
            report.main()
        body = next((self.root / '_posts').glob('*.md')).read_text()
        with redirect_stdout(out):
            self.assertEqual(report.summary(str(DAY), 'post', 'landing', '200', '200', '2', '1'), 0)
        self.assertEqual(len(out.getvalue().splitlines()), 6)
        self.assertNotRegex(body + out.getvalue(), 'None|NaN|nan|10/26|2026-10-30')
        return body, out.getvalue()

    def test_partial(self):
        self.snap['cot'] = {'series': {'10Y': [{'as_of': '2026-12-28', 'asset_mgr_net': None}]}}
        self.snap['yields'][-1]['m10'] = None
        self.snap['tga'][0]['balance_bn'] = None
        self.snap['auctions'] = [dict(date='2026-12-31', type='Note', term='2-Year', security='Note',
                                      btc=None, indirect_pct=None, dealer_pct=None, offering_bn=None)]
        body, summary = self.render()
        for phrase in ('10년 미확인', '2s10s 미확인', '차트 미확인', '**관찰**', 'L2 포지셔닝 | 미확인'):
            self.assertIn(phrase, body)
        for phrase in ('TGA 미확인', 'RRP 0.0B', 'custody 4주 미확인', '금리 미확인', '순포지션 4주 미확인'):
            self.assertIn(phrase, summary)

    def test_absent_and_stale(self):
        for name in ('custody', 'tga', 'rrp', 'yields'):
            for row in self.snap[name]:
                row['week_ended' if name == 'custody' else 'date'] = '2026-10-01'
        self.snap['rrp'].append({'date': '2026-12-31', 'accepted_bn': 10})
        body, summary = self.render()
        self.assertIn('잔고 미확인', summary)
        self.assertIn('금리 미확인', summary)
        self.assertNotIn('2026-10-01', body)
        self.assertIn('RRP 10.0B', summary)

    def test_failure_gates(self):
        with patch.object(c, 'curl', side_effect=RuntimeError('offline')), self.assertRaises(ValueError):
            c.main()
        self.assertFalse(list(self.data.iterdir()))
        for bad in [{'window': c.window(date(2026, 12, 26))}, {'other': float('nan')}]:
            with self.assertRaises(ValueError):
                c.validate({**self.snap, **bad}, DAY)
        self.render()
        with redirect_stdout(io.StringIO()):
            for args in [('404', '200', '2', '1'), ('200', '200', '1', '1'), ('200', '200', '2', '0')]:
                self.assertEqual(report.summary(str(DAY), 'p', 'l', *args), 1)

    def test_cash_zero_and_null(self):
        raw = {'repo': {'operations': [{'operationDate': '2026-12-31', 'totalAmtAccepted': v}
                                        for v in (1000000000, None)]}}
        with patch.object(c, 'curl', return_value=json.dumps(raw)):
            self.assertIsNone(c.rrp()[0]['accepted_bn'])
        raw = {'data': [{'record_date': '2026-12-31', 'account_type': 'Closing Balance',
                         'open_today_bal': '10000', 'close_today_bal': '0'}]}
        with patch.object(c, 'curl', return_value=json.dumps(raw)):
            self.assertEqual(c.tga()[0]['balance_bn'], 0)

    def test_market_lag_and_vintage(self):
        self.snap['cot'] = {'series': {'10Y': [{'as_of': '2026-12-23', 'asset_mgr_net': 120000}],
                                        '5Y': [{'as_of': '2026-12-28', 'asset_mgr_net': 80000}]}}
        self.snap['tic'] = {'months': ['Dec 2025']}
        body, summary = self.render()
        self.assertNotIn('120k', body)
        self.assertIn('TIC 최신 월 미확인', summary)
        self.assertIn('10년 순포지션 4주 미확인', summary)

    def test_auction_integrity(self):
        rows = [dict(date=(DAY - timedelta(weeks=i, days=2)).isoformat(), type='Bill',
                     term='13-Week', security='Bill', cusip=str(i), offering_bn=40, btc=2) for i in range(8)]
        note = dict(rows[0], type='Note', term='2-Year', security='Note', cusip='note', offering_bn=69)
        self.snap['auctions'] = rows + [note, dict(note)]
        c.validate(self.snap, DAY)
        self.assertEqual(len(self.snap['auctions']), 9)
        body, _ = self.render()
        self.assertIn('명목 쿠폰 69.0B', body)
        for partial in (rows[:1], rows, rows[:3] + rows[4:] + [note]):
            self.snap['auctions'] = partial
            body, summary = self.render()
            self.assertIn('bill 미확인', body)
            self.assertIn('경매 미확인', summary)
        self.snap['auctions'] = rows + [note, dict(note, offering_bn=90)]
        with self.assertRaises(c.Conflict):
            c.validate(self.snap, DAY)

    def test_raw_auction_identity(self):
        raw = dict(competitiveAuctionCloseDate='2026-12-31', securityType='Bill', securityTerm='4-Week',
                   offeringAmount='1000000000', cusip='A')
        with patch.object(c, 'curl', return_value=json.dumps([raw, raw, dict(raw, cusip='B')])):
            self.assertEqual(len(c.auctions()), 2)
        with patch.object(c, 'curl', return_value=json.dumps([raw, dict(raw, bidToCoverRatio='2')])):
            with self.assertRaises(c.Conflict):
                c.auctions()
        with patch.object(c, 'curl', return_value=json.dumps([dict(raw, somaParAwarded=False)])):
            with self.assertRaises(ValueError):
                c.auctions()

    def test_numeric_types(self):
        with self.assertRaisesRegex(ValueError, 'auction_count'):
            c.validate(dict(self.snap, auction_count=True), DAY)
        for value in (True, False, [], {}):
            with self.assertRaises(ValueError):
                c.num(value)
        for name, key in [('auctions', 'btc'), ('custody', 'wow_change_bn'), ('yields', 'm10'),
                          ('upcoming', 'offering_bn'), ('rrp', 'accepted_bn'), ('tga', 'balance_bn'),
                          ('cot', 'asset_mgr_net'), ('tic', 'latest_bn')]:
            for value in (True, False, '1', [], {}):
                rows = [{key: value}]
                source = {'series': {'10Y': rows}} if name == 'cot' else {'rows': rows} if name == 'tic' else rows
                with self.subTest(name=name, value=value), self.assertRaisesRegex(ValueError, key):
                    c.validate(dict(self.snap, **{name: source}), DAY)

    def test_expanding_longs(self):
        for start, end, vote in [(-200, -100, '중립'), (-100, 100, '중립'), (100, 200, '개선')]:
            pts = [dict(as_of='2026-12-01', asset_mgr_net=start, lev_money_net=-100),
                   dict(as_of='2026-12-28', asset_mgr_net=end, lev_money_net=-200)]
            self.snap['cot'] = {'series': {m: pts for m in ('2Y', '5Y', '10Y')}}
            self.assertIn(f'L2 포지셔닝 | {vote}', self.render()[0])

    def test_summary_partial_flags(self):
        self.snap['upcoming'] = [dict(date='2027-01-04', security='Bill', offering_bn=None)]
        self.snap['tga'] = [dict(date=day, balance_bn=amount) for day, amount in
                            [('2026-12-02', 10), ('2026-12-29', None), ('2026-12-30', 20)]]
        body, summary = self.render()
        self.assertIn('평균 미확인', body)
        self.assertIn('TGA 평균 미확인', summary)
        self.assertIn('예정 경매 금액 일부 미확인', summary)
        self.assertNotIn('TGA 4주 변화 미확인', summary)
        self.snap['tga'][1]['balance_bn'] = 0
        self.snap['upcoming'][0]['offering_bn'] = 20
        body, summary = self.render()
        self.assertNotIn('TGA 평균 미확인', summary)
        self.assertNotIn('금액 일부 미확인', summary)

    def test_four_weeks(self):
        rows = [{'week_ended': (date(2026, 12, 30) - timedelta(weeks=i)).isoformat(), 'level_bn': i}
                for i in reversed(range(6))]
        self.assertEqual(report.delta(report.endpoints(rows, 'week_ended'), 'level_bn'), -4)
        del rows[1]
        self.assertIsNone(report.delta(report.endpoints(rows, 'week_ended'), 'level_bn'))


if __name__ == '__main__':
    unittest.main()
