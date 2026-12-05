---
layout: ai-intel
title: "AI Daily Intel — 2026-12-05"
date: 2026-12-05 06:00:00 +0900
categories: [ai-daily-intel]
tags: [AI, 인공지능, 개발자, 투자, 모델, 인프라]
permalink: /ai-intel/2026-12-05/
description: "검증 가능한 출처를 바탕으로 AI 산업·모델·인프라 신호를 정리한 일일 인텔리전스"
---

> **공개 자료 안내:** 공개적으로 확인 가능한 출처를 바탕으로 사실·주장·추론·미확인을 구분한 정보 자료입니다. 기본 판단은 관망이며, 투자 권유나 수익 보장이 아닙니다.

- **보고서 날짜:** 2026-12-05  
- **기준 시각:** 2026-12-05T06:00:00+09:00  
- **수집 구간:** [2026-12-04T06:00:00+09:00, 2026-12-05T06:00:00+09:00) Asia/Seoul  
- **조사 범위:** 10/10 종료  
- **수록 사건 수:** 28

## 1 오늘의 AI 한 문장

로컬 추론과 개발 도구의 선택지는 늘었지만, 모델 성능이 실제 업무 성과로 이어지는지는 장시간 운영에서의 정책 준수, 비용, 독립 재현을 따로 확인해야 한다.

## 2 핵심 신호 5

1. **미공개 모델 평가가 보안 운영 계획을 바꿨다 — <br class="report-field-break" />Evidence A.** OpenAI와 Anthropic은 기존 인터넷 암호기술의 일부 약점을 발견했다고 공동 발표하고 자체 양자내성암호 전환 목표를 2027년 상반기로 앞당겼다. 확인된 것은 공동 발표와 전환 계획이며, 기술적 발견 자체는 독립 검증되지 않았다.
2. **사전학습 손실만으로 모델 역량을 가늠하기 어렵다 — <br class="report-field-break" />Evidence A.** Anthropic이 공개한 Sonnet 계열 비교에서 손실은 비슷했지만 자체 종합 역량 지수는 상승했다. 같은 연구소 안에서도 단일 손실 지표를 안전성 기준으로 삼기 어렵다는 사례이지, 연구소 간 절대 성능 비교는 아니다.
3. **Qwen4 로컬 실행 경로가 늘었다 — <br class="report-field-break" />Evidence A.** Transformers와 Ollama는 각자 안정 릴리스에서 지원을 추가했고, LiteRT-LM은 나이틀리용 패키지와 로컬 코딩 에이전트 예제를 공개했다. 서로 다른 통합이지만, 세 건의 원본 모델 출시가 아니다.
4. **ORGWorld는 개별 과제 점수와 하루 업무 완수를 구분했다 — <br class="report-field-break" />Evidence A.** 저자 시뮬레이션에서 18개 모델 중 13개가 전체 근무일 통과율 20% 미만이었다. 실제 기업 배치 성과나 독립 재현으로 해석할 수 없다.
5. **TSMC 애리조나 5공장 착공은 공급 계획의 확대이지, 현재 공급 증가가 아니다 — <br class="report-field-break" />Evidence A.** 추가 투자 계획은 1,000억 달러다. 공정 노드, 장비 반입, 양산 시점은 별도로 확인해야 한다.

## 3 영역별 AI 브리프

아래 일곱 상태는 서로 독립적으로 표시한다. `unknown`은 미확인이지 `no`가 아니다. 날짜만 있는 출처는 번들의 날짜 겹침 규칙을 적용했으며, 정확한 시각이나 시간대를 추정하지 않았다.

