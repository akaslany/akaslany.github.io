---
layout: ai-intel
title: "AI Daily Intel — 2026-12-07"
date: 2026-12-07 06:00:00 +0900
categories: [ai-daily-intel]
tags: [AI, 인공지능, 개발자, 투자, 모델, 인프라]
permalink: /ai-intel/2026-12-07/
description: "검증 가능한 출처를 바탕으로 AI 산업·모델·인프라 신호를 정리한 일일 인텔리전스"
---

> **공개 자료 안내:** 공개적으로 확인 가능한 출처를 바탕으로 사실·주장·추론·미확인을 구분한 정보 자료입니다. 기본 판단은 관망이며, 투자 권유나 수익 보장이 아닙니다.

- **보고서 날짜:** 2026-12-07
- **기준 시각:** 2026-12-07T06:00:00+09:00
- **수집 구간:** [2026-12-06T06:00:00+09:00, 2026-12-07T06:00:00+09:00) Asia/Seoul
- **조사 범위:** 10/10 최종 결과 제출
- **수록 사건 수:** 16

## 1 오늘의 AI 한 문장

공개 음성 모델과 에이전트 평가 도구가 늘었지만, 한국어 성능·장기 운영 안정성·현장 성과는 공개나 발표만으로 입증되지 않았다.

## 2 핵심 신호 5

1. **Cohere가 Transcribe 2와 Nano 가중치를 공개했다 — <br class="report-field-break" />Evidence A.** 로컬 음성인식의 선택지가 늘었다. 공개 영어 평가에서 발표한 WER은 각각 4.39%, 5.22%지만, 한국어 성능은 이 수치로 판단할 수 없다.
2. **Google이 개인 에이전트의 장기 평가 방법을 공개했다 — <br class="report-field-break" />Evidence A.** 가상 시간과 재생 가능한 상태를 이용해 기억 누락과 실제로 실행되지 않은 작업을 잡는 방식이다. 평가 도구 자체의 공개나 실사용 검증은 확인되지 않았다.
3. **Mini-Frontier-Lab이 모델 연구·엔지니어링 평가 코드를 공개했다 — <br class="report-field-break" />Evidence A.** 29개 과제와 채점기를 제공한다. 저자 평가에서 Fable 5.2의 목표 도달률은 3.4%였으며, 모델 단독 능력이 아니라 실행 환경과 예산을 포함한 결과다.
4. **Cohere가 Lemy의 사회서비스 검색 파일럿을 공개했다 — <br class="report-field-break" />Evidence A.** 실제 파일럿에서 재순위화가 사용됐지만, 49문장 내부 평가의 검색 정확도 향상이 더 나은 서비스 연계로 이어졌는지는 확인되지 않았다.
5. **미 법무장관이 AI 서버 우회 수출 수사와 Nvidia의 범죄 증거를 구분했다 — <br class="report-field-break" />Evidence B.** Nvidia나 CEO의 범죄 증거가 없다는 발언과 별개로 수사는 진행 중이다. 공식 면책이나 수출 규정 변경은 아니다.

## 3 영역별 AI 브리프

