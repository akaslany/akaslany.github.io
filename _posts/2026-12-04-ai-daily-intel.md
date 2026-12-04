---
layout: ai-intel
title: "AI Daily Intel — 2026-12-04"
date: 2026-12-04 06:00:00 +0900
categories: [ai-daily-intel]
tags: [AI, 인공지능, 개발자, 투자, 모델, 인프라]
permalink: /ai-intel/2026-12-04/
description: "검증 가능한 출처를 바탕으로 AI 산업·모델·인프라 신호를 정리한 일일 인텔리전스"
---

> **공개 자료 안내:** 공개적으로 확인 가능한 출처를 바탕으로 사실·주장·추론·미확인을 구분한 정보 자료입니다. 기본 판단은 관망이며, 투자 권유나 수익 보장이 아닙니다.

- **보고서 날짜:** 2026-12-04
- **기준 시각:** 2026-12-04T06:00:00+09:00
- **수집 구간:** [2026-12-03T06:00:00+09:00, 2026-12-04T06:00:00+09:00) Asia/Seoul
- **조사 범위:** 10명, 전원 최종 결과 제출
- **수록 사건 수:** 28

## 1 오늘의 AI 한 문장

코드·가중치 공개로 모델을 직접 시험할 선택지가 늘고 추론 인프라와 코딩 에이전트에 대형 투자가 이어졌지만, 공개·자금조달·실제 운영 성과는 별개의 증거로 봐야 한다.

## 2 핵심 신호 5

1. **AnyFlow 2.0 — <br class="report-field-break" />Evidence A.** NVIDIA가 추론 코드와 LoRA 어댑터 5종을 공개했다. 기존 모델에서 4스텝 생성을 시험할 수 있지만, 지연·품질·다양성의 동시 개선은 독립 검증이 필요하다.
2. **DStreamer — <br class="report-field-break" />Evidence A.** 저자 실험에서 요청당 생성 속도를 맞췄을 때 고동시성 서빙의 총처리량이 최대 3.8배였다. 특정 조건의 최대치로, 배포 환경 전반의 속도 향상을 뜻하지 않는다.
3. **Copilot SDK 서버 간 인증 GA — <br class="report-field-break" />Evidence A.** 개인 로그인 대신 조직이 관리하는 GitHub App 설치 토큰으로 무인 워크플로를 운영할 수 있게 됐다. 과금 방식은 확인됐지만 실제 고객 사용량이나 매출은 확인되지 않았다.
4. **Baseten·Cognition 자금조달 — 각 <br class="report-field-break" />Evidence A, 별개 거래.** Baseten은 기업가치 300억 달러에 30억 달러, Cognition은 780억 달러에 30억 달러 초과 조달을 발표했다. 투자 규모와 기업가치는 제품 성능이나 감사된 매출의 증거가 아니다.
5. **현대차 울산 EV 공장 — <br class="report-field-break" />Evidence A.** 현대차는 준공과 함께 생산라인의 AI 품질관리·검사 적용을 공개했다. 이번 이벤트는 양산 개시가 아니며 기존 검사 공정 대비 개선 폭도 공개되지 않았다.

## 3 영역별 AI 브리프

상태 `yes/no/unknown`은 각 이벤트의 확인 범위를 뜻한다. `unknown`은 미실시가 아니라 미확인이다. <br class="report-field-break" />Evidence A는 원자료 또는 직접 확인된 공개 내용, B는 보도에 의존한 확인이다. C는 핵심 원장에 편입하지 않았다.