### Frontier Models

  - **Evidence A** | <br class="report-field-break" />출처: [www.anthropic.com](https://www.anthropic.com/news/joint-statement-cryptography) | 공동 발표본: [openai.com](https://openai.com/index/joint-statement-recent-advances-cryptography/)
  - 두 회사는 미공개 모델을 별도로 시험하면서 기존 암호기술의 약점을 발견했다고 밝혔다. NIST 양자내성 표준은 영향받지 않는다는 것이 양사의 설명이다. 집계 대상은 공동 발표 한 건이며, 이전 시험이나 정부 통지, 모델 출시가 아니다. `code: no`는 이 발표에서 방법과 코드가 공개되지 않았다는 뜻이다.

### AI Research

  - **Evidence A** | <br class="report-field-break" />출처: [www.anthropic.com](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)
  - Anthropic이 과거 사전학습 손실 곡선과 자체 역량 지수의 차이를 공개했다. 공개된 것은 분석이며 내부 체크포인트나 채택된 규제 한도가 아니다.

  - **Evidence A** | <br class="report-field-break" />출처: [www.minimax.io](https://www.minimax.io/blog/forge-v2)
  - MiniMax가 M4 개발에 사용한 에이전트 롤아웃 스케줄링, 강화학습, 다중 교사 증류 방식을 설명했다. M4의 신규 출시나 Forge 자체의 공개 배포는 아니다.

  - **Evidence A** | <br class="report-field-break" />출처: [huggingface.co](https://huggingface.co/blog/PaddlePaddle/paddleocr-vl-18-higher-accuracy-faster-inference-b)
  - PaddlePaddle이 레이아웃 검출기와 0.9B 인식기를 갱신한 문서 파서를 발표했다. 공개 가중치와 구현 저장소는 확인됐지만 전체 학습 코드는 미확인이다. 12월 4일 발표를 집계했으며 논문 제출이나 가중치 최초 업로드를 별도로 세지 않았다.

### Agents/Developer Tools

  - **Evidence A** | <br class="report-field-break" />출처: [github.com](https://github.com/anthropics/claude-code/releases/tag/v2.1.337)
  - Git 주소에서 플러그인을 직접 설치할 수 있고, 지원 세션에서는 실행 중인 스킬을 백그라운드로 전환할 수 있다. 제공자·스킬별 제약이 있으며 바이너리 공개가 소스 공개를 뜻하지 않는다.

  - **Evidence A** | <br class="report-field-break" />출처: [blogs.windows.com](https://blogs.windows.com/windows-insider/2026/12/04/copilot-code-preview-now-available-to-windows-insiders-build-the-tool-youve-been-wishing-for/)
  - Microsoft가 자연어로 앱·사이트·스크립트를 만드는 Copilot Code 프리뷰를 자격을 갖춘 미국·캐나다 Windows Insider에게 확대했다. 일반 출시가 아니며 한국은 발표 대상이 아니다.

  - **Evidence A** | <br class="report-field-break" />출처: [huggingface.co](https://huggingface.co/blog/litert-community/qwen4-in-litertlm)
  - LiteRT-LM 나이틀리용 단일 Qwen4-35B-A3B 패키지와 로컬 코딩 에이전트 예제가 공개됐다. 공개 코드는 런타임과 연동 예제 범위이며 모델 학습 코드를 뜻하지 않는다. 제품 운영과 코딩 품질은 미확인이다.

### Open Source/Repos

  - **Evidence A** | <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/huggingface/transformers/releases/tags/v5.26.0)
  - 안정 릴리스에 Qwen4 밀집형·MoE 모델용 텍스트 생성 및 멀티모달 클래스가 추가됐다. 원본 가중치 출시가 아니라 라이브러리 통합이다.

  - **Evidence A** | <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/ollama/ollama/releases/tags/v0.40.21)
  - Ollama 안정 릴리스에서 Qwen4-35B-A3B 사용이 가능해졌고 llama.cpp 의존성이 갱신됐다. Transformers와는 별개의 런타임 릴리스다.

### Chips/Compute/Infrastructure

  - **Evidence B** | <br class="report-field-break" />출처: [www.theregister.com](https://www.theregister.com/ai-and-ml/2026/12/04/hpe-hybrid-cloud-biz-burns-through-quarterly-ai-budget-in-a-month/5314206)
  - HPE 임원은 Hybrid Cloud 부문이 첫 달에 분기 토큰 예산을 넘었다고 밝혔다. 연간 배정액의 최소 두 배 지출은 전망이며, 비공개 클라우드의 오픈 모델로 업무를 옮기는 것은 계획이다.

  - **Evidence A** | <br class="report-field-break" />출처: [www.cnbc.com](https://www.cnbc.com/2026/12/04/tsmc-arizona-groundbreaking-trump-su.html)
  - TSMC가 애리조나 5공장 착공과 함께 추가 1,000억 달러, 캠퍼스 누적 2,650억 달러의 투자 계획을 발표했다. `no`는 5공장 기준이며 기존 라인과 무관하다. 삼성 파운드리와의 미국 내 경쟁에는 관련되지만 한국 기업의 수주 변화는 확인되지 않았다.

### Enterprise/Applications

  - **Evidence B** | <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261204175818) | 추가 보도: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261204144203)
  - KT가 AX 사업을 플랫폼·솔루션으로 나누고 기업 AI 컨설팅 조직을 신설했다. 영업·구축 책임을 재편한 것이며 신규 계약·배포·매출 증거는 아니다.

  - **Evidence B** | <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261204000338)
  - NC AI가 MCP를 통해 VARCO Sound를 Verse8에 연동했다고 발표했다. 게임 제작 흐름에서 효과음을 요청할 수 있도록 한 통합이며, 당시 일반 접근이나 상용 스튜디오 도입은 미확인이다.

  - **Evidence B** | <br class="report-field-break" />출처: [www.ddaily.co.kr](https://www.ddaily.co.kr/page/view/2026120414460181268)
  - 와이즈넛이 동국제강 코일철근 공장의 5개 생산 단계에서 공정 데이터와 작업 지식을 찾는 멀티모달 에이전트를 실증했다고 밝혔다. 제조 현장 파일럿이지 상시 운영 확인은 아니다.

  - **Evidence A** | <br class="report-field-break" />출처: [cloud.google.com](https://cloud.google.com/blog/topics/startups/prescribing-innovation-lessons-from-myralis-ai-journey-with-cortex-framework)
  - Myralis는 신약 출시 때 현장 영업에 Gemini Enterprise 에이전트를 실제 사용했다고 밝혔다. 집계 대상은 운영 사례 공개이며, 최초 배치일과 보고된 판매 증가의 인과관계는 미확인이다.

### Funding/M&A/Business

  - **Evidence B** | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/03/cognition-reaches-78b-valuation-just-3-months-after-hitting-48b/)
  - Devin 개발사 Cognition이 기업가치 780억 달러에 30억 달러 넘게 조달했다는 보도다. 회사가 밝힌 연환산 매출 속도 14억 달러 초과는 인식된 연간 매출이 아니다.

  - **Evidence B** | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/03/inference-startup-baseten-raises-3b-at-30b-valuation/)
  - 추론 인프라 업체 Baseten의 시리즈 G 두 트랜치 합계는 30억 달러이고 각각의 기업가치는 260억·300억 달러로 보도됐다. 매출 상태는 회사가 공개한 런레이트 증가를 뜻하며 감사 매출이나 신규 연산 용량 확인이 아니다.

  - **Evidence B** | <br class="report-field-break" />출처: [www.cnbc.com](https://www.cnbc.com/2026/12/03/anthropic-will-join-the-nasdaq-100-on-dec-21.html)
  - CNBC는 Nasdaq 발표를 인용해 Anthropic의 12월 21일 개장 전 Nasdaq-100 편입 일정을 보도했다. 실제 편입·지수 비중·추종 자금 흐름은 아직 확인되지 않았다.

  - **Evidence B** | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/03/t-rowe-price-raises-880m-for-late-stage-startups/)
  - T. Rowe Price의 후기 비상장 투자 펀드가 약 8억 8,000만 달러의 고객 약정으로 결성을 마쳤다. Anthropic과 Databricks는 주요 보유 종목이며, 펀드 규모를 두 회사의 신규 조달액으로 볼 수 없다.

### Safety/Evaluation/Security

  - **Evidence B** | <br class="report-field-break" />출처: [www.theregister.com](https://www.theregister.com/ai-and-ml/2026/12/04/researchers-try-and-pin-down-exactly-how-fickle-ai-is-with-its-changing-answers/5314777?output=1)
  - SEMQ Group이 같은 입력을 반복했을 때 임베딩이 비트 단위로 일치하는지 평가하는 지표를 소개했다. 벡터의 반복 일치율은 검색 품질과 별개다.

  - **Evidence A** | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/html/2612.04580v1)
  - AgentDojo와 AgentDyn의 공개 기록을 재채점한 논문이다. 엄격한 효과 판정은 두 벤치마크 모두 알려진 에피소드의 약 2%에서 기존 판정과 달랐으나, 상태·기록 기반 재채점이 사전 정의된 결정을 견고하게 뒤집지는 않았다.

  - **Evidence A** | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/html/2612.04464v1)
  - ORGWorld는 모의 근무일에 모든 필수 결과를 달성하면서 정책 위반과 요청하지 않은 기록 변경이 없어야 통과로 판정한다. 저자 보고에서 Claude Fable 5.2는 69.6%, Gemini 4 Carbon은 55.4%였다.

  - **Evidence A** | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/html/2612.04441v1)
  - Tencent가 내부 ML 에이전트의 스킬 회귀 평가를 공개했다. 저자 보고에서 최근 3개월간 스킬 관련 결함률은 15.29%에서 3.05%로 낮아졌다. 평가 공개가 이번 사건이며, 내부 운영 개시나 소프트웨어 공개가 아니다.

### Policy/Geopolitics

  - **Evidence A** | <br class="report-field-break" />출처: [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/news/digital-europe-programme-amended-support-deployment-innovative-digital-capacities-across-eu)
  - EU 집행위가 Digital Europe 작업계획을 공식 개정했다. 유럽 오픈소스 AI 스택을 지원하고 모델 평가 역량에 750만 유로, 신뢰할 수 있는 AI 표준 교육에 200만 유로의 잠정 예산을 반영했다. 보조금 수여나 AI Act 의무 변경은 아니다.

  - **Evidence A** | <br class="report-field-break" />출처: [intelligence.house.gov](https://intelligence.house.gov/2026/12/04/nvidias-jensen-huang-set-to-appear-for-classified-hearing-before-house-intel-committee-on-december-10/)
  - 미 하원 정보위원회가 젠슨 황의 12월 10일 비공개 청문회 출석 일정을 발표했다. 증언, 위원회 판단, 수출통제 변경은 확인된 사건이 아니다.

  - **Evidence A** | <br class="report-field-break" />출처: [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/news/executive-vice-president-virkkunen-presents-chips-act-20-high-level-roundtable-semiconductors)
  - 헬싱키 원탁회의에서 유럽산 칩의 수요 확대와 구매자의 조기 수요 신호를 논의했다. 기존 제안에 대한 논의이지 조달 우대나 비EU 공급자 자격 확정이 아니다.

### Korea Exposure

  - **Evidence B** | <br class="report-field-break" />출처: [www.ddaily.co.kr](https://www.ddaily.co.kr/page/view/2026120416432916947)
  - 과기정통부가 에이전트 사업자·플랫폼·통신사와 신원 확인, 사고 책임, 서비스 접근 안전장치를 논의했다. 플랫폼 개방 의무나 확정 지침은 발표되지 않았다.

  - **Evidence B** | <br class="report-field-break" />출처: [www.ddaily.co.kr](https://www.ddaily.co.kr/page/view/2026120318032867048)
  - 국가AI전략위원회 청년고용 TF가 첫 회의를 열고 운영계획과 제조 분야의 직무 경험을 논의했다. 일자리 창출이나 지원 접수 개시를 확인한 것은 아니다.

## 4 기술→산업 전달경로

- **로컬 실행 → 사내 도구 검증:** Qwen4를 실행할 라이브러리·런타임이 늘면서 민감한 저장소를 다루는 팀도 로컬 추론을 시험할 수 있다. 도입 판단에는 기기별 메모리·지연, 도구 호출 신뢰성, 플러그인 승인 정책이 필요하다.
- **토큰 비용 → 워크로드 배치 변경:** HPE 사례는 호스팅 추론 예산의 초과가 비공개 클라우드 검토로 이어진 경우다. 실제 절감 여부는 이전 완료 후 장비·운영비를 포함한 비용을 비교해야 알 수 있다. Baseten 조달과 TSMC 착공 역시 각각 자본과 생산 계획의 신호이지, 가동 용량 증가를 확인한 것은 아니다.
- **업무 평가 → 운영 승인:** ORGWorld의 전체 업무 통과 기준과 Tencent의 회귀 평가 사례는 개별 과제 점수 외에도 정책 위반과 변경 후 성능을 확인할 필요성을 보여준다. 국내에서는 동국제강 파일럿의 상시 운영 전환, 외부 서비스 접근에서는 과기정통부 논의의 지침화가 다음 확인 지점이다.

## 5 AI Stack Signal Map

| 계층 | 확인된 신호 | 아직 확인되지 않은 것 |
|---|---|---|
| 칩·설비 | TSMC 5공장 착공과 추가 투자 계획 | 공정 노드, 장비 반입, 양산, 한국 수주 변화 |
| 추론·런타임 | Transformers·Ollama 안정 릴리스, LiteRT-LM 나이틀리, HPE 비용 공개 | 하드웨어별 실제 지연·메모리, HPE 이전 후 총비용 |
| 모델·학습 | Anthropic 손실 분석, Forge 기술 설명, PaddleOCR 가중치·구현 | 연구소 간 공통 평가, Forge 공개 구현, 독립 성능 재현 |
| 에이전트·업무 | Claude Code 기능 배포, 제한된 Copilot Code 프리뷰, 동국제강 실증, Myralis 운영 공개 | 관리 환경 통제, 한국 프리뷰 출시, 실증의 상시 운영, 판매 효과의 인과성 |
| 평가·거버넌스 | 임베딩 일치율, 보안 재채점, 근무일 평가, EU 작업계획 개정, 국내 에이전트 원탁회의 | 외부 재현, 평가 지원 공모·선정, 국내 접근·책임 지침 |

## 6 반증·과장·재현성 감사

Evidence A는 해당 공개물이나 사건의 근거 등급이지, 공개물에 실린 모든 결과의 독립 검증 등급이 아니다. <br class="report-field-break" />Evidence B는 보도에 근거한 범위만 인정한다. <br class="report-field-break" />Evidence C는 본문 신호와 원장에서 제외했다.

| 대상 | 과제·기준선 | 지표·조건 | 공개 한계·오염·독립 재현 |
|---|---|---|---|
| Anthropic 사전학습 손실 | 체크포인트와 출시 모델의 텍스트 예측 손실과 역량 추세 비교. OpenAI 공개 추세는 정성 기준, Sonnet 3.5·3.6·3.7은 계열 내 비교 | 비슷한 손실에서 AECI 130·133·140. 연구소별 데이터·단위가 다르고 일부는 출시 직전 체크포인트 | 절대 손실의 연구소 간 비교 불가, 일부 구성 평가 포화. 오염 배제 및 독립 재현 미확인 |
| MiniMax Forge | 반비동기 다중 교사 증류 안정화. Muon 모멘텀 0.95 대 0.80 | 교사–학생 로그확률 격차 −0.060 → −0.048. 내부 M4 학습 조건 | 단일 내부 설정의 비교로 일반화 불가. 데이터 중복 독립 평가 및 독립 재현 미확인 |
| PaddleOCR-VL-1.8 | 문서 구조 파싱과 별도의 처리량 측정. 저자 선정 OCR 파서·멀티모달 모델 비교 | OmniDocBench v1.6 97.44, Real5 94.67, MDPBench 91.02, Wild 91.18. 정확도 시험에서 기본값과 달리 페이지 보정 활성화. 단일 A100·동시성 160에서 초당 4.34페이지 | 저자 실행. 학습 데이터 정제 설명은 평가 중복을 독립 배제하지 못한다. 단일 요청 지연과 독립 재현 미확인 |
| 와이즈넛·동국제강 | 질문 의도·데이터 양식·공정 분류. 사업 목표 90%, 경쟁 시스템·사람 기준선 미공개 | 분류 정확도 97.1%. 보도상 KOLAS 공인 시험이며, 별도의 공장 실증은 5개 생산 단계 | 시험 보고서·표본·분할·오염 통제 미공개. 공인 시험은 별도 재현이 아니며, 분류 정확도가 답변 정확도나 운영 안전성을 입증하지 않는다 |
| Myralis | 신약 출시 때 의사별 영업 접근 추천. 대조군·반사실 기준 없음 | 고객 보고 판매 1% 증가. 수량인지 매출액인지 불명. 한 품목 출시와 BigQuery 처방 패턴 데이터 조건 | 평가기간·표본·기여도 산정·누수 통제 미공개. 통제 실험이나 공급사 매출 증거가 아니며 독립 재현 미확인 |
| SEMQ 임베딩 | 동일 입력 벡터의 비트 일치 측정. 호스팅 API 간 비교 및 자체 호스팅 FP32 비교 | 고정 BEIR 입력, 프로세스·부하 조건을 바꾼 반복 및 약 76시간 후 재시험. 호스팅 ARI 0.169~1.000 | 기사와 저장소의 모델 수 불일치로 총수 미기재. 평가자 이해관계가 있고 학습 중복·독립 재현 미확인. 검색 품질 지표가 아니다 |
| 프롬프트 주입 벤치마크 재채점 | 공개 에피소드 재판정. 원래 판정·수정 검사·기록 기반 채점·선행 감사·모델 채점 비교 | 판정 불일치율·성공률·사전 정의 결정 변화. 에이전트 기록 고정, 누락 결과와 공유 사용자 과제 민감도 점검 | 목표 모호성과 충돌 처리 영향. 초기 명세의 사후 편향을 줄이려 블라인드 명세 추가. 새 모델 실행이 아니며 학습 오염과 독립 재현 미확인 |
| ORGWorld | 모의 9시간의 일상 업무·부서 간 프로젝트. 동일 환경에서 모델 18개 비교, 사람 기준선 없음 | 56개 모의 근무일, 업무 시스템 9개, 모의 동료 15명. 필수 결과를 모두 달성하고 금지 행위·원치 않는 변경이 없어야 통과 | 저자 시뮬레이션이며 API별 관측 기록이 다르다. 실제 운영 성과, 오염 배제, 독립 재현 미확인 |
| Tencent SkillTide | 운영 스킬 결함 탐지·수정·회귀 검사. 이전 운영 및 엔지니어 10명의 별도 1주 비교 | 결함률·무결함 과제 비율·수리 노력·운영 확인 수리 건. 내부 6개월, 30팀, 월간 활성 1,277명. 수리 노력 89.8% 감소는 별도 비교 결과 | 단일 내부 환경의 전후 비교로 인과성 분리 불가. 변경 작업은 모의 실행이며 실제 변경 안전성을 입증하지 않는다. 오염 평가 및 독립 재현 미확인 |

공동 암호기술 발표는 벤치마크가 아니다. 시험 방법과 정확한 발견 시점이 공개되지 않았고, 브라우저 이전 보도로부터 특정 알고리즘이 미공개 발견의 대상이었다고 추정할 수 없다. LiteRT-LM 데모나 명시된 문맥 한도도 통제된 코딩 품질 측정이 아니다. HPE의 연간 지출 전망은 추론 비용 벤치마크가 아니다.

## 7 다음 확인 일정

- **12월 8~29일:** NC AI·Verse8 게임잼 참가자 접근 범위, 행사 이후 일반 공개와 운영 조건을 확인한다.
- **12월 10일:** 미 하원 정보위원회 청문회 개최 여부와 공개 후속 조치를 구분해 확인한다.
- **12월 11일·21일:** Nasdaq 재구성 결과와 실제 편입·비중을 각각 확인한다.
- **2027년 상반기:** 두 연구소의 양자내성암호 전환 이행과 공개 방어 지침을 확인한다. 발표 일정을 완료 실적으로 간주하지 않는다.
- **일정 미정:** TSMC 5공장 장비·양산 일정, Digital Europe 공모 조건, 국내 에이전트 접근·책임 지침 초안, 동국제강 공인 시험 보고서 및 상시 운영 여부를 확인한다. 평가 결과는 버전과 설정을 고정한 독립 재실행을 우선한다.

## 8 Coverage Audit

10개 연구자 결과가 모두 종료됐다. 아래의 1차·표적 수치는 `search_audit`에 기록된 각 패스의 통과 후보 수이며, 검색에 노출된 전체 후보 수가 아니다. 감사 필드가 없는 영역은 패스별 수치를 추정하지 않고 `coverage_notes`와 이벤트 목록에서 확인되는 검증 건수만 표시했다. 영역별 검증 수는 전역 병합 전, 포함 수는 병합 후 원장 배치 기준이다.

| 영역 | 종료 | 1차 / 표적 통과 후보 | 검증 → 포함 | 목표 3건 대비 및 검색·제외 근거 |
|---|---|---|---|---|
| Frontier Models | 완료 | 1 / 0 | 1 → 1 | **2건 부족.** 1차는 공식 뉴스룸·논문·언론에서 공동 발표만 통과했다. 표적 패스는 공식 채널·arXiv·GitHub를 다시 확인했지만 기존 논문의 재노출, README 수정, 회사 전체 재무 보도만 확인했다. Apollo 보도는 마감 뒤였고 일부 출처 추출도 제한됐다. |
| AI Research | 완료 | 미기록 / 미기록 | 3 → 3 | 부족 없음. arXiv·Hugging Face·연구소 발표에서 날짜만 표시된 1차 자료의 서로 다른 공개 3건을 확인했다. 큐레이션 날짜는 원 논문의 공개일을 대체하지 않았다. |
| Agents/Developer Tools | 완료 | 미기록 / 미기록 | 3 → 3 | 부족 없음. 공식 채널·저장소·아티팩트 확인으로 3건을 채택했다. Copilot Code는 공식 발표를 근거로 삼고 마감 후 언론 보도는 근거에서 제외했다. |
| Open Source/Repos | 완료 | 미기록 / 미기록 | 3 → 2 | **1건 부족.** 날짜 제한 언론 검색은 유효한 추가 근거를 찾지 못했고 GitHub API·배포 자료 확인으로 통합 3건을 검증했다. LiteRT-LM은 개발 도구와 같은 공개로 병합했다. SGLang 1.0.0과 후속 Ollama·llama.cpp 릴리스는 마감 뒤였으며 다른 후보는 선행 공개의 후속 글이거나 신규 산출물이 아니었다. |
| Chips/Compute/Infrastructure | 완료 | 미기록 / 미기록 | 3 → 2 | **1건 부족.** 영·한 검색에 이어 언론 아카이브·기업·AWS 자료에서 3건을 검증했다. Baseten은 조달 사건으로 사업 영역에 배치했다. AWS 후보는 마감 뒤였고 유럽 서버 보도는 시작 전, 빌뉴스 사례는 사무 공간이었다. Reuters·연합뉴스 추출에도 제약이 있었다. |
| Enterprise/Applications | 완료 | 2 / 3 | 5 → 4 | 부족 없음. 창 복구 후 표적 패스가 언론 아카이브·공식 자료에서 3건을 추가했다. 과기정통부 원탁회의를 한국 영역으로 병합했다. Bedrock GLM 5.4는 06:43 KST, AWS 쇼케이스 보도는 제외 경계인 06:00 KST였다. |
| Funding/M&A/Business | 완료 | 3 / 3 | 6 → 4 | 부족 없음. 표적 패스는 딜 보도·기업 채널·EDGAR 등을 확인했다. KT와 NC AI는 기업 응용 원장에 병합했다. Nvidia 지연 공시의 EDGAR 접수는 06:45:13 KST로 마감 뒤였으며 서명 날짜로 대체하지 않았다. |
| Safety/Evaluation/Security | 완료 | 2 / 3 | 5 → 4 | 부족 없음. 1차의 암호기술 공동 발표는 프런티어 영역에 배치했다. 표적 패스는 arXiv 12월 4일 공개 호에서 서로 다른 논문 3건을 확인했다. DoorDash·브라우저 보도는 원 발표의 창 내 시점을 확인하지 못했다. |
| Policy/Geopolitics | 완료 | 미기록 / 미기록 | 3 → 3 | 부족 없음. EU·미 하원 공식 자료에서 3건을 확인했다. 이전 서명 시각이 불명확한 미국 인허가 보도, 마감 후 공시와 사이버 사건 후속 보도는 제외했다. |
| Korea Exposure | 완료 | 0 / 3 | 3 → 2 | **1건 부족.** 1차는 날짜 제한 검색이 일반 문서에 그쳤고 주요 출처에 HTTP 429가 발생했다. 표적 패스는 국내 전문지 직접 열람으로 3건을 확인했으나 KT는 기업 응용 원장과 같았다. Pickle 발언·접근 제한, 기존 논문 재노출, 이전 포럼 제안은 별도 창 내 사건으로 확인되지 않았다. |

**전역 병합·마감 처리:** 공동 암호기술 발표는 양사 발표본을 프런티어 한 건으로, LiteRT-LM 패키지와 코딩 연동은 개발 도구 한 건으로 병합했다. Baseten은 사업 영역에 한 번만 남겼다. KT와 NC AI는 기업 응용에, 과기정통부 원탁회의는 한국 영역에 한 번만 남겼다. TSMC의 07:07 KST 후속 기사는 원장을 추가하지 않았고, 창 내 03:08 KST CNBC 보도가 본문 근거다. PaddleOCR은 창 내 발표만 집계했으며, 앞선 배포와 중복 계상하지 않았다. 검증 부족은 확인 가능한 출처의 한계이지 사건 부재의 증명이 아니다.

- **수록 사건 수:** 28

### Watchlist (미확인 후보)

동일 사건의 반복 후보는 한 줄로 병합했다. 아래 후보는 원장과 집계에서 제외했다.

- 후보: Apollo Research와 OpenAI의 프런티어 모델 평가 접근 범위 이견 (미포함 사유: <br class="report-field-break" />Evidence B, 06:02:42 KST로 마감 후이며 최종 접근 조건이나 완료된 평가도 확인되지 않음 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/))
- 후보: 한국 AI 에이전트 마켓플레이스 개장 보도 (미포함 사유: <br class="report-field-break" />Evidence B, 기사 발행은 12월 5일 12:00 KST로 마감 후이며 URL 날짜나 기사 속 개장일로 대체 불가 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261204000248))
- 후보: OpenAI 연환산 매출 약 500억 달러 보도 (미포함 사유: <br class="report-field-break" />Evidence C, 후속 기사 정확 시각은 09:14:47 KST로 마감 후이며 익명 취재 원문과 회사 확인을 확보하지 못함 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/04/openais-annualized-revenue-reportedly-hovers-at-50b/))
- 후보: Gemini·Neo4j 그래프 기반 연동 안내 (미포함 사유: <br class="report-field-break" />Evidence B, 기존 연동의 사용 안내이며 신규 출시 시점과 운영 고객을 확인하지 못함 / <br class="report-field-break" />출처: [cloud.google.com](https://cloud.google.com/blog/products/ai-machine-learning/add-knowledge-graphs-to-your-context-layer-in-gemini-with-the-neo4j-agent))
- 후보: TSMC 애리조나 추가 1,000억 달러 투자 후속 보도 (미포함 사유: <br class="report-field-break" />Evidence B, 해당 기사는 07:07 KST로 마감 후이며 사건 자체는 창 내 별도 근거로 이미 한 번 포함 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/04/tsmc-adds-100b-to-arizona-factory-because-everyone-is-thirsty-for-chips/))
- 후보: 삼성의 데이터센터 냉각업체 Modexus 인수 협상설 (미포함 사유: <br class="report-field-break" />Evidence C, 국내 보도는 모두 마감 후이며 동일 익명 취재 계열로 계약 체결이나 회사 확인이 없음 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261205000074) , [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261205163358))
- 후보: DoorDash의 11월 침해에 AI 자동화 도구가 쓰였다는 설명 (미포함 사유: <br class="report-field-break" />Evidence B, 후속 기사는 창 내이나 침해 발견과 최초 공개의 창 내 시점이 검증되지 않음 / <br class="report-field-break" />출처: [www.theregister.com](https://www.theregister.com/cyber-crime/2026/12/04/ai-wielding-crooks-help-themselves-to-doordash-user-data/5314694))
- 후보: Google·Mozilla의 P-256 이전 계획 보도 (미포함 사유: <br class="report-field-break" />Evidence B, 별도의 창 내 AI 보안 발표로 확인되지 않았고 P-256이 공동 공개의 미공개 대상이라는 근거도 없음 / <br class="report-field-break" />출처: [www.theregister.com](https://www.theregister.com/security/2026/12/04/google-mozilla-kicking-out-p-256-in-wake-of-mystery-cryptographic-algo-weakness/5314707))
