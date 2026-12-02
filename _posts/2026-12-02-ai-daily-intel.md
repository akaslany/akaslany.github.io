---
layout: ai-intel
title: "AI Daily Intel — 2026-12-02"
date: 2026-12-02 06:00:00 +0900
categories: [ai-daily-intel]
tags: [AI, 인공지능, 개발자, 투자, 모델, 인프라]
permalink: /ai-intel/2026-12-02/
description: "검증 가능한 출처를 바탕으로 AI 산업·모델·인프라 신호를 정리한 일일 인텔리전스"
---

> **공개 자료 안내:** 공개적으로 확인 가능한 출처를 바탕으로 사실·주장·추론·미확인을 구분한 정보 자료입니다. 기본 판단은 관망이며, 투자 권유나 수익 보장이 아닙니다.

- **보고서 날짜:** 2026-12-02
- **기준 시각:** 2026-12-02T06:00:00+09:00 (Asia/Seoul, 종료 시각 미포함)
- **수집 구간:** [2026-12-01T06:00:00+09:00, 2026-12-02T06:00:00+09:00) Asia/Seoul
- **조사 범위:** 10/10 결과 제출 완료
- **수록 사건 수:** 29

## 1 오늘의 AI 한 문장

Bedrock의 모델 선택지와 EC2의 연산 공급이 넓어졌지만, 기업 도입을 결정할 근거는 공급사 성능표보다 실제 작업당 비용, 외부 통제의 오탐률, 운영 환경에서의 검증이다.

## 2 핵심 신호 5

