---
layout: ai-intel
title: "AI Daily Intel — 2026-12-08"
date: 2026-12-08 06:00:00 +0900
categories: [ai-daily-intel]
tags: [AI, 인공지능, 개발자, 투자, 모델, 인프라]
permalink: /ai-intel/2026-12-08/
description: "검증 가능한 출처를 바탕으로 AI 산업·모델·인프라 신호를 정리한 일일 인텔리전스"
---

> **공개 자료 안내:** 공개적으로 확인 가능한 출처를 바탕으로 사실·주장·추론·미확인을 구분한 정보 자료입니다. 기본 판단은 관망이며, 투자 권유나 수익 보장이 아닙니다.

- **보고서 날짜:** 2026-12-08  
- **기준 시각:** 2026-12-08T06:00:00+09:00  
- **수집 구간:** [2026-12-07T06:00:00+09:00, 2026-12-08T06:00:00+09:00) Asia/Seoul  
- **조사 범위:** 10  
- **수록 사건 수:** 29

## 1 오늘의 AI 한 문장

긴 문맥의 저장 비용을 낮추는 설계와 로컬에서 AI를 실행하는 선택지가 늘었지만, 실제 도입 효과는 서비스 전체 비용·한국어 품질·운영 조건을 별도로 검증해야 판단할 수 있다.

## 2 핵심 신호 5

