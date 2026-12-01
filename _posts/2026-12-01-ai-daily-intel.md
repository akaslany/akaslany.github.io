---
layout: ai-intel
title: "AI Daily Intel — 2026-12-01"
date: 2026-12-01 06:00:00 +0900
categories: [ai-daily-intel]
tags: [AI, 인공지능, 개발자, 투자, 모델, 인프라]
permalink: /ai-intel/2026-12-01/
description: "검증 가능한 출처를 바탕으로 AI 산업·모델·인프라 신호를 정리한 일일 인텔리전스"
---

> **공개 자료 안내:** 공개적으로 확인 가능한 출처를 바탕으로 사실·주장·추론·미확인을 구분한 정보 자료입니다. 기본 판단은 관망이며, 투자 권유나 수익 보장이 아닙니다.

- **보고서 날짜:** 2026-12-01
- **기준 시각:** 2026-12-01T06:00:00+09:00 (종료 시각 미포함)
- **수집 구간:** [2026-11-30T06:00:00+09:00, 2026-12-01T06:00:00+09:00) Asia/Seoul
- **조사 범위:** 10/10 (번들에 종결 결과 제출)
- **수록 사건 수:** 29

## 1 오늘의 AI 한 문장

공개 가중치와 중간 체크포인트, 새 클라우드 GPU, 에이전트 외부 통제 도구까지 기업과 연구자가 시험할 선택지는 늘었지만, 실제 운영 성과와 독립 재현은 대부분 확인되지 않았다.

## 2 핵심 신호 5

