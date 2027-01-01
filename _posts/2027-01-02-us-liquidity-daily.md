---
layout: post
title: "미국 유동성·자금시장 인텔리전스 v2 — 2027-01-02"
date: 2027-01-02 07:30:00 +0900
categories: [us-liquidity]
tags: [미국유동성, FRED, TGA, RRP, SOFR, 지급준비금]
permalink: /liquidity/2027-01-02/
---

> **공개 자료 안내:** FRED·연준·미 재무부·뉴욕 연은 계열 공개 시계열을 규칙 기반으로 집계한 정보 자료입니다. 지표별 관측일과 발표 주기가 달라 최신성이 서로 다를 수 있으며, 투자 권유나 수익 보장이 아닙니다.

# 미국 유동성·자금시장 인텔리전스 — 2027-01-02 정기판

**판단 시각:** 2027-01-02 07:30 KST (2027-01-01 17:30 ET). **직전 24시간:** 2026-12-31 17:30 ET~2027-01-01 17:30 ET.  
**표기:** [사실] 공식 원문에서 확인한 값·일정, [회계] 공표 수치의 산술·대차 귀속, [추론] 해석·시나리오, [미식별] 미공표·접근 실패·정의 충돌. 단위는 USD bn(10억 달러)과 bp(0.01%p), 시각은 별도 표기가 없으면 ET.

**이번 호의 결론부터.** 직전 24시간에 연방준비제도(Fed)·뉴욕 연은·재무부의 새 공표는 없다. 2027-01-01이 신년 휴장일이어서 정상적인 발표 일정이 비었고, 따라서 이 보고서는 “새 발표를 같은 날 확정”하는 호가 아니라 **2026-12-30~31에 공표된 연말 잔액과 2027-01-15 전후의 유동성 흡수 일정을 재점검하는 호**다. 연말 창구에서 ON RRP가 22.276bn으로 튀고 뉴욕 연은 레포(일일 집계)가 20.5bn을 기록했지만, 12/30 SOFR 4.20%·EFFR 4.14%는 안정적이었다. 아직 12/31 SOFR·EFFR·DTS가 나오지 않았으므로 “연말 광범위 자금경색”으로 단정하지 않는다. 기본 판단은 **충분한 준비금, 다만 연말 기술적 수요와 1월 15일 세금·쿠폰 결제에 따른 점진적 흡수**다. 확인 순서는 ① 2027-01-04 12/31 SOFR/EFFR·DTS, ② 2027-01-07 H.4.1(12/31을 포함한 주간평균과 1/6 준비금), ③ 2027-01-15 세금·3/10/30년 결제다.

## 결론 요약

