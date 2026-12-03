---
layout: ai-intel
title: "AI Daily Intel — 2026-12-03"
date: 2026-12-03 06:00:00 +0900
categories: [ai-daily-intel]
tags: [AI, 인공지능, 개발자, 투자, 모델, 인프라]
permalink: /ai-intel/2026-12-03/
description: "검증 가능한 출처를 바탕으로 AI 산업·모델·인프라 신호를 정리한 일일 인텔리전스"
---

> **공개 자료 안내:** 공개적으로 확인 가능한 출처를 바탕으로 사실·주장·추론·미확인을 구분한 정보 자료입니다. 기본 판단은 관망이며, 투자 권유나 수익 보장이 아닙니다.

- **보고서 날짜:** 2026-12-03  
- **기준 시각:** 2026-12-03T06:00:00+09:00  
- **수집 구간:** [2026-12-02T06:00:00+09:00, 2026-12-03T06:00:00+09:00) Asia/Seoul  
- **조사 범위:** 10/10 완료  
- **수록 사건 수:** 28

## 1 오늘의 AI 한 문장

AI 에이전트는 브라우저에서 CRM과 데이터베이스로 작업 범위를 넓히고 있지만, 공개·프리뷰·기존 운영 사례는 새 기능의 성능이나 운영 성과가 검증됐다는 뜻이 아니다.

## 2 핵심 신호 5