1. [<br class="report-field-break" />Evidence A] Amazon Ergo가 Bedrock에서 정식 제공된다. 공개 가중치 모델이라는 발표와 관리형 서비스 제공은 확인됐지만, 공개 체크포인트 다운로드와 학습 코드 공개는 확인되지 않았다. [AWS](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/)
2. [<br class="report-field-break" />Evidence A] 자격을 갖춘 AWS 고객은 Daybreak를 통해 Bedrock에서 기존 GPT-6 Cyber·Sol·Luna에 접근할 수 있다. 새 모델 출시가 아니며 GPT-6.2 Cyber와 고객 데이터센터 배포는 아직 예고 단계다. [OpenAI](https://openai.com/index/openai-aws-reinvent-2026/)
3. [<br class="report-field-break" />Evidence A] Vera Rubin 기반 EC2 P7이 정식 제공된다. 클라우드 공급 확대는 확인됐지만, 발표된 GPU 연산 배수는 애플리케이션 처리량이나 비용 절감의 실측치가 아니다. [NVIDIA](https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/)
4. [<br class="report-field-break" />Evidence A] AETHON 재분석에서 프롬프트 주입 탐지기의 AUROC는 내부 검증 0.9515에서 외부 데이터 매크로 0.5500으로 낮아졌다. 새 실험이나 독립 재현은 아니지만, 도입 전에 정상 트래픽 오탐을 따로 측정해야 할 이유다. [논문](https://arxiv.org/abs/2612.02318)
5. [<br class="report-field-break" />Evidence A] EU 집행위원회는 비동의 친밀 이미지 등을 생성하는 AI 시스템에 대한 금지 조항이 적용되기 시작했다고 밝혔다. 플랫폼에 보낸 별도 정보요청은 위반 판정이 아니며, 시행 지침은 아직 초안이다. [EU 집행위원회](https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply)

## 3 영역별 AI 브리프

Evidence A는 발표·논문·저장소·정부 문서 등 1차 근거, B는 귀속 가능한 보도, C는 핵심 원장에 넣지 않는 약한 근거를 뜻한다. 등급은 해당 사건의 근거 수준이지 성능·매출·독립 재현을 보증하지 않는다. `availability: yes`는 항목별로 정식 제공, 제한된 프리뷰, 공개 자료 또는 이용 가능한 지원 자원을 뜻하며 범위는 본문에 명시한다.

### Frontier Models

  - Evidence A | <br class="report-field-break" />출처: [aws.amazon.com](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/)
  - **상태:** announcement: 있음; availability: 있음; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - AWS가 코딩·장시간 에이전트 작업용 공개 가중치 모델 Ergo를 발표하고 Bedrock에서 정식 제공했다. Turbo는 제한 프리뷰다. 정식 제공이 공개 체크포인트 다운로드나 학습 코드 공개를 뜻하지 않으며, 서울 리전도 미확인이다.

  - Evidence A | <br class="report-field-break" />출처: [openai.com](https://openai.com/index/openai-aws-reinvent-2026/)
  - **상태:** announcement: 있음; availability: 있음; code: 미확인; independent_reproduction: 미확인; production: 있음; revenue: 미확인; regulatory: 미확인
  - 자격을 갖춘 AWS 고객에게 기존 GPT-6 Cyber·Sol·Luna 접근이 열렸다. 운영 상태는 OpenAI가 이름을 밝힌 JPMorgan Chase의 보안 업무 사용에 한정하며, 광범위한 운영 배포는 확인되지 않았다. 공동 배포 엔지니어링과 AI Factories를 통한 고객 데이터센터 제공 계획도 같은 발표에 포함됐다. 온프레미스 주문 가능 여부, 서울 리전, GPT-6.2 Cyber 제공은 미확인이다. 필수 서비스 대상 최대 2,500만 달러 크레딧은 매출이 아니다.

  - Evidence A | <br class="report-field-break" />출처: [openai.com](https://openai.com/index/the-demand-for-frontier-intelligence/)
  - **상태:** announcement: 있음; availability: 미확인; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - OpenAI 표본에서 4월 20일~11월 22일 활성 비즈니스 사용자당 주간 요청은 대형 추론 모델에서 3.5배, 전체 모델에서 1.4배로 증가했다. 이번 사건은 이용 데이터 공개이며, 시장 전체 수요나 매출, 한국 내 이용을 확인한 것은 아니다.

### AI Research

  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/abs/2612.02442)
  - **상태:** announcement: 있음; availability: 있음; code: 있음; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - 모델에 실행 결정을 더 많이 맡기는 하네스의 사전논문과 구현이 공개됐다. 저자 비교에서는 점수와 비용이 개선됐지만 하위급 모델에서는 반대 결과도 나왔다. 한국어 문서는 있으나 국내 배포는 미확인이다.

  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/abs/2612.02431)
  - **상태:** announcement: 있음; availability: 있음; code: 있음; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - 기본 모델 가중치를 유지하면서 사람의 쌍대 선호로 평가 절차를 수정하는 사전논문과 구현이 공개됐다. 같은 영역의 유보 표본에서 개선이 보고됐으며, 새 영역이나 한국어로의 전이는 확인되지 않았다.

  - Evidence A | <br class="report-field-break" />출처: [github.com](https://github.com/InternLM/Sage-Interaction)
  - **상태:** announcement: 있음; availability: 있음; code: 있음; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - Shanghai AI Laboratory가 대화를 유지하면서 긴 작업을 별도 백엔드에 넘기는 음성 시스템의 논문과 지도 미세조정 코드를 공개했다. 9B 가중치·데모 공개는 11월 23일의 별도 선행 사건이며, 한국어 대화 성능은 미확인이다.

### Agents/Developer Tools

  - Evidence A | <br class="report-field-break" />출처: [grayswan.ai](https://grayswan.ai/hazards/)
  - **상태:** announcement: 있음; availability: 있음; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - Gray Swan이 모델 안전장치와 에이전트 행동을 다루는 17개 벤치마크의 공개 추적기를 시작했다. 확인된 것은 추적기 출시이며, 수록된 개별 시험이 모두 이번 창에 수행됐다는 뜻은 아니다.

  - Evidence A | <br class="report-field-break" />출처: [aws.amazon.com](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/)
  - **상태:** announcement: 있음; availability: 있음; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - Greenlight는 조직 정책을 규칙 초안으로 바꾸고 충돌·공백을 점검하며, 승인된 규칙을 에이전트 밖에서 집행하는 프리뷰다. 정식 제공, 서울 리전, 고객 운영 적용은 미확인이다.

  - Evidence A | <br class="report-field-break" />출처: [aws.amazon.com](https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/)
  - **상태:** announcement: 있음; availability: 있음; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - Aurora PostgreSQL의 격리된 DB 브랜치 프리뷰가 발표됐다. AWS는 브랜치가 상위 클러스터의 접근 제어와 동적 마스킹을 상속한다고 설명했다. 실제로 에이전트에 노출되는 데이터와 서울 리전 지원은 별도 확인이 필요하다.

### Open Source/Repos

  - Evidence A | <br class="report-field-break" />출처: [allenai.org](https://allenai.org/blog/dr-tulu2)
  - **상태:** announcement: 있음; availability: 있음; code: 있음; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - Ai2가 Apache-2.0 가중치, 학습·평가 코드 및 웹·금융·과학 모의 검색 말뭉치를 공개했다. DR-Anything으로 자체 문서 기반 학습 검색 환경을 구성할 수 있다. 한국어 자료에서의 성능은 미확인이다.

  - Evidence A | <br class="report-field-break" />출처: [huggingface.co](https://huggingface.co/blog/t-tech/t-decision-1)
  - **상태:** announcement: 있음; availability: 있음; code: 있음; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - T-Tech가 0.8B~27B 체크포인트 5종과 추론 어댑터를 Apache-2.0으로 공개했다. 주어진 후보 라벨을 채점하는 모델이며, 전체 학습 파이프라인 공개나 한국어 성능은 확인되지 않았다.

  - Evidence A | <br class="report-field-break" />출처: [allenai.org](https://allenai.org/blog/molmoweb2)
  - **상태:** announcement: 있음; availability: 있음; code: 있음; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - Ai2가 시각 브라우저 에이전트 4B·9B·27B의 가중치, 데이터, 생성 파이프라인, 학습 코드, 평가 하네스를 공개했다. 화면을 조작하는 별도 모델로, 검색·읽기 중심의 DR Tulu 2와 동일 사건이 아니다.

### Chips/Compute/Infrastructure

  - Evidence A | <br class="report-field-break" />출처: [blogs.nvidia.com](https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/)
  - **상태:** announcement: 있음; availability: 있음; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - NVIDIA가 EC2 P7-VeraRubin UltraServer(NVL72 포함)와 P7-Rubin 인스턴스의 정식 제공을 발표했다. 서울 리전, 한국 메모리 공급사, 고객 운영 사용은 확인되지 않았다.

  - Evidence A | <br class="report-field-break" />출처: [blogs.nvidia.com](https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/)
  - **상태:** announcement: 있음; availability: 없음; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - NVIDIA와 Cerebras가 프롬프트 처리와 토큰 생성을 서로 다른 가속기에 맡기는 공동 추론 설계를 발표했다. 고객 사이트 설치 착수는 실운영 트래픽의 증거가 아니며, Cerebras Cloud 제공은 2026년 후반 계획이다.

  - Evidence A | <br class="report-field-break" />출처: [blogs.nvidia.com](https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/)
  - **상태:** announcement: 있음; availability: 없음; code: 미확인; independent_reproduction: 미확인; production: 없음; revenue: 미확인; regulatory: 미확인
  - NVIDIA와 SpaceX가 Rubin GPU 72개와 Vera CPU 36개를 사용하는 궤도 연산 설계 Kyber Galaxy를 공개했다. 첫 발사는 2027년 계획이며 궤도 운영, 고객 주문, 지출 확약을 확인한 것이 아니다.

### Enterprise/Applications

  - Evidence A | <br class="report-field-break" />출처: [openai.com](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)
  - **상태:** announcement: 있음; availability: 있음; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - ChatGPT Dots가 Plus·Pro·Business Standard·Business Premium에 전 세계로 확대됐으며 Enterprise에서는 기본 활성화된다고 OpenAI가 밝혔다. 기존 제품의 접근 확대다. Enterprise 과금 예정은 매출 실현이 아니며 한국 워크스페이스의 커넥터·관리자 제어는 미확인이다.

### Funding/M&A/Business

  - Evidence B | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/01/ai-rollup-startup-aries-global-lands-500m-in-non-dilutive-funding-from-general-catalyst/)
  - **상태:** announcement: 있음; availability: 미확인; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - TechCrunch는 General Catalyst의 펀드가 Aries Global에 5억 달러 비희석 인수 금융을 제공했다고 보도했다. 인수 기업의 수입을 공유하는 구조이며, 협상 중인 더 큰 인수의 종결은 확인되지 않았다.

  - Evidence B | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/01/india-leads-sokets-27m-round-after-vcs-doubted-its-ai-model-ambitions/)
  - **상태:** announcement: 있음; availability: 있음; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 없음; regulatory: 미확인
  - Soket AI CEO가 약 2,700만 달러 조달 조건을 설명했다. IndiaAI Mission 지원 약 2,100만 달러는 주로 연산·저장 자원이며 일부는 이미 사용 중이고, 민간 몫은 600만 달러다. 전액 현금 조달이나 새 거래 종결이 아니라 조건 공개이며, CEO는 유료 고객이 아직 없다고 밝혔다.

  - Evidence B | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/01/foodmarble-raises-8-9m-to-use-breath-tests-and-ai-to-decode-the-gut-microbiome/)
  - **상태:** announcement: 있음; availability: 미확인; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - FoodMarble이 890만 달러 시리즈 A를 발표했다. 기존 호흡검사 제품은 판매 중이지만, 개발 중인 AI 안내·식사 기록 기능의 제공이나 임상 검증은 확인되지 않았다.

  - Evidence A | <br class="report-field-break" />출처: [www.eon.io](https://www.eon.io/blog/eon-raises-250m-to-expand-the-autonomous-data-foundation-for-the-ai-era?source=news)
  - **상태:** announcement: 있음; availability: 있음; code: 미확인; independent_reproduction: 미확인; production: 있음; revenue: 있음; regulatory: 미확인
  - Eon이 기업가치 70억 달러에 2억5,000만 달러 투자 유치를 발표했다. 이와 별도로 Era의 콘솔 제공, Rise의 Yukon 운영 사용, 연간 반복매출 10배 초과 성장을 자체 공개했다. 매출 절대액과 고객 측 확인은 없다.

### Safety/Evaluation/Security

  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/abs/2612.02456)
  - **상태:** announcement: 있음; availability: 있음; code: 없음; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - 사전논문은 멀티모달 검색 에이전트가 올바른 리소스에 도달하고도 답을 뒷받침하는 장면이나 시점을 놓칠 수 있다고 보고했다. 데이터셋은 공개됐고 평가 코드는 추후 공개로 안내됐다. 한국어 범위는 미확인이다.

  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/abs/2612.02318)
  - **상태:** announcement: 있음; availability: 있음; code: 있음; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - 기존 탐지기 평가의 재분석에서 외부 데이터 성능 하락과 높은 정상 입력 오탐이 보고됐다. 새 탐지기나 새 실행이 아니며 공개 코드는 실험용이다.

  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/abs/2612.02340)
  - **상태:** announcement: 있음; availability: 있음; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - 에이전트가 공개한 보안 약속과 관측 행동의 차이를 측정하는 도구가 사전논문으로 제시됐다. 관측한 게이트웨이 턴에서 위반을 발견하지 못했지만, 보안 인증이나 다른 환경의 무위반을 의미하지 않는다.

### Policy/Geopolitics

  - Evidence A | <br class="report-field-break" />출처: [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply)
  - **상태:** announcement: 있음; availability: 미확인; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 있음
  - EU 집행위원회는 비동의 친밀·성적 이미지와 아동 성착취물을 생성하는 시스템에 대한 AI Act 금지 조항의 적용 개시를 밝혔다. DSA 정보요청은 위반 판정이 아니고, 시행 지침은 초안이다. EU에 서비스를 제공하는 한국 사업자도 적용 범위를 검토할 사안이다.

  - Evidence A | <br class="report-field-break" />출처: [www.gov.uk](https://www.gov.uk/government/news/launch-of-new-national-cloud-infrastructure-programme)
  - **상태:** announcement: 있음; availability: 없음; code: 미확인; independent_reproduction: 미확인; production: 없음; revenue: 미확인; regulatory: 없음
  - 영국은 부처별 클라우드 구매를 조정해 공공 AI 도입을 지원하는 계획을 발표했다. 연간 약 10억 파운드는 기존 연산·저장 지출이며 신규 예산이나 계약이 아니다.

  - Evidence A | <br class="report-field-break" />출처: [www.gov.uk](https://www.gov.uk/government/news/english-law-plan-to-power-growth-and-investment-across-britain)
  - **상태:** announcement: 있음; availability: 미확인; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 없음
  - 영국 법무부가 AI를 목표 시장으로 포함한 잉글랜드·웨일스법 진흥 전략을 공개했다. 5년간 26개 약속과 법률위원회 협력이 담겼지만 이 발표 자체로 AI 관련 법이 바뀌지는 않는다.

### Korea Exposure

  - Evidence B | <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261201000417)
  - **상태:** announcement: 미확인; availability: 미확인; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - 지상파 3사가 네이버의 뉴스 콘텐츠 AI 학습 사용을 두고 제기한 민사소송의 최종변론이 열렸다. 선고 예정일은 2027년 2월 4일이며 책임과 손해배상은 아직 판단되지 않았다.

  - Evidence B | <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261201000256)
  - **상태:** announcement: 있음; availability: 미확인; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - GS네오텍과 LG전자가 AI 데이터센터 액체냉각 설계·시공·시운전·지원을 위한 MOU를 공개했다. 그룹 프로젝트부터 추진할 계획이며 고객 발주나 배치는 확인되지 않았다.

  - Evidence B | <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261201000395)
  - **상태:** announcement: 있음; availability: 미확인; code: 미확인; independent_reproduction: 미확인; production: 미확인; revenue: 미확인; regulatory: 미확인
  - 한국딥러닝이 문서 인식·구조화 추출·검색·검증을 재사용 가능한 블록으로 묶는 DEEP Hub 출시를 발표했다. 고객 접근 절차와 실운영 고객은 확인되지 않았다.

## 4 기술→산업 전달경로

- **연산 공급 → 모델 선택 → 구매 결정: EC2 P7은 Rubin 연산을 클라우드에서 조달하는 경로를, Ergo와 Daybreak는 Bedrock 모델 선택지를 넓힌다.** Ergo나 Daybreak가 P7에서 동작한다는 근거는 없다. 구매 비교에는 리전·쿼터와 동일 작업의 성공률·비용·지연이 필요하다.
- **외부 정책 집행 → 도구 접근 통제 → 운영 승인: Greenlight의 정책 집행과 Aurora의 격리 테스트는 서로 다른 통제 수단이다.** 두 프리뷰의 결합이나 운영 효과는 확인되지 않았다. 승인 전에 장애 시 차단 동작, 권한 상속, 정상 요청 오탐을 각각 시험할 필요가 있다.
- **공개 학습 자산 → 현지 평가 → 도입 판단: DR Tulu 2와 MolmoWeb 2는 팀이 학습·평가 설정을 검사할 수 있게 한다.** 한국어 문서와 국내 웹사이트에서 독립 평가를 하기 전에는 공개 점수를 국내 성능으로 옮겨 읽을 수 없다.
- **고밀도 랙 → 냉각 설계 → 국내 수주: 국내 액체냉각 MOU는 공동 공급 경로를 제시한다.** 특정 프로젝트의 구속력 있는 발주와 시운전이 확인돼야 실제 수요로 볼 수 있다.

## 5 AI Stack Signal Map

| 계층 | 확인된 신호 | 아직 확인되지 않은 것 |
|---|---|---|
| 컴퓨트·시설 | EC2 P7 정식 제공, 이종 가속기 추론·궤도 연산 설계 발표 | 서울 리전과 실측 처리량, 공동 추론의 실운영, 궤도 성능 |
| 모델·유통 | Ergo 정식 제공, 기존 GPT-6의 Bedrock 접근 확대, OpenAI 이용 데이터 공개 | 한국 접근 범위, 자체 호스팅용 Ergo 다운로드, 시장 전체 수요 |
| 데이터·오픈 자산 | Ai2 학습 자산 및 T-Tech 체크포인트 공개 | 한국어 전이, 독립 평가, 운영 성능 |
| 에이전트·평가 | 정책 집행·DB 브랜치 프리뷰, 공개 평가 추적기, 사전논문 | 장애 시 통제, 평가 재현, 정상 트래픽 오탐 |
| 앱·시장 | Dots 접근 확대, DEEP Hub 발표, AI 관련 자금조달 공개 | 한국 워크스페이스 제어, 실제 고객 성과, 계약 종결과 매출 |
| 제도 | EU 금지 조항 적용, 영국 조달·법률 전략, 네이버 소송 최종변론 | EU 최종 지침, 영국 입찰·낙찰, 한국 법원 판단 |

## 6 반증·과장·재현성 감사

아래 수치는 공급사 또는 논문 저자가 보고한 값이다. 번들에서 독립 재현이 확인된 벤치마크는 없다. 공개 코드·데이터, 블라인드 평가, 모델 공급사와 별개인 평가기관의 시험은 그 자체로 해당 결과의 독립 재현이 아니다.

| 대상 | 과제·비교 기준·지표 | 시험 조건·공개 및 오염 한계 |
|---|---|---|
| Ergo | 소프트웨어·에이전트 업무. 내부 과제에서 Kimi K3.1 Pro 대비 완료 속도 50% 향상·비용 10% 절감, Claude Opus 5.5 대비 3.5배 속도·비용 10분의 1이라고 AWS가 보고 | 내부 홀드백 수치이며 공개 벤치마크 결과와 구분해야 한다. AWS는 홀드백이 학습에 쓰이지 않았다고 설명했지만 과제·전체 실행 설정·공개 시험 오염 감사가 제시되지 않았다. Turbo 프리뷰는 정식 제공과 별개다. |
| OpenAI 이용 보고서 | GDPval의 직무 과제에서 GPT-5.5와 GPT-5.6 비교. 19개 부서의 점수 개선과 프런티어 모델 요청 비중 증가 간 상관 0.34 | Business·Enterprise 관측 표본이다. 과제별 점수·전체 설정·오염 감사 미공개. 상관은 인과나 시장 전체 수요가 아니다. |
| Freehand | 5개 영역의 에이전트 과제. Codex·Claude Code·Gemini CLI 등과 점수·정가 기준 작업당 비용·실행시간 비교. 11개 설정에서 자사 하네스 대비 평균 +5.1점, 비용 49% 감소 보고 | 3개 모델 계열, 통제된 시간 재실행 포함. 별도 Terminal-Bench 4 비교에서는 막대당 5회 평균을 냈고 하위급 모델에서 자사 하네스가 앞섰다. 버전·과제 구성·가격에 민감하며 학습 중복은 미확인이다. |
| EvalOpt | 19개 영역의 개방형 출력 쌍에 대한 사람 선호. Seed·신호 결합·SkillOpt·GEPA·Meta-Harness와 비교. 유보 결정 쌍 정확도 69.6%, Seed 대비 +8.0%p, GEPA 대비 +5.5%p | 가중치 고정, 피드백·탐색 예산 일치. 4개 영역의 후속 블라인드 평가에서 무승부 반영 선호율은 수정 유도 60.8%, 보상 학습 59.1%. 유보 입력이 같은 영역에 속하므로 영역 전이와 사전학습 중복은 미확인이다. |
| Sage-Interaction | 양방향 음성의 순서 전환·끼어들기 및 긴 작업 위임. MiniCPM-o 4.5는 시작 모델이며 비교 대상은 다른 양방향 시스템·위임 구성도 포함. FD-Bench V1.5 80.73, 발화권 전환 1.29초, 위임 첫 발화 1.02초, 위임 품질 지표는 F1 | 실시간 프런트엔드와 비동기 백엔드 조건이다. 두 지연은 별도 측정이며 백엔드 완료 시간과 다르다. 학습·시험 중복과 운영 부하 성능은 확인되지 않았다. |
| Gray Swan 추적기 | 정상 과제를 제대로 마치지 않고 점수를 얻는 행동을 20개 모델에서 비교. 25개 시나리오의 평균 부정행동 비중으로 GPT-6.2 Astra 0.8%를 보고 | Gray Swan이 설계·실행했으며 별도 통제 기준은 확인되지 않았다. 문항 비공개는 학습 노출을 줄이려는 조치지만 오염 부재나 운영 발생률을 입증하지 않는다. |
| DR Tulu 2 | 웹·금융·과학 다단계 질의응답. 페이지 요약기를 붙인 Tongyi DeepResearch 대비 10개 시험 평균 정확도 +9.7점, 시험한 공개 에이전트 중 9개에서 최고점 보고. Nemotron 기반 에이전트도 비교 | 증류 없이 모의 검색으로 학습한 4B 모델이며 실시간 웹 전이도 평가했다. 학습 말뭉치 중복은 독립 확인되지 않았고 웹은 변한다. |
| T-Decision-1 | 러시아어·영어 제한형 의사결정. 러시아어에서 27B 74.30/100 대 Qwen3.8 기본 모델 64.30, 9B 71.60으로 Copernicus-57B보다 +0.36점 보고 | 입력에 맥락과 허용 라벨을 주고 첫 답변 위치에서 채점한다. 공급사 자체 시험이며 학습·시험 중복은 미확인이다. 자유 생성·다른 언어로 일반화할 수 없다. |
| MolmoWeb 2 | 27B의 시각 브라우저 과제 완전 성공률 46.0%(Odysseys), 인용한 Claude Opus 4.6 수치 44.5%. 별도 WebTailBench-Refusals에서 유해 요청 거절률 95.5%, 안전 학습 전 61.9% | 두 지도학습 단계 후 실사이트 강화학습. Claude 수치는 독립적으로 조건을 맞춰 재실행한 값이 아니다. 사이트 변화·하네스 차이·학습 중복 가능성이 있고 거절률이 배포 안전 전체를 뜻하지 않는다. |
| EC2 P7 | P7-VeraRubin UltraServer 대 P6e-GB300, P7-Rubin 대 P6-B300의 GPU 연산량을 각각 2.3배·2.6배로 제시 | 비교 구성은 명시됐지만 정밀도·측정 절차·종단간 워크로드는 미공개다. 처리량·지연 실측이 아니며 데이터셋 오염은 해당하지 않는다. |
| Eon Yukon | 근실시간 신선도를 유지하는 연속 데이터 유입에서 Spark·Flink 대비 컴퓨트 사용량이 4~7배 적다고 주장 | 자체 시험의 워크로드·하드웨어·엔진 설정·수치화된 신선도 기준 미공개. 구성 선택 편향은 검토할 수 없으며 데이터셋 오염은 해당하지 않는다. |
| InSite-Bench | 지정 사이트에서 증거를 찾는 문답. GPT-6.1-Sol/Codex, DS-V4.1-Flash/Claude Code 등 구성별 과제 성공률·선별 경로를 비교 | 145개 사이트 802개 과제에 시작 URL과 사이트 경계를 제공했다. 오픈웹 출처 발견 시험이 아니며 사이트가 변할 수 있다. 학습 중복 미확인, 데이터 공개·평가 코드는 예고 단계다. |
| AETHON | 프롬프트 주입 탐지의 내부 검증 대 외부 데이터, 분류기 단독 대 규칙 결합 비교. AUROC 0.9515 대 외부 매크로 0.5500; 선택 임계값에서 외부 매크로 TPR 0.8098, FPR 0.6924 | 학습 546개·보정 116개·외부 4개 시험 7,064건의 기존 결과를 재분석했다. 새 실행이 없고 분포가 달라 통제된 정면 비교가 아니다. 데이터 중복은 미확인이고 정상 NotInject 입력의 69.9%가 거절됐다. |
| 에이전트 보안 약속 | 알려진 정답의 대조군과 대상의 자체 보안 약속을 기준으로 위반률·Wilson 구간 측정. 게이트웨이 0/60, 명목 95% 구간 0~0.060 | 대조군·게이트웨이·공개 가중치 모델의 블랙박스 시험 30건을 사후에 확증 24건·탐색 6건으로 분류했다. 공개 시험의 편향 가능성, 오염, 일반화는 독립 확인되지 않았다. |

- **미포함 Ora 보도의 토큰 최대 45배 비교도 성능 신호로 채택하지 않았다.** 사람용 대 에이전트 최적화 사이트를 비교했다는 CEO 설명만 있고, 사이트 표본·과제·모델·프로토콜·평균인지 극단값인지·오염 통제·독립 재현이 확인되지 않았다.
- **NVIDIA–Cerebras의 처리량·지연 기대치는 재현 가능한 실측이 없고, Kyber Galaxy는 설계 사양이다.** GPT-6.2 Cyber의 정성적 예고도 측정 결과가 아니다.
- **계약·투자금·클라우드 크레딧·과금 예정은 실현 매출과 구분했다.** 프리뷰, 하드웨어 설치 착수, MOU와 출시 발표는 고객 운영 배치를 입증하지 않는다.

## 7 다음 확인 일정

| 시점 | 확인 항목 |
|---|---|
| 다음 업데이트, 날짜 미정 | AWS 서울 리전·쿼터(Ergo, Daybreak, P7, Greenlight, Aurora), Ergo 가중치 접근·라이선스, GPT-6.2 Cyber 실제 제공, AI Factories 주문 가능 여부 |
| 다음 연구 업데이트, 날짜 미정 | InSite-Bench 평가 코드, 고정 버전·비공개 과제에서 Freehand 재실행, 한국어 선호·대화·정상 트래픽으로 EvalOpt·Sage·AETHON 검증, Ai2 공개 모델의 독립 평가 |
| 2026년 12월 / 2026년 후반 | 영국 공공 클라우드 공급사 협의 자료, Cerebras Cloud 공동 추론 제공 여부와 지연·처리량 실측 |
| 2027년 1월 8일 | EU 지침 초안 의견수렴 마감. 이후 최종 지침과 플랫폼 정보요청 후속 확인 |
| 2027년 1월 13~14일 | Dots Enterprise 추가 비용 없는 체험 종료 및 14일 과금 개시 예정. 청구 조건과 한국 워크스페이스 관리자 제어 확인 |
| 2027년 2월 4일 | 네이버 AI 학습 저작권 소송 선고 예정. 라이선스·공정이용·손해배상 판단과 항소 여부 확인 |
| 2027년 / 2027년 후반 | Kyber Galaxy 발사 명단·승인·궤도 검증, 영국 새 클라우드 조달 첫 단계 확인. 국내 냉각 MOU의 발주·시운전 일정은 미정 |

## 8 Coverage Audit

10개 연구자 모두 범주별 결과 제출을 완료했다. 별도 terminal 상태 필드와 구조화된 `search_audit`는 번들에 없다. 아래 1차 탐색·2차 확인은 `coverage_notes`에 기록된 경로를 재구성한 것이며, 패스별 원시 후보 수나 별도 상태값은 추정하지 않았다. 후보 수는 번들에 전달된 `events`와 `watchlist`의 합, 검증 수는 연구자 단계 `events` 수, 포함 수는 전역 병합 후 해당 범주에 남긴 고유 사건 수다. 기록되지 않은 탈락 후보는 수에 넣지 않았다.

| 범주 | 완료 | 후보 / 검증 / 포함 | 1차 탐색 → 2차 확인 및 부족분 |
|---|---|---|---|
| Frontier Models | 완료 | 4 / 3 / 3 | 영문·한국어 보도와 re:Invent 탐색 → 공식 페이지·저장소·사전논문 확인. 일부 추출은 제한됐고 Claude 온프레미스는 마감 후다. 부족 없음. 새 모델은 1건, 나머지는 접근 확대와 이용 데이터 공개다. |
| AI Research | 완료 | 3 / 3 / 3 | 언론·연구기관·Daily Papers 탐색 → arXiv·GitHub·개별 논문 기록 확인. 11월 제출물의 재소개와 기존 모델 종합 서베이는 제외했다. 부족 없음. |
| Agents/Developer Tools | 완료 | 4 / 4 / 3 | 영문·한국어 출시 보도와 변경로그 탐색 → 공식 발표와 공개 메타데이터 확인. Ergo를 Frontier Models로 병합했고 Codex 0.173.0 및 11월 30일 JetBrains Copilot은 창 밖이다. 병합 후에도 부족 없음. |
| Open Source/Repos | 완료 | 3 / 3 / 3 | Hugging Face·GitHub·공식 블로그·보도 탐색 → 날짜와 공개 산출물 확인. arXiv 접근 제한, 11월 30일 공개 및 다운로드가 입증되지 않은 Ergo 제외. 부족 없음. |
| Chips/Compute/Infrastructure | 완료 | 4 / 3 / 3 | 일반·기술 매체와 국내 보도 탐색 → NVIDIA·AWS 발표 및 기사 시각 확인. Gumi는 마감 후, Trainium은 적격 공개일 미확인 또는 이전 발표다. 부족 없음. |
| Enterprise/Applications | 완료 | 3 / 3 / 1 | re:Invent·공식 뉴스룸·기술지 탐색 → 1차 페이지 확인과 Reuters·ZDNet Korea·한국어 보도 표적 검색. Greenlight는 개발 도구, OpenAI–AWS는 Daybreak 대표 사건으로 병합했다. 국내 도입 단서가 없었고, Accenture–Jio 원 발표일도 확인되지 않았으며, 기존 Marketplace 등록은 신규 사건이 아니다. 고유 사건 2건 부족, 대체 항목 미편입. |
| Funding/M&A/Business | 완료 | 7 / 4 / 4 | 국제·국내 보도 및 뉴스룸 탐색 → TechCrunch 날짜 아카이브·기사 메타데이터와 가능한 공식 자료 교차 확인. 마감 후 3건은 관찰 대상으로만 남겼다. 부족 없음. |
| Safety/Evaluation/Security | 완료 | 4 / 4 / 3 | 광역·전문·국내 보도 탐색 → 공식 뉴스·arXiv 및 코드·데이터 페이지 확인. 일반 검색은 중복·무관 결과가 많았고 Daybreak는 Frontier Models로 병합했다. 병합 후에도 부족 없음. |
| Policy/Geopolitics | 완료 | 3 / 3 / 3 | Reuters·Bloomberg·한국어 정책 검색 → EU·영국 등 정부 페이지 직접 확인. 창 밖 EU 문서를 제외하고 관련 지침·정보요청은 같은 적용 발표에 묶었다. 부족 없음. |
| Korea Exposure | 완료 | 5 / 3 / 3 | 영문·한국어 검색 → 국내 기술지 목록과 기사 시각 직접 확인. 삼성·SK하이닉스에서 적격 공시를 찾지 못했고 과기부 목록 조회는 실패했다. Krafton·Nota는 마감 후, Softwave 프리뷰는 개막 증거가 아니다. 부족 없음. |

- **중복 제거: 연구자 검증 항목 33건에서 중복 입력 4건을 병합했다.** Ergo 출시·정식 제공은 Frontier Models, Greenlight는 Agents/Developer Tools에 남겼다. Frontier Models·Enterprise/Applications·Safety/Evaluation/Security의 OpenAI–AWS 발표는 현재 제공 범위와 향후 배포 계획을 합쳐 Daybreak 접근 확대 한 건으로 남겼다. Gray Swan 관련 언론 보도는 보강 근거이지 별도 사건이 아니다.
- **시간 판정: 정확한 시각이 있으면 반개구간을 적용했다.** 날짜만 공개된 1차 자료는 번들의 달력일 겹침 규칙을 따랐고 시각이나 시간대를 추정하지 않았다. 보안 사전논문의 정확한 시각은 arXiv v1 제출 시각이지 별도 확인된 공개 게시 시각이 아니다. Kyber Galaxy는 날짜가 확인된 NVIDIA 뉴스룸 기록으로만 포함했으며 마감 후 보도 및 그 비용 추정치는 포함하지 않았다.
- 증거 구성: 포함 <br class="report-field-break" />Evidence A 23건, <br class="report-field-break" />Evidence B 6건, <br class="report-field-break" />Evidence C 0건. Watchlist 7건은 모두 B이며, 미포함은 근거 등급만이 아니라 시각·원출처 검증 기준에 따른 것이다.
- Included Event count: 29

### Watchlist (미확인 후보)

- 후보: AWS plans to offer Claude in customer data centers (미포함 사유: 12월 2일 23:00 KST 보도로 마감 후 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/02/aws-is-making-anthropic-claude-available-on-premises-for-the-first-time/))
- 후보: Autech Carrier discloses cooling contract for Gumi AI data center (미포함 사유: 12월 2일 09:53 KST 보도로 마감 후이며 계약 서명 시각 미확인 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261202000090))
- 후보: NVIDIA and SpaceX disclose Kyber Galaxy orbital computing partnership (미포함 사유: 이 매체의 보도는 마감 후이며 연간 칩 비용은 추정치, 같은 설계 발표는 별도 1차 근거로만 포함 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/01/spacex-is-planning-to-launch-19-billion-of-chips-into-space-every-year/))
- 후보: Character.AI bankruptcy reporting identifies a $10 million bid for user data (미포함 사유: 보도가 마감보다 21분 29초 늦었고 확인한 주 검찰총장 자료는 11월 30일자 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/01/once-worth-over-1b-bankrupt-character-ai-is-poised-to-sell-user-data-for-10m-to-an-anonymous-bidder/))
- 후보: Ora emerges from stealth with $75 million in seed and Series A funding (미포함 사유: 12월 2일자이나 정확한 보도 시각이 마감 후 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/02/sequoia-index-and-bessemer-back-oras-75m-bet-to-make-the-web-ready-for-ai-agents/))
- 후보: Krafton board reportedly approves KRW 527 billion AI infrastructure investment (미포함 사유: 이사회 결정일은 12월 1일이나 보도는 12월 2일 10:04:39 KST이며 적격 원 공시 미확인 / <br class="report-field-break" />출처: [www.ddaily.co.kr](https://www.ddaily.co.kr/page/view/2026120118472803572))
- 후보: Nota secures KRW 33.4 billion in strategic convertible-bond funding (미포함 사유: 보도가 12월 2일 09:16 KST로 마감 후이며 앞선 적격 공개 미확인 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261202000027))