- **[사실] 직전 24시간 신규 공표 없음.** 2026-12-31 17:30 ET 이후 2027-01-01 17:30 ET까지 Fed·뉴욕 연은·재무부의 새 통계/공고는 확인되지 않았다. 1/1은 신년 휴장일이다. 제공 관측의 `new-observation` 표시는 “직전 24시간 내 신규 발표”가 아니라 “전회 대비 최신 관측”으로 읽어야 한다. [H.4.1](https://www.federalreserve.gov/releases/h41/current/), [SOFR](https://www.newyorkfed.org/markets/reference-rates/sofr), [DTS](https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance)의 발표 시각은 모두 12/30~31이다.
- **[사실] 연말 창구는 팽팽했다.** 12/31 ON RRP는 22.276bn으로 전일 0.600bn에서 +21.676bn 늘었고, 뉴욕 연은 일일 레포 집계(FRED, 뉴욕 연은 원자료)는 20.5bn(국채 20.0bn, MBS 0.5bn)으로 전일 0에서 증가했다. 반면 12/30 SOFR는 4.20%(-1bp), EFFR는 4.14%(0bp)였다. [FRED RRPONTSYD](https://fred.stlouisfed.org/series/RRPONTSYD), [FRED Repurchase Agreements](https://fred.stlouisfed.org/release/tables?rid=379&eid=147907).
- **[회계] 준비금은 “주간평균은 증가, 수요일 잔액은 감소”로 엇갈린다.** H.4.1 12/30 주간평균 준비금은 2,962.022bn으로 전주 2,950.373bn에서 +11.649bn이었지만, 12/30 수요일 잔액은 2,954.369bn으로 전주 수요일 3,006.153bn에서 -51.784bn이었다. 연준 공급요인 합계(주간평균)는 6,807.081bn으로 +0.405bn, 총자산(수요일)은 6,750.637bn으로 -7.426bn이었다. [H.4.1](https://www.federalreserve.gov/releases/h41/current/), [FRED Table 1](https://fred.stlouisfed.org/release/tables?rid=20&eid=1193993), [FRED Table 5](https://fred.stlouisfed.org/release/tables?rid=20&eid=1194154).
- **[사실] TGA는 높은 수준에서 변동성이 크다.** 12/30 DTS 마감 TGA는 925.189bn으로 12/29 913.945bn에서 +11.244bn이었다. H.4.1 주간평균 TGA는 899.430bn(전주 900.374bn), 12/30 수요일 TGA는 925.189bn이다. 12/24 877.329bn→12/28 947.561bn→12/29 913.945bn→12/30 925.189bn으로 등락이 컸다. [DTS API](https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/dts/operating_cash_balance?filter=record_date:gte:2026-12-24&sort=-record_date&page[size]=30).
- **[사실] 단기금리는 12/30까지 안정적이었고, 꼬리 쪽은 조금 더 높았다.** SOFR 4.20%, EFFR 4.14%, OBFR 4.14%, BGCR/TGCR 4.18%였다. SOFR-EFFR 스프레드는 +6bp, SOFR-IORB는 +5bp, EFFR-IORB는 -1bp다. SOFR 99백분위는 4.29%로 SRF 금리 4.25%를 웃돌았고, EFFR 99백분위는 4.20%였다. [SOFR API](https://markets.newyorkfed.org/api/rates/secured/sofr/last/1.json), [EFFR API](https://markets.newyorkfed.org/api/rates/unsecured/effr/last/1.json), [BGCR](https://markets.newyorkfed.org/api/rates/secured/bgcr/last/1.json), [TGCR](https://markets.newyorkfed.org/api/rates/secured/tgcr/last/1.json), [OBFR](https://markets.newyorkfed.org/api/rates/unsecured/obfr/last/1.json).
- **[추론] 기본 시나리오는 “연말 기술적 압력의 정상화 + 1월 15일 흡수 리스크”다.** SRF 사용이 SOFR가 SRF 금리(4.25%)를 밑도는 상황에서 발생한 것은 금리 차익보다 연말 대차·담보·규제상 필요의 성격이 강하다. 다만 1/15에는 개인 Q4 추정세, 12월 원천세·급여세 월납분, 3/10/30년 국채 결제, TIPS 이자, TIPS 바이백 결제가 겹친다. 1/7 H.4.1에서 준비금이 얼마나 줄고 SRF 잔액이 남는지가 핵심이다. [IRS 1분기 세금 캘린더](https://www.irs.gov/businesses/small-businesses-self-employed/first-quarter-tax-calendar), [Treasury 경매 일정](https://home.treasury.gov/system/files/221/Tentative-Auction-Schedule.xml), [바이백 일정](https://home.treasury.gov/system/files/221/Tentative-Buyback-Schedule.xml).

## ① Fed·재무부·단기자금·시장전달 국면

**정책금리·도구.** [사실] 2026-12-09 FOMC는 목표 범위를 4.00~4.25%로 25bp 인상했고, 이사회는 IORB를 4.15%로 올렸다(12/10 발효). 같은 지시에서 SRF 금리는 4.25%, ON RRP 공모금리는 4.00%, ON RRP 거래상대방 한도는 1일 160bn으로 설정됐다. [구현 메모](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a1.htm). IORB 4.15%는 “목표 상단에서 기계적으로 도출”된 값이 아니라 **이사회가 투표로 정한 정책금리**다. 목표 상단 4.25%보다 10bp 낮은 것은 사실이지만, 그 관계를 계산식으로 고정하면 안 된다. [미식별] 제공 관측의 “derived from target upper bound” 표현은 이 점에서 부정확하다.

**정책 기조.** [사실] 12/30 공개된 12/8~9 FOMC 의사록은 물가가 높고 노동시장이 안정적이며 실질 GDP가 강하다고 평가했다. 거의 모든 참석자가 기준 전망에서 추가 인상이 적절할 것이라고 봤고, 시장 기대는 2027년 1~2분기 추가 인상을 반영했다. 의사록은 “연말 압력에 대비해 $10bn의 준비금 관리 매입(RMP)을 계획”했고, 준비금은 ample 범위의 중간으로 판단했다. [의사록](https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm). 이는 2027년 1월의 기본 방향이 **완화가 아니라 긴축 편향**임을 뜻한다. [추론] “유동성 완화” 시나리오는 Fed의 추가 인하가 아니라, 연말 기술적 압력 해소·TGA 예상 하회·RMP로 인한 단기 충격 완화로 정의하는 것이 맞다.

**금융환경.** [사실] 의사록은 중간기간 동안 주식이 하락하고(기술주 중심), 크레딧 스프레드가 확대됐으며, 달러가 20개월 고점 부근까지 절상됐다고 기록했다. 장기물 금리는 변동했지만 금융환경이 “긴축적”이라고 보지는 않았다. [의사록](https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm). [추론] 정책금리 인상 + 장중 금리 상승 + 강달러는 주식 밸류에이션에는 역풍이지만, 현금·MMF·단기국채에는 상대적 매력을 높인다. 유동성 리스크는 “돈이 없어서”보다 “운용자가 연말·세금·결제를 위해 현금과 담보를 확보하면서” 나타나는 성격이 강하다.

**단기자금 국면.** [사실] 12/30 SOFR는 4.20%, EFFR 4.14%로 안정적이었다. 12/31 ON RRP와 일일 레포는 급증했다. [추론] 연말 창구의 수요는 특정 거래상대방·담보·결제일의 문제일 수 있으므로, 이를 곧바로 시스템 전체의 유동성 부족으로 일반화할 수 없다. [미식별] 12/31 SOFR·EFFR·OBFR은 2027-01-04에 발표되므로, 12/31의 실제 광범위 압력은 아직 확인되지 않았다.

**시장전달.** [사실] 12/30 S&P 500은 7,331.44로 전일 7,393.40에서 -0.84%였고, 2년물 4.83%(-2bp), 10년물 5.06%(-1bp), 2s10s +23bp였다. 달러 광의지수는 12/24 125.3748로 전일 대비 -0.27%였으나 최신 공표가 12/24까지다. Bitcoin은 12/31 49,181.15달러로 전일 대비 -0.27%였다. [FRED S&P 500](https://fred.stlouisfed.org/series/SP500), [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), [FRED DGS2](https://fred.stlouisfed.org/series/DGS2), [H.10](https://www.federalreserve.gov/releases/h10/current/default.htm), [FRED CBBTCUSD](https://fred.stlouisfed.org/series/CBBTCUSD). [추론] 강달러·높은 실질금리·추가 인상 기대는 위험자산에 불리하지만, 크레딧 스프레드가 아직 좁고 주식 하락이 기술주에 집중된 점은 “유동성 위기”보다 “긴축·밸류에이션 조정”에 가깝다.

## ② 24시간 변화와 비교 가능성

**시간 기준.** 판단 시각은 2027-01-01 17:30 ET이고, 직전 24시간은 2026-12-31 17:30 ET~2027-01-01 17:30 ET다. 1/1이 신년 휴장일이므로 이 창 안에 공식 발표가 없는 것은 **발표 없음(no release)**이지 **자료 미접근**이 아니다. 아래의 “최신값”은 대부분 12/30 또는 12/31 발표이며, 24시간 창 밖이다. [사실] [H.4.1 발표일정](https://www.federalreserve.gov/releases/h41/default.htm), [DTS](https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance).

| 지표 | 최신값(관측일) | 비교값(전일/전주) | 변화 | 발표(ET) | 24시간 내 신규 | 비교 가능성 |
|---|---:|---:|---:|---|---|---|
| 연준 공급요인 합계(주간평균) | 6,807.081 (12/30 주) | 6,806.676 (12/23 주) | +0.405 | 12/31 16:30 | 아니오 | 주간평균. 총자산과 다름 |
| 연준 총자산(수요일) | 6,750.637 (12/30) | 6,758.063 (12/23) | -7.426 | 12/31 16:30 | 아니오 | 수요일 잔액 |
| 지급준비금(주간평균) | 2,962.022 (12/30 주) | 2,950.373 (12/23 주) | +11.649 | 12/31 16:30 | 아니오 | 주간평균 |
| 지급준비금(수요일) | 2,954.369 (12/30) | 3,006.153 (12/23) | -51.784 | 12/31 16:30 | 아니오 | 수요일 잔액 |
| TGA(DTS 마감) | 925.189 (12/30) | 913.945 (12/29) | +11.244 | 12/31 16:00 | 아니오 | DTS 일별 마감 |
| TGA(H.4.1 주간평균) | 899.430 (12/30 주) | 900.374 (12/23 주) | -0.944 | 12/31 16:30 | 아니오 | 주간평균 |
| SOFR | 4.20% (12/30) | 4.21% (12/29) | -1bp | 12/31 08:00 | 아니오 | 일별 |
| SOFR 거래량 | 3,247 (12/30) | 3,277 (12/29) | -30 | 12/31 08:00 | 아니오 | 일별 |
| EFFR | 4.14% (12/30) | 4.14% (12/29) | 0bp | 12/31 09:00 | 아니오 | 일별 |
| EFFR 거래량 | 100 (12/30) | 100 (12/29) | 0 | 12/31 09:00 | 아니오 | 일별 |
| ON RRP | 22.276 (12/31) | 0.600 (12/30) | +21.676 | 12/31 오후 | 아니오 | 일별 시설 사용액 |
| SRF/일일 레포 | 20.5 (12/31) | 0.0 (12/30) | +20.5 | 12/31 오후 | 아니오 | FRED 일일 집계, 운용 세부 미확인 |
| IORB | 4.15% (12/10 발효) | 4.15% | 0bp | 12/09 결정 | 아니오 | 정책금리 |

**수치 충돌·정의 차이.**

| 쟁점 | 양쪽 기준 | 판정 |
|---|---|---|
| `fed-assets` 6,807.081 | H.4.1 Table 1 “Total factors supplying reserve funds” 주간평균 6,807.081 vs Table 5 “Total Assets” 수요일 6,750.637 | 같은 표의 다른 항목. 6,807.081은 유동성 공급요인 합계(주간평균)이지 총자산이 아니다. [H.4.1](https://www.federalreserve.gov/releases/h41/current/), [FRED Table 1](https://fred.stlouisfed.org/release/tables?rid=20&eid=1193993), [FRED WALCL](https://fred.stlouisfed.org/series/WALCL) |
| `reserves-wed` 2,962.022 | 주간평균 2,962.022 vs 수요일 잔액 2,954.369 | 제공 관측의 ID와 달리 2,962.022는 주간평균(WRESBAL)이다. 수요일 잔액은 2,954.369다. [FRED WRESBAL](https://fred.stlouisfed.org/series/WRESBAL), [FRED WRBWFRBL](https://fred.stlouisfed.org/series/WRBWFRBL) |
| ON RRP 22.276 vs H.4.1 RRP 312.000 | ON RRP 시설 22.276(12/31) vs H.4.1 “Reverse repurchase agreements” 312.000(12/30 수요일) | 모집단이 다르다. H.4.1 RRP에는 외국 공식·국제계정(주간평균 316.938)이 포함되고, ON RRP는 “Others”(주간평균 0.796)에 가깝다. [FRED RRPONTSYD](https://fred.stlouisfed.org/series/RRPONTSYD), [H.4.1](https://www.federalreserve.gov/releases/h41/current/) |
| TGA 925.189 vs 899.430 | DTS 마감/H.4.1 수요일 925.189 vs H.4.1 주간평균 899.430 | 둘 다 공식. 일별·수요일 잔액과 주간평균을 구분해야 한다. [DTS API](https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/dts/operating_cash_balance?filter=record_date:gte:2026-12-24&sort=-record_date&page[size]=30) |
| SRF “missing” vs 20.5 | 제공 관측은 SRF 미확보, FRED 일일 레포는 12/31 20.5 | 뉴욕 연은 운용 결과 페이지/API 직접 접근은 실패(HTTP 400). FRED 집계는 확인했으나 SRF 고유의 금리·거래상대방·오전/오후 분할은 미확인. [FRED RPONTSYD](https://fred.stlouisfed.org/series/RPONTSYD), [뉴욕 연은 Repo Operations](https://www.newyorkfed.org/markets/desk-operations/repo) |
| `new-observation` vs “새 공표 없음” | 제공 관측은 신규 관측, 기존 계산은 새 공표 없음 | 두 기준이 다르다. 전자는 전회 대비 최신 관측, 후자는 직전 24시간 창. 발표 시각을 보면 12/30~31 발표이고 24시간 창에는 없다. [H.4.1 발표일정](https://www.federalreserve.gov/releases/h41/default.htm) |
| IORB “derived” | 목표 상단 4.25%에서 10bp 차감한 4.15% vs 이사회 투표로 4.15% 설정 | 공식은 이사회 결정이다. 계산 관계를 정책 규칙으로 오인하면 안 된다. [구현 메모](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a1.htm) |

**개정·신규·불변·시각 미상.** [사실] SOFR/EFFR 12/30 API 레코드의 `revisionIndicator`는 공란이다. H.4.1 12/30 주, DTS 12/30, CP 12/30은 해당 주/일의 첫 공표로 접근했고, 이번 접근에서 개정 플래그는 확인하지 못했다. [회계] “개정 플래그 없음”은 “향후 개정 없음”이 아니다. H.4.1·DTS·CP는 이후 개정될 수 있으므로 이 보고서는 “이번 접근 시점의 첫 공표/개정 표시 없음”으로만 기록한다. EFFR 4.14%와 IORB 4.15%는 불변, SOFR는 -1bp, ON RRP·SRF는 신규 증가다. [미식별] 12/31 SRF/일일 레포의 정확한 발표 시각은 제공 관측에 없어 “12/31 오후”로 표시했고, 12/31 SOFR·EFFR·DTS는 미공표다.

**비교 가능성.** [회계] 12/30 H.4.1과 12/31 ON RRP/SRF는 기준일이 다르다. H.4.1은 12/30 수요일 잔액이고, ON RRP/레포는 12/31 운영 결과다. 이 둘을 같은 날의 “준비금 대비 RRP”로 나누면 시점 불일치가 생긴다. 12/31 SRF·ON RRP는 2027-01-07 H.4.1(1/6 기준 주)의 주간평균에 포함되고, 1/6 수요일 잔액은 별도로 확인된다. [H.4.1](https://www.federalreserve.gov/releases/h41/current/), [뉴욕 연은 Repo Operations](https://www.newyorkfed.org/markets/desk-operations/repo).

## ③ Fed 공급요인·준비금, TGA, ON RRP, SOFR·EFFR, IORB·스프레드, SRF·MMF·레포·신용 팩트카드

### ③-1 Fed 공급요인과 준비금

[사실] H.4.1 12/30 주간평균 기준 공급요인 합계는 6,807.081bn(+0.405bn w/w), 총자산(수요일)은 6,750.637bn(-7.426bn w/w)이었다. Reserve Bank credit은 6,708.958bn(+0.396bn), 유가증권 6,478.984bn(-2.073bn), 국채 4,613.885bn(+3.557bn), MBS 1,862.752bn(-5.629bn), 대출 10.977bn(+1.827bn), 주신용 10.957bn(+1.828bn)이었다. 통화는 2,536.459bn(+6.990bn), 역레포 317.734bn(-7.140bn), TGA 899.430bn(-0.944bn), 기타 흡수요인 합계 3,845.059bn(-11.244bn), 준비금 2,962.022bn(+11.649bn)이었다. [H.4.1](https://www.federalreserve.gov/releases/h41/current/), [FRED Table 1](https://fred.stlouisfed.org/release/tables?rid=20&eid=1193993).

[회계] 주간평균 기준으로 공급요인 +0.405bn, 흡수요인 -11.244bn이면 준비금은 +11.649bn이다. 즉 이번 주 준비금 증가는 Fed의 대규모 자산매입 때문이 아니라 **흡수요인(특히 TGA·기타 예금·역레포)이 줄어든 데 기인**한다. 같은 주 수요일 잔액 기준으로는 준비금이 -51.784bn 줄었고, 총자산도 -7.426bn 줄었다. 주간평균과 수요일 잔액을 섞어 “준비금이 늘었다/줄었다”고 말하면 안 된다.

[추론] 준비금 2,962bn은 여전히 ample 범위로 보이며, 의사록도 준비금이 ample 범위의 중간이라고 평가했다. 다만 12/31 SRF 20.5bn과 ON RRP 22.276bn은 아직 12/30 H.4.1에 반영되지 않았고, 1/15 세금·쿠폰 결제가 다음 주간 준비금을 압박한다. Fed가 계획한 $10bn RMP는 규모가 크지 않지만, “준비금이 부족해지지 않게 하겠다”는 신호로 읽힌다. [의사록](https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm).

[미식별] 12/31 기준 주간 H.4.1은 2027-01-07에 나온다. 12/31 SRF·ON RRP의 주간 평균 잔액, 1/6 준비금, 1/6 TGA가 그때 확인된다.

### ③-2 재무부 TGA(DTS)

[사실] DTS 12/30 TGA는 개시 913.945bn, 입금 28.352bn, 출금 17.107bn, 마감 925.189bn이었다. 전일 마감 913.945bn 대비 +11.244bn이다. 12/29 마감 913.945bn, 12/28 947.561bn, 12/24 877.329bn이었다. [DTS API](https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/dts/operating_cash_balance?filter=record_date:gte:2026-12-24&sort=-record_date&page[size]=30). H.4.1 주간평균 TGA는 899.430bn, 12/30 수요일 TGA는 925.189bn으로 DTS 마감과 일치한다. [H.4.1](https://www.federalreserve.gov/releases/h41/current/).

[회계] DTS 구성값 913.945+28.352-17.107=925.190bn인데 마감은 925.189bn으로 1m 차이가 난다. 반올림·기타 조정으로 보이며, 0으로 채우지 않고 그대로 표시한다. 12/30 DTS 공공부채 거래는 총발행 635.968bn, 상환 632.812bn, 순 +3.156bn이었다. 이 중 시장성 순 +0.100bn(빌 -0.019, TIPS 인플레이션 증분 +0.119), 비시장성 순 +3.056bn(정부계정 시리즈 +2.916 등)이었다. [DTS 공공부채 API](https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/dts/public_debt_transactions?filter=record_date:gte:2026-12-24&sort=-record_date&page[size]=50).

[추론] TGA는 12/24 대비 +47.860bn으로 연말 재건이 진행됐지만, 12/28 947.561bn에서 12/29 913.945bn으로 크게 흔들렸다. 12/30의 TGA 증가(+11.244bn)가 공공부채 순발행(+3.156bn)만으로 설명되지 않는 것은 세수·지출·기타 현금흐름이 동시에 움직였기 때문이다. TGA 증가를 준비금 감소와 1:1로 연결하면 안 된다. [회계] DTS 공공부채는 발행/상환 기준의 장부이고, TGA는 현금 잔액이다. 두 기준을 섞지 않는다.

[미식별] 12/31 DTS는 2027-01-04에 발표 예정이다. 12/31 TGA·12/31 공공부채 거래는 아직 없다.

### ③-3 ON RRP

[사실] ON RRP는 12/31 22.276bn으로 12/30 0.600bn에서 +21.676bn 증가했다. 12/29 0.725bn, 12/28 0.850bn이었다. [FRED RRPONTSYD](https://fred.stlouisfed.org/series/RRPONTSYD). H.4.1 12/30 주간평균 역레포 총액은 317.734bn이고, 이 중 외국 공식·국제계정 316.938bn, 기타 0.796bn이다. 수요일 역레포 총액은 312.000bn이다. [H.4.1](https://www.federalreserve.gov/releases/h41/current/).

[회계] ON RRP 시설 사용액(22.276bn)과 H.4.1의 역레포 총액(312.000bn)은 모집단이 다르다. H.4.1 총액의 대부분은 외국 공식·국제계정이며, ON RRP는 “Others”에 가깝다. 따라서 “ON RRP가 22bn이니 역레포가 22bn”이라고 말하면 안 된다.

[추론] 12/31 ON RRP 급증은 연말 결산·담보·거래상대방 한도와 관련된 일시적 현금 예치로 보인다. 1/4 발표에서 0.6bn 수준으로 정상화되는지가 첫 확인점이다. ON RRP 공모금리 4.00%는 SOFR 4.20%보다 20bp 낮으므로, 금리만 보면 MMF가 ON RRP에 갈 이유는 크지 않다. 연말에는 금리 외 요인이 작용했을 가능성이 높다. [구현 메모](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a1.htm).

[미식별] 2027-01-01은 휴장일이어서 ON RRP 운영이 없다. 이를 “0”으로 채우지 않고, 운영 없음/자료 없음으로 구분한다. 12/31 ON RRP가 H.4.1에 반영되는 것은 1/7이다.

### ③-4 SOFR·EFFR·BGCR·TGCR·OBFR

[사실] 12/30 기준 SOFR 4.20%, 거래량 3,247bn, 1·25·75·99백분위는 4.15·4.18·4.26·4.29%였다. EFFR 4.14%, 거래량 100bn, 백분위는 4.11·4.13·4.15·4.20%였다. OBFR 4.14%, 거래량 179bn, 백분위 4.03·4.13·4.15·4.25%였다. BGCR 4.18%, 거래량 1,294bn, TGCR 4.18%, 거래량 1,272bn이었다. [SOFR API](https://markets.newyorkfed.org/api/rates/secured/sofr/last/1.json), [EFFR API](https://markets.newyorkfed.org/api/rates/unsecured/effr/last/1.json), [OBFR API](https://markets.newyorkfed.org/api/rates/unsecured/obfr/last/1.json), [BGCR API](https://markets.newyorkfed.org/api/rates/secured/bgcr/last/1.json), [TGCR API](https://markets.newyorkfed.org/api/rates/secured/tgcr/last/1.json).

[회계] SOFR-EFFR +6bp(전일 +7bp에서 1bp 축소), SOFR-IORB +5bp(전일 +6bp), EFFR-IORB -1bp, OBFR-EFFR 0bp, BGCR/TGCR-SOFR -2bp다. SOFR 99백분위 4.29%는 SRF 4.25%를 4bp 웃돌고, EFFR 99백분위 4.20%는 SRF를 밑돈다. [구현 메모](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a1.htm).

[추론] 중앙값 기준으로는 12/30 단기자금이 안정적이다. 다만 SOFR의 99백분위가 SRF 금리를 웃돌고 SOFR 거래량이 3,247bn으로 EFFR(100bn)보다 훨씬 크다는 점은, 담보·거래상대방별로 꼬리 수요가 있었을 가능성을 시사한다. 12/31 SOFR가 4.25%를 넘으면 “광범위 압력”으로, 4.20% 이하이면 “연말 기술적 수요”로 판단을 갱신한다.

[미식별] 12/31 SOFR·EFFR·OBFR은 1/4 08:00/09:00 ET에 발표된다. 12/31 BGCR/TGCR도 같은 날 이후 확인된다.

### ③-5 IORB와 스프레드

[사실] IORB는 4.15%로 12/10 발효됐다. 목표 범위 4.00~4.25%, SRF 4.25%, ON RRP 4.00%, 재할인창 주신용 4.25%다. [구현 메모](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a1.htm). 12/30 EFFR 4.14%는 IORB보다 1bp 낮고, SOFR 4.20%는 5bp 높다. EFFR은 목표 하단 4.00%보다 14bp, 상단 4.25%보다 11bp 높다.

[추론] EFFR-IORB -1bp는 연방기금시장이 IORB 바로 아래에서 거래됐음을 뜻한다. SOFR-IORB +5bp는 담보부 익일물이 무담보보다 높았음을 뜻한다. 이는 “준비금이 부족해서”라기보다, 연말 담보·결제 수요가 가격에 반영된 것으로 보인다. [미식별] IORB 4.15%는 정책금리이지 시장에서 “도출”된 값이 아니다.

### ③-6 SRF·MMF·레포·신용 팩트카드

| 항목 | 확인된 값 | 기준일/출처 | 판단·한계 |
|---|---|---|---|
| SRF/일일 레포 | 20.5bn(국채 20.0, MBS 0.5), 전일 0 | 12/31, [FRED Repo](https://fred.stlouisfed.org/release/tables?rid=379&eid=147907) | 제공 관측은 SRF “missing”. 뉴욕 연은 운용 결과 직접 접근 실패(HTTP 400). FRED 집계는 확인, 금리·거래상대방·오전/오후 분할은 미확인 |
| ON RRP | 22.276bn | 12/31, [FRED RRPONTSYD](https://fred.stlouisfed.org/series/RRPONTSYD) | 12/30 0.600bn 대비 +21.676bn. 연말 일시성 여부는 1/4 확인 |
| Repo 거래량 | SOFR 3,247bn, BGCR 1,294bn, TGCR 1,272bn | 12/30, 뉴욕 연은 | SOFR가 가장 넓은 담보부 시장. 거래량은 전일 대비 -30bn |
| MMF | Q3 2026 총 8,385.226bn, 11/30 소매 3,041.3bn | [FRED MMMFFAQ027S](https://fred.stlouisfed.org/series/MMMFFAQ027S), [WRMFNS](https://fred.stlouisfed.org/series/WRMFNS) | ICI 주간 총액은 HTTP 403으로 미확보. 총액은 분기·소매는 주간 |
| MMF·RP 버퍼 | ON RRP 22.276bn은 Q3 MMF 총액의 0.3% 미만 | [회계] | MMF→국채·레포→ON RRP의 한계 운용이 중요. 총액만으로 방향을 단정하지 않음 |
| 크레딧 스프레드 | HY OAS 3.56%(+5bp), IG OAS 0.96%(0bp) | 12/30, [FRED HY](https://fred.stlouisfed.org/series/BAMLH0A0HYM2), [FRED IG](https://fred.stlouisfed.org/series/BAMLC0A0CM) | 스프레드는 아직 좁은 편. 의사록은 중간기간 확대를 언급 |
| CP 잔액 | 계절조정 1,458.2bn(12/30) vs 1,452.5bn(12/23), +5.7bn; 비조정 1,357.2bn vs 1,392.7bn, -35.5bn | [Fed CP](https://www.federalreserve.gov/releases/cp/) | 계절조정·비조정 방향이 다름. 둘 다 공식 |
| CP 금리 | AA 비금융 1일 4.16%, A2/P2 1일 4.41% | 12/30, [Fed CP](https://www.federalreserve.gov/releases/cp/) | A2/P2-AA 1일 스프레드 +25bp |
| 재할인창 | 주신용 주간평균 10.957bn(+1.828 w/w), 대출 10.977bn | 12/30 주, [H.4.1](https://www.federalreserve.gov/releases/h41/current/) | 대출 사용은 늘었지만 규모는 크지 않음 |

[회계] MMF 총액 8,385.226bn(Q3)과 ON RRP 22.276bn(12/31)을 비교하면 ON RRP는 0.3% 미만이다. 그러나 이 비교는 시점·주체·운용 가능성을 무시한 것이다. MMF가 국채·레포·ON RRP 사이에서 어떻게 배분하는지는 주간 총액과 포트폴리오 데이터가 있어야 한다. [미식별] ICI 주간 총액이 없으므로 24시간 MMF 자금이동은 확인하지 못했다.

[추론] 연말 SRF 20.5bn은 SOFR 거래량 3,247bn의 0.6% 수준이다. 규모 자체는 작지만, SRF가 “백스톱”으로 작동했다는 점은 긍정적이다. 반대로 1/15 세금·쿠폰 결제로 준비금이 빠르게 줄면 SRF 사용이 다시 늘 수 있다. SRF는 금리 상한을 제공하지만, 담보·거래상대방 한도 등 운영상 제약이 있다. [SRF 운영 파라미터](https://www.newyorkfed.org/markets/opolicy/operating_policy_250528), [2025-12-10 변경](https://www.newyorkfed.org/markets/opolicy/operating_policy_251210).

## ④ 자금흐름 원장(총/순발행과 결제, 상대방·완충, 일대일 귀속 금지)

### ④-1 12/30 DTS 공공부채 거래

[사실] 12/30 DTS 공공부채 거래는 총발행 635.968bn, 상환 632.812bn, 순 +3.156bn이었다. 시장성 빌 순 -0.019bn, TIPS 인플레이션 증분 +0.119bn 등으로 시장성 순 +0.100bn, 비시장성 순 +3.056bn이었다. [DTS 공공부채 API](https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/dts/public_debt_transactions?filter=record_date:gte:2026-12-24&sort=-record_date&page[size]=50).

[회계] 총발행 635.968bn 중 대부분은 정부계정 시리즈(GAS) 발행 634.421bn과 상환 631.505bn이다. 이는 시장에서 현금을 조달하는 순발행이 아니라 정부 내 계정 간 장부 거래다. 시장성 순발행은 +0.100bn에 불과하다. “총발행 636bn”을 “시장 유동성 흡수 636bn”으로 읽으면 안 된다. 같은 날 TGA는 +11.244bn 늘었는데, 이는 공공부채 순 +3.156bn만으로 설명되지 않는다. 세수·지출·기타 현금흐름이 함께 움직였다.

### ④-2 최근 경매 결과(12/30~31)

[사실] 12/30 17주물 75bn, 12/31 4주물 90bn·8주물 95bn이 낙찰됐다. 17주물 낙찰률 4.430%, B/C 3.15; 4주물 4.180%, B/C 2.99; 8주물 4.290%, B/C 2.73이었다. 모두 2027-01-05 결제이며, 4주물은 2027-02-02, 8주물은 2027-03-02, 17주물은 2027-05-04 만기다. [TreasuryDirect 경매 결과 API](https://www.treasurydirect.gov/TA_WS/securities/auctioned?format=json).

| 경매 | 모집액 | 낙찰 할인율 | B/C | 결제 | 만기 | 1차딜러 | 간접 | 직접 | 비경쟁(내부) |
|---|---:|---:|---:|---|---|---:|---:|---:|---:|
| 4주물(12/31) | 90.0 | 4.180% | 2.99 | 1/5 | 2/2 | 28.4% | 60.9% | 2.5% | 8.3% |
| 8주물(12/31) | 95.0 | 4.290% | 2.73 | 1/5 | 3/2 | 29.0% | 62.1% | 5.5% | 3.4% |
| 17주물(12/30) | 75.0 | 4.430% | 3.15 | 1/5 | 5/4 | 40.8% | 51.5% | 5.2% | 2.6% |

[회계] 비율은 모집액 대비 낙찰액이다. SOMA 비경쟁 낙찰은 모집액 밖(4주물 7.793bn, 8주물 8.226bn, 17주물 6.494bn)이므로 위 비율에 포함하지 않았다. [TreasuryDirect 경매 결과 API](https://www.treasurydirect.gov/TA_WS/securities/auctioned?format=json).

[추론] 4주물·8주물·17주물 모두 B/C 2.7~3.2, 간접 비중 51~62%로 수요는 무난했다. 다만 when-issued 대비 꼬리(tail)는 계산하지 않았으므로 “강한 수요”라고 과도하게 단정하지 않는다. 1차딜러 비중이 17주물에서 40.8%로 높았던 점은 부담을 일부 시사하지만, 17주물은 모집액이 75bn으로 상대적으로 작다.

### ④-3 1월 5일·7일 결제와 1월 11~15일 파이프라인

[사실] 12/30~31 경매분 4주·8주·17주물은 1/5에 총 260bn 결제된다. 12/31 공고된 13주물 98bn, 26주물 85bn(1/4 경매)과 6주물 95bn(1/5 경매)은 1/7에 총 278bn 결제된다. [TreasuryDirect 공고 API](https://www.treasurydirect.gov/TA_WS/securities/announced?format=json), [경매 일정](https://home.treasury.gov/system/files/221/Tentative-Auction-Schedule.xml).

[사실] 1/7에는 3년·10년·30년물 공고가 예정되어 있고, 1/11~13에 각각 경매·1/15 결제가 예정되어 있다. 1/11 13주·26주물, 1/12 10년물·6주물, 1/13 30년물, 1/14 4주·8주물이 예정되어 있다. 1/14에는 1/19~21 경매분(6주·13주·26주·52주·20년·10년 TIPS) 공고가 예정되어 있다. [경매 일정](https://home.treasury.gov/system/files/221/Tentative-Auction-Schedule.xml).

[사실] 재무부는 1/6 20~30년물 최대 6bn, 1/7 2~3년물 최대 4bn, 1/12 10~20년물 최대 6bn, 1/14 10~30년 TIPS 최대 0.5bn의 유동성지원 바이백을 예정하고 있다. [바이백 일정](https://home.treasury.gov/system/files/221/Tentative-Buyback-Schedule.xml), [바이백 안내](https://www.treasurydirect.gov/auctions/buy-backs/).

[회계] 1/5 260bn, 1/7 278bn은 **총결제액**이지 순신규 현금이 아니다. 같은 날 만기물이 있어 롤오버 성격이 강하다. 1/12·1/14·1/15의 결제 규모는 1/5·1/7 공고 후확정되므로 현재는 금액 미공표다. 바이백은 최대 지급액이며 실제 낙찰액은 미공표다. [미식별] 1/12·1/14 빌 결제, 1/15 쿠폰 결제, 1/15 세수 규모는 아직 모른다.

### ④-4 완충·상대방·귀속 금지

[사실] 12/30 기준 TGA 925.189bn, ON RRP 0.600bn, SRF/레포 0, 준비금(주간평균) 2,962.022bn, 준비금(수요일) 2,954.369bn이다. 12/31 ON RRP 22.276bn, SRF/레포 20.5bn이다. [DTS](https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance), [H.4.1](https://www.federalreserve.gov/releases/h41/current/), [FRED RRPONTSYD](https://fred.stlouisfed.org/series/RRPONTSYD).

[추론] 완충은 “TGA + ON RRP + SRF + 준비금”이지만, 이들을 단순 합산해 “유동성 여력”이라고 부르면 안 된다. TGA는 재무부의 현금, ON RRP는 MMF 등의 예치, SRF는 담보부 대출, 준비금은 은행의 Fed 예치다. 각각의 법적·운용상 제약이 다르다. 또한 12/31 SRF 20.5bn과 ON RRP 22.276bn은 12/30 H.4.1에 없으므로, 12/30과 12/31을 섞어 “순유동성”을 계산하지 않는다.

[추론] 경매 상대방은 1차딜러·간접·직접·비경쟁으로 나뉘지만, 간접 비중에 MMF·외국 공식·연기금·보험 등이 섞여 있다. 특정 MMF가 특정 국채를 얼마나 샀는지는 공개 경매 집계로 알 수 없다. “TGA 증가 → MMF 국채 매수”처럼 1:1로 귀속하지 않는다. [미식별] 거래상대방별·상품별 매칭 데이터는 미확보.

## ⑤ 2027-01-03~01-16 향후 14일 세금·지급·경매·결제·만기·이자·Fed·재무부 일정

[사실] 날짜는 미국 동부시간(ET) 기준이며, KST는 ET+14시간이다. 아래 일정은 공식 캘린더·경매 공고·바이백 일정에서 확인한 예정치다. 금액이 “미공표”인 항목은 1/5 또는 1/7 공고 후 확정된다. [경매 일정](https://home.treasury.gov/system/files/221/Tentative-Auction-Schedule.xml), [바이백 일정](https://home.treasury.gov/system/files/221/Tentative-Buyback-Schedule.xml), [IRS 캘린더](https://www.irs.gov/businesses/small-businesses-self-employed/first-quarter-tax-calendar).

| 날짜(ET) | 일정 | 규모·방향 | 불확실성·확인점 |
|---|---|---|---|
| 1/3(일) | 미 발표·휴장 | — | — |
| 1/4(월) | 2027 첫 영업일. 13주 98bn·26주 85bn 경매(1/7 결제). 12/31 DTS, 12/31 SOFR·EFFR 발표. H.15. | 13주+26주=183bn 총발행. 12/31 SOFR가 연말 압력의 첫 확인. | 12/31 DTS·SOFR·EFFR는 1/4 08:00~16:00 ET에 순차 발표. [SOFR](https://www.newyorkfed.org/markets/reference-rates/sofr) |
| 1/5(화) | 6주 95bn 경매(1/7 결제). 1/6 17주·1/7 4주·8주 공고. 12/30~31 경매분 4주 90bn+8주 95bn+17주 75bn=260bn 결제. | 260bn 총결제(대부분 롤오버). 1/6~7 공고금액 미공표. | 1/5 DTS에 1/4 TGA. 1/6~7 경매 금액은 1/5 공고 후 확정. |
| 1/6(수) | 17주 경매(1/5 공고). 20~30년물 바이백 최대 6bn(1/5 공고, 1/7 결제). | 경매 금액 미공표. 바이백은 최대 6bn. | 바이백 실제 낙찰액 미공표. [바이백 일정](https://home.treasury.gov/system/files/221/Tentative-Buyback-Schedule.xml) |
| 1/7(목) | H.4.1(1/6 기준) 16:30. 4주·8주 경매. 13주·26주·6주, 3년·10년·30년 공고. 2~3년물 바이백 최대 4bn(1/6 공고, 1/8 결제). 13주 98bn+26주 85bn+6주 95bn=278bn 결제. | 278bn 총결제. H.4.1 주간평균에 12/31 SRF·ON RRP 포함. 3/10/30 규모는 1/7 공고. | **가장 중요한 확인점.** 1/6 준비금·TGA, SRF 잔액, 3/10/30 공고. [H.4.1](https://www.federalreserve.gov/releases/h41/current/) |
| 1/8(금) | H.8 주간(예정). 2~3년물 바이백 결제. | 4bn 최대. | H.8 발표 시각·휴일 조정 확인. [H.8 일정](https://www.federalreserve.gov/releases/h8/default.htm) |
| 1/11(월) | 13주·26주 경매, 3년물 경매(1/7 공고, 1/15 결제). 1/12 10~20년물 바이백 공고. | 금액 미공표. 3년물은 1/15 결제. | 1/7 공고 후 확정. |
| 1/12(화) | 10년물 경매, 6주 경매(1/7 공고). 1/13 17주, 1/14 4주·8주 공고. 10~20년물 바이백 최대 6bn(1/11 공고, 1/13 결제). 1/6~7 경매분 4주·8주·17주 결제(금액 1/5 공고). | 빌 결제 규모 미공표. 10년물·6주 경매. | 1/12 DTS에 1/11 TGA. 1/5 공고 금액 확인. |
| 1/13(수) | 30년물 경매(1/7 공고, 1/15 결제). 17주 경매(1/12 공고, 1/19 결제). 10~30년 TIPS 바이백 공고(1/14 운영, 최대 0.5bn). | 30년물은 1/15 결제. 17주는 1/19 결제. | 1/7 공고·1/12 공고 후 확정. |
| 1/14(목) | H.4.1(1/13 기준) 16:30. 4주·8주 경매(1/12 공고, 1/19 결제). 1/19~21 경매분 공고. 13주·26주·6주 결제(1/11~12 경매분, 금액 1/7 공고). 10~30년 TIPS 바이백 최대 0.5bn(1/13 공고, 1/15 결제). | 빌 결제 규모 미공표. H.4.1에 1/13 준비금. | 1/7 공고 금액 확인. 1/15 세금·쿠폰 직전 마지막 H.4.1. |
| 1/15(금) | **개인 2026 Q4 추정세 납부일**, 농어업인 2026 추정세, 12월 원천세·급여세 월납분, 비급여 원천세 월납분. 3년·10년·30년물 결제(1/7 공고). TIPS 반기 이자. TIPS 바이백 결제. 1/14 DTS. | 세수 규모 미공표. 3/10/30 결제 규모 1/7 공고. TGA 유입·준비금 흡수 방향. | **최대 흡수일.** 세수·쿠폰·바이백이 겹침. 1/15 세금·결제는 1/19 DTS에 반영. [IRS](https://www.irs.gov/businesses/small-businesses-self-employed/first-quarter-tax-calendar), [TIPS](https://www.treasurydirect.gov/marketable-securities/tips/) |
| 1/16(토) | 14일 창 종료. 미 발표. | — | 1/18 MLK 휴장, 1/19 다음 영업일. 1/20 20년물·1/21 10년 TIPS 경매는 창 밖. |

**세금·정부지급.** [사실] IRS 1분기 캘린더는 1/15에 개인 2026년 최종 추정세(Form 1040-ES), 농어업인 2026년 추정세, 12월 사회보장·메디케어·원천세 월납분, 비급여 원천세 월납분, 급여세 semiweekly 납부 일정을 배치한다. [IRS 1분기 캘린더](https://www.irs.gov/businesses/small-businesses-self-employed/first-quarter-tax-calendar). [미식별] 세수 규모는 DTS 전에는 알 수 없다. Social Security 수혜 지급 일정은 공식 SSA 페이지가 HTTP 403/503으로 접근 실패해 1월 지급일·금액을 확인하지 못했다. Treasury 이자 지급은 TIPS가 6개월마다 이자를 지급하는 구조이고, 1/15은 TIPS 이자 지급일이다. [TreasuryDirect TIPS](https://www.treasurydirect.gov/marketable-securities/tips/). 일반 국채 쿠폰의 개별 지급일·금액은 공식 만기·이자 목록에서 추가 확인이 필요하다.

**Fed 발표.** [사실] H.4.1은 1/7, 1/14 16:30 ET. H.15는 영업일마다. H.8은 1/8, 1/15 금요일 16:15 ET 예정이다. [H.4.1 일정](https://www.federalreserve.gov/releases/h41/default.htm), [H.8 일정](https://www.federalreserve.gov/releases/h8/default.htm). FOMC 회의는 1/26~27로 창 밖이다. 2027년 FOMC 일정은 1/26~27, 3/16~17, 4/27~28, 6/8~9, 7/27~28, 9/14~15, 10/26~27, 11/16~17이다. [FOMC 캘린더](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm). [미식별] 2027년 Beige Book 일정은 공식 페이지에 아직 게시되지 않았고, 2026년 마지막 발표는 11/25이었다. [Beige Book](https://www.federalreserve.gov/monetarypolicy/publications/beige-book-default.htm). 12월 MTS는 아직 발표되지 않았고 최신 실제는 11월이다. [MTS](https://fiscal.treasury.gov/accounting/monthly-treasury-statement/).

**재무부 공지·결제.** [사실] 1/5·1/7·1/12·1/14에 빌·쿠폰 경매 공고가 예정되어 있고, 1/5·1/6·1/11·1/13에 바이백 공고가 예정되어 있다. [경매 일정](https://home.treasury.gov/system/files/221/Tentative-Auction-Schedule.xml), [바이백 일정](https://home.treasury.gov/system/files/221/Tentative-Buyback-Schedule.xml). [미식별] 12월 MTS 발표일, 1/15 세수, 1/12·1/14 빌 결제, 3/10/30 규모는 1/5·1/7 공고 후 확정된다.

**기말·분기말.** [사실] 12/31은 연말·분기말이고 1/1은 신년 휴장, 1/18은 MLK 휴장이다. [추론] 12/31 ON RRP·SRF 급증은 연말 결산·규제·담보 수요의 기술적 성격이 섞였을 가능성이 크다. 1/15는 연초 첫 대형 세금·결제일이다. 1/31 월말은 창 밖이다.

## ⑥ 미국 주식·국채·달러·금·BTC의 기본·완화·흡수 시나리오

**정의.** “기본”은 연말 기술적 압력이 정상화되고 1월 15일 흡수 리스크가 관리 가능한 경우, “완화”는 연말 압력 해소와 TGA·세수 예상 하회로 단기 유동성이 개선되는 경우, “흡수”는 1/15 세금·쿠폰 결제·빌 공급이 겹쳐 준비금과 RP 버퍼가 빠르게 소진되는 경우다. 확률 수치는 제시하지 않는다.

### 기본 시나리오 — “연말 기술적 압력 정상화 + 1월 15일 관리 가능한 흡수”

- **[추론] 미국 주식.** S&P 500 7,331.44(12/30)는 기술주 밸류에이션 부담과 높은 금리를 반영해 박스·하방 압력이 우세하다. 다만 12/30 하락이 -0.84%에 그쳤고 크레딧 스프레드가 좁은 점은 급격한 신용경색이 아님을 시사한다. 1/7 H.4.1과 1/15 결제를 통과하면 기술주 외 업종으로 순환이 이어질 수 있다. **확인 조건:** 12/31 SOFR 4.20% 이하, 1/7 H.4.1 준비금이 2.9조 달러대 중반 이상, 10년물 5.0~5.1% 박스. **반대 경로:** 12/31 SOFR 4.25% 상회·SRF 재사용 시 위험자산 압력이 커진다.
- **[추론] 국채.** 2년 4.83%, 10년 5.06%, 2s10s +23bp. 추가 인상 기대와 1/11~13 3/10/30 공급 부담으로 단기물은 상방, 장기물은 제한적 상승이 기본이다. 연준이 추가 인상을 시사하고 있으므로 “금리 하락 랠리”보다 “높은 수준의 등락”이 기본이다. **확인 조건:** 1/7 3/10/30 공고에 대한 when-issued 반응, 1/11~13 경매 B/C·간접 비중, 1/15 TGA. **반대 경로:** 1/15 세수 부진으로 TGA가 예상보다 덜 늘면 장기물이 안정될 수 있다.
- **[추론] 달러.** 광의달러지수 125.3748(12/24)은 20개월 고점 부근이다. 추가 인상·미국 성장 우위·안전자산 수요로 기본은 강세 유지다. **확인 조건:** 1/4 H.10에서 12/31 달러지수, 1/7 FOMC 관련 발언, 2년물. **반대 경로:** 12/31 SOFR 안정·TGA 예상 하회로 인상 기대가 후퇴하면 달러가 조정받을 수 있다. [H.10](https://www.federalreserve.gov/releases/h10/current/default.htm).
- **[추론] 금.** 금 현물 가격 수준은 LBMA/CME 접근 실패와 WGC 페이지의 가격 미렌더링으로 **미확인**이다. 기본적으로 강달러·실질금리 상승은 상방을 제한하지만, 중앙은행 매수·지정학·인플레이션 헤지 수요는 하방을 지지한다. **확인 조건:** 10년 실질금리, 달러, ETF/중앙은행 매수 데이터. **반대 경로:** 달러 약세·실질금리 하락 시 상방 압력이 커진다. [WGC](https://www.gold.org/goldhub/data/gold-prices).
- **[추론] BTC.** 49,181.15달러(12/31, 5pm PST)로 고베타 유동성 자산이다. 기본은 연말 압력 소화 후 박스·약세다. **확인 조건:** 12/31 SOFR, 1/4~7 달러·주식, ETF/거래소 유동성. **반대 경로:** 유동성 완화·달러 약세 시 반등. [FRED CBBTCUSD](https://fred.stlouisfed.org/series/CBBTCUSD).

### 완화 시나리오 — “연말 압력 해소·TGA 예상 하회·RMP”

- **[추론] 미국 주식.** 12/31 SOFR가 4.20% 이하로 안정되고 1/7 H.4.1의 1/6 수요일 잔액과 주간평균이 정상이면, 위험자산 반등이 가능하다. 다만 Fed가 추가 인상을 시사하고 있어 “추세 전환”보다 “기술적 반등”으로 본다. **확인 조건:** 12/31 SOFR·EFFR stable, 1/7 H.4.1 reserves stable, 1/15 TGA 예상 하회. **반대 경로:** 1/15 세수·쿠폰 결제가 예상보다 크면 완화 시나리오는 철회한다.
- **[추론] 국채.** 단기물은 인상 기대 후퇴로 하락, 장기물은 TGA 부담 완화로 안정될 수 있다. 다만 인플레이션 3%대·재정 공급이 크므로 불 스티프닝보다 제한적 랠리로 본다. **확인 조건:** 2년물 4.80% 하회, 10년물 5.00% 하회, 1/15 TGA. **반대 경로:** 1/7 3/10/30 공급이 예상보다 크면 장기물 약세.
- **[추론] 달러.** 인상 기대 후퇴·유동성 개선으로 약세 압력. **확인 조건:** 1/4 H.10, 2년물, 유로·엔. **반대 경로:** 유동성 완화가 미국 예외주의를 강화하면 달러가 재강세.
- **[추론] 금.** 달러 약세·실질금리 하락 시 상방. 중앙은행 수요가 완충. **확인 조건:** 10년 실질금리, 달러. **반대 경로:** 달러 재강세.
- **[추론] BTC.** 유동성 개선·달러 약세 시 반등. **확인 조건:** SOFR·달러·주식. **반대 경로:** 1/15 흡수로 유동성이 재긴축.

### 흡수 시나리오 — “1/15 세금·쿠폰 결제·빌 공급이 겹침”

- **[추론] 미국 주식.** 1/15 TGA 유입과 3/10/30 결제가 준비금을 끌어내리고 SOFR-EFFR가 확대되면, 고밸류·고베타 자산이 먼저 압박을 받는다. 기본보다 하방이 커진다. **확인 조건:** 1/7 H.4.1 준비금 감소, 1/15 DTS TGA 급증, 1/15 이후 SOFR-EFFR +6bp 초과. **반대 경로:** 세수는 강하지만 RMP·역외 수요로 준비금이 버티면 흡수 시나리오 약화.
- **[추론] 국채.** 단기물은 인상 기대, 장기물은 공급·재정 프리미엄으로 약세. 커브 스티프닝 가능. **확인 조건:** 3/10/30 경매 B/C·간접 비중, 10년물 5.1% 상회. **반대 경로:** 세수 강세로 TGA가 예상보다 덜 늘면 장기물 안정.
- **[추론] 달러.** 글로벌 달러 유동성 흡수·안전자산 수요로 강세. **확인 조건:** 1/4 H.10, 2년물, 1/15 이후 자금시장. **반대 경로:** 미국 세수 호조로 재정 우려가 줄면 달러 약세.
- **[추론] 금.** 유동성 경색 우려로 안전자산 수요가 늘 수 있지만, 달러 강세·실질금리 상승이 상쇄. 방향은 혼재. **확인 조건:** 10년 실질금리, 달러. **반대 경로:** 달러 약세·실질금리 하락.
- **[추론] BTC.** 유동성 흡수에 가장 민감하게 하락. **확인 조건:** SOFR-EFFR, 달러, 주식. **반대 경로:** 달러 약세·유동성 완화.

**유효기간.** 이 시나리오는 2027-01-04 08:00 ET(12/31 SOFR)부터 2027-01-16까지 유효하다. 1/7 H.4.1, 1/15 세금·결제, 1/19 DTS가 나오면 재평가한다. **철회 조건.** 12/31 SOFR가 4.20% 이하이고 EFFR가 4.14% 이하이며, 1/7 H.4.1의 1/6 수요일 잔액과 주간평균에서 SRF·ON RRP가 정상화되고 준비금이 2.9조 달러대 중반 이상이면 “광범위 흡수” 시나리오는 철회한다. 반대로 12/31 SOFR가 4.25%를 웃돌고 SRF 사용이 지속되며 1/15 TGA가 1조 달러를 넘고 준비금이 2.9조 달러를 밑돌면 흡수 시나리오를 강화한다. 수치는 관찰 기준이며 공식 목표치가 아니다.

## ⑦ 반증과 행동 보류 조건

**[추론] 반증 가능한 명제.**

1. “연말 SRF·ON RRP 급증은 광범위 자금경색이다.” → 12/31 SOFR가 4.20% 이하이고 EFFR가 4.14% 이하이면 반증된다. 12/31 데이터는 1/4에 나온다.
2. “준비금이 빠르게 고갈되고 있다.” → 1/7 H.4.1에서 1/6 준비금이 2.9조 달러대 중반 이상이고 1/6 수요일 레포 자산이 12/31 20.5bn보다 크게 줄면 반증된다.
3. “TGA 증가가 준비금 감소와 1:1이다.” → 12/30 TGA +11.244bn 대비 공공부채 순 +3.156bn, 준비금 주간평균 +11.649bn은 1:1이 아님을 보여준다. 1/15에도 TGA·준비금·RP·통화·외국공식 예금을 함께 봐야 한다.
4. “1월 국채 공급이 수요를 압도한다.” → 1/11~13 3/10/30 경매의 B/C·간접 비중이 최근 4주·8주·17주(2.7~3.2, 51~62%)와 비슷하거나 강하면 반증된다. 반대로 B/C 급락·간접 비중 하락·꼬리 확대면 강화된다.
5. “연준은 곧 완화로 전환한다.” → 12/30 의사록은 거의 모든 참석자가 추가 인상을 보고 시장도 1~2분기 추가 인상을 반영했다. 1/26~27 FOMC가 인상 기조를 유지하면 반증된다.
6. “달러 강세는 일시적이다.” → 1/4 H.10과 2년물이 강세를 유지하고 1/15 흡수 시나리오가 현실화되면 반증된다.

**[추론] 행동 보류 조건.**

- 1/4 12/31 SOFR·EFFR와 1/7 H.4.1 전에는 연말 SRF·ON RRP만으로 방향성 베팅을 하지 않는다.
- SRF “missing”을 0으로, MMF 주간 총액 미확보를 0으로, 1/15 세수 미공표를 0으로 채우지 않는다.
- TGA·준비금·RP·경매 결제·세수를 1:1로 귀속하지 않는다.
- 1/15 세금·쿠폰 결제 전에는 “흡수 시나리오”를 확정하지 않고, 1/7 H.4.1과 1/15 DTS를 확인한 뒤 조정한다.
- 금 현물 가격 수준이 미확인이므로 금 가격 타깃을 제시하지 않는다.
- 1/26~27 FOMC 전에는 정책금리 경로를 확정하지 않는다.

## ⑧ 출처 범위·신선도·미확인

### ⑧-1 공식 원문 확인 범위

- **Fed:** H.4.1 12/31 발표(12/30 주), 구현 메모 12/9, FOMC 의사록 12/30, FOMC 2027 캘린더, H.8·H.10·H.6·CP 발표. H.4.1 원문 페이지는 일부가 잘려 FRED의 H.4.1 Table 1·5로 수치를 교차 확인했다. [H.4.1](https://www.federalreserve.gov/releases/h41/current/), [구현 메모](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a1.htm), [의사록](https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm), [FOMC 캘린더](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm), [H.8](https://www.federalreserve.gov/releases/h8/default.htm), [H.10](https://www.federalreserve.gov/releases/h10/current/default.htm), [H.6](https://www.federalreserve.gov/releases/h6/current/default.htm), [CP](https://www.federalreserve.gov/releases/cp/).
- **뉴욕 연은:** SOFR·EFFR·OBFR·BGCR·TGCR API, Repo/Reverse Repo 운영 페이지, SRF 운영 파라미터, ON RRP·일일 레포 FRED 시리즈. [SOFR](https://www.newyorkfed.org/markets/reference-rates/sofr), [EFFR](https://www.newyorkfed.org/markets/reference-rates/effr), [Repo Operations](https://www.newyorkfed.org/markets/desk-operations/repo), [Reverse Repo](https://www.newyorkfed.org/markets/desk-operations/reverse-repo), [SRF 파라미터](https://www.newyorkfed.org/markets/opolicy/operating_policy_250528).
- **재무부:** DTS operating cash balance·public debt transactions API, Tentative Auction Schedule, TreasuryDirect auctioned/announced API, Buyback Schedule, TIPS·Notes·Bonds·Bills 안내. [DTS](https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance), [경매 일정](https://home.treasury.gov/system/files/221/Tentative-Auction-Schedule.xml), [경매 결과 API](https://www.treasurydirect.gov/TA_WS/securities/auctioned?format=json), [공고 API](https://www.treasurydirect.gov/TA_WS/securities/announced?format=json), [바이백](https://home.treasury.gov/system/files/221/Tentative-Buyback-Schedule.xml), [TIPS](https://www.treasurydirect.gov/marketable-securities/tips/).
- **IRS:** 1분기 세금 캘린더에서 1/15 일정 확인. [IRS](https://www.irs.gov/businesses/small-businesses-self-employed/first-quarter-tax-calendar).
- **시장 데이터:** S&P 500·2년·10년·달러·BTC는 FRED/연준 H.10. 금은 WGC/LBMA/CME 접근 제한. [FRED S&P 500](https://fred.stlouisfed.org/series/SP500), [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), [FRED DGS2](https://fred.stlouisfed.org/series/DGS2), [H.10](https://www.federalreserve.gov/releases/h10/current/default.htm), [FRED CBBTCUSD](https://fred.stlouisfed.org/series/CBBTCUSD).

### ⑧-2 신선도

- **가장 신선한 데이터:** 12/31 ON RRP 22.276, SRF/일일 레포 20.5, BTC 49,181.15. 12/30 TGA 925.189, H.4.1 12/30 주, SOFR/EFFR/OBFR/BGCR/TGCR 12/30, CP 12/30, HY/IG OAS 12/30.
- **지연 데이터:** S&P 500 최신 12/30(12/31 종가는 FRED에 아직 없음), 2년·10년 최신 12/30(H.15 12/31은 1/4 발표 예정), 달러 광의지수 최신 12/24(H.10 12/31은 1/4 예정), MMF 총액 Q3 2026·소매 11/30, MTS 최신 11월.
- **아직 발표되지 않은 데이터:** 12/31 SOFR·EFFR·OBFR(1/4), 12/31 DTS(1/4), 1/6 기준 H.4.1(1/7), 1/13 기준 H.4.1(1/14), 1/5·1/7 경매 공고, 1/15 세수, 1/15 결제 규모, 1/7 3/10/30 공고.

### ⑧-3 미확인·접근 실패

- **SRF 운용 세부:** 제공 관측은 “missing”. 뉴욕 연은 Markets API의 repo/reverse repo 상세 엔드포인트는 HTTP 400을 반환했고, Repo Operations 페이지의 운영 결과 표는 렌더링되지 않았다. FRED 일일 레포 집계 20.5bn(국채 20.0, MBS 0.5)은 확인했지만, 이는 SRF 고유의 금리·거래상대방·오전/오후 분할을 확정하지 못한다. [Repo Operations](https://www.newyorkfed.org/markets/desk-operations/repo), [FRED Repurchase Agreements](https://fred.stlouisfed.org/release/tables?rid=379&eid=147907).
- **MMF 주간 총액:** ICI MMF 페이지 HTTP 403. Q3 Z.1 총액 8,385.226bn, 11/30 소매 3,041.3bn만 확인. [ICI](https://www.ici.org/research/stats/mmf), [FRED MMMFFAQ027S](https://fred.stlouisfed.org/series/MMMFFAQ027S), [FRED WRMFNS](https://fred.stlouisfed.org/series/WRMFNS).
- **금 현물:** LBMA JSON HTTP 403, CME 금 선물 결제 페이지 HTTP/2 오류. WGC 페이지는 “Data as of 31 December 2026”라고 표시하지만 가격 숫자를 렌더링하지 않았다. 금 가격 수준은 미확인. [LBMA](https://prices.lbma.org.uk/json/gold_pm.json), [WGC](https://www.gold.org/goldhub/data/gold-prices).
- **Social Security:** SSA 지급 일정 페이지·PDF·수혜 지급 페이지가 HTTP 403/503. 1월 지급일·금액 미확인. [SSA](https://www.ssa.gov/payments/schedule.html).
- **MTS·현금순발행:** 재무부 MTS 현재 호는 FiscalData로 이전되었고, 12월 MTS는 미발표. TreasuryDirect “Calculated New Cash/Pay Down” 표는 접근 시 비어 있었다. [MTS](https://fiscal.treasury.gov/accounting/monthly-treasury-statement/), [Cash Pay Down](https://www.treasurydirect.gov/auctions/auction-announcements/cash-pay-down/).
- **Beige Book 2027:** 공식 페이지에는 2026년 일정만 있고 2027년 일정은 게시되지 않았다. [Beige Book](https://www.federalreserve.gov/monetarypolicy/publications/beige-book-default.htm).
- **기타:** 12/31 S&P 500 종가와 H.10 달러지수, 12/31 DTS, 12/31 SOFR·EFFR, 1/15 세수·결제 규모, 1/11~15 경매 금액은 이 보고서의 확인 범위에서 아직 확인되지 않았다. 2027년 1월 FOMC는 1/26~27로 창 밖이고, 2027년 Beige Book 일정은 미게시다.

### ⑧-4 독자 해석 시 주의

- **“새 관측”과 “새 발표”를 구분한다.** 12/30~31 데이터는 이번 호의 최신 관측이지만, 24시간 창의 새 발표는 아니다.
- **주간평균과 수요일 잔액을 구분한다.** Fed H.4.1의 주간평균과 수요일 잔액은 같은 주에도 크게 다르다. 준비금은 주간평균 +11.649bn, 수요일 -51.784bn이다.
- **총발행과 순발행을 구분한다.** 12/30 DTS 총발행 635.968bn은 대부분 정부계정 내부 거래이고, 시장성 순발행은 +0.100bn이다. 1/5·1/7의 260bn·278bn은 총결제액이다.
- **RP 총액과 ON RRP를 구분한다.** H.4.1 역레포 총액 312.000bn에는 외국공식이 포함된다. ON RRP 22.276bn은 시설 사용액이다.
- **가격 수준과 유동성 방향을 구분한다.** 금 가격은 미확인이고, 주식·국채·달러·BTC의 최신 가격도 12/30~31 기준이다. 1/2 현재 가격이 아니다.
- **정책금리와 시장금리를 구분한다.** IORB 4.15%는 이사회가 정한 정책금리이고, SOFR·EFFR는 시장 거래에서 나온 금리다. IORB를 목표 상단에서 기계적으로 도출하지 않는다.

**요약 한 줄:** 12/31 연말 창구의 ON RRP·SRF 급증은 기술적 수요로 보이지만, 12/31 SOFR와 1/7 H.4.1 전에는 광범위 자금경색으로 단정할 수 없다. 기본은 “준비금 충분·점진적 흡수”이고, 진짜 시험은 1/15 세금·3/10/30 결제다. [SRF·ON RRP](https://fred.stlouisfed.org/series/RRPONTSYD), [H.4.1](https://www.federalreserve.gov/releases/h41/current/), [경매 일정](https://home.treasury.gov/system/files/221/Tentative-Auction-Schedule.xml).