1. **MiniMax, M4의 SSD 캐시 엔진 공개 — <br class="report-field-break" />Evidence A.** 공개 범위는 NVMe 입출력 엔진이다. 회사가 제시한 약 99.4% 절감은 저장장치의 GB당 단가 비교이지 추론비 절감률이 아니다. [MiniMax](https://www.minimax.io/blog/mflashkv-open)
2. **Meta, Muse Ember 1.1 출시 및 토큰 가격 인하 — <br class="report-field-break" />Evidence A.** 프로모션 이후 정가는 입력 100만 토큰당 $0.07, 출력 100만 토큰당 $0.35이며 긴 문맥 할증은 없다. 한국 리전 접근성과 실제 작업 완료 비용은 미확인이다. [Meta](https://research.meta.ai/blog/muse-ember-1-1)
3. **Cohere, 로컬·호스팅 음성인식 모델 공개 — <br class="report-field-break" />Evidence A.** Transcribe 2와 Nano의 가중치는 Apache 2.0으로 공개됐다. 한국어 지원은 확인됐지만 한국어 회의·한영 혼용 음성의 정확도는 별도 검증이 필요하다. [Cohere](https://cohere.com/blog/transcribe-2)
4. **EU, AWS·Azure를 DMA 클라우드 게이트키퍼로 지정 — <br class="report-field-break" />Evidence A.** 적용 의무의 준수 기한은 6개월이다. 지정 대상은 클라우드 서비스이며, AI 모델 자체에 대한 별도 지정은 아니다. [유럽위원회](https://digital-strategy.ec.europa.eu/en/news/commission-designates-amazons-and-microsofts-cloud-services-under-digital-markets-act)
5. **한국 조달청, 2027년 AI 예산 세부 항목 공개 — <br class="report-field-break" />Evidence A.** 비축 공급망 관리 77억 원, 공공물자 가격 비교 42억 원, 공공 SW 조달 지원 26억 원이다. 이번 이벤트는 예산 내역 공개이며 발주·낙찰·가동은 아니다. [조달청 자료](https://www.korea.kr/common/download.do?fileId=198604428&tblKey=GMN)

## 3 영역별 AI 브리프

상태는 발표·가용성·코드·독립 재현·운영·매출·규제의 7개 항목을 분리해 표시한다. `unknown`은 미확인이다. A는 해당 공개·조치에 대한 1차 근거, B는 보도 근거이며, 어느 쪽도 성능의 독립 검증을 뜻하지 않는다. C는 본문 원장에 포함하지 않았다.

### Frontier Models

  - Evidence A | <br class="report-field-break" />출처: [www.minimax.io](https://www.minimax.io/blog/mflashkv-open)
  - MiniMax는 M4에 쓰인다고 밝힌 MFlashKV의 NVMe 입출력 엔진을 공개했다. CUDA·Ascend 경로가 문서화됐지만 M4 가중치와 전체 서빙 스택은 공개 대상이 아니다.
  - Evidence A | <br class="report-field-break" />출처: [research.meta.ai](https://research.meta.ai/blog/muse-ember-1-1)
  - Muse Code와 Meta Model API에서 제공을 발표했다. 프로모션 이후 입력·출력 100만 토큰당 각각 $0.07·$0.35이며, 100만 토큰 문맥에 별도 할증이 없다.
  - Evidence A | <br class="report-field-break" />출처: [blog.google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)
  - Google이 객체 단위 수정, 편집 가능한 레이어, 투명 배경, 다중 턴 편집을 소개하고 Gemini 앱과 유료 API 등에서 배포를 시작했다. 제품별 기능과 한국 계정의 접근 범위는 별개다.

### AI Research

  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/abs/2612.07395)
  - 공유 KV 벡터와 선행 블록 선택으로 캐시 로딩을 다른 연산과 겹치는 희소 어텐션 설계가 공개됐다. M4 통합은 저자 보고이며 공용 커널이나 운영 가동을 입증하지 않는다.
  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/abs/2612.07890)
  - Tencent 연구진은 영상 렌더링 전에 실행 가능한 장면 표현을 생성해 동작·카메라·장면 변화를 수정하는 방법을 제시했다. 평가용 코드가 공개됐으나 전체 렌더러와 가중치는 미확인이다.
  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/abs/2612.07628)
  - 서울대 연구진은 영상 월드 모델이 과거 선택을 기억하고 이후 장면에 반영하는지 평가하는 PokéWorld와 PokéLogic을 공개했다.

### Agents/Developer Tools

  - Evidence A | <br class="report-field-break" />출처: [cursor.com](https://cursor.com/changelog/multiplayer-slack)
  - Cursor는 공유 작업공간에서 팀원이 실행 중인 Grok Build 클라우드 에이전트의 작업 방향을 바꿀 수 있게 했다. 팀 서비스 계정과 개입자의 권한·사용량 귀속은 분리되며 팀 후속 작업 설정과 개인별 저장소 권한이 필요하다.
  - Evidence A | <br class="report-field-break" />출처: [developers.googleblog.com](https://developers.googleblog.com/en/on-device-structured-decisions-in-google-ai-edge-gallery/)
  - Google은 기기 내에서 불리언·선택지·점수를 한 번에 산출하는 ML Kit 알파와 MediaPipe 태스크를 발표했다. 공개 코드는 Decision Lab 레퍼런스이며 전체 구성요소 공개를 뜻하지 않는다.
  - Evidence B | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/)
  - 신규 가입은 닫혔고 기존 사용자의 편집기 이용은 12월 11일까지다. 호스팅은 1월 4일 종료되며 남은 프로젝트는 3월 4일까지 내보내야 한다. 창 내 시각은 기사의 게시 시점이다. 가용성 `yes`는 남아 있는 기존 사용자 접근을 뜻한다.

### Open Source/Repos

  - Evidence A | <br class="report-field-break" />출처: [allenai.org](https://allenai.org/blog/weather-downscaling)
  - Ai2는 북미 기상예보 다운스케일링용 Vernier의 체크포인트, 학습·평가 코드, 데이터를 OlmoEarth Artifact License로 공개했다. 이번 날짜는 논문 제출일이 아니라 아티팩트 공개일이다.
  - Evidence A | <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/huggingface/transformers/releases/tags/v5.27.0)
  - Transformers가 Cohere ASR v2의 긴 음성 분할·단어 타임스탬프를 지원하고 연속 배치 캐시 크기 산정도 변경했다. Cohere 모델 최초 공개와는 별개의 라이브러리 릴리스다.
  - Evidence A | <br class="report-field-break" />출처: [allenai.org](https://allenai.org/blog/specter3)
  - 과학 문헌·특허 검색용 임베딩 모델 4종과 SPECTER-Bench 데이터, 학습·평가 코드가 공개됐다. 기존 SPECTER2 운영 사례를 SPECTER3 실적으로 볼 수 없다.

### Chips/Compute/Infrastructure

  - Evidence A | <br class="report-field-break" />출처: [newsroom.amd.com](https://newsroom.amd.com/news/amd-deal-advances-physical-ai-robotics-simulation/)
  - AMD는 디지털 트윈·물리 시뮬레이션·실물 하드웨어 연동 시험 기술을 보유한 Robotec.ai를 인수했다고 밝혔다. 통합 제품 출시나 한국 파트너는 확인되지 않았다.
  - Evidence B | <br class="report-field-break" />출처: [www.cnbc.com](https://www.cnbc.com/2026/12/07/nvidia-tim-teter-congress-jensen-huang.html)
  - 공개된 미 의회 면담 기록에서 NVIDIA의 법무 책임자와 CEO는 Megaspeed 판매 차단을 CEO가 인지한 시점에 대해 서로 다르게 진술했다. 새 사건은 기록 공개이며 위법 확정이나 신규 수출 규칙이 아니다.
  - Evidence A | <br class="report-field-break" />출처: [www.justice.gov](https://www.justice.gov/usao-sdny/pr/three-defendants-charged-superseding-indictment-conspiring-divert-us-technology-china)
  - 미 검찰은 수출통제 대상 NVIDIA 기술이 탑재된 서버의 중국 우회 반출 혐의와 관련한 대체 기소장 공개를 발표했다. 의회 기록 공개와 별개의 집행 조치이며, 혐의는 유죄 확정이 아니다.

### Enterprise/Applications

  - Evidence A | <br class="report-field-break" />출처: [cohere.com](https://cohere.com/blog/transcribe-2)
  - Cohere는 Transcribe 2와 Nano의 Apache 2.0 가중치, 공개 추론 예제, 로컬·API 이용 경로를 제시했다. 한국어는 지원하지만 한국 고객 도입이나 학습 코드 공개는 확인되지 않았다.
  - Evidence A | <br class="report-field-break" />출처: [suno.com](https://suno.com/blog/promoting-human-artistry-and-a-healthy-music-ecosystem)
  - Suno는 창작자가 공유할 수 있는 읽기 전용 Liner Notes와 인간 기여 요건을 충족한 곡에 붙일 선택형 배지를 예고했다. 출시나 스트리밍 플랫폼의 인정·정산 변경은 확인되지 않았다.
  - Evidence A | <br class="report-field-break" />출처: [workspaceupdates.googleblog.com](https://workspaceupdates.googleblog.com/2026/12/take-notes-for-me-and-meeting-transcripts-in-Google-Meet-expand-to-25-languages.html)
  - 대상 Workspace 에디션에서 AI 노트·전사·녹화 자막 지원을 8개에서 25개 언어로 순차 확대한다. 한국어는 기존 지원 언어이며 회의당 한 언어 설정 제한은 유지된다.

### Funding/M&A/Business

  - Evidence B | <br class="report-field-break" />출처: [www.theverge.com](https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect)
  - OpenAI·NVIDIA·Microsoft·Notion이 에이전트의 스킬·플러그인·지시문을 옮길 수 있도록 표준을 채택하거나 확장하겠다고 밝혔다. 공동 약속이며 실제 상호운용은 미입증이다.
  - Evidence A | <br class="report-field-break" />출처: [openai.com](https://openai.com/index/millennium-expands-openai-access/)
  - Millennium의 ChatGPT·Codex 및 OpenAI 엔지니어링 지원 접근을 확대하는 다년 계약이다. 기존 조사·분석 활용과 이번 확장의 배포·운영은 구분한다. 계약 금액은 미공개다.
  - Evidence A | <br class="report-field-break" />출처: [blogs.nvidia.com](https://blogs.nvidia.com/blog/perplexity-computer-accelerated-computing-productivity/)
  - NVIDIA가 Perplexity Computer의 전사 내부 제공과 현장 운영·기획·엔지니어링·IT 활용을 공개했다. 이미 진행 중인 도입을 공개한 것으로, 게시일이 도입 시작일이라는 뜻은 아니다.

### Safety/Evaluation/Security

  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/list/cs.CR/new)
  - Alert-Bench는 보안 경보 조사와 상향 보고 판단을 평가한다. 저자에 따르면 모든 모델·시나리오 조합을 앞선 설정은 없었고, 추론 연산을 늘린다고 판단이 일관되게 개선되지 않았다.
  - Evidence A | <br class="report-field-break" />출처: [arxiv.org](https://arxiv.org/list/cs.AI/recent)
  - 여러 상용 모델이 틀리는 문항이 상당 부분 겹쳤고 동일 비용의 단일 모델 대비 조합의 개선 폭은 작았다는 사전 논문이 공개됐다. 다른 업무의 장애 대비 효과까지 입증하지는 않는다.

### Policy/Geopolitics

  - Evidence A | <br class="report-field-break" />출처: [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/news/commission-designates-amazons-and-microsofts-cloud-services-under-digital-markets-act)
  - 유럽위원회가 AWS와 Azure를 DMA 게이트키퍼로 지정했다. 준수 기한은 6개월이며, EU에서 해당 클라우드를 쓰는 한국 기업은 이전 옵션과 계약 조건의 실제 변경 여부를 확인할 필요가 있다.
  - Evidence A | <br class="report-field-break" />출처: [www.korea.kr](https://www.korea.kr/common/download.do?fileId=198605425&tblKey=GMN)
  - 법무부가 12월 7일 회의에서 AI 기반 비자 심사 분류 계획을 제시했다고 12월 8일 공개했다. 가동이나 AI에 최종 심사권을 부여한다는 발표는 아니다.
  - Evidence A | <br class="report-field-break" />출처: [www.korea.kr](https://www.korea.kr/common/download.do?fileId=198604014&tblKey=GMN)
  - 한국과 폴란드 관계자들은 AI 기본법, EU AI Act 이행, 안전, 소버린 AI 관련 정책 경험 교류를 이어가기로 했다. 구속력 있는 협정이나 새 규칙은 발표되지 않았다.

### Korea Exposure

  - Evidence A | <br class="report-field-break" />출처: [www.korea.kr](https://www.korea.kr/common/download.do?fileId=198604428&tblKey=GMN)
  - 조달청이 비축 공급망 관리 77억 원, 공공물자 가격 비교 42억 원, 공공 SW 조달 지원 26억 원을 공개했다. 국회의 예산 의결은 12월 2일이며 이번 공개는 발주나 가동이 아니다.
  - Evidence B | <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261207000434)
  - OpenAI가 12월 17~20일 서울 성수에서 Dots를 시연하는 팝업과 국내 파트너 8곳을 발표했다고 전자신문이 보도했다. 상품 탐색은 에이전트에서, 주문·결제는 파트너 플랫폼에서 이뤄질 예정이다.
  - Evidence A | <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261207000024)
  - 한국 AI 혁신대상은 피지컬 AI·로봇 분야 시상을 확대했고, 주최 측은 출품 385건 중 수상 47건을 발표했다. 공동 주최사의 보도는 시상 결과의 1차 근거이지 수상 기술의 독립 검증은 아니다.

## 4 기술→산업 전달경로

- **긴 문맥 → 캐시 설계 → 서빙 원가:** 희소 어텐션은 불러올 블록을 줄이고, SSD 계층은 일부 KV 캐시를 HBM 밖에 둘 수 있게 한다. 사업 효과는 동일 부하에서 동시 처리량과 꼬리 지연을 유지하며 총비용을 줄일 때 성립한다. 한국 HBM·SSD 공급사의 수주나 배치 변화는 확인되지 않았다.
- **로컬 추론 → 앱 설계 → 데이터 처리 선택권:** 기기 내 구조화 판정은 클라우드 호출 전 분류에, 로컬 음성인식은 전사 데이터의 외부 전송을 줄이는 데 활용할 수 있다. 적합성은 지원 기기, 한국어 정확도, 지연, 운영비로 판단해야 한다.
- **에이전트 협업 → 기업 운영 → 전환 비용:** Cursor의 권한·귀속 분리는 현재 제공 기능, NVIDIA의 Perplexity 사용은 내부 운영 공개, 4사 컨텍스트 표준은 향후 약속이다. 세 단계는 서로 다른 증거이며 도구 교체 비용이 이미 낮아졌다는 근거는 아니다.
- **정책·예산 → 조달·계약:** EU의 클라우드 지정과 한국의 AI 예산 공개는 각각 준수 계획과 발주 공고를 추적할 근거다. 계약 변경, 수주, 매출은 후속 문서가 나와야 확인할 수 있다.

## 5 AI Stack Signal Map

| 층위 | 확인된 변화 | 남은 검증 |
|---|---|---|
| 연산·서빙 | MFlashKV 엔진 공개, 희소 어텐션 설계 공개 | 동일 부하의 꼬리 지연·처리량·총비용 |
| 모델·모달리티 | Muse 가격 인하, Nano Banana 3 순차 배포, Cohere 음성 모델 공개 | 한국 리전 접근, 한글 이미지 편집, 한영 혼용 전사 |
| 개발·오픈소스 | Cursor 공동 조작, Google 기기 내 판정, Vernier·SPECTER3 아티팩트 | 권한·과금 검증, 기기별 편차, 외부 데이터 재현 |
| 기업 운영 | NVIDIA 내부 활용 공개, Millennium 계약 확대, Anything 종료 공지 | 지속 사용량, 신규 운영 전환, 데이터 이전 |
| 평가·제도 | 경보 분류 및 오류 상관 연구, EU 클라우드 지정, 한국 조달 예산 공개 | 외부 데이터 재현, 의무 이행, 발주·도입 |

## 6 반증·과장·재현성 감사

아래 수치는 번들의 발표사·저자 보고를 인용한 것이다. 모든 항목의 **독립 재현은 미확인**이다. 평가 자료 공개와 성능의 독립 입증을 구분한다.

| 대상 | 과제·기준선 | 지표·조건 | 공개 범위·오염·해석 한계 |
|---|---|---|---|
| MFlashKV | M4 긴 문맥 디코딩 / 전량 HBM KV 캐시; 저장 단가는 HBM과 비교 | 토큰당 출력 시간은 유사하다는 자체 보고. 2026년 11월 평균 단가 기준 GB당 저장비 약 99.4% 낮음. 프리필과 디코딩을 분리하고 캐시 블록을 선행 선택 | 입출력 엔진만 공개. 부하 구성·꼬리 지연이 충분히 공개되지 않았고 전체 추론비 절감률이 아님. 학습 오염은 해당 없음 |
| Muse Ember 1.1 | Artificial Analysis v5.0.2 코딩·도구 사용·지식 노동·추론·과학 종합 평가 / Ember 1.0, Haiku 5.5, Luna | Meta 표에서 1.1은 40.8점·과제당 $0.077, 1.0은 36.1점·$0.136. 최대 추론 설정 기준이며 다른 모델 비교에는 여러 설정이 섞임. 비용은 정가 기준 | 종합 지수의 과제당 비용은 운영비 추정치가 아님. 학습 데이터와 문항의 중복 미확인 |
| Nano Banana 3 | 객체·레이어·다중 턴 편집 시연 / 통제 기준선 없음 | 업체가 고른 사례이며 수치 지표·통제 평가 조건 없음 | 품질 우위나 한글 렌더링 성능을 입증하지 않음. 평가 데이터와 학습 중복을 판단할 근거 없음 |
| Sparse Attention 2 | 프리필·디코딩 처리량과 토큰·레이어당 KV 크기 / Sparse Attention v1 및 M3 | 저자의 FP8 측정에서 희소 어텐션 TFLOP/s 각각 4.48배·8.00배, M4의 KV 크기는 M3의 4분의 1 | 커널 처리량은 서비스 전체 지연이 아니며 캐시 비교는 서로 다른 아키텍처 간 비교. 인용 지표에는 학습 오염이 해당하지 않음 |
| CodeV | 동작·카메라·장면 상태를 동시에 제어하는 영상 생성 / Seedance 2.5·MiniMax-H3 등 | 저자 평가 60건·50건에서 종합점수 0.791·0.836, Seedance 2.5는 0.778·0.829 | CodeVid-Bench는 저자 제작. 전체 렌더러·가중치와 학습 중복 미확인. 모든 세부 지표의 우위는 아님 |
| PokéWorld | 이전 선택 기억 및 후속 사건 일관성 / 동일 백본·데이터·학습량의 표준 훈련 | 별도 Pokémon Emerald 플레이 기록 9개에서 파트너 회상률 30.8%→91.3%, 이력 점수 0.9%→85.9%. 기록 기반 폐루프 평가 | 저자 제작 평가이며 한 게임의 첫 배지까지로 제한. 분리한 플레이 기록이 모든 학습 중복을 배제하지는 않음 |
| Google 기기 내 판정 | 구조화 판정 점수 산출 / 여러 토큰을 생성하는 방식 | Google 보고로 3.8~5.5배 빠르고 에너지 50% 이상 절감. ML Kit 알파는 AICore·Gemini Nano 기반이며 절대 지연 설명은 지원 기기의 웜 호출에 해당 | 전체 기기·워크로드·전력 측정 절차·오염 점검 미공개. 모든 MediaPipe 백엔드로 일반화 불가 |
| Vernier | 지상 풍속·기온·이슬점의 100m 다운스케일링 / NOAA HRRR 3km 및 WeatherNext 3 | 북미 HRRR 영역의 2026년 보류 관측소에서 HRRR 대비 앙상블 평균 MAE 59%·26%·38% 감소. 확률 예보는 CRPS도 평가 | 관측소가 드물고 3km로 되돌려도 관측소 MAE는 거의 달라지지 않아 100m 세부 정확도의 증거가 아님. 이슬점은 WeatherNext 3가 앞섬 |
| SPECTER3 | 논문·문단·특허 검색 / SPECTER2, Harrier-0.6B | nDCG@10은 0.828/0.721/0.792, Recall@100은 82.4%/67.1%/79.6%. 순위화 54개 세트, 전체 후보 검색 48개 세트 | 저자 평가에서 GPT-6.1로 잠재적 거짓 음성 라벨을 걸렀고 일부 자료는 재구축 필요. 기반 모델의 사전학습 중복은 배제되지 않음 |
| Cohere Transcribe 2 | 음성인식 / 영어는 기존 Transcribe·Whisper large-v3, FLEURS는 Whisper large-v3·Nemotron 3.5 Transcribe | 영어 공개 데이터셋 7개 평균 WER은 2가 4.39%, Nano가 5.22%. FLEURS의 평가 대상 14개 언어에서 2는 2.99% | 공개 평가 데이터의 학습 중복 미확인. FLEURS 전체나 한국어 기업 음성의 성능을 뜻하지 않음 |
| NVIDIA 내부 Perplexity 활용 | 상품 목록 매칭·주간 보고 / 기존 정확도 95%, 보고 1시간 초과 | 파일럿 이후 사내 사례에서 매칭 99%, 보고는 수분이라는 회사 설명 | 표본 수·평가 세트·통제 조건·데이터 출처 및 학습 중복 미공개. 표준 벤치마크나 타사 재현 결과가 아님 |
| Alert-Bench | 보안 경보 조사와 종료·상향 보고 / 동일 경보·도구·관측 정보에서 추론 설정 5종, 인간 기준선 미확인 | 모델 3종, 시나리오 2종, 경보 1,664개, 조사 24,960건에서 판단 결과·경보 누락·조사 경로 평가 | 저자 평가이며 운영 SOC 시험이 아님. 아티팩트 및 학습 오염 확인 필요 |
| 모델 오류 상관 연구 | MMLU 다중 모델 조합 / 질의당 비용을 맞춘 최선의 단일 모델 | 상용 모델의 분기별 스냅샷 5개로 투표·라우팅·검증 선택 평가. 단일 모델 대비 오차와 모델 간 오류 중첩을 측정 | 공개 MMLU의 학습 중복 미배제. 다른 업무·가격 조건이나 고위험 업무의 안전 보장으로 해석 불가 |

## 7 다음 확인 일정

- **12월 11일 / 1월 4일 / 3월 4일:** Anything 편집기·호스팅·프로젝트 반출 마감. 기존 사용자는 반출물에 운영 데이터와 설정이 보존되는지 확인.
- **12월 8일 시작, 최대 15일:** Google Meet 언어 확대가 대상 Workspace 테넌트에 실제 반영되는지 확인. 새 언어 노트와 한 회의 내 언어 전환 제약을 구분해 점검.
- **12월 17~20일:** 성수 Dots 팝업 개장, 파트너 플랫폼 결제 연결, 행사 이후 기능 존속 여부 확인.
- **DMA 지정 후 6개월 준수 기한:** AWS·Azure 이행 문서에서 EU 클라우드 이전 옵션과 계약 조건 변화 확인.
- **공개 일정 미정:** MFlashKV의 독립 서빙 측정, Cohere의 한국어·한영 혼용 전사, 조달청 발주 공고, 비자 분류 시범 일정과 사람의 재검토·이의 제기 절차를 추적.

## 8 Coverage Audit

**연구자 최종 완료: 10/10.** 번들에 10개 영역의 최종 결과가 모두 있다. 아래 ‘이벤트 후보’는 최종 `events`에 올라온 레코드 수이며 전체 검색 적중 수나 Watchlist 수가 아니다. ‘검증’은 영역별 시간·근거 재심사 후, 전역 병합 및 편집 선별 전의 수다. 정량 두 패스 `search_audit`는 Agents/Developer Tools에만 제공됐다. 나머지는 `coverage_notes`에 적힌 탐색·후보 확인 경로를 요약했으며, 패스별 후보 건수는 추정하지 않았다.

| 영역 | 이벤트 후보 / 검증 / 포함 | 탐색·재확인 및 목표 차이 |
|---|---:|---|
| Frontier Models | 3 / 3 / 3 | 연구소·기술지·논문·저장소 탐색 후 원문 확인. Reuters CAPTCHA, Verge 후속 보도의 창 밖 시각, M4 본체의 이전 출시를 구분. 부족 없음. |
| AI Research | 3 / 3 / 3 | 언론·연구 페이지·HF 탐색 후 arXiv 제출 이력과 공개 배치 규칙 확인. 12월 4일 제출과 12월 7일 KST 공개를 구분했고, 재노출 및 창 밖 공개 예정 논문은 제외. 부족 없음. |
| Agents/Developer Tools | 5 / 5 / 3 | 두 패스 감사 원값: initial_count 2, targeted_count 3, verified_count 5, shortfall 0. 메모는 첫 패스 핵심 2건 제외도 기록하므로 초기·타깃 수를 최종 생존 건수로 해석하지 않았다. 정확 시각과 릴리스 태그를 재확인했고, 검증된 Gemini CLI 안정 패치와 Codex CLI 알파 검색 개선은 영향 범위가 좁아 미선정. 부족 없음. |
| Open Source/Repos | 3 / 3 / 3 | 저장소·HF·뉴스룸·언론 탐색 후 공식 릴리스와 게시 메타데이터 확인. vLLM은 레코드 생성이 아니라 실제 게시 시각이 창 밖이었다. 부족 없음. |
| Chips/Compute/Infrastructure | 3 / 3 / 3 | 영·한 검색 후 뉴스룸·CNBC·미 법무부·국내 공급사 원문 확인. 과거 행사 요약과 규제 강화 요구는 새 사건에서 제외. 부족 없음. |
| Enterprise/Applications | 4 / 4 / 3 | 언론 아카이브·공식 제품 페이지·모델 카드 확인. Cohere 보도는 같은 출시의 보강 증거이며, Millennium은 사업 영역으로 병합. 부족 없음. |
| Funding/M&A/Business | 3 / 3 / 3 | 기술지 아카이브·Reuters 색인·공식 뉴스룸 탐색. 정확 시각이 창 밖인 투자 라운드와 과거 Mellanox 거래 재보도 제외. 부족 없음. |
| Safety/Evaluation/Security | 3 / 2 / 2 | 공급사·NIST·arXiv·영한 언론의 확인으로 연구자 후보 3건이 올라왔으나, 타 영역 타깃 재검색의 OpenAI RSS가 NemesIIS 대응 글을 창 밖으로 확인했다. 정확 시각의 판정이 날짜 라벨보다 우선한다. 기존 Anthropic 글, 창 밖 보도, AI 특화성이 없는 NIST 일반 지침도 대체 불가. 별도 정량 두 패스 감사 없음. **목표 대비 1건 부족.** |
| Policy/Geopolitics | 3 / 3 / 3 | 영·한 정책 검색 후 기관 사이트와 정부 첨부의 공개·엠바고 시각 확인. 이전 원공개, 창 밖 엠바고, 재게재, 원게시 시각 불명 보도는 제외. 부족 없음. |
| Korea Exposure | 3 / 3 / 3 | 넓은 뉴스 검색의 낮은 적중률을 국내 전문지·기업 뉴스룸·정부 첨부 직접 확인으로 보완. 이전 원공개 및 창 밖 후보 제외. 부족 없음. |

**병합·제외 기준**

- **Millennium 두 레코드는 같은 원문과 다년 계약을 가리켜 Funding/M&A/Business의 한 항목으로 병합했다.** 사업 연구자의 `production: yes`는 기존 활용 설명에 해당하므로 이번 확장 운영 상태는 `unknown`으로 기록했다.
- **MFlashKV 엔진 공개, Sparse Attention 2 논문 공개, 창 밖 M4 본체 출시는 별개의 행위다.** 논문의 12월 4일 표기는 제출, 이번 원장의 12월 7일은 arXiv 공개 배치에 따른 날짜다. Megaspeed 관련 의회 기록과 대체 기소장, Cohere 모델 공개와 Transformers 통합도 각각 다른 행위로 유지했다.
- **원문의 정확 시각이 있으면 날짜·URL·목록 표기보다 우선했다.** 날짜만 있는 항목은 번들의 달력일 중첩 규칙을 적용했으며, 시각이나 시간대를 추정하지 않았다. arXiv 제출 시각을 공개 시각으로 대체하지 않았다.
- **Claude Code는 명시적 창 밖 반려로 제외했다.** Lightfield·OpenCode 및 NemesIIS 대응 글도 창 밖 판정을 적용했다. A/B는 발표나 공개를 뒷받침하는 등급이며, C급 원장 항목은 없다.

### Watchlist (미확인 후보)

- 후보: Instinct and DoorDash announce agent-led ordering (미포함 사유: 같은 보도를 가리키는 후보 2건을 병합. 기사는 12월 8일 08:21:34 KST로 창 밖이며 원발표 시각과 고객 이용은 미확인 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/07/instinct-and-doordash-team-up-for-agent-led-deliveries/))
- 후보: Claude Code 2.1.339 expands Code Mode and changes runner configuration (미포함 사유: 창 종료 23분 46초 후 게시됐고 별도의 창 내 공개는 미확인 / <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/anthropics/claude-code/releases/tags/v2.1.339))
- 후보: Meta says it is dropping data center nondisclosure requirements for local officials (미포함 사유: Verge 보도는 12월 8일 23:10 KST로 창 밖이며 선행 NYT 보도의 게시 시각은 확인하지 못함 / <br class="report-field-break" />출처: [www.theverge.com](https://www.theverge.com/tech/1051867/meta-drops-ndas-for-ai-data-center-projects))
- 후보: Formal announces $35 million Series A for access controls used with AI agents (미포함 사유: 12월 9일 01:41 KST 게시로 창 밖 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/08/a-crypto-wunderkind-raised-35m-from-a16z-thrive-to-solve-ais-fundamental-cybersecurity-problem/))
- 후보: AI food-ordering startup Bites raises $6 million in seed funding (미포함 사유: 12월 8일 23:00 KST 게시로 창 밖 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/08/grubhub-co-founders-ai-native-food-ordering-startup-bites-raises-6-million/))

- **수록 사건 수:** 29