1. **MolmoWeb 2, 브라우저 에이전트의 학습 과정 공개 — <br class="report-field-break" />Evidence A.** Ai2가 가중치·학습 데이터·코드·평가 도구를 함께 공개했다. 성능 향상은 자체 평가지만, 외부 팀이 같은 조건에서 다시 시험할 수 있는 자료가 생겼다. [Ai2](https://huggingface.co/blog/allenai/molmoweb2)
2. **ChatGPT에서 Salesforce 업무 실행 — <br class="report-field-break" />Evidence A.** ChatGPTforce의 확장 플러그인은 영업·마케팅·매출 운영을 연결한다. 베타 제공과 OpenAI 영업팀의 기존 사용은 확인됐지만, 새 기능 전체의 운영 도입은 확인되지 않았다. [Salesforce](https://www.salesforce.com/news/press-releases/2026/12/02/chatgptforce-announcement/)
3. **Aurora PostgreSQL, 에이전트용 격리 테스트 환경 — <br class="report-field-break" />Evidence A.** 개발자와 코딩 에이전트가 운영 DB를 변경하지 않고 브랜치에서 작업할 수 있는 프리뷰가 세 리전에서 열렸다. 서울은 발표 목록에 없다. [AWS](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-branching-preview/)
4. **미국 기관, 암호 전환 가속 권고 — <br class="report-field-break" />Evidence A.** ONCD·NSA·CISA는 일부 배포 암호기술에 영향을 줄 수 있는 AI 관련 발견을 언급했지만, 즉각적이고 광범위한 위협이나 실제 암호 붕괴는 확인하지 않았다. [CISA](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)
5. **한국 ‘모두의 AI’, 기존 채널에서 12월 15일 출시 예정 — <br class="report-field-break" />Evidence B.** SK텔레콤·카카오·KT는 각각 전화·문자, 카카오톡, TV·생활정보 채널을 활용할 계획이다. 발표 시점에 공개 서비스는 열리지 않았다. [ZDNet Korea](https://zdnet.co.kr/view/?no=20261202110001)

## 3 영역별 AI 브리프

Evidence A는 공식 발표·정부 문서·논문·저장소 등 1차 근거, B는 출처에 귀속된 보도, C는 미확인 후보를 뜻한다. 등급은 **해당 사건의 근거**에 적용되며, 발표 속 성능·매출 주장까지 독립 검증됐다는 뜻은 아니다. 상태값 `unknown`은 미확인이지 `no`가 아니다.

### Frontier Models

  - Evidence A | <br class="report-field-break" />출처: [huggingface.co](https://huggingface.co/blog/allenai/molmoweb2)
  - Ai2가 4B·9B·27B 시각 웹 에이전트의 가중치, 학습 데이터, 학습 코드와 평가 도구를 공개했다. 한국어 웹 평가나 국내 도입은 미확인이다.

  - Evidence A | <br class="report-field-break" />출처: [huggingface.co](https://huggingface.co/blog/salesforce-sovereign-intelligence/sov-omni-1-mini)
  - Salesforce가 음성 인코더와 Gemma 4 31B를 결합한 모델 가중치를 Apache 2.0으로 공개했다. 음성 응답에는 별도 TTS가 필요하며 한국어 성능은 미확인이다.

  - Evidence A | <br class="report-field-break" />출처: [openai.com](https://openai.com/index/the-demand-for-frontier-intelligence/)
  - OpenAI가 기존 추론 모델에 대한 기업 계정 요청 패턴을 공개했다. 신규 모델 출시가 아니며 `availability`는 표본이 이미 사용하던 모델에 해당한다. 한국별 집계는 없다.

### AI Research

  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/abs/2612.04349)
  - KAIST AI·NAVER Cloud 소속 저자들은 같은 움직임도 질문이 지정한 관점의 궤적으로 표현하면 고정 세계좌표를 쓸 때보다 영상 질의응답에 유리하다고 보고했다.

  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/abs/2612.03900)
  - 다단계 생성기를 학습한 뒤 증류하는 대신, 소수 단계 생성기 자체가 낸 출력을 보상으로 순위화해 직접 강화학습하는 방법을 제시했다.

  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/abs/2612.03216)
  - Baidu ERNIE 연구진이 기존 시각·언어 백본에 직접 RGB 디노이징을 추가했다. 기간 내 사건은 논문 공개다. 코드는 11월 공개로 기록됐고, 체크포인트의 기간 내 공개 시점은 확인되지 않았다.

### Agents/Developer Tools

  - Evidence A | <br class="report-field-break" />출처: [aws.amazon.com](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-branching-preview/)  
    보강: [aws.amazon.com](https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/)
  - Aurora PostgreSQL 17 이상 브랜칭이 오하이오·프랑크푸르트·뭄바이에서 프리뷰로 열렸다. 브랜치별 서버리스 컴퓨팅과 쓰기 시 복사 스토리지를 사용하며, AWS는 부모의 접근 제어와 동적 마스킹 정책을 상속한다고 설명했다. 서울은 발표 대상이 아니다.

  - Evidence A | <br class="report-field-break" />출처: [github.blog](https://github.blog/changelog/2026-12-02-per-model-token-breakdown-in-the-ai-usage-rest-api/)
  - AI 사용량 REST API가 모델별 텍스트·이미지 입출력과 캐시 읽기·쓰기 등 원시 토큰 수 6개를 반환한다. 요금·할인 반영 수치가 아니며 수집 시작 전의 0은 실측 0으로 해석하면 안 된다.

  - Evidence A | <br class="report-field-break" />출처: [github.blog](https://github.blog/changelog/2026-12-03-connect-azure-devops-trello-cypress-and-more-to-copilot/)
  - Azure DevOps·Cypress·BrowserStack·Trello 등을 포함한 커넥터 17개가 Copilot 공개 프리뷰에 추가됐다. 플랜과 별개로 조직 정책·허용 목록·서비스별 요건이 접근을 제한할 수 있다.

### Open Source/Repos

  - Evidence A | <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/BerriAI/litellm/releases/tags/v1.113.0-rc.1)
  - 키·팀별 입출력 토큰 한도를 추가하고 워커 교체 중 풀링 연결의 요청 누락을 수정했다. 안정판이 아닌 릴리스 후보다.

  - Evidence A | <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/huggingface/transformers/releases/tags/v5.25.1)
  - Gemma 4 텐서 병렬 처리의 레이어별 입력을 수정하고, 채팅 템플릿이 토크나이저에 설정된 제어 토큰 정제 방식을 따르도록 했다.

### Chips/Compute/Infrastructure

  - Evidence A | <br class="report-field-break" />출처: [ayarlabs.com](https://ayarlabs.com/news/ayar-labs-and-mediatek-collaborate-to-tape-out-portfolio-of-optical-engines-on-tsmcs-coupe-platform/)
  - Ayar Labs·MediaTek이 TSMC COUPE 기반 광 엔진 테이프아웃을 발표했다. 파장당 200 Gbps는 설계 목표이며, 고객 평가용 첫 실리콘과 양산은 아직 확인되지 않았다.

  - Evidence A | <br class="report-field-break" />출처: [aws.amazon.com](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-ops-agent-adds-domain-expertise/)
  - AWS Ops Agent가 Bedrock·AgentCore·SageMaker의 설정, 권한, 토큰 지출, 가드레일, 검색 품질 진단을 추가했다. 다운로드 가능한 운영 스킬이 관리형 서비스 구현 공개를 뜻하지는 않는다.

### Enterprise/Applications

  - Evidence A | <br class="report-field-break" />출처: [www.salesforce.com](https://www.salesforce.com/news/press-releases/2026/12/02/chatgptforce-announcement/)  
    보강: [openai.com](https://openai.com/index/expanding-our-salesforce-partnership/)
  - 양사가 음성 CRM 업데이트와 영업·마케팅·매출 운영 기능을 포함한 확장 플러그인을 발표했다. OpenAI는 플러그인을 베타로 명시했고, Salesforce는 MuleSoft MCP Bridge도 제공한다고 밝혔다. `production: yes`는 OpenAI 영업팀의 기존 Salesforce 연동 사용에 한정된다. Salesforce의 사내 ChatGPT Enterprise·Codex 확대는 계획이다.

  - Evidence A | <br class="report-field-break" />출처: [openai.com](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)
  - OpenAI는 dots를 Plus·Pro·Business Standard·Business Premium에 글로벌 제공하고 Enterprise에서 기본 활성화한다고 밝혔다. 실사용 사례는 공급사 공개 기준이며, Enterprise 과금 개시는 2027년 1월 14일로 예고됐다.

### Funding/M&A/Business

  - Evidence A | <br class="report-field-break" />출처: [www.discoveryloop.com](https://www.discoveryloop.com/blog/our-seed-round/)
  - Discovery Loop가 Radical Ventures·Khosla Ventures 주도의 12억 달러 시드 라운드 종결을 공개했다. 실제 종결일은 명시하지 않았다. 투자 근거와 자체 생산성 주장은 별개다.

  - Evidence A | <br class="report-field-break" />출처: [ora.ai](https://ora.ai/blog/we-raised-75m)
  - Ora가 시드·시리즈 A 합계 7,500만 달러 조달을 공개했다. 두 건의 개별 종결일이 확인된 것은 아니다. 공개 웹사이트 점검 도구가 있으며, `revenue: yes`는 CEO가 유료 고객을 언급한 데 근거한다. 매출액은 미공개다.

  - Evidence B | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/02/ambanis-jio-takes-aim-at-the-u-s-enterprise-ai-market-in-480m-venture-with-accenture/)
  - 양사가 기업 자동화 합작에 각각 2억 4,000만 달러를 약정했다고 TechCrunch가 공동 성명을 인용해 보도했다. Reliance 내부 테스트 후 미국·유럽 진출이 계획돼 있으며, 납입이나 운영 개시는 확인되지 않았다.

### Safety/Evaluation/Security

  - Evidence A | <br class="report-field-break" />출처: [www.cisa.gov](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)
  - 미국 기관이 암호 업그레이드 가속을 권고했다. 기술기업 8곳의 NIST 양자내성 표준 전환 지지는 같은 사건으로 묶었다. 새 구속 규칙이나 실제 암호 붕괴 발표가 아니다.

  - Evidence B | <br class="report-field-break" />출처: [www.theregister.com](https://www.theregister.com/security/2026/12/02/thieves-steal-thousands-of-payment-cards-and-their-cvvs-in-agentic-attack-on-payment-platforms/5314012)
  - The Register는 SOCRadar가 조사한 결제 플랫폼 관련 카드정보 노출과 AI 보조 정황을 보도했다. 도구 귀속은 중간 신뢰도이며, 카드 결제 가능 여부와 한국 피해자는 확인되지 않았다. 기간 내 사건은 11월 활동 자체가 아니라 조사 공개다.

  - Evidence A | <br class="report-field-break" />출처: [openai.com](https://openai.com/index/how-we-measure-alignment/)
  - OpenAI가 정적 평가, 내부 운영 모니터링, 적대적 감사를 함께 쓰는 방법을 공개했다. `production: yes`는 내부 활용에 해당하며, 평가 제품군을 새로 공개한 것은 아니다.

  - Evidence A | <br class="report-field-break" />출처: [www.anthropic.com](https://www.anthropic.com/research/2026-midterms)
  - Anthropic은 미국 중간선거 당일 미국 소비자 대화의 5.3%가 선거 관련이었다고 추정했다. 실제 서비스의 표본에 대한 자체 사후 분석이며, 일부는 Claude로 분류했다. 한국 선거 안전성으로 일반화할 수 없다.

### Policy/Geopolitics

  - Evidence A | <br class="report-field-break" />출처: [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply)
  - EU 집행위가 비동의 성적·친밀 콘텐츠 또는 아동 성착취물을 생성하는 해당 AI 시스템에 금지가 적용되기 시작했다고 확인했다. 주요 앱 유통·검색 서비스에 보낸 DSA 정보 요청은 위반 판정이 아니다.

  - Evidence A | <br class="report-field-break" />출처: [www.gov.uk](https://www.gov.uk/government/news/launch-of-new-national-cloud-infrastructure-programme)
  - 영국이 공공 클라우드 통합 조달 프로그램을 발표했다. 연간 약 10억 파운드는 기존 지출이며 신규 AI 예산이나 계약 낙찰액이 아니다.

  - Evidence B | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/02/bernie-sanders-declares-ai-a-national-emergency-and-calls-upon-congress-to-prevent-a-catastrophe-for-humanity/)
  - 샌더스 상원의원이 고도 AI 개발 중단과 초지능 금지 입법 추진 의사를 밝혔다. 공식 비상사태 선언, 법안 발의 또는 구속력 있는 제한은 아니다.

### Korea Exposure

  - Evidence A | <br class="report-field-break" />출처: [www.korea.kr](https://www.korea.kr/briefing/pressReleaseView.do?newsId=156792285)
  - 국회 의결은 12월 2일, 과기정통부 공개는 시각이 없는 12월 3일자다. 29.7조 원과 추경 기준 대비 24.8% 증가는 부처 전체 예산이며 AI 전용 지출이 아니다.

  - Evidence B | <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261202110001)
  - 과기정통부가 조율한 ‘모두의 AI’ 서비스 3종이 12월 15일 출시될 예정이다. SK텔레콤은 전화·문자, 카카오는 카카오톡, KT는 TV·생활정보를 활용한다. 공동 공개 한 건으로 집계했다.

  - Evidence B | <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261202111332)
  - Qualcomm과 국내 농기계 기업 TYM이 Dragonwing IQ10 기반 자율 트랙터와 잔디관리 장비 공동 개발을 발표했다. 상용 출시, 현장 배치, 실측 성능은 미확인이다.

## 4 기술→산업 전달경로

- **브라우저 모델 → 기업 작업 → 운영 통제.** MolmoWeb 2는 브라우저 작업 성능을 다시 시험할 자료를 제공한다. CRM 플러그인과 DB 브랜칭은 별개의 사건이지만, 기업이 에이전트에 실제 작업을 맡길 때 권한·승인·격리·감사 로그가 함께 필요하다는 점을 보여준다. 세 제품이 서로 연동한다는 근거는 없다.
- **사용량 계측 → 예산 통제 → 비용 검증.** GitHub의 원시 토큰 수는 소비량을 보여주고, LiteLLM 릴리스 후보는 토큰 상한을 설정하는 수단을 제공한다. 실제 비용 절감 판단에는 가격·캐시·실패 재시도 비용을 별도로 반영해야 한다.
- **국내 모델 → 기존 유통 채널 → 실제 채택.** ‘모두의 AI’의 관전점은 모델 공개 자체보다 기존 채널에서 누가 어떤 기능을 실제로 쓸 수 있는지다. 발표만으로 이용률·유료 전환·품질을 판단할 수 없다.

## 5 AI Stack Signal Map

| 계층 | 확인된 신호 | 아직 확인할 것 |
|---|---|---|
| 물리 인프라 | COUPE 광 엔진 테이프아웃 | 첫 실리콘, 실측 링크 성능, 고객 평가 |
| 모델·학습 | MolmoWeb 2 및 SOV-Omni 가중치 공개; 영상·이미지 연구 논문 | 독립 재현, 한국어·외부 도메인 성능 |
| 런타임·운영 | Transformers 패치, LiteLLM 릴리스 후보, AWS 진단 기능 | 회귀 테스트, 부하 검증, 리전별 접근 |
| 도구·데이터 | Aurora 격리 브랜치, Copilot 커넥터와 토큰 계측 | 권한 상속, 실행 범위, 실제 청구와의 대조 |
| 업무·유통 | ChatGPTforce 베타, dots 확대, ‘모두의 AI’ 일정 | 기능별 실운영, 국내 접근 조건, 과금 |
| 안전·규제 | 미국 암호 전환 권고, EU 금지 적용 | 구체적 전환 계획, EU 지침·집행 후속 |

## 6 반증·과장·재현성 감사

아래 적용 항목은 모두 **독립 재현 미확인**이다. <br class="report-field-break" />Evidence A는 원자료의 존재를 뒷받침할 뿐, 수치의 일반화나 학습·평가 데이터 분리를 보증하지 않는다.

| 항목 | 과제·기준선·지표 | 조건·공개 한계·반증 기준 |
|---|---|---|
| MolmoWeb 2 | 웹 다단계 과제의 27B 지도학습 대비 RL: Online-Mind2Web 성공률 64.8%→75.3%, Odysseys 완전 완료율 37.8%→46.0% | Ai2 자체 비교. 가중치·데이터·평가 코드 공개. 라이브 사이트 변화와 오염 통제가 변수다. Claude Opus 4.6의 44.5%는 인용 비교치로, 동일 조건 재실행이 아니다. |
| SOV-Omni-1-Mini | 음성 지시·추론·모의 상담: Audio MultiChallenge 대화 통과 59.69%, Big Bench Audio 97.0%, τ-Voice 2.0 시나리오 해결 44.9%, VoiceBench 90.60. Big Bench 비교치는 GPT-Live-1 90.1%, GPT-Realtime-2.1 95.8% | 잡음·끼어들기가 있는 다회차 음성 과제와 모의 상담을 포함한다. 텍스트 출력 평가와 리더보드 인용은 종단간 음성 성능 검증이 아니며, 오염 통제도 미확인이다. |
| OpenAI 수요 분석 | GDPval 전문 과제에서 GPT-5.5 대비 GPT-5.6 개선과 19개 부서의 사용 비중 변화 상관계수 0.34. 별도로 4월 20일 대비 11월 22일 활성 기업 사용자당 주간 요청은 프런티어 3.5배, 전체 1.4배 | ChatGPT Business·Enterprise 자체 표본. 대표성·오염 통제 미확인. 상관관계는 인과가 아니며 요청은 매출이나 운영 배치를 입증하지 않는다. |
| Quartet4D | DSI-Bench·VLM4D 영상 질의응답 정확도. 지도학습·기하 정보 강화 모델, 고정 세계좌표·궤적 없음과 비교 | 주요 비교에서 백본·학습 데이터를 맞추고 동일 움직임의 좌표계를 바꿨다. 저자 실행 결과이며 데이터 오염과 외부 영상 도메인 일반화는 미확인이다. |
| DiffusionPOND | 이미지·영상 생성. 소수 단계·40단계 이미지 RL, 영상 4단계 초기화·50단계 기반 모델과 비교. 이미지 7개 중 6개 지표 우위, VBench 84.25, 14B Gemini 판정 품질 +20.1%·+10.9% 보고 | 보고된 이미지·영상 평가는 함수 평가 4회. 모델 심사 편향, 보상 과적합, 평가 오염을 배제하지 못했다. 맹검 인간 평가가 필요하다. |
| Beers | 이미지 생성·이해·편집. 유사 규모 통합 모델·기존 백본 대비 비교, RGB 정제 블록 3개 대 0개는 OneIG-Bench 5개 범주 평균 사용 | 통제 실험은 동일 생성 학습 데이터와 설정, 512×512·25단계·가이던스 2·시간 이동 1. 오염 미확인. 제로샷 다회차 편집은 예비 결과다. |
| Discovery Loop | 내부 연구·개발에서 인당 생산성 최소 10배 주장. 기준선은 창업자들의 이전 경험 | 고정 과제, 비교 대상, 지표 정의, 통제 절차가 미공개다. 검증할 수 없는 생산성 주장과 투자 공개를 분리했다. |
| Ora | 기존 웹 인터페이스 대비 에이전트용 인터페이스에서 과제 완료 170% 증가, 비용 95% 감소 주장 | 고객·파트너 대상 자체 비교. 사이트·과제 선정, 독립 평가용 과제 분리, 모델 조건, 비용 산식이 미확인이다. |
| OpenAI 정렬 측정 | 정적 시험과 유사 내부 운영 상황의 경고 준수·모델 순위 전이 비교. 수치 기준선 없음 | 이전 연구를 인용한 방법 공개다. 시험 인식, 희귀 실패 누락, 가드레일에 의한 실패 가림, 오염 가능성이 남는다. 운영 실패율은 추정할 수 없다. |

별도 점검: 광 엔진의 200 Gbps는 실측이 아닌 설계 목표이며, AWS 진단에 활용됐다는 지원 사례 수는 성능 지표가 아니다. Salesforce·dots 고객 사례와 Anthropic 선거 표본은 통제 벤치마크가 아니다. 선거 관련 악용이 드물게 **관찰**됐다는 결과는 탐지하지 못한 악용까지 드물었다는 뜻이 아니다. 결제 사건의 AI 귀속도 중간 신뢰도에 그친다.

## 7 다음 확인 일정

| 시점 | 확인할 것 |
|---|---|
| 2026-12-15 예정 | ‘모두의 AI’ 3종의 채널별 실제 접근, 자격, 가격, 활성 기능 |
| 2027-01-08 | EU 금지 이행지침 의견수렴 종료 이후 지침과 DSA 정보 요청 후속 조치 |
| 2027-01-14 예정 | dots Enterprise 과금 개시, 기존 Work·Codex 사용 한도와의 관계 |
| 2027년 초 예정 | 적격 Slack 워크스페이스의 Slackbot 음성 제공 여부. ChatGPTforce 플러그인과 별개 |
| 2027년 중후반 / 후반 예정 | Jio–Accenture 합작 운영 개시·출자 확인 / 영국 클라우드 조달 첫 단계와 공급사 자격 공고 |
| 날짜 미정 | 브라우징·음성 독립 재현, Aurora 마스킹·격리와 서울 지원, 광 엔진 첫 실리콘, 한국 AI 세부 예산·발주, TYM 현장 시험, 결제사·카드사 확인 |

## 8 Coverage Audit

**완료: 10/10.** 아래 10개 영역 모두 최종 연구 결과를 제출했다. 두 패스 숫자는 `search_audit`가 제공된 경우에만 표기했다. 미제공 영역은 `coverage_notes`의 탐색과 후속 확인·제외 근거를 요약했다. ‘제출’은 각 연구자의 `events` 배열 항목 수로 전체 검색 후보 수가 아니며, Watchlist도 제외한다. ‘검증’은 중앙 편집에서 기간·근거 기준을 통과한 범주별 제출 건수(범주 간 중복 제거 전), ‘포함’은 정본을 배정한 건수다.

| 영역 | 완료 | 제출 | 검증 | 포함 | 목표 3 대비 부족 | 탐색·후속 확인 및 최종 판정 |
|---|---|---:|---:|---:|---:|---|
| Frontier Models | 완료 | 3 | 3 | 3 | 0 | 연구소·Hugging Face·논문·언론 검색 후 원문 확인. DR Tulu 2는 12월 1일자, Anthropic 모델 공지는 날짜 귀속 불명확. 출시 2건과 수요 공개 1건이며 출시 3건이 아니다. |
| AI Research | 완료 | 3 | 3 | 3 | 0 | 논문·연구소·언론 검색 후 arXiv v1 시각을 확인했다. Freehand·Neso·EvalOpt는 큐레이션 날짜를 원공개로 대체하지 않았다. |
| Agents/Developer Tools | 완료 | 4 | 4 | 3 | 0 | 영·한 뉴스 검색 후 AWS·GitHub 공지와 아카이브를 확인했다. Salesforce 건은 Enterprise 정본으로 통합, Grok Build 보도는 컷오프 이후다. |
| Open Source/Repos | 완료 | 3 | 3 | 2 | 1 | GitHub API와 모델·코드 원문에서 3건 확인했지만 MolmoWeb 2는 Frontier에 정본 배정. DR Tulu 2·llama.cpp Qwen4는 기간 밖, Cursor는 코드 릴리스가 아니며 영·한 검색도 대체 근거를 주지 못했다. |
| Chips/Compute/Infrastructure | 완료 | 3 | 3 | 2 | 1 | 일반·전문·한국 매체 탐색 후 AWS 타임스탬프와 Ayar 원문 확인. Aurora는 Agents에 배정. Trainium3SR·Waymo–AMD 등은 12월 1일 원공개, The Register의 광 엔진 보도는 제외 경계와 같았고 일부 추출은 제한됐다. |
| Enterprise/Applications | 완료 | 3 | 2 | 2 | 1 | 기업 원문과 영·한 매체를 확인했으나 일부 추출이 제한됐다. AWS–Anthropic은 12월 2일자 기업 기사가 있어도 인프라 연구자가 확인한 최초 발표는 12월 1일이며 기간 내 최초 시각이 불명확하다. Missionforce·AWS–OpenAI도 12월 1일 공개여서 대체하지 않았다. |
| Funding/M&A/Business | 완료 | 4 | 4 | 3 | 0 | 통신사·기업·전문지 검색 후 공식 공시와 TechCrunch 메타데이터 확인. Ora는 Agents에서 본 기사로 날짜가 확정되지 않았으나 Funding의 회사 원문 날짜가 기준을 충족했다. Salesforce는 Enterprise로 통합, Manifest·Cursor의 해당 보도는 기간 밖이다. |
| Safety/Evaluation/Security | 완료 | 4 | 4 | 4 | 0 | 정부·기업·언론 검색과 원문 확인. ISP 침입 보도는 종료 28분 뒤였고, Claude 웰빙 관찰 연구는 구체적 보호장치나 실패 평가가 아니었다. 일부 직접 접근은 제한됐다. |
| Policy/Geopolitics | 완료 | 3 | 3 | 3 | 0 | `search_audit`: 초기 0, 표적 3, 검증 3, 부족 0. 첫 패스는 무관·기간 외 결과와 HTTP 429로 0건. 둘째 패스에서 정부·전문지 사이트로 직접 전환해 3건을 확인했다. Federal Register 검색은 0건, BIS 공지는 11월 16일자였다. |
| Korea Exposure | 완료 | 3 | 3 | 3 | 0 | 영·한 검색 후 국내 매체·정부·기업 피드를 직접 확인했다. IFLINE은 11월 30일 출시, SKT 조직개편 확정은 컷오프 이후, Pickle 회의는 구속력 있는 조치를 확인하지 못했다. |

**기간·중복 판정:** 정확한 시각이 있으면 시작 포함·종료 제외를 적용했다. 날짜만 제공된 원자료는 번들의 달력일 겹침 규칙을 적용했으며 06:00 이전 게시를 별도로 확인했다고 보지 않는다. 제출 33건 중 AWS–Anthropic 1건을 기간 근거 부족으로 제외했다. 통과한 32개 제출 건에서 MolmoWeb 2 중복 1건, Aurora 브랜칭 중복 1건, ChatGPTforce/파트너십 중복 2건을 합쳐 고유 28건을 남겼다. dots 플랜 확대와 SOV-Omni 가중치 공개는 CRM 통합과 별개다. C등급은 원장에 포함하지 않았다.

### Watchlist (미확인 후보)

- 후보: OpenAI reverses its planned cutoff of model access for Grok Build, formerly Cursor (미포함 사유: <br class="report-field-break" />Evidence B 보도는 12월 3일 11:10 KST로 컷오프 이후이며, OpenAI 자료는 8월 기사 업데이트 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/02/openai-reverses-cursor-cutoff-after-new-deal-with-spacex/))
- 후보: Nvidia details export-control measures in prepared Senate testimony (미포함 사유: <br class="report-field-break" />Evidence B 국내 보도는 컷오프 이후이며, 상원 원문은 접근 제한으로 최초 게시 시점을 직접 확인하지 못함 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261203191843))
- 후보: ETNews reports possible December rollout of Meta’s Muse in Korea (미포함 사유: <br class="report-field-break" />Evidence C 익명 업계 소식통 단독 보도로, 확정 출시일·실명 국내 파트너·가동 서비스 없음 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261202000353))

- **수록 사건 수:** 28