### Frontier Models

  - Evidence A | <br class="report-field-break" />출처 URL: [cohere.com](https://cohere.com/blog/transcribe-2)
  - Cohere가 Apache 2.0으로 20억 파라미터 Transcribe 2와 4억 5천만 파라미터 Nano의 가중치를 공개했다. 단어별 타임스탬프, 자동 언어 감지, 원문·정리 전사를 지원한다. 한국어는 지원 언어에 포함되지만 한국어별 정확도와 국내 도입은 미확인이다. 추론 예시는 별도 코드 릴리스로 보지 않았다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인

### AI Research

  - Evidence A | <br class="report-field-break" />출처 URL: [github.com](https://github.com/HKUDS/Game-Anything)
  - HKUDS가 실행 프레임워크, 에이전트 API, 인터랙티브 게임 16개를 공개했다. 저장소는 MIT 라이선스이며 번들 구성요소에는 별도 조건이 있다. 새 게임으로의 능력 전이는 입증하지 않았다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인
  - Evidence A | <br class="report-field-break" />출처 URL: [api.github.com](https://api.github.com/repos/facebookresearch/Mini-Frontier-Lab)
  - 공개 저장소에 모델 연구·엔지니어링 29개 과제와 평가 코드·채점기가 올라왔다. 저장소 생성과 기간 내 커밋을 확인했으며, 별도 논문 발표 시각으로 해석하지 않았다.
  - **상태:** 발표=미확인; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인
  - Evidence A | <br class="report-field-break" />출처 URL: [api.github.com](https://api.github.com/repos/d3xvn/pawn)
  - 탐색 없이 수를 고르는 94만 파라미터 체스 모델의 가중치, 학습·평가 코드, 결과 로그가 공개됐다. 퍼즐 성능은 유지관리자 자체 측정이다.
  - **상태:** 발표=미확인; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인
  - Evidence A | <br class="report-field-break" />출처 URL: [api.github.com](https://api.github.com/repos/chingswy/unrender/releases/tags/v0.0)
  - Unrender가 사진을 편집 가능한 Blender Python 장면으로 변환하는 연구용 프로토타입을 태그 릴리스로 공개했다. 예시 세 건은 정확도 비교 평가가 아니다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인

### Agents/Developer Tools

  - Evidence A | <br class="report-field-break" />출처 URL: [cursor.com](https://cursor.com/changelog/multiplayer-slack)
  - Cursor 변경 이력에 따르면 팀원이 Slack·Teams·Linear·GitHub·Jira에서 실행 중인 Cloud Agent에 이어서 지시할 수 있다. 공유 채널에서 시작하면 팀 서비스 계정을 쓰고, 권한 확인·작업 귀속·과금에는 지시한 사용자의 신원을 사용한다. 번들 ID는 유지하되, 출처가 뒷받침하지 않는 Grok Build 귀속은 채택하지 않았다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인
  - Evidence A | <br class="report-field-break" />출처 URL: [developers.googleblog.com](https://developers.googleblog.com/evaluating-personal-ai-agents-with-longitudinal-simulation/)
  - Google은 Health Coach 서비스 코드를 합성 사용자, 가상 시계, 격리된 DB, 재생 가능한 스냅샷으로 시험하는 내부 방법을 설명했다. 도구 공개나 Health Coach 출시가 아니라 방법 공개다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인

### Open Source/Repos

  - Evidence A | <br class="report-field-break" />출처 URL: [api.github.com](https://api.github.com/repos/injaneity/inkling-dlsa/commits/549f85284eb9201d8d31adeaf44e2f6a7ed1dd12)
  - Inkling-D-LSA가 기반 모델의 가중치를 고정한 채 전역 어텐션을 대체하는 Apache 2.0 코드와 4.21 MB 라우터 체크포인트를 공개했다. 커널 실험의 속도 차이는 서비스 전체 속도 개선을 뜻하지 않는다.
  - **상태:** 발표=미확인; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인

### Chips/Compute/Infrastructure

  - Evidence B | <br class="report-field-break" />출처 URL: [www.bloomberg.com](https://www.bloomberg.com/news/articles/2026-12-06/doj-s-blanche-says-no-evidence-huang-nvidia-committed-crimes)
  - Todd Blanche 미 법무장관은 Nvidia나 Jensen Huang의 범죄 증거가 없으며 수출법 위반 가능성을 조사하는 복수 수사가 진행 중이라고 밝혔다. `regulatory=yes`는 집행 현황에 관한 공식 발언을 가리킨다. 새 규칙, 수사 종결, 한국 기업 지목은 확인되지 않았다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=있음

### Enterprise/Applications

  - Evidence A | <br class="report-field-break" />출처 URL: [cohere.com](https://cohere.com/blog/how-coheres-ai-helps-lemy-support-frontline-workers)
  - Cohere는 nuAmple의 Lemy가 Homeless Connect Toronto와 진행한 실제 파일럿에서 Embed와 Rerank를 사용했다고 공개했다. 가용성과 운영 상태는 해당 파일럿에 한정된다. 12월 7일은 공개일이지 파일럿 시작일이나 운영 전환일이 아니다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=있음; 매출=미확인; 규제=미확인
  - Evidence A | <br class="report-field-break" />출처 URL: [suno.com](https://suno.com/blog/promoting-human-artistry-and-a-healthy-music-ecosystem)
  - Suno는 창작자가 유통사·협업자와 공유할 수 있는 비공개 읽기 전용 Liner Notes와 선택형 인간 창작 배지를 예고했다. 기능 출시, 유통사 수용, 정산 자격 변경은 확인되지 않았다.
  - **상태:** 발표=있음; 이용 가능=없음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=없음; 매출=미확인; 규제=미확인

### Funding/M&A/Business

검증 통과 이벤트 없음. 이 영역에서 검증한 Suno 발표는 Enterprise/Applications에 한 번만 포함했다. 별도로 포함할 투자·인수·거래 종결이나 수익화 변경은 확인되지 않았다.

### Safety/Evaluation/Security

  - Evidence A | <br class="report-field-break" />출처 URL: [www.aisi.gov.uk](https://www.aisi.gov.uk/blog/what-have-we-learnt-about-how-ai-systems-can-influence-people)
  - 영국 AISI가 2년간 총 8만 명 이상이 참여한 기존 연구를 종합했다. 관계 형성, 정보 추론, 의도 예측, 설득, 은폐가 검토 대상이다. 공개된 것은 종합 글이며, 새 실험이나 규제 조치는 아니다. `availability=yes`는 종합 글에 한정된다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=없음
  - Evidence B | <br class="report-field-break" />출처 URL: [techcrunch.com](https://techcrunch.com/2026/12/06/pangram-ceo-says-we-should-not-pretend-its-ai-detector-is-infallible/)
  - Pangram CEO가 사람과 AI가 함께 쓴 글의 탐지 한계를 인정했다. 보도는 탐지기의 실제 필터 사용과 CEO 발언을 뒷받침하지만, 분쟁 대상 판정이 틀렸거나 특정 오탐률이 측정됐음을 입증하지 않는다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=있음; 매출=미확인; 규제=미확인

### Policy/Geopolitics

검증 통과 이벤트 없음. 이 영역에서 검증한 미 법무장관의 수출 집행 발언은 Chips/Compute/Infrastructure에 한 번만 포함했다. 별도의 신규 정책·규칙 변경은 확인되지 않았다.

### Korea Exposure

  - Evidence B | <br class="report-field-break" />출처 URL: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261206091408)
  - 신한금융이 4개 계열사 11개 부서의 시범 적용을 바탕으로 2027년 부서장 페르소나 에이전트를 확대할 계획을 공개했다. 퇴직연금 시범 설계에는 업무 우선순위 추천 후 관리자 승인이 포함된다. 12월 4일 행사가 아니라 12월 6일 공개를 집계했다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인
  - Evidence B | <br class="report-field-break" />출처 URL: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261206105702)
  - ZDNet Korea가 서울 광진구청 소속 유지관리자의 설명을 인용해, HWP·HWPX를 Markdown으로 변환하고 MCP로 문서 기능을 제공하는 KoDoc의 Claude for Open Source 프로그램 선정을 보도했다. 기존 오픈소스 도구의 프로그램 선정이며 새 코드 출시나 정부 도입은 아니다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인
  - Evidence B | <br class="report-field-break" />출처 URL: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261205212132)
  - ZDNet Korea가 KISA 관계자를 인용해 2027년 2월 중소기업 AI 기반 보안 서비스 지원 공고와 12월 하순 산업용 피지컬 AI 보안 지침 배포 계획을 보도했다. 보도 시각은 확인됐지만 설명회의 정확한 날짜와 두 사업의 개시는 확인되지 않았다.
  - **상태:** 발표=있음; 이용 가능=없음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인

## 4 기술→산업 전달경로

- **음성 가중치 공개 → 로컬 전사 시험 → 업무 도입 판단.** 한국어 WER, 한·영 혼용, 잡음, 단어 타임스탬프, Nano의 기기별 지연을 함께 측정해야 실제 배치를 판단할 수 있다.
- **에이전트 공유 제어·장기 시뮬레이션 → 권한과 상태 검증 → 업무 인계.** Cursor에서는 인계 전후 권한·귀속·과금이, Google 방식에서는 에이전트가 완료했다고 말한 작업과 저장 상태의 일치가 확인 지점이다. 신한금융의 관리자 승인 설계는 별도 국내 사례이며, 이 도구들과의 연계는 확인되지 않았다.
- **검색 순위 개선 → 현장 상담에서 후보 탐색 → 실제 서비스 연계.** Lemy 파일럿은 현장 사용까지 뒷받침한다. 내부 검색 점수만으로 연계 성공률이나 서비스 이용자 성과를 판단할 수 없다.
- **수출 수사 현황 공개 → 유통·고객 실사 유지.** Nvidia에 대한 증거가 없다는 발언은 서버 중개·이전 경로의 준법 확인을 대체하지 않는다. 한국 공급망에 대한 직접 조치는 확인되지 않았다.

## 5 AI Stack Signal Map

| 계층 | 확인된 신호 | 아직 확인되지 않은 것 |
|---|---|---|
| 모델·추론 | Cohere 음성 가중치, Pawn 소형 가중치, Inkling 희소 어텐션 코드 | 한국어 실측, 장문 추론의 전체 지연 개선 |
| 연구·평가 | Game-Anything 환경, Mini-Frontier-Lab 코드, AISI 연구 종합, Google 장기 평가 방법 | 독립 재현, 미지 과제 전이, 실사용 일반화 |
| 도구·애플리케이션 | Cursor 공유 제어, Unrender 장면 편집 프로토타입, Lemy 파일럿, Suno 기능 예고 | 권한 인계 동작, 복원 품질, 서비스 연계 성과, 유통사 수용 |
| 인프라·거버넌스 | 미 수출 집행 현황 발언, Pangram 탐지 한계 인정 | 규정 변경, 사건 종결, 혼합 텍스트 오탐률 |
| 국내 적용 | 신한금융 확대 계획, KoDoc 프로그램 선정, KISA 지원 계획 | 계열사 정규 운영, 기관 도입, 공식 공고·지침 |

## 6 반증·과장·재현성 감사

Evidence A는 공식 공개나 1차 산출물을, <br class="report-field-break" />Evidence B는 출처를 귀속할 수 있는 보도를 뒷받침한다. <br class="report-field-break" />Evidence C는 미확인 후보에만 남겼다. A도 성능이나 현장 성과의 독립 검증을 뜻하지 않는다.

| 대상 | 과제·기준선·지표 | 조건·공개 범위·재현성 |
|---|---|---|
| Cohere Transcribe 2 | 자동 음성인식. 영어 비교 기준은 기존 Transcribe·Whisper large-v3. 영어 WER은 4.39%·Nano 5.22%, 유럽 6개 언어 트랙은 Transcribe 2 2.55% 대 Scribe v3 2.45%, 14개 언어 FLEURS 평균은 Transcribe 2 2.99%. WER은 낮을수록 좋다. | 영어는 공개 데이터셋 7개 평균이며 유럽 트랙과 FLEURS는 별도 조건이다. 가중치는 공개됐지만 공개 시험셋과 학습 데이터의 중복 여부 및 독립 재현은 미확인이다. 한국어 우위를 보여주지 않는다. |
| Mini-Frontier-Lab | 모델 연구·엔지니어링 29개 과제와 별도 5단계 전체 워크플로. 과제별 시작점과 사람 작성 레시피 기반 목표를 비교한다. Frontier rate는 목표 도달 비율, Frontier score는 시작점과 목표 사이 격차를 줄인 비율이다. 저자 평가에서 Fable 5.2의 Frontier rate는 3.4%. | 과제별 시간 제한, 에이전트·과제당 2회, H100 또는 H200 8장 노드. 별도 전체 워크플로는 H200 8장과 에이전트 시간 54시간. 코드·채점기는 공개됐으나 평가 노출 통제와 독립 재현은 미확인이다. |
| Pawn | Lichess 퍼즐 1만 개의 전체 해답 성공률. 유지관리자 측정 74.6%, 비교 대상 DeepMind 900만 파라미터 탐색 없는 모델 85.5%. | 수마다 한 번의 순전파, 트리 탐색·룩어헤드 없음. 가중치·코드·로그는 공개됐다. 동일 포지션은 제거했다고 하나 유사 포지션 중복과 독립 재현은 미확인이다. 별도 Stockfish 기반 Elo를 사람 순위로 해석할 수 없다. |
| Inkling-D-LSA | BABILong·LongBench-v2의 QA는 희소 55/106 대 기본 밀집 48/106(p=0.189). 별도 100만 토큰 커널 시험에서 전역 어텐션 8회는 8.97초 대 기본 인과적 PyTorch FlashAttention 107.43초. | H200 1장, BF16, 원거리 예산 4,096토큰. QA는 기반 모델 고정·탐욕 디코딩·추론 모드 비활성, 커널 시험은 배치 1이며 상대 위치 편향·싱크가 없는 기준선이다. QA 차이는 5% 수준에서 유의하지 않고 KV 캐시는 여전히 선형 증가한다. 라우터 학습 데이터는 공개됐지만 기반 모델의 시험셋 중복 및 독립 재현은 미확인이다. |
| Lemy Rerank | 자연어 요청에 맞는 서비스 순위화. 이전 섀도 모드 구성 대비 운영 구성에서 상위 3개 정확도 84%→96%, 첫 카드 정확도 69%→92%. | 구현사 내부 49문장 시험을 공급사가 공개했다. 목록 181개는 파일럿 규모이지 시험 표본 수가 아니다. 별도 검증 분할, 튜닝 중복, 독립 재현, 실제 연계 성과는 미확인이다. |
| AISI 종합의 대표 실험 | 반복 사용 후 애착의 행동 대리 지표. 별도 1회 대화 집단과 비교해 무보수 작별 대화를 선택한 비율은 일상 사용 집단 44%, 1회 집단 28%. | 영국 성인 4주 무작위 연구 단계 약 2,000명, 별도 비교 집단 약 1,500명. 관계 형성을 유도하는 모델 행동 자체는 작별 대화 선택을 늘리지 않았다. 기존 통제 실험의 종합이지 새 벤치마크가 아니며, 학습 데이터 오염 상태와 독립 재현은 미확인이다. 현실 발생률로 일반화할 수 없다. |
| MiniMax Finance Last Exam — 미포함 | 금융 업무 28개에서 동일 8개 모델의 평균은 즉시 탈락 기준 미적용 49.8, 적용 27.6. | 짧은 지시문·오프라인 컨테이너 조건, 이진 검사 1,346개와 즉시 탈락 기준 89개. 방법·과제 개요·순위표는 공개됐지만 실행 패키지는 비공개다. 학습 중복 완화 조치와 독립 재현은 검증되지 않았다. 공개일도 기간 밖이다. |

Game-Anything은 환경 공개, Unrender는 프로토타입과 예시, Google은 합성 사용자 평가 방법과 실패 사례다. 어느 것도 통제된 성능 비교 결과로 세지 않았다. Pangram의 분쟁 사례와 비공식 확인 역시 오탐률 벤치마크가 아니다.

## 7 다음 확인 일정

| 시점 | 확인할 항목 |
|---|---|
| 다음 브리핑 | Cohere 가중치 최초 공개 시각과 독립 한국어 WER·Nano 기기별 성능, Cursor 요금제·연동별 권한 인계, DOJ·미 상무부의 공식 문서 여부 |
| 후속 자료 공개 시 | Mini-Frontier-Lab 동일 예산 재실행, Pawn 유사 포지션 중복 감사, Inkling 전체 추론 재현, Google 평가 도구 공개, AISI 자연 환경·한국어 재현, Lemy의 별도 검증과 실제 연계 성과 |
| 12월 하순 예정 | KISA의 산업용 피지컬 AI 보안 지침 원문 및 배포 여부 |
| 향후 수주·2027년 | Suno 기능 출시와 유통사 수용 여부, 신한금융의 계열사별 확대 일정과 정규 운영 지표 |
| 2027년 2월 예정 | KISA 중소기업 지원 공식 공고, 신청 자격과 지원 조건 |

## 8 Coverage Audit

연구자 10명 모두 최종 결과 제출을 완료했다. 아래 1차·2차는 번들의 `search_audit`에 기재된 패스별 건수이며, 검색에서 스크리닝한 전체 후보 수가 아니다. 네 영역에는 패스별 집계가 없어 추정하지 않았다. ‘검증’은 영역별 중복 제거 전 결과, ‘포함’은 중앙 원장 배정 후 결과다.

| 영역 | 1차 / 2차 | 검증 | 포함 | 목표 3건 대비 부족(검증 / 포함) | 두 패스 및 제외 근거 |
|---|---:|---:|---:|---:|---|
| Frontier Models | 1 / 1 | 2 | 1 | 1 / 2 | 1차 Cohere, 2차 AISI. 공식 뉴스룸·모델 저장소·논문 원기록 재검색에서 M4 키노트와 재노출 논문은 신규 공개가 아니었고 일부 매체 추출은 차단됐다. AISI는 Safety에 배정했다. |
| AI Research | 1 / 3 | 4 | 4 | 0 / 0 | 1차 공개 게임 환경, 2차 저장소·태그에서 세 건 추가. arXiv 재노출, 기존 발표의 행사 목록, 컷오프 뒤 수상 발표는 제외했다. |
| Agents/Developer Tools | 2 / 0 | 2 | 2 | 1 / 1 | 1차 기간 복구에서 Anything을 제외했다. 2차 변경 이력·태그·논문을 다시 봤으나 오래된 기록이나 실질 변경이 확인되지 않는 태그뿐이었고, 일부 뉴스 아카이브에 접근하지 못했다. |
| Open Source/Repos | 미제공 / 미제공 | 3 | 1 | 0 / 2 | 커밋·논문·기업 원문 교차 확인에서 이른 원발행과 후속 큐레이션을 제외했다. 개별 2차 기록은 없다. Cohere와 Game-Anything은 각각 Frontier와 Research에 배정했다. |
| Chips/Compute/Infrastructure | 1 / 0 | 1 | 1 | 2 / 2 | 1차 미 법무장관 발언을 복수 보도에서 한 건으로 확인했다. 2차 공급사·공공 기록·논문·저장소 재점검에서 이전 발표, 컷오프 이후 기사, 원공지를 검증하지 못한 NHN Cloud 후보가 남았다. 뉴스룸 제한도 있었다. |
| Enterprise/Applications | 미제공 / 미제공 | 3 | 2 | 0 / 1 | 공식 날짜와 시각이 있는 후속 보도를 대조했다. Anything·상호운용성 컨소시엄 보도는 컷오프 이후, Apple은 미확인 논의였다. 개별 2차 기록은 없다. Cohere 음성 모델은 Frontier에 배정했다. |
| Funding/M&A/Business | 1 / 0 | 1 | 0 | 2 / 3 | 1차 Suno만 통과. 2차 매체·기업·SEC 직접 확인에서 YouTube 원발표와 Motional 출시가 앞선 날짜였고, Apple·Waymo 후보는 결정·거래를 입증하지 못했다. Suno는 Enterprise에 배정했다. |
| Safety/Evaluation/Security | 미제공 / 미제공 | 3 | 2 | 0 / 1 | 기관·보안 권고·언론 및 논문 원기록을 확인했다. 기간 전 암호학 발표와 논문 재노출은 제외했다. 개별 2차 기록은 없다. 미 법무장관 발언은 Chips에 배정했다. Pangram은 안전상 한계 인정으로만 포함했다. |
| Policy/Geopolitics | 0 / 1 | 1 | 0 | 2 / 3 | 1차 EU·미국·한국 자료에서 신규 조치를 확인하지 못했다. 2차는 미 법무장관 발언만 확인했고 BIS·과기정통부 목록 접근은 불완전했다. 발언은 Chips에 배정했다. |
| Korea Exposure | 미제공 / 미제공 | 3 | 3 | 0 / 0 | 국내외 매체·기관·저장소를 확인했다. 앞선 날짜의 CES 초청·시상식, 컷오프 뒤 한–OECD 보도, 시각을 확정하지 못한 GovTech 후보는 제외했다. 개별 2차 기록은 없다. |

- **중복 통합:** Cohere Transcribe 2의 세 영역 기록을 Frontier에, Game-Anything의 두 기록을 Research에, AISI의 서로 다른 ID를 Safety에, Suno의 서로 다른 ID를 Enterprise에, 미 법무장관 발언의 세 ID를 Chips에 통합했다. Pangram의 Research 후보와 Safety 보도는 같은 사건이다. 새 연구 결과로는 제외하고, 출처에 귀속되는 탐지 한계 인정으로만 Safety 원장에 포함했다.
- **시간·귀속:** 시각 없는 날짜는 번들의 달력일 겹침 규칙을 적용하되 컷오프 이전 시각을 추정하지 않았다. 정확한 시각이 있는 자료는 종료점 06:00 KST를 제외했다. Cohere 후속 TechCrunch 기사, Anything 기사, NHN Cloud 후속 기사는 적격 근거로 쓰지 않았다. Cursor 기능의 제품 귀속은 원문 변경 이력에 맞췄다.
- **한계:** 차단·요청 제한·불완전한 추출, 이전 자료의 재노출, 별도 공개 증거 부족은 검색 결과의 한계이지 다른 이벤트가 없었다는 증거가 아니다. 후보 목록에서 같은 사건은 한 줄로 합쳤다. Pangram은 연구 범위에서의 미포함 사유를 보여주기 위해 후보 목록에도 남기되 추가로 집계하지 않았다.

### Watchlist (미확인 후보)

- 후보: MiniMax Finance Last Exam v1.0 공개 (미포함 사유: <br class="report-field-break" />Evidence B, 12월 5일 공개로 기간 밖이며 자체 평가 실행 패키지는 비공개 / <br class="report-field-break" />출처: [www.minimax.io](https://www.minimax.io/blog/finance-last-exam))
- 후보: NeurIPS의 Turing CEO Bench 발표 세션 (미포함 사유: <br class="report-field-break" />Evidence C, 세션 일정은 최초 공개일이 아니며 신규 산출물이나 접근 가능한 녹화 미확인 / <br class="report-field-break" />출처: [neurips.cc](https://neurips.cc/virtual/2026/180200))
- 후보: NeurIPS의 Shopify 지속 강화학습 발표 세션 (미포함 사유: <br class="report-field-break" />Evidence C, 일정만으로 방법의 최초 공개 시점을 확인할 수 없고 날짜가 있는 보고서·녹화 미확인 / <br class="report-field-break" />출처: [neurips.cc](https://neurips.cc/virtual/2026/180209))
- 후보: Pangram CEO의 사람·AI 혼합 텍스트 탐지 한계 발언 (미포함 사유: <br class="report-field-break" />Evidence B, 신규 평가·연구 산출물·제품 업데이트가 없어 Research에서는 미포함; 발언 자체는 Safety에 한 번만 포함 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/06/pangram-ceo-says-we-should-not-pretend-its-ai-detector-is-infallible/))
- 후보: Anything 앱 빌더 단계적 종료 (미포함 사유: <br class="report-field-break" />Evidence B, 기사가 컷오프 약 42분 뒤 발행됐고 원 공지의 공개일 미확인 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/))
- 후보: SK hynix 2027년 모바일용 24 GB LPDDR5X 생산 계획 보도 (미포함 사유: <br class="report-field-break" />Evidence C, 익명 업계 소식통에 의존하며 AI 인프라 영향이나 실제 생산 중단 미확인 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261206000097))
- 후보: NHN Cloud 광주 GPU 클라우드 보안 사고 공지 보도 (미포함 사유: <br class="report-field-break" />Evidence B, 후속 기사는 컷오프 이후이며 12월 6일로 보도된 공식 공지 원문을 독립 확인하지 못함 / <br class="report-field-break" />출처: [www.ddaily.co.kr](https://www.ddaily.co.kr/page/view/2026120707515329966))
- 후보: Apple의 AI 에이전트 App Store 논의 보도 (미포함 사유: <br class="report-field-break" />Evidence C, 내부 논의 보도이며 Apple 결정·출시 미확인; The Verge는 독립 확인이 아님 / <br class="report-field-break" />출처: [www.bloomberg.com](https://www.bloomberg.com/news/newsletters/2026-12-06/apple-discusses-ai-agent-app-store-exploring-leather-like-techwoven-replacement) , [www.theverge.com](https://www.theverge.com/ai-artificial-intelligence/1051081/apple-ai-agent-app-store))
- 후보: Waymo 간접 지분 노출 제안 보도 (미포함 사유: <br class="report-field-break" />Evidence C, 익명 출처의 제안 보도로 실제 지분 매각·거래 종결·Waymo 신규 조달 미확인 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/06/techcrunch-mobility-motional-ceo-on-zoox-ai-and-hyundais-role-in-scaling-robotaxis/))
- 후보: 미국 정부의 AI 연구소 암호학 감독 관련 OpenAI CEO 발언 (미포함 사유: <br class="report-field-break" />Evidence B, The Verge 보도는 컷오프 이후이며 앞선 Reuters 보도의 시각·근거와 정부 조치 미확인 / <br class="report-field-break" />출처: [www.theverge.com](https://www.theverge.com/ai-artificial-intelligence/1051124/sam-says-uncle-sam-wants-control-over-ai-cryptography))

- **수록 사건 수:** 16