### Frontier Models

  - **Evidence A** | [논문](https://arxiv.org/abs/2612.05086). KAIST·NAVER 등이 서울의 지상·항공 시점을 아우르는 영상 월드모델을 공개했다. 지리정보로 시점과 이동 경로를 정해 가상 상황을 시각화한다. 코드·모델은 공개 예정이며 물리적 예측 성능을 입증한 것은 아니다.

  - **Evidence A** | [NVlabs 저장소](https://github.com/NVlabs/AnyFlow). FLUX·Wan·MiniMax 계열 기존 모델용 추론 코드와 다운로드 가능한 어댑터 5종을 공개했다. 신규 기반모델이 아니라 증류 후학습 결과물이다.

### AI Research

  - **Evidence A** | [논문](https://arxiv.org/abs/2612.04814). 대상 모델의 KV 캐시를 재사용하는 확산 기반 초안 생성기를 고동시성 서빙과 온라인 강화학습에 시험했다. 별도 초안 캐시의 메모리 부담을 줄이는 접근이다.

  - **Evidence A** | [논문](https://arxiv.org/abs/2612.05163). 정적 시각 질의 데이터로 학습한 모델이 폐루프 과제에도 전이되는지 시험했다. 일부 체화 추론 학습에서 시뮬레이터 상호작용을 줄일 가능성을 보여주지만 현장 로봇 신뢰성은 미검증이다.

### Agents/Developer Tools

  - **Evidence A** | [GitHub 변경 기록](https://github.blog/changelog/2026-12-03-github-copilot-server-to-server-authentication-is-now-generally-available/). Copilot SDK 서버 간 인증이 GA로 전환됐다. 단기 GitHub App 설치 토큰을 쓰며, 설치 조직의 모델 정책·지출 통제·과금이 적용된다.

  - **Evidence A** | [GitHub 변경 기록](https://github.blog/changelog/2026-12-03-copilot-code-review-dependency-scans/). PR에서 추가·변경된 패키지에 대한 취약점·라이선스 검사가 옵트인 공개 프리뷰로 나왔다. 기본 비활성이고 크레딧을 추가 소모하며 기업별 라이선스 정책을 강제하지 않는다.

  - **Evidence A** | [GitHub 변경 기록](https://github.blog/changelog/2026-12-03-connect-azure-devops-trello-cypress-and-more-to-copilot/). Azure DevOps·Cypress Cloud·Trello 등 MCP 커넥터 17개가 공개 프리뷰에 추가됐다. 조직 정책, 허용 목록 및 서비스별 전제조건이 적용된다.

  - **Evidence A** | [GitHub 변경 기록](https://github.blog/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/). GitHub 호스팅에서 새 SHA-256 저장소를 만드는 공개 프리뷰가 시작됐다. 기존 저장소의 제자리 전환이 아니며, 객체 ID를 40자로 가정한 연동은 64자 호환성을 확인해야 한다.

### Open Source/Repos

  - **Evidence A** | [Ai2 발표](https://allenai.org/blog/molmo3). 3D 장면 이해·시점 간 점 대응 등을 위한 Molmo 3의 4B·8B 체크포인트가 공개됐다. 발표와 달리 연결 저장소는 코드 공개 예정으로 표시해 학습 코드는 미확인이다. 서울대 소속 공동저자가 참여했다.

  - **Evidence A** | [QVAC 발표](https://huggingface.co/blog/qvac/visionpsy2-blog). 490M·850M 비전언어 모델의 Apache-2.0 가중치와 추론·배포 코드가 공개됐다. 12월 3일은 공개 발표일이며 저장소 생성일은 10월이다. Galaxy S26+ 시험은 삼성의 도입을 뜻하지 않는다.

  - **Evidence A** | [Hugging Face 발표](https://huggingface.co/blog/qwen4). 약 100만 토큰 네이티브 컨텍스트를 명시한 멀티모달 모델의 공개 가중치와 참조 토크나이저 코드가 확인됐다. 모델 카드의 Qwen Cloud 서빙은 공급자 운영 근거이지 고객 채택 근거가 아니다. 기사 표시는 12월 4일이며 시각은 미확인이다.

### Chips/Compute/Infrastructure

  - **Evidence A** | [공동 발표](https://sipearl.com/wp-content/uploads/2026/12/PR_SiPearl_Axelera_Ai_first_AI_European_server_VEN.pdf). Rhea1 CPU와 Europa 가속기를 결합한 AI 서버를 발표했다. 수일 내 첫 인도와 2027년 판매 확대는 계획이며 실제 출하는 미확인이다.

  - **Evidence B** | [The Register 보도](https://www.theregister.com/off-prem/2026/12/03/europes-bit-barn-builders-face-six-year-wait-for-grid-connections/5314274). 유럽 5개국 업계 관계자 152명을 포함한 AVK 조사에서 100MW 이상 데이터센터의 평균 계통 접속 대기를 6년 초과로 추정했다. 완료된 접속의 실측 평균이 아니고 한국은 조사 대상이 아니다.

  - **Evidence B** | [The Register 보도](https://www.theregister.com/networks/2026/12/02/ayar-and-mediatek-say-tsmc-is-all-ready-to-start-cranking-out-next-gen-optical-engines/5314080). Ayar Labs·MediaTek이 TSMC에서 광엔진 테이프아웃을 추진하는 협력을 공개했다. 테이프아웃 완료나 양산 출하가 아니다. 기사 시각은 KST 창의 시작 경계와 일치한다.

### Enterprise/Applications

  - **Evidence A** | [Google Cloud 발표](https://cloud.google.com/blog/products/databases/conversational-analytics-for-bigtable--firestore-on-google-cloud). Bigtable·Firestore의 지정 기업용 등급에 자연어를 읽기 전용 쿼리로 변환하는 대화형 분석 UI와 API가 프리뷰로 나왔다. GA·서울 리전 제공·고객 운영은 미확인이다.

  - **Evidence A** | [Google Labs 발표](https://blog.google/innovation-and-ai/models-and-research/google-labs/try-pillowfort/). 기존 Gemini 4 기반 게임 제작·테스트·내보내기 도구가 7개 시장의 성인에게 순차 제공되기 시작했다. 한국은 초기 대상이 아니며 프로젝트 내보내기는 도구 소스 공개가 아니다.

  - **Evidence B** | [The Verge 보도](https://www.theverge.com/tech/1049434/amazon-ai-chatbot-toys-removed-safety-concerns). Amazon은 AI 완구 판매 브랜드에 사전 승인과 추가 안전·개인정보 요건을 적용한다고 확인했다. 상품 삭제가 보도됐지만 국가·판매자별 범위는 미확인이다. 민간 마켓플레이스 정책이지 규제기관 승인이 아니다.

### Funding/M&A/Business

  - **Evidence A** | [Baseten 발표](https://www.baseten.co/blog/announcing-our-series-g/). 기업가치 300억 달러에 30억 달러 Series G를 발표했다. 회사는 직전 라운드 이후 ARR이 3배가 됐다고 별도 보고했다. 신규 제품 출시가 아니다.

  - **Evidence A** | [Cognition 발표](https://cognition.com/blog/cognition-at-78b). 기업가치 780억 달러에 30억 달러 초과 조달과 기존 Devin 기업 배포를 발표했다. 연환산 매출 속도 14억 달러 초과는 회사 보고이며 감사된 연매출이 아니다.

### Safety/Evaluation/Security

  - **Evidence A** | [OpenAI 방법론 공개](https://openai.com/index/how-we-measure-alignment/). 고정 평가, 학습·배포 관찰, 적대적 감사를 결합하는 방법을 설명했다. 공개된 것은 방법론 문서이며, 운영 상태는 회사가 설명한 자체 모니터링에 한정된다. GPT-6.2 출시나 새 벤치마크 점수가 아니다.

  - **Evidence A** | [논문](https://arxiv.org/abs/2612.05028). 멀티비트 워터마크의 평균 비트 정확도만으로는 구별 가능한 식별자 수를 신뢰성 있게 예측하기 어렵다며 직접 평가 지표를 제안했다.

  - **Evidence A** | [논문](https://arxiv.org/abs/2612.04900). 모니터별 경보 수가 같아도 경보 연결 방식에 따라 결합 오탐률이 달라질 수 있음을 구성 실험에서 보였다. 한국 관련 HAI 데이터 점수를 활용했으나 국내 현장 배포는 확인되지 않았다.

### Policy/Geopolitics

  - **Evidence B** | [전자신문 보도](https://www.etnews.com/20261203000205). 산업부·LG전자가 서울 로봇 데이터 시설을 열고 협약을 체결했다. 2027년 3월까지 데이터·품질 기준을 마련하고 2030년까지 9개 산업 30개 공정에서 6만 시간의 동작 데이터를 모아 M.AX Alliance 참여 기관에 무상 제공한다는 계획이다. 개소는 확인됐으나 데이터 공개나 규제 시행은 아니다.

  - **Evidence A** | [유럽위원회 발표](https://digital-strategy.ec.europa.eu/en/news/digital-europe-programme-amended-support-deployment-innovative-digital-capacities-across-eu?x=1). 집행결정 C(2026) 8665는 AI 모델 평가 역량과 고위험 AI 적합성 평가 표준 교육 등을 지원하도록 Digital Europe 작업계획을 개정했다. AI Act 개정이나 오픈소스 스택 출시가 아니다. 게시일은 12월 4일이며 시각은 미확인이다.

  - **Evidence A** | [공동 성명 전문을 실은 The Verge](https://www.theverge.com/ai-artificial-intelligence/1049263/cisa-anthropic-openai-cryptographic-security-statement). 미국 기술기업 8곳이 NIST 양자내성암호 표준으로의 전환 가속을 지지했다. 번들에 따르면 Cloudflare도 같은 성명을 게재했다. 새 의무·전환 시한·암호 해독 입증은 아니다.

  - **Evidence A** | [The Verge 보도](https://www.theverge.com/ai-artificial-intelligence/1049817/openai-chatgpt-human-rights-complaint-climate). 번들에 따르면 ClientEarth는 Leitmotiv와 함께 OpenAI의 기후·인권·공시 책임에 관해 유엔 특별절차에 질의한 사실을 12월 3일 공개했다. 12월 1일 제출은 별도 집계하지 않았다. A는 공개 사실에 해당하며 주장이나 유엔의 판단·조사 개시를 확인한 것이 아니다.

### Korea Exposure

  - **Evidence A** | [SK하이닉스 공식 발표](https://news.skhynix.co.kr/executive-personnel-and-organizational-reorganization-2027/). 차세대 메모리 연구조직, 해외 AI R&D 거점과 국내 조정팀, 미국 주요 고객 전담팀, 용인 팹 전담팀을 신설한다. 같은 그룹 개편에서 SK텔레콤 AI 데이터센터 전담 조직도 보도됐다(<br class="report-field-break" />**Evidence B**, [전자신문](https://www.etnews.com/20261203000262)). 거점 가동·신규 출하·계약은 미확인이다.

  - **Evidence A** | [현대차 발표](https://www.hyundai.com/worldwide/en/newsroom/detail/0000001316). 2조 6천억 원 규모 울산 EV 공장 준공과 생산라인의 AI 품질관리·검사 사용을 공개했다. 회사가 밝힌 GV90 양산 시작은 2026년 10월로 이번 창의 이벤트가 아니다.

## 4 기술→산업 전달경로

- **적은 샘플링 스텝·캐시 재사용 → 추론 경제성:** AnyFlow 2.0과 DStreamer는 각각 멀티미디어 생성과 LLM 서빙의 비용을 줄일 가능성을 보여준다. 동일 출력 품질·요청당 속도·하드웨어에서 독립 비교가 되기 전에는 비용 절감률로 환산하지 않는다.
- **조직 인증·커넥터 → 업무 자동화:** Copilot SDK의 조직 인증은 무인 실행 기반을, MCP 커넥터와 의존성 검사는 업무 맥락 연결과 검토 기능을 제공한다. 실제 효율은 최소 권한, 감사 로그, 누락률, 크레딧 사용량에 달려 있다.
- **공동 로봇 데이터 → 학습·검증 비용:** LG·산업부 시설이 참여 기관에 재사용 가능한 데이터를 공급하면 중복 수집을 줄일 수 있다. 첫 데이터 배포와 라이선스, 표준 준수가 확인되어야 한다. 현대차 사례는 별개의 생산 적용이며 이 데이터의 활용 사례가 아니다.
- **서버 조달 → 시설 가동:** SiPearl·Axelera 제품 발표와 광연결 개발 협력은 하드웨어 선택지를 넓힐 수 있다. 실제 가동 시점에는 출하·검증뿐 아니라 계통 접속도 중요하다. AVK 설문 추정치를 개별 프로젝트 일정이나 한국의 접속 대기에 대입하지 않는다.

## 5 AI Stack Signal Map

| 계층 | 확인된 변화 | 아직 확인할 것 |
|---|---|---|
| 전력·하드웨어 | 유럽 서버 발표, 광엔진 협력, SK 조직 개편 | 인도·테이프아웃 완료·거점 가동·계통 접속 |
| 모델·추론 | AnyFlow 어댑터, Molmo·VisionPsy2·Qwen 가중치, DStreamer 논문 | 워크로드별 품질·지연·메모리와 독립 재현 |
| 개발·운영 | Copilot 인증 GA, MCP·의존성 검사 프리뷰, NoSQL 자연어 분석 프리뷰 | 조직 통제, 비용, 실제 운영 및 지역 가용성 |
| 산업 적용 | 현대차 생산 검사, 국내 로봇 데이터 시설 개소 | 검사 개선 폭, 첫 데이터 제공, 타 현장 확산 |
| 평가·거버넌스 | 정렬 방법론, 워터마크·경보 감사 연구, EU 평가 역량 지원 | 현장 예측력, 재현성, 후속 공모와 지침 |
| 자본 | Baseten·Cognition 대형 라운드 | 계약 갱신, 인프라 확장 집행, 독립 매출 확인 |

## 6 반증·과장·재현성 감사

아래 8건 모두 독립 재현은 미확인이다. A는 논문·공개 자료의 근거 등급이지 저자 성능 주장의 독립 검증을 뜻하지 않는다.

| 항목 | 과제·기준선 | 지표·실험 조건 | 공개·오염 및 해석 한계 |
|---|---|---|---|
| Seoul World Model 2 | 서울 지상 영상 생성·항공 경로 추종 / SWM1 | 저자 보고 지상 FVD 27.3% 감소, 항공 카메라 오차 65.9% 감소. 희소 항공 파노라마로 합성한 시퀀스를 포함해 지상·항공 영상을 공동 학습 | 코드·모델 미공개, 지리적 학습·평가 중복 독립 감사 없음. 타 도시 전이나 물리 예측 성능이 아님 |
| AnyFlow 2.0 | 소수 스텝 이미지·영상·오디오영상 생성 / 궤적 단독·분포 단독·기존 결합 증류와 원래 AnyFlow | 제한된 샘플링 예산의 품질·다양성. 5.6B~33B 모델 대상 데이터 없는 후학습; 공개 어댑터 5종의 제공 설정은 4스텝 | 단일 통합 점수 없음. 공개 어댑터는 논문 실험 전체를 포괄하지 않으며 기반모델 학습 중복은 독립 감사되지 않음 |
| DStreamer | 장문 연속 배치 서빙·검증 가능 보상 온라인 RL / 요청당 속도를 맞춘 자기회귀, 서빙의 DFlash·EAGLE-3, 학습의 자기회귀 롤아웃 | 총처리량 최대 3.8배, 종단 간 학습 1.93~2.15배. Qwen·GPT-OSS 동시성 64~1024; 학습은 Qwen3-4B·8B·14B와 H100 8개 | 구현·체크포인트 공개 시점 미확인. 최대치는 일반 배포 성능이 아니며 오염 배제나 타 하드웨어·부하 전이를 입증하지 않음 |
| EviPilot | 시각 질의 12개 벤치마크, VIGIL·EmbodiedBench 폐루프 과제 / 같은 도구 환경의 기본 비전언어 모델 | 저자 보고 시각 응답 점수·폐루프 성공률 개선. 전이 설정은 시뮬레이터 롤아웃 없이 정적 입력으로 지도 미세조정·강화학습; VIGIL 추가 학습은 별도 실험 | 체크포인트와 학습·시험 오염 독립 감사 미확인. 현장 로봇 신뢰성으로 읽을 수 없음 |
| Molmo 3 | Depth-Eval 지정 지점 깊이 추정 / Gemini 4 Argon | 17개 데이터셋에서 참조 깊이 대비 1.25배 허용 범위 내 비율: Molmo 3 8B 83.0, 비교 모델 62.0. Ai2가 경쟁 모델 프롬프트·추론 설정 조정 | 가중치와 학습 코드 공개는 별개. 기존 평가 이미지 기반으로 학습·시험 중복을 독립 배제하지 못함 |
| VisionPsy2 | OCR·문서 이해·시각 인지 등 공개 벤치마크 26개 / Qwen3.5-0.8B·2B | 정규화 종합점수 60.98 대 59.70, 69.30 대 69.25. VLMEvalKit 비추론 모드, 일부 자유응답은 Qwen3.6-27B 채점, MME 하위 항목 합산 | 학습·시험 중복 독립 배제 없음. 0.05점 차로 안정적 순위를 주장할 수 없음 |
| 워터마크 식별 용량 | 신뢰성 있게 복원할 수 있는 식별자 수 추정 / 평균 비트 정확도와 전수 열거 | 목표 전송 조건에서의 식별 용량·추정 효율. 저자가 오디오·이미지 워터마크 8개 방식을 여러 매핑·채널 조건에서 시험 | 100배 초과 개선은 열거 대비 **추정 효율**이지 귀속 용량이 아님. 평가 산출물·오염 평가 미확인 |
| CROSS-TRACE | 경보 연결 불확실성 아래 결합 오탐 기준 감사 / 무작위·최저비용 우선 검사 | 결합 양성 오탐률 5.25~10.25% 및 검증 작업량. HAI·CIC-IDS2017 점수로 만든 정상 사례 쌍 400개, 불명확한 경보 총량과 잘못된 연결 응답 가능성 포함 | 현장 공동 관측이 아닌 구성 실험. 일부 조건에서 최저비용 우선이 동등하거나 우세했고 오염 평가는 미확인 |

정량 비교를 채택하지 않은 사례도 구분한다. OpenAI 정렬 문서는 새 점수를 발표하지 않았고, 정적 평가의 시험 인지 효과와 운영 안전장치가 가리는 실패를 각각 살펴야 한다. AVK 수치는 설문 추정으로 원보고서 추출이 차단됐다. 현대차는 생산 사용을 공개했지만 개선 폭은 자사 발표에서도 확인되지 않았다. Baseten ARR·Cognition 연환산 수치는 회사 보고이고, Copilot 과금 체계는 매출 실적이 아니다.

## 7 다음 확인 일정

- **다음 발행 전:** Qwen·EU 게시물의 원문 공개 시각을 확인해 종료 경계 판정을 갱신한다. SiPearl·Axelera의 첫 고객 인도와 주문 가능 구성을 확인한다. 마감 후 Nvidia 관련 보도는 다음 창에서 별도 심사한다.
- **코드·평가 산출물이 나올 때:** SWM2 코드·가중치와 지역 분할, DStreamer 구현·체크포인트, Molmo 3 버전 지정 학습 코드를 확인한다. AnyFlow의 동일 예산 비교, EviPilot의 미관측 환경 전이, 워터마크·경보 감사의 현장 조건 독립 검증을 추적한다.
- **제품 프리뷰 후속 공지 시:** Copilot 커넥터 권한과 의존성 검사 누락률·비용, Bigtable·Firestore 프리뷰의 서울 리전 및 요금, Pillowfort 한국 접근·언어 지원을 확인한다.
- **2027년 2~3월 발표 계획 기준:** 2월 SK하이닉스 용인 첫 클린룸 개설 여부, 3월 산업부 로봇 데이터·품질 기준 공개 여부와 첫 데이터 접근·라이선스를 확인한다.
- **후속 공고·공시 시:** EU 공모의 예산·자격·신청일, 유엔 특별절차의 공개 통신문 여부, 현대차 검사 성과와 적용 공장, Baseten·Cognition의 매출 독립 확인을 추적한다.

## 8 Coverage Audit

**종료 상태: 10/10.** 10개 연구자 결과 모두 최종 제출됐다. 번들에는 전 범주 공통의 후보 총계가 없다. 아래 ‘후보’는 집계 가능한 별도 미포함 후보만 구분하며, 검증은 편집 중복 제거 전 연구자 단위 이벤트 수다. 정량 2패스 `search_audit`는 Policy/Geopolitics에만 제공됐다. 나머지는 `coverage_notes`의 검색 경로·제외 근거를 사용했고 패스별 건수는 추정하지 않았다.

| 영역 | 후보 기록 | 연구자 검증 | 원장 포함 | 3건 목표 대비 |
|---|---|---:|---:|---|
| Frontier Models | 총계 미제공 | 3 | 2 | 1건 부족: 정렬 공개를 Safety에 통합 |
| AI Research | 총계 미제공 | 3 | 2 | 1건 부족: SWM2를 Frontier에 통합 |
| Agents/Developer Tools | 총계 미제공 | 4 | 4 | 충족; 단일 발행자 |
| Open Source/Repos | 총계 미제공 | 3 | 3 | 충족; Qwen은 날짜 단위 판정 |
| Chips/Compute/Infrastructure | 총계 미제공 | 3 | 3 | 충족; 2건 <br class="report-field-break" />Evidence B |
| Enterprise/Applications | 총계 미제공 | 3 | 3 | 충족 |
| Funding/M&A/Business | 총계 미제공 | 3 | 2 | 1건 부족: SK 그룹 개편을 Korea Exposure에 통합 |
| Safety/Evaluation/Security | 총계 미제공 | 3 | 3 | 충족 |
| Policy/Geopolitics | 워치리스트 3건; 별도 거절 1건은 그중 1건과 중복 | 4 | 4 | 충족; 초기 2건 + 표적 2건, 연구자 shortfall 0 |
| Korea Exposure | 총계 미제공 | 3 | 2 | 1건 부족: LG 로봇 데이터 사업을 Policy에 통합 |

**부족분과 제외 근거**

- **Frontier Models:** 뉴스룸·API 변경 기록·논문 피드·원자료를 확인했으나 광범위한 영·한 검색에서 대체 건이 나오지 않았다. Pillowfort는 기존 모델의 응용 기능, API 상태 알림은 플랫폼 기능, Fable·Mythos 5.2는 11월 9일 원발표였다. 피드에 재등장한 과거 논문도 제외했다. 정렬 공개를 안전 평가에 배정한 뒤 신규 기반모델로 재분류해 채우지 않았다.
- **AI Research:** arXiv v1 기록, 연구소 발표, 피드와 언론 검색을 대조했다. DiffusionPOND·Recurloop Transformer·Quartet4D의 원시각은 창 이전이고, Anthropic 추출은 제한됐으며 언론 검색에서 추가 근거를 얻지 못했다. 연구자 검증 3건 중 SWM2가 중복이어서 2건만 포함했다.
- **Funding/M&A/Business:** 기업 발표와 영·한 경제·산업 보도를 확인했다. Reuters 추출은 차단됐고 두 투자 건의 TechCrunch 시각은 마감 후라 기업 원발표만 사용했다. Automattic–Miles와 OpenAI–SpaceX는 12월 2일 원공개를 뒤늦은 보도로 대체하지 않았다. SK를 하나의 그룹 개편으로 합친 뒤 별도 대체 건은 확인되지 않았다.
- **Korea Exposure:** 국내 매체·기업·정부 발표를 확인했다. Motional 원공개는 12월 2일이고 국내 후속 보도는 마감 후였다. 정부 AI 에이전트 마켓과 여행 에이전트의 공개 시각은 12월 4일 14:00 KST였으며, SK텔레콤–Schneider 특집은 2025년 협약의 새 진척을 입증하지 못했다. LG 협약·개소를 정책 사건으로 통합한 뒤 부족분을 채우지 않았다.
- **Policy/Geopolitics:** 초기 창 복구 후 한국 로봇 데이터 전략과 EU 작업계획 개정을 유지했다. 표적 재검색은 The Verge·TechCrunch에서 원관계자 자료·게시 메타데이터를 추적해 업계 양자내성암호 지지와 ClientEarth 공개를 추가했다. CISA 12월 2일 성명과 선행 NSA 경고, 민원 제출일, AI 정책으로 확정되지 않은 영국 후보는 분리 또는 제외했다. 일부 추출 차단·무관 결과로 추가 검증은 없었다.
- **나머지 범주:** Agents는 외부 검색과 일부 저장소 추출 제한으로 출처가 GitHub에 집중됐다. Open Source는 Molmo 중복 보도, 과거 게시물, 마감 후 VisionPsy2 변환본을 제외했다. Chips는 마감 후 GTC 항목·청문 보도와 창 이전 Huawei Cloud를 제외했다. Enterprise는 Pillowfort 보도를 원발표에 합치고 과거 활동인 Myralis 사례를 제외했다. Safety는 창 이전의 별도 양자내성암호 성명과 마감 후 DoorDash·임베딩 보도를 제외했다.

**전역 중복 제거:** 연구자 이벤트 레코드 32건에서 4건을 통합해 28건을 포함했다. 동일 ID의 SWM2와 OpenAI 정렬 공개는 각각 Frontier와 Safety에만 기재했다. 서로 다른 ID의 LG 시설 개소·산업부 전략은 같은 협약·개소로 보고 Policy에 정규화했고, SK 그룹·SK하이닉스 개편은 Korea Exposure에 정규화해 SK텔레콤 내용을 보조 근거로 남겼다. SWM2 코드·모델 상태는 공개 예정이라는 명시 근거를, 정렬 문서 가용성은 공개 문서 자체에 한정한 확인을 적용했다.

**시간 및 등급 판정:** 정확한 시각이 있는 항목은 시작 포함·종료 제외를 적용했다. 날짜만 있는 원자료는 번들의 달력일 겹침 규칙을 따랐다. 특히 Qwen·EU의 12월 4일 게시물이 06:00 KST 전에 공개됐다고 단정하지 않는다. 색인 날짜나 저장소 생성일을 원문 게시 시각으로 대체하지 않았다. A/B만 편입했으며 C로 편입된 항목은 없다.

### Watchlist (미확인 후보)

- 후보: U.S. Senate questions Nvidia CEO over AI-chip diversion to China (미포함 사유: 보도 시각 2026-12-04T06:36:00+09:00으로 마감 36분 후이며 별도 거절 기록과 동일 사건 / <br class="report-field-break" />출처: [www.theverge.com](https://www.theverge.com/policy/1049918/jensen-huang-nvidia-senate-banking-hearing))
- 후보: Trump voices support for a congressional probe of Nvidia (미포함 사유: 보도 시각 2026-12-04T07:46:02+09:00은 마감 후이며 대통령 원게시물에는 사용할 수 있는 공개 시각이 없음 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/03/trump-backs-congressional-investigation-into-nvidia-ceo-jensen-huang/))
- 후보: Rep. Ro Khanna calls for Commerce Secretary Howard Lutnick's impeachment (미포함 사유: 보도 시각 2026-12-04T11:58:00+09:00으로 마감 후 / <br class="report-field-break" />출처: [www.theverge.com](https://www.theverge.com/policy/1050256/ro-khanna-is-calling-for-the-impeachment-of-commerce-secretary-howard-lutnick))

- **수록 사건 수:** 28