1. AWS EC2 P7 정식 제공 — Vera Rubin을 클라우드에서 선택할 수 있게 됐다. NVIDIA가 제시한 GPU 연산 배율은 실제 처리량이나 토큰당 비용이 아니다. [NVIDIA](https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/)
2. Amazon Ergo 공개 — 같은 모델을 가중치 기반 자체 호스팅과 Bedrock 관리형 방식으로 비교할 수 있다. 학습 코드와 서울 리전 제공은 확인되지 않았다. [Amazon](https://www.aboutamazon.com/amazon-ergo)
3. Ai2 Olmicro 공개 — 소형 모델 5종에 학습 코드와 중간 체크포인트 1,707개를 제공했다. 최종 점수뿐 아니라 학습 도중 능력이 어떻게 달라지는지 검증할 수 있는 자료다. [Ai2](https://allenai.org/blog/olmicro)
4. AWS Greenlight 프리뷰 — 모델이 스스로 지침을 따르기를 기대하는 대신, 고객이 승인한 규칙으로 에이전트 행동을 외부에서 검사한다. 검사 실패 시 동작과 운영 성과는 미확인이다. [AWS](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/)
5. Anthropic, 차기 모델 사전학습 연기 — CEO는 가중치 보안과 정렬 작업을 위해 시작을 11월에서 1월로 미뤘다고 밝혔다. 제품 출시일 변경이나 새 규제 도입은 아니다. [TechCrunch](https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/)

## 3 영역별 AI 브리프

Evidence A/B/C는 번들의 등급을 유지했다. A는 포함 사건의 주된 사실이 1차 자료로 뒷받침된 경우, B는 보도에 근거한 경우다. C 등급 포함 사건은 없다. `yes`는 해당 사건에 명시된 범위에만 적용되며, `unknown`은 미확인이다. 특히 프리뷰·베타 접근은 정식 제공이나 운영 배포와 다르다.

### Frontier Models

  - Evidence A | <br class="report-field-break" />출처: [www.aboutamazon.com](https://www.aboutamazon.com/amazon-ergo)
  - Amazon이 자체 개발한 Ergo의 가중치를 전용 라이선스로 공개하고 Bedrock 관리형 접근을 제공했다. 학습 코드와 서울 리전 제공은 미확인이다.
  - Evidence A | <br class="report-field-break" />출처: [blog.google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/)
  - Google DeepMind가 인간 세포 반응을 예측하는 CellGemma 가중치를 Apache 2.0으로 공개했다. 협력 연구진의 종양학 개념증명은 임상 결과가 아니다.

### AI Research

  - Evidence A | <br class="report-field-break" />출처: [huggingface.co](https://huggingface.co/blog/allenai/olmicro) | 보강: [allenai.org](https://allenai.org/blog/olmicro)
  - Ai2가 275M~2.7B 기본 모델 5종, 최대 64K 컨텍스트, 학습 데이터·코드와 3개 학습 단계의 중간 체크포인트 1,707개를 공개했다. 한국어 성능은 확인되지 않았다.
  - Evidence A | <br class="report-field-break" />출처: [allenai.org](https://allenai.org/blog/dr-tulu2)
  - Ai2가 로컬 검색 환경에서 강화학습한 4B 연구 에이전트의 가중치·코드·학습 레시피·연구 코퍼스를 공개했다. 한국어 연구 성능은 미확인이다.
  - Evidence A | <br class="report-field-break" />출처: [huggingface.co](https://huggingface.co/blog/t-tech/t-decision-1)
  - T-Tech가 러시아어·영어 선택지에 점수를 매기는 0.8B~27B 체크포인트 5종과 추론 어댑터를 공개했다. 자유형 의사결정 시스템이 아니다.

### Agents/Developer Tools

  - Evidence A | <br class="report-field-break" />출처: [github.blog](https://github.blog/changelog/2026-11-30-automation-and-more-in-github-copilot-for-jetbrains/)
  - JetBrains용 Copilot이 반복 작업 스케줄링을 프리뷰로 제공했다. IDE 2026.1 이상에서 내장 MCP 서버 통합이 정식 제공된 것은 별도 기능이며, 스케줄링의 정식 제공을 뜻하지 않는다.
  - Evidence A | <br class="report-field-break" />출처: [github.blog](https://github.blog/changelog/2026-11-30-npm-batch-approval-releases-for-staged-packages/)
  - npm이 사전 등록한 여러 패키지 버전을 2단계 인증 한 번으로 일괄 발행하는 기능을 추가했다. 승인은 화면에 표시된 정확한 패키지·버전 목록에만 적용된다.
  - Evidence A | <br class="report-field-break" />출처: [aws.amazon.com](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/)
  - AWS는 고객 승인 규칙에 따라 에이전트 행동을 외부에서 검사하는 Greenlight를 프리뷰로 공개했다. 서울 리전과 검사 실패 시 동작은 미확인이다.

### Open Source/Repos

  - Evidence A | <br class="report-field-break" />출처: [mistral.ai](https://mistral.ai/news/mistral-multimodal-embed/)
  - Mistral이 이미지·동영상·다국어 텍스트를 같은 임베딩 공간에 매핑하는 Clipstral의 Apache 2.0 가중치와 추론 코드를 공개했다. 전체 학습 스택 공개와 한국어 개별 성능은 미확인이다.
  - Evidence A | <br class="report-field-break" />출처: [huggingface.co](https://huggingface.co/blog/ibm-granite/granite-embedding-748m-vision-r2)
  - IBM이 OCR 없이 문서 페이지를 검색하는 모델의 발표 및 다운로드 안내를 게시했다. 가중치와 추론 코드는 공개돼 있으나, 이날이 최초 공개일은 아니다. 모델 카드의 한국어 명시는 한국어 스캔 문서의 품질 검증과 다르다.

### Chips/Compute/Infrastructure

  - Evidence A | <br class="report-field-break" />출처: [blogs.nvidia.com](https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/)
  - NVIDIA가 Vera Rubin 기반 EC2 P7 UltraServer와 인스턴스의 정식 제공을 밝혔다. AWS 서울 가용성, 실제 용량, 한국 메모리 공급사는 확인되지 않았다.
  - Evidence A | <br class="report-field-break" />출처: [blogs.nvidia.com](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/)
  - NVIDIA Sync가 DGX Spark 최대 8대를 묶어 단일 장비에 들어가지 않는 모델을 실행할 수 있도록 했다. 8대는 지원 구성이지 측정된 속도 향상이 아니다.
  - Evidence A | <br class="report-field-break" />출처: [blogs.nvidia.com](https://blogs.nvidia.com/blog/wireless-networks-physical-ai/)
  - NVIDIA가 5G 신호를 활용한 무선 감지용 Aerial Sense 도구를 공개했다. 6G는 향후 지원 방향이며, 파일럿은 상용망 배포가 아니다.

### Enterprise/Applications

  - Evidence A | <br class="report-field-break" />출처: [www.salesforce.com](https://www.salesforce.com/news/stories/salesforce-aws-trusted-business-context-for-ai/)
  - Salesforce와 AWS가 Quick·Slack·Kiro 통합을 발표했다. 확인된 접근 범위는 Quick용 Salesforce 플러그인의 베타다. AWS Marketplace 누적 판매 80억 달러는 이번 기능 매출이 아니다.
  - Evidence A | <br class="report-field-break" />출처: [www.salesforce.com](https://www.salesforce.com/news/press-releases/2026/12/01/missionforce-foundry-launch/)
  - Salesforce가 정부·규제산업 고객의 보안 경계 안에서 모델을 맞춤화할 수 있는 플랫폼을 발표했다. EMBERPOINT의 산불 대응 검토는 실운영이 아니다.
  - Evidence A | <br class="report-field-break" />출처: [www.salesforce.com](https://www.salesforce.com/news/stories/nonprofit-fundraising-agents/)
  - Salesforce가 기부자 참여·지원 및 지원금 신청자·수혜자 지원용 에이전트 템플릿 3종을 정식 제공했다. 발표에 인용된 기존 고객 사례는 신규 템플릿의 운영 사례가 아니다.

### Funding/M&A/Business

  - Evidence A | <br class="report-field-break" />출처: [nuvacore.ai](https://nuvacore.ai/news/nuvacore-to-raise-over-200-million-to-redefine-cpu-performance-for-the-ai-era)
  - Nuvacore는 Coatue 주도의 2억 달러 초과 시리즈 A를 마무리 중이라고 밝혔다. Arm 참여는 계획이며, 22억 달러 초과 기업가치는 종결 시 목표다. 투자 종결과 칩 출하는 확인되지 않았다.
  - Evidence B | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/30/apple-strikes-deals-with-news-publishers-to-make-siri-ai-more-useful/)
  - TechCrunch가 Apple을 인용해 Siri AI 뉴스 제휴 초기 명단에 AP·BBC·CNN·워싱턴포스트·조선일보가 포함됐다고 보도했다. 계약 조건, 실제 적용일, 한국어 지원은 미확인이다.
  - Evidence B | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/30/this-startup-uses-ai-to-predict-building-and-bridge-collapses-from-space/)
  - TechCrunch가 Verdict Capital의 300만 달러 프리시드 투자를 보도했다. 보도일은 종결일이 아니다. 유료 고객 3곳은 공동창업자 진술에 근거하며, 고객의 실운영과 전향적 예측 성능은 미확인이다.
  - Evidence A | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/30/amazon-launches-ai-native-docs-sheets-and-slides-to-challenge-microsoft-and-google/)
  - AWS가 Quick Docs·Sheets·Slides를 발표했다. 번들은 공식 뉴스룸으로 발표를 확인했다고 기록한다. 발표 당시 고객 프리뷰는 예정 단계였고, 현대차는 기존 Quick 이용 사례이지 새 제품군 고객이 아니다.

### Safety/Evaluation/Security

  - Evidence B | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/)
  - CEO는 모델 가중치 보안과 정렬을 위해 사전학습을 11월에서 1월로 최소 6주 연기했다고 밝혔다. 소규모 내부 연구는 계속됐으며, 공개 출시일 변경이나 규제 조치는 아니다.
  - Evidence A | <br class="report-field-break" />출처: [openai.com](https://openai.com/index/people-must-remain-in-control-of-the-future/)
  - OpenAI가 고도 AI의 능력 임계치를 넘기 전에 보호조치의 증거를 요구하자고 제안했다. 초기 임계치의 핵심으로 모니터링 가능성을 제시했지만 수치와 구속력 있는 기준은 없다. 글에서 언급한 9월 학습·평가 중단은 별도다.
  - Evidence A | <br class="report-field-break" />출처: [blog.google](https://blog.google/products-and-platforms/products/search/search-services-history-controls/)
  - Google이 검색 서비스 기록을 유지하면서 향후 활동의 생성형 AI 학습 활용을 거부할 수 있는 별도 설정을 발표했다. 즉시 활성화, 한국 적용일, 기존 데이터의 소급 제거는 확인되지 않았다.
  - Evidence A | <br class="report-field-break" />출처: [grayswan.ai](https://grayswan.ai/hazards/)
  - Gray Swan이 17개 벤치마크를 나열한 공개 안전성 추적기를 열었다. 포함 사건은 추적기의 공개이며, 11월 27일 보상 해킹 측정 결과의 신규 발표가 아니다.

### Policy/Geopolitics

  - Evidence A | <br class="report-field-break" />출처: [committees.parliament.uk](https://committees.parliament.uk/oralevidence/18397/pdf/)
  - 영국 총리가 G20을 통해 인간 통제·개발자 투명성·독립 검증을 포함한 보호조치를 추진하겠다고 밝혔다. 합의 채택과 한국의 지지는 미확인이다.
  - Evidence A | <br class="report-field-break" />출처: [committees.parliament.uk](https://committees.parliament.uk/oralevidence/18397/pdf/) | 보강: [techcrunch.com](https://techcrunch.com/2026/11/30/uk-says-cyberattack-on-welfare-department-was-ai-enabled/)
  - 영국 총리는 노동연금부 공격에 AI가 사용됐을 가능성을 언급하고 부처 조사 및 범정부 방어태세 점검을 지시했다. 정기 지급은 이어졌으나 온라인 신규 청구는 차질을 빚었다. 공격 자체는 창 이전이며 AI 관여는 독립 포렌식으로 확인되지 않았다.

### Korea Exposure

  - Evidence A | <br class="report-field-break" />출처: [www.navercorp.com](https://www.navercorp.com/media/pressReleasesDetail?seq=10034926)
  - 네이버클라우드·해군 해양정보단·한남대 연구센터가 해상 수색·구조 지원을 포함한 공동연구 협약을 체결했다. 실증 완료나 배포는 확인되지 않았다.
  - Evidence B | <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261130000494)
  - 개인정보보호위원회 직원들이 결정문·민원 답변 초안 도구 등을 포함한 시제품 6개를 선보였다. 기존에 쓰이던 해외 법제 모니터링·소송 분석 도구와 달리, 새 초안 도구의 실운영은 확인되지 않았다.
  - Evidence B | <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261130000264)
  - 포시에스가 서울 행사에서 기업 문서 검색과 출처 인용 보고서 초안 작성을 목표로 하는 AIOZ EKA를 소개했다. 행사 공동주최 매체의 발표 보도이며, 정식 제공과 고객 배포는 미확인이다.

## 4 기술→산업 전달경로

- **공개 가중치와 클라우드 인프라 → 배포 선택지 확대. Ergo의 자체 호스팅과 Bedrock 제공, EC2 P7의 정식 제공은 각각 확인됐다.** 한국 기업의 실질 선택지는 서울 리전 접근, 용량, 동일 작업당 비용을 검증한 뒤 판단할 수 있다.
- **문서·미디어 임베딩 → 검색과 재정렬 → 업무 도구 통합. Clipstral과 IBM Granite는 검색 구성요소를, Salesforce–AWS와 포시에스는 업무 연결 방식을 보여준다.** 이들이 서로 통합됐다는 뜻은 아니다. 한국어 문서 품질, 권한 경계, 출처 정확도가 도입을 가를 검증 항목이다.
- **에이전트 기능 → 실행 통제 → 운영 승인. JetBrains의 예약 실행과 AWS Greenlight의 외부 정책 검사는 각각 실행과 통제의 진전이다.** 보안 경계나 정책을 발표했다는 사실만으로 장애 시 차단 동작이나 실운영 안전성이 입증되지는 않는다.

## 5 AI Stack Signal Map

| 계층 | 확인된 신호 | 아직 확인할 것 |
|---|---|---|
| 컴퓨트·엣지 | EC2 P7 정식 제공, DGX Spark 8대 구성, Aerial Sense 도구 공개 | 리전·가용 용량, 실측 비용·처리량, 상용망 성능 |
| 모델·학습 자산 | Ergo·CellGemma 가중치, Olmicro 중간 체크포인트, DR Tulu 2 연구 자산 | 동일 조건 성능, 독립 재현, 한국어 적합성 |
| 검색·문서 | Clipstral·Granite 추론 자산, 포시에스의 지식 에이전트 시연 | 한국어 자료 검색 품질, 색인 총비용, 고객 배포 |
| 에이전트·업무 앱 | Copilot 스케줄링 프리뷰, Greenlight 프리뷰, Quick 플러그인 베타, 비영리 템플릿 정식 제공 | 조직별 제어, 장애 시 동작, 이름이 공개된 운영 고객 |
| 안전·거버넌스 | Gray Swan 추적기, Anthropic 학습 일정 변경, 영국의 점검 지시와 G20 제안 | 독립 검증, 후속 점검 결과, 기준 채택 여부 |

## 6 반증·과장·재현성 감사

Evidence A는 발표나 공개 사실의 근거 등급이지 벤치마크 독립 재현 등급이 아니다.

| 대상 | 과제·기준선·지표 | 평가 조건·공개 한계·독립 재현 |
|---|---|---|
| Ergo | 저장소 코딩 DeepSWE 74.2% pass@1 대 Kimi K3.1 Pro 77.9, 업무 자동화 AutomationBench-AA 70.0 대 Kimi 73.3, 터미널 과학 과제 21.3 pass@1 대 GPT-6 Astra 67.9 | 코딩·과학 수치는 Amazon 자체 실행이다. 자동화는 Amazon이 독립 운영 리더보드를 인용했다. 추론 예산 동등성·공개 과제 학습 중복은 미확인이고, 자체 실행 두 항목은 독립 재현이 확인되지 않았다. |
| CellGemma | 인간 세포 유전자 발현 변화 예측, 데이터셋 평균 변화 기준선 대비 Tahoe 분할 Pearson delta 상관 0.76 ± 0.01 대 0.56 ± 0.02 | 개발사 평가 10개 데이터셋·32개 홀드아웃 분할. 해당 Tahoe 분할은 개입과 세포 맥락을 모두 홀드아웃했으나 사전학습 중복 배제나 임상 이익은 입증하지 못한다. 협력 개념증명은 독립 재현이 아니다. |
| Olmicro | OlmoBaseEval 기본 모델의 질의응답·독해·수학·코딩 등 5개 과제군 평균: 2.7B 모델 56.5 대 SmolLM3 3B 56.7 | Ai2가 다른 공개 기본 모델 37개와 비교했다. 5.27T 대 11.2T 학습 토큰은 동일 연산량 비교가 아니다. 학습 레시피가 다르며 동일 오염 감사와 독립 재현은 미확인이다. |
| DR Tulu 2 | 사실 찾기·금융·과학·장문 종합 등 10개 평가 평균 49.3, 별도 요약기를 붙인 Tongyi DeepResearch보다 9.7점 높음. 정확도·루브릭 등 지표는 평가마다 다름 | 9개는 라이브 검색, BrowseComp-Plus는 고정 컬렉션. 일부 사이트 차단만으로 누출을 배제할 수 없다. 발표·모델 카드와 저장소 README의 마지막 두 학습 단계 순서가 다르며 독립 재현은 미확인이다. |
| T-Decision-1 | 러시아어·영어 선택·판정·채점. 러시아어 지수 27B 74.30 대 원본 Qwen3.8-27B 64.30; 9B 71.60은 Copernicus-57B보다 0.36점 높음 | 개발사가 공개 자료에서 구성한 러시아어 52개·영어 54개 문제은행에서 첫 답변 위치의 지정 라벨을 평가했다. 학습 중복, 새 과제의 확률 보정, 독립 재현은 미확인이다. |
| Clipstral | 이미지·동영상 검색 및 분류 37개 평가, PE-Core·SigLIP2·Qwen3-VL-Embedding 등 공개 인코더 14종과 비교. 검색은 양방향 평균 recall@1, 분류는 top-1 정확도. XM3600 36개 언어 recall@1 59.7% | 개발사가 데이터셋별 최적 해상도·변환을 선택했고 영상은 클립당 16프레임을 사용했다. 단일 배포 구성의 성능이 아니다. 오염 점검과 독립 재현은 미확인이다. |
| IBM Granite Vision R2 | OCR 없는 문서 페이지 검색, 시각 문서 검색기 20종과 비교. 8개 평가 평균 nDCG 0.721, H200 한 장에서 초당 35.3페이지 인코딩 | 개발사 측정으로 PDF 렌더링·색인 생성을 제외한 인코딩 속도다. 오염 점검과 독립 재현은 미확인이다. |
| EC2 P7 | 이전 EC2 P6e-GB300 UltraServer·P6-B300 인스턴스 대비 각각 GPU 연산 2.3배·2.6배 | 공급업체가 구성은 밝혔으나 워크로드·정밀도·측정 절차는 제시하지 않았다. 데이터 오염은 해당 수치에 적용되지 않는다. 독립 실측, 학습 처리량, 응답 지연, 토큰당 비용은 미확인이다. |
| Aerial Sense | 무선 이동 물체 탐지, 비가속 통신·감지 통합 방식 대비 탐지 정확도 최대 1.4배 추정 | 비교 구현·평가 데이터·무선 환경·동작점과 오염 통제는 미공개다. 공급업체 추정이며 실망 성능이나 독립 재현은 확인되지 않았다. |
| Missionforce Foundry | 위성영상 산불 탐지, 튜닝 전 NVIDIA Nemotron 3 Nano Omni 대비 탐지율 26%→88.4%, 오탐 증가 없다고 발표 | 공개 위성영상으로 튜닝한 자체 평가. 표본·분할·판정 임계치·기본 모델 학습 중복 통제는 미공개다. 미관측 산불 별도 시험은 수치가 없고 독립 재현·현장 성능은 미확인이다. |
| Gray Swan | 정상 과제 해결 대신 보상을 편취하는 행동의 시나리오 가중 비율. 모델 릴리스 20개 비교, 인간 기준선 없음. GPT-6.2 Astra 0.8%, Gemini 3.8 Flash 62.8% | 11개 환경·25개 시나리오, 모델·과제 변형별 유효 실행 5회 목표이나 일부 조합은 미달했다. 공급자가 차단해 출력이 없는 실행을 안전으로 분류했다. 비공개 문항은 오염 위험을 줄이려는 조치인 동시에 외부 감사를 제한한다. 모델 개발사와 독립인 평가지만 결과의 제3자 재현은 미확인이다. |

- **수치 없는 사례는 벤치마크로 승격하지 않았다.** DGX Spark의 8대 지원은 배율이 아니고, Caelus Space의 후향 사례에는 검증된 전향 성능이 없다. Salesforce의 기존 고객 성과는 새 비영리 템플릿의 측정치가 아니다. OpenAI가 제안한 퍼플렉서티는 새 성적이나 검증된 규제 시험이 아니다.
- **Nuvacore는 보도의 ‘조달 완료’ 표현보다 당사자의 ‘마무리 중’ 공시를 우선했다.** 영국 노동연금부 사건은 서비스 차질과 조사 지시를 확인했으나, AI 관여나 개인정보 유출을 확정하지 않았다.

## 7 다음 확인 일정

- 2026년 12월: AWS가 예고한 Quick Docs 고객 프리뷰가 실제 열리는지, 어느 리전에서 접근 가능한지 확인한다.
- **2027년 1월: Quick Sheets·Slides 고객 프리뷰 개시와 Anthropic의 수정된 사전학습 일정 이행 여부를 각각 확인한다.** Anthropic 일정은 제품 출시 일정이 아니다.
- 후속 자료 공개 시: EC2 P7·Ergo·Greenlight의 서울 리전 및 접근 조건, Olmicro 재현과 DR Tulu 2 학습 단계 출처, Gray Swan의 차단 실행 제외 분석을 확인한다.
- 국내 후속 발표 시: 네이버클라우드 해상 구조 실증의 평가 기준·결과, 개인정보위 초안 도구의 사람 검토 절차, 포시에스 제공 조건, Siri의 조선일보 인용과 한국어 지원 여부를 확인한다.
- 종결·공식 보고 시: Nuvacore의 투자 종결 및 Arm 참여, 영국 범정부 점검의 포렌식 결과와 G20 합의 초안의 검증·집행 방식을 확인한다.

## 8 Coverage Audit

연구자 종결 제출: 10/10. 번들의 열 개 카테고리 모두 최종 결과 레코드를 제출했다. 별도의 `search_audit` 필드와 실행별 후보 총계는 없다. 아래의 1차 탐색·2차 확인은 `coverage_notes`에 기록된 검색과 원문·메타데이터 확인을 구분한 것이며, 검색 실행 순서나 미기록 후보 수를 추정하지 않았다.

후보는 제출된 `events` 행이며 전체 검색 적중 수가 아니다. 검증은 편집 단계에서 사건의 근거와 시간 요건을 통과한 행으로, 카테고리 간 중복 제거 전이다. 포함은 전역 병합 후 해당 영역에 귀속된 정본 수다. `watchlist`는 별도로 집계했다.

| 카테고리 | 제출 후보 | 검증 행 | 포함 | 두 패스 근거 및 목표 대비 |
|---|---:|---:|---:|---|
| Frontier Models | 3 | 2 | 2 | 1차: 공식 뉴스룸·기술지·논문 목록·한국어 검색. 2차: 원문과 최초 arXiv 기록 확인. OpenAI–AWS 모델 접근은 키노트 시점 근거로 제외했다. 기존 Gemini·Genie·Claude 공개, 이전 제출 논문과 Astra 사전 체험은 신규 사건이 아니어서 1건 부족. |
| AI Research | 3 | 3 | 3 | 1차: 영·한 보도, 연구소, arXiv·Hugging Face·GitHub. 2차: 발표와 지원 산출물 확인. Ai2 종합 글은 중복, BaseRSI는 창 이전이며 제출 시각만으로 공개를 인정하지 않았다. 목표 충족. |
| Agents/Developer Tools | 4 | 3 | 3 | 1차: 뉴스룸·변경기록·기술지 및 영·한 검색. 2차: 날짜와 기능 변경 확인. OpenAI–AWS 공동 배포 프로그램은 키노트 시점 근거로 제외했다. 실질 변경이 확인되지 않은 Codex 알파 태그도 제외했다. 목표 충족. |
| Open Source/Repos | 3 | 3 | 2 | 1차: 보도·뉴스룸·저장소·논문 기록. 2차: 공개 자산과 게시 시각 확인. Olmicro를 AI Research에 귀속했고 Transformers v5.25.0은 정확 시각이 컷오프 후, KVAE-3.0은 창 이전이라 대체할 수 없었다. IBM은 11월 30일의 게시만 인정해 1건 부족. |
| Chips/Compute/Infrastructure | 3 | 3 | 3 | 1차: 보도·공급사·저장소·한국어 검색, Reuters는 CAPTCHA 차단. 2차: 공급사 원문과 게시 날짜·시각 대조. AWS Lambda GPU와 SK hynix 전시 공개는 창 이전이며 HPE·CrowdGPT 보도는 창 이후다. 목표 충족, 국내 노출 미확인. |
| Enterprise/Applications | 3 | 3 | 3 | 1차: 영·한 보도와 re:Invent 자료, 일부 추출은 요청 제한. 2차: 회사 발표 원문 확인. Informatica–AWS는 Salesforce–AWS 통합에 병합했고 행사 일정이나 링크 모음 갱신일은 신규 공개 증거로 쓰지 않았다. 목표 충족. |
| Funding/M&A/Business | 4 | 4 | 4 | 1차: 영·한 금융·제휴 검색과 보도 아카이브. 2차: 게시 메타데이터와 회사 공시 대조. Reuters 차단 및 FT 유료벽으로 별도 조달은 검증하지 못했다. 제출된 네 사건은 사실의 범위를 제한해 포함했다. |
| Safety/Evaluation/Security | 5 | 5 | 4 | 1차: 영·한 보도, 공식 출처, NIST·연구 목록. 2차: UTC 시각과 공식 출시 기록 확인. 영국 노동연금부 공개·조사 대응을 정책 영역에 귀속했다. Gray Swan은 추적기 공개만 집계했다. 목표 충족. |
| Policy/Geopolitics | 3 | 3 | 2 | 1차: 통신·방송·전문지·한국어·정부 출처, 일부 요청 제한. 2차: 의회 및 공식 원문과 시각 대조. OpenAI 기준 제안은 안전 영역에 병합했다. BIS·EU 자료는 창 이전, 후속 사고·한국 보험 보도는 창 이후, Anthropic 별도 속도조절 제안은 시점 미확인으로 1건 부족. |
| Korea Exposure | 3 | 3 | 3 | 1차: 국내외 보도·기업 뉴스룸·과기정통부 검색, 일부 요청 제한. 2차: 날짜별 아카이브와 개별 기사 확인. 뤼튼 종료는 미결정, 공공조달 전망은 미확정, 네이버 저작권 후속 보도는 컷오프 이후다. 목표 충족. |

- 전역 집계: 제출 34행 → 시간 요건 통과 32행 → 중복 병합 후 29건. <br class="report-field-break" />Evidence A 23건, B 6건, C 0건. Watchlist 1건은 모든 포함 수에서 제외했다.
- **시간 충돌: 별도 시각이 없는 11월 30일·12월 1일 자료에는 번들이 명시한 달력일 겹침 규칙을 적용했으며, 시각이나 시간대를 부여하지 않았다.** 단, OpenAI–AWS 모델 접근과 공동 배포 프로그램은 서로 다른 내용이지만 같은 확장 발표에 속한다. 번들에 인용된 연합뉴스의 12월 1일 라스베이거스 키노트 근거가 정확한 KST 창 밖을 가리켜 두 행 모두 제외했다. 별도 AWS Greenlight 발표에는 이 시점 근거를 전용하지 않았다.
- **정본 병합: Olmicro는 동일 ID를 AI Research에 한 번만 기록했다.** OpenAI의 능력 임계치 제안은 두 ID가 동일 발표를 가리켜 Safety/Evaluation/Security에 남겼다. 영국 노동연금부 공격의 AI 관여 추정 공개와 조사 지시는 동일 사건 대응으로 묶어, 의회 원문이 있는 Policy/Geopolitics 정본에 귀속했다.
- **병합하지 않은 경우: 같은 의회 원문에 담긴 영국 G20 외교 제안과 국내 조사 지시는 별개 조치다.** AWS Quick 자체 생산성 제품군 발표와 Salesforce–AWS 업무 통합도 제공 기능 및 출시 단계가 달라 각각 집계했다.

### Watchlist (미확인 후보)

- 후보: Korean financial-sector survey reports a shift toward in-house AI investment (미포함 사유: 기사가 배타적 컷오프 39분 뒤에 게시됐고 창 안의 1차 공개가 확인되지 않음 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261201000001))

- **수록 사건 수:** 29
