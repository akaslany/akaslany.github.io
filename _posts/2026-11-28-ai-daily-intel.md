---
layout: ai-intel
title: "AI Daily Intel — 2026-11-28"
date: 2026-11-28 06:00:00 +0900
categories: [ai-daily-intel]
tags: [AI, 인공지능, 개발자, 투자, 모델, 인프라]
permalink: /ai-intel/2026-11-28/
description: "검증 가능한 출처를 바탕으로 AI 산업·모델·인프라 신호를 정리한 일일 인텔리전스"
---

> **공개 자료 안내:** 공개적으로 확인 가능한 출처를 바탕으로 사실·주장·추론·미확인을 구분한 정보 자료입니다. 기본 판단은 관망이며, 투자 권유나 수익 보장이 아닙니다.

- **보고서 날짜:** 2026-11-28
- **기준 시각:** 2026-11-28T06:00:00+09:00
- **수집 구간:** [2026-11-27T06:00:00+09:00, 2026-11-28T06:00:00+09:00) Asia/Seoul
- **조사 범위:** 10/10
- **수록 사건 수:** 23

## 1 오늘의 AI 한 문장

검증된 신규 프런티어 모델 공개는 없었지만, 에이전트의 파일 쓰기·승인 범위를 좁히는 도구 변경과 유휴 연산을 중단하는 그래프 인프라가 공개되면서, 운영팀이 AI를 어디까지 맡길지 판단할 구체적인 근거가 늘었다.

## 2 핵심 신호 5

1. 에이전트의 승인과 쓰기 경계가 구체화됐다 [A]. Kilo Code 안정판은 승인 대상과 파일 변경 여부를 더 엄격히 확인한다. GitHub Copilot CLI는 쓰기 허용 저장소에서도 Git 설정·훅을 읽기 전용으로 유지하는 변경을 프리뷰에 냈다. [Kilo Code](https://api.github.com/repos/Kilo-Org/kilocode/releases/tags/v7.8.40) · [Copilot CLI](https://api.github.com/repos/github/copilot-cli/releases/tags/v1.0.118-0)
2. AWS가 Neptune Graph Sessions를 정식 제공했다 [A]. AWS에 따르면 그래프는 보존하면서 15분 유휴 시 연산을 0으로 줄인다. 서울 리전, 재개 지연, 실제 청구 효과는 확인되지 않았다. [AWS](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-neptune-graph-sessions-generally-available)
3. 한국 개인정보보호위원회가 침해 긴급 대응과 예방점검을 발표했다 [A]. 12월부터 3개월간 집중점검을 추진한다. 신고 증가 수치는 전체 원인 합계로, AI 공격 건수가 아니다. [개인정보보호위원회](https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&mCode=C020010000&nttId=12674)
4. 미국 상무부가 특정 해외 수요에 맞춘 AI 수출 컨소시엄 지정 경로를 공고했다 [A]. 구매자가 필요한 계층만 제안할 수 있지만 전체 스택과의 연계는 설명해야 한다. 지정 절차 공고이지 수출허가나 계약이 아니다. [Federal Register](https://www.federalregister.gov/documents/2026/11/27/2026-24107/american-si-exports-program-on-demand-consortia-for-specific-foreign-opportunities)
5. 삼성전자 임원이 Vera Rubin용 PCIe 6.0 기업용 SSD 양산 진입을 공개했다 [B]. 기존 대비 약 2~3배 주문 규모는 임원 설명이며, 양산 시작일·실제 출하량·인식 매출은 확인되지 않았다. [ZDNet Korea](https://zdnet.co.kr/view/?no=20261127121806)

## 3 영역별 AI 브리프

Evidence A는 공식·정부·저장소 원자료, B는 출처를 특정할 수 있는 보도, C는 핵심 사실이나 AI 관련성이 미확인인 근거다. 등급은 공개 사실에 대한 근거 강도이지 성능이나 채택의 독립 검증을 뜻하지 않는다. 아래 상태는 번들의 값을 유지한다. `unknown`은 미확인이다.

### Frontier Models

검증 통과 이벤트 없음

### AI Research

  - Evidence A · <br class="report-field-break" />출처: [huggingface.co](https://huggingface.co/blog/kandinskylab/kvae-3)
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Kandinsky Lab이 이미지·영상·48 kHz 스테레오 오디오용 KVAE 3.0을 공개했다. 가중치와 추론 코드가 공개됐으며, 이미지 토크나이저는 이전 버전의 2억 1,840만 파라미터에서 8,560만으로 줄었다. 공개문 날짜는 체크포인트 최초 업로드 시각이 아니다.
  - Evidence A · <br class="report-field-break" />출처: [huggingface.co](https://huggingface.co/blog/xbuzz/korean-asr-66-models-remeasured)
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Baryon Labs가 한국어 음성인식기 66종을 공통 조건에서 비교하고 감사 자료를 공개했다. Zeroth 학습이 확인되지 않은 그룹에서 한 모델은 CER 2.18%, 기본 faster-whisper-large-v3-turbo는 5.47%였다. 학습 이력 미확인이 데이터 비중복을 뜻하지는 않는다.
  - Evidence A · <br class="report-field-break" />출처: [huggingface.co](https://huggingface.co/blog/AbstractPowered/lookers-v1-2)
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Lookers v1.2 통합 보고서는 공개된 시각언어 모델 변형 15종을 평가했다. 일반 프롬프트 100개에서 v1.2가 이미지 읽기 형식을 잘못 사용한 사례는 없었지만, 캡션 기준 시각 근거 점수는 개선되지 않았다.

### Agents/Developer Tools

  - Evidence A · <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/Kilo-Org/kilocode/releases/tags/v7.8.40)
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - 안정판에서 VS Code 승인창의 보이지 않는 문자를 이스케이프하고, 터미널 승인 요청을 올바른 워크스페이스로 연결하며, 검증 전 대상이 바뀐 파일 쓰기를 거부하도록 했다.
  - Evidence A · <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/github/copilot-cli/releases/tags/v1.0.118-0)
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - GitHub가 프리뷰 바이너리를 공개했다. 쓰기 허용 샌드박스 저장소의 Git 설정·훅을 읽기 전용으로 유지하며, 모델 재지정이 없고 지정 모델을 쓸 수 있으면 조직 커스텀 에이전트의 모델 설정을 따른다. 안정판 배포는 아니다.
  - Evidence A · <br class="report-field-break" />출처: [github.com](https://github.com/earendil-works/pi/releases/tag/v1.7.0)
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - 호환 터미널에서 재시작 후 기존 프로필·도구 제한·지시를 복원한다. 지원 모델의 추론 수준 변경 시 Copilot 프롬프트 캐시를 유지하고, Pi 설치 텔레메트리를 제거했다.
  - Evidence A · <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/openai/codex/releases/tags/rust-v0.174.0-alpha.9)
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - 다운로드 가능한 알파에 읽기 전용 diff 사이드바가 추가됐다. 호스팅된 서브에이전트의 수명주기 훅을 수정하고, 거절되거나 실패한 명령 승인 결과를 턴 기록에 남긴다. 안정판 배포는 아니다.

### Open Source/Repos

  - Evidence A · <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/ggml-org/llama.cpp/git/commits/3b103f75e93929df4fb89e5911c047fbf737ab49)
  - **상태:** 발표=미확인; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - llama.cpp가 Vulkan의 Gated DeltaNet 추론 경로 최적화를 병합했다. 포함된 것은 공개 소스 병합이며, 해당 바이너리 프리릴리스는 컷오프 이후다. 속도 향상 실측은 없다.

### Chips/Compute/Infrastructure

  - Evidence B · <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261127000351)
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - 디노티시아가 서울에서 벡터 DB와 전용 처리장치를 결합한 Seahorse AI Storage 및 기존 시스템에 추가할 수 있는 장비를 공개했다. 카드와 장비의 단계적 공급 목표는 2027년 2분기이며, 출하·고객 운영은 미확인이다.
  - Evidence A · <br class="report-field-break" />출처: [aws.amazon.com](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-neptune-graph-sessions-generally-available)
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - AWS가 에이전트·사용자·작업별 그래프를 위한 Neptune Analytics 연산 모드를 정식 제공했다. AWS에 따르면 15분 유휴 시 연산은 0으로 줄고 그래프는 유지되며 후속 질의에 재개된다. 서울 리전 지원은 미확인이다.
  - Evidence B · <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261127000013)
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - 인하대와 시냅스이미징의 반도체 인쇄회로기판·유리기판 검사 및 계측 공동연구 협약이 공개됐다. 서명일과 생산라인 성능은 확인되지 않았다.

### Enterprise/Applications

  - Evidence B · <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261127000331)
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - 래블업이 로컬 에이전트 AI:GO 2.0을 출시했다고 전자신문이 보도했다. 회사에 따르면 선택 폴더로 파일 접근을 제한하고 네트워크를 기본 차단하며, 파일 전송·삭제 등 민감 작업에는 승인이 필요하다. 폐쇄망용 상용판이 있지만 격리 효과, 고객 배포, 매출은 미확인이다.
  - Evidence B · <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261127000355)
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - 포시에스가 사내 데이터 질의에 답하고 근거를 제시하는 문서 에이전트 AIOZ EKA를 예고했다. 11월 30일 시연 예정이며, 이번 창에 확인된 것은 예고다.
  - Evidence B · <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261127000327)
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - 코난테크놀로지가 창원 경남테크노파크에 제조 AI 도입 지원센터를 설립할 계획이라고 밝혔다. 품질·설비 문제 발굴과 실증을 지원한다는 계획으로, 센터 가동이나 고객 계약은 확인되지 않았다.

### Funding/M&A/Business

  - Evidence B · <br class="report-field-break" />출처: [www.bloomberg.com](https://www.bloomberg.com/news/articles/2026-11-27/nvidia-blackwell-chips-turn-up-at-china-site-tied-to-alice-huang)
  - **상태:** 발표=미확인; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - 블룸버그는 대주 문서를 근거로 상하이 Shuoyao가 설치된 Blackwell 장비를 9,600만 위안 대출의 담보로 제공했다고 보도했다. 새로 확인된 것은 보도 공개이며, 당일 대출 실행이나 수출허가를 뜻하지 않는다.
  - Evidence B · <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261127000217)
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=있음; 매출=미확인; 규제=미확인.
  - AIWorks가 12월 한국 개발원조 지원 종료 후에도 베트남 데이터 처리 사업을 이어갈 계획이라고 밝혔다. 운영 상태는 원조 기간 중 이미 가동된 하노이·다낭 시설을 가리킨다. 자립 전환 완료나 매출이 확인된 것은 아니다.

### Safety/Evaluation/Security

  - Evidence A · <br class="report-field-break" />출처: [www.pipc.go.kr](https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&mCode=C020010000&nttId=12674)
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=있음.
  - 개인정보보호위원회가 기관 간 위협 공유를 앞당기고 12월부터 고위험 기관 등을 3개월간 집중점검하는 긴급 대응을 발표했다. 2026년 1~10월 신고 1,019건과 2025년 연간 447건은 비교 기간이 다르고 모두 원인 전체를 합산한 수치다.

### Policy/Geopolitics

  - Evidence A · <br class="report-field-break" />출처: [www.federalregister.gov](https://www.federalregister.gov/documents/2026/11/27/2026-24107/american-si-exports-program-on-demand-consortia-for-specific-foreign-opportunities)
  - **상태:** 발표=있음; 이용 가능=없음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=있음.
  - 미국 상무부가 특정 해외 사업 기회에 맞춘 AI 수출 컨소시엄 지정 절차를 정식 공고했다. 수시 신청은 11월 30일 개시 예정이다. 한국 모기업의 미국 조직도 조건을 충족하면 주관사가 될 수 있으나, 한국 참여사나 구매자가 확인된 것은 아니다.
  - Evidence A · <br class="report-field-break" />출처: [www.msit.go.kr](https://www.msit.go.kr/ssm/file/fileDown.do?atchFileNo=55727&fileOrd=2)
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=있음.
  - 과기정통부가 공공 연구데이터 관리계획, 지정 데이터 등록, 통합 검색·공유 방향을 공개했다. AI 학습도 활용 목적이며 국가안보·영업비밀 예외가 있다. 2027년 6월 신규 착수 과제부터 적용할 계획으로, 데이터셋이나 플랫폼 출시가 아니다.
  - Evidence A · <br class="report-field-break" />출처: [www.msit.go.kr](https://www.msit.go.kr/ssm/file/fileDown.do?atchFileNo=55729&fileOrd=2)
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - 과기정통부는 한국 대표단의 AI 등 신기술 책임 활용 논의 참여, 한국 주도 결의 개정안 9건 채택 및 이사국 지위 유지를 발표했다. 개정안 9건 모두가 AI 전용이라는 근거도, 구속력 있는 AI 규칙이 채택됐다는 근거도 없다.

### Korea Exposure

  - Evidence B · <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261127121806)
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=있음; 매출=미확인; 규제=미확인.
  - 삼성전자 임원이 NVIDIA Vera Rubin용 PCIe 6.0 기업용 SSD가 양산에 들어갔으며 주문 규모가 과거 대비 약 2~3배라고 설명했다. 보고창 안의 사건은 발언 공개이며 양산 시작일, 출하량, 매출은 미확인이다.
  - Evidence B · <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261127125050)
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - LG전자가 CES 2027 휴머노이드 기술 공개를 예고했다. ZDNet Korea는 기존 NVIDIA 협력 아래 개발 중인 이족보행 휴머노이드를 예상 전시품으로 전했다. 시연이나 제품 출시는 아니다.
  - Evidence B · <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261127180735)
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=있음; 매출=미확인; 규제=미확인.
  - 뉴로퓨전이 신용보증기금 Pre-ICON 선정을 공개했다. 3년간 최대 70억 원은 프로그램 보증 한도이며 승인액이나 인출액이 아니다. 제공·운영 상태는 기존 Valley AI 서비스에 해당하며, 보도된 유료 가입자가 인식 매출액을 입증하지는 않는다.

## 4 기술→산업 전달경로

- **에이전트 권한 제어 → 기업 파일 접근: Kilo의 승인·쓰기 검증, Copilot 프리뷰의 Git 메타데이터 보호, AI:GO의 로컬 격리는 각기 다른 접근 경계를 다룬다.** 기업 도입 판단에는 실제 배포판에서 권한과 승인 흐름이 설계대로 강제되는지 확인해야 한다.
- 세션형 그래프 → 간헐적 GraphRAG 운영: Neptune의 그래프 보존·유휴 연산 중단이 실제 비용 절감으로 이어지려면 유휴 청구 조건과 질의 재개 지연을 함께 확인해야 한다.
- 한국어 ASR 비교 → 음성 서비스 모델 선택: 동일 조건 CER은 후보를 좁히는 데 유용하나, 실서비스 선택은 미노출 통화·방언·언어 혼용 데이터에서 정확도와 지연을 다시 비교한 뒤 해야 한다.
- **AI 시스템 수요 → 한국 스토리지 공급망: 삼성의 양산 공개는 인터페이스 전환 신호다.** 주문 규모가 실제 출하 및 매출로 이어지는지는 고객사 인증과 납품 자료로 확인해야 한다.

## 5 AI Stack Signal Map

| 계층 | 관측 신호 | 아직 확인되지 않은 것 |
|---|---|---|
| 기반모델 | 검증 통과 신규 공개 없음 | 모델 학습 완료·출시 |
| 연구·평가 | KVAE 압축, 한국어 ASR 공통 비교, Lookers 채팅 형식 보존 | 독립 재현 및 외부 데이터 일반화 |
| 런타임·개발 도구 | Vulkan 소스 병합, 승인·쓰기 제어, 세션 복원 | 실측 속도 향상, 프리뷰·알파의 안정판 반영 |
| 컴퓨트·데이터 | Neptune 세션 정식 제공, Seahorse 공개, 삼성 SSD 양산 발언 | 서울 리전 조건, 장비 출하, 고객사 인증 |
| 응용·거버넌스 | 로컬 에이전트 출시, 문서·제조 AI 예고, 개인정보 점검 및 수출 지정 공고 | 고객 운영 성과, 점검 결과, 실제 지정·거래 |

## 6 반증·과장·재현성 감사

| 대상 | 과제·비교 기준·지표 | 조건·공개 범위·오염 가능성 | 독립 재현 |
|---|---|---|---|
| KVAE 3.0 | 이미지·영상·스테레오 재구성 및 생성. 이미지 FLUX.2 VAE·이전 KVAE, 영상 MiniMax-H3, 오디오 SAME-L·LTX 2.5 등과 비교. PSNR·SSIM·LPIPS, FD-CLIP, 사람 선호도, 오디오 FAD·단어 오류율·채널 위상 정합 등을 사용. | COCO val2017 5,000장, 이미지 생성은 2B 모델·20만 스텝과 256×256 영어 프롬프트 3,000개, 영상은 MCL-JCV 720p, 오디오는 0.6B 모델과 148개 프롬프트 블라인드 청취 비교. 가중치·추론 코드는 공개됐지만 내부 학습 데이터, 잠재 표현 비율·패치 차이 등은 비교와 재현을 제약한다. 학습 데이터 중복은 독립 감사되지 않았고, FLUX.2의 이미지 LPIPS와 MiniMax-H3의 영상 PSNR·SSIM은 더 좋았다. | 미확인 |
| 한국어 ASR 66종 | 전사 및 일부 모델 지연 측정. 기본 faster-whisper-large-v3-turbo 및 large-v3가 기준. 공백 무시 CER, 15종의 밀리초 지연. | RTX 4090 한 대와 Zeroth 테스트 발화 457개. 감사 자료 공개. 최저 CER 1.53%는 Zeroth 미세조정 공개 모델에서 나왔다. 미공개는 비중복을 입증하지 않으며 통화·방언·혼용 언어로 일반화할 수 없다. | 미확인 |
| Lookers v1.2 | 일반 채팅 유지·이미지 설명의 근거 평가. v1 Lucia와 변형별 베이스 모델 비교. 일반 답변의 전용 형식 사용률, 토큰당 nats 편차, 사람 캡션이 뒷받침하는 내용어 비율. | 9개 베이스 모델의 15개 변형과 일반 프롬프트 100개. 학습 기록과 변형은 공개됐지만 데이터·학습 노출·보존 목적이 동시에 바뀌어 단독 효과를 분리할 수 없다. 캡션 중복은 제한적인 근거 지표이며 데이터 오염은 독립적으로 배제되지 않았다. | 미확인. 저자의 공개 입력 재시험은 독립 재현이 아니다. |
| NeuroFusion의 기존 ForecastBench 성적 | 미래 사건 확률 예측. 보도상 Google DeepMind 68.4, Superforecasters 68.1이 비교 기준. Brier 기반 69.4점·550개 모델 중 1위로 보도됐으나 점수 변환은 미공개. | 11월 17일 순위로 보고창 밖이다. 문항·예측일·모델 설정·외부 도구 사용 및 오염 통제는 확인되지 않았다. Pre-ICON 선정의 근거로 쓰지 않았다. | 미확인 |

llama.cpp 병합, Neptune 재개 동작, Seahorse의 CPU 오프로딩, 기판 검사 협약, AI:GO 내장 속도 테스트에는 비교 실측이 제공되지 않았다. 기능 공개를 성능 향상이나 생산환경 검증으로 해석하지 않았다. C급인 동남아 출하 중단 및 SAP의 AI 연관성은 핵심 신호와 원장에서 제외했다.

## 7 다음 확인 일정

- 11월 30일 예정: 미국 AI 수출 컨소시엄 신청 개시와 첫 지정 추적. 포시에스 시연에서 커넥터·접근 제어·제공 일정 확인.
- 12월: 개인정보위 집중점검 대상 및 AI 관련 사고 분류 여부 확인. AIWorks는 원조 종료 후 운영·계약·매출을 구분해 확인.
- 12월 10일 세미나 이후: 코난의 창원 센터 개소, 운영 인력, 명시된 실증 프로젝트 확인.
- CES 2027: LG의 실제 현장 시연 범위와 NVIDIA 역할, 제공 일정 확인.
- 2027년 2분기·6월: Seahorse 카드·장비 첫 공급과 독립 성능평가 확인. 6월 신규 공공 R&D 과제에는 연구데이터 등록 지침이 실제 공고에 반영되는지 확인.
- 날짜 미정: Neptune 서울 리전·유휴 청구·재개 지연 검증, 한국어 ASR 미노출 데이터 평가, KVAE 동일 잠재 예산 비교, Lookers 통제 실험, 삼성 SSD 고객사 인증·출하 확인. Sawara는 공식 학습 이정표나 모델 카드가 나올 때 다시 확인.

## 8 Coverage Audit

연구자 최종 완료 10/10: 아래 10개 영역 모두 결과를 반환했다. `1차 / 표적`은 후보 총수가 아니라 제공된 `search_audit`의 단계별 계수다. 전체 탐색 후보 수는 번들에 명시되지 않았으며, 구조화된 Watchlist 후보는 별도로 8건이다. `—`는 계수 미제공으로, 0을 뜻하지 않는다. 검증 수는 연구자 단계, 포함 수는 전역 중복 제거 후 원장 기준이다.

| 영역 | 1차 / 표적 | 검증 | 포함 | 3건 목표 대비 부족 | 검색·선별 근거 |
|---|---:|---:|---:|---:|---|
| Frontier Models | 0 / 0 | 0 | 0 | 3 | 1차 공식·언론·논문 검색에서 적격 후보를 검증하지 못했다. 표적 아카이브 재검색에서도 27일 논문 모음은 25일 원공개였고, Sakana 공지들은 창 밖이거나 이미 알려진 계획이었다. Reuters 추출 차단. |
| AI Research | — / — | 3 | 3 | 0 | 별도 2차 계수 없음. arXiv·Hugging Face·저장소와 1차 공개문을 대조했다. 재노출 논문, Trainium2 재게시, 일일 스냅샷은 제외했다. |
| Agents/Developer Tools | 2 / 2 | 4 | 4 | 0 | 표적 검색에서 유지관리자 저장소로 2건을 추가했다. Hermes 및 Qwen Code는 컷오프 이후, Codex alpha.8은 별개 변경의 실질을 검증하지 못했다. |
| Open Source/Repos | 1 / 1 | 2 | 1 | 2 | 연구자 단계 부족 1건. 표적 검색은 재노출 논문·README 수정·후행 바이너리를 제외하고 Vulkan 병합을 남겼다. KVAE는 구조화된 이벤트 목록과 검증 수에는 남아 있지만 표적 서술에는 1차 이벤트 제외라고 적혀 있다. 전역 원장에서는 AI Research에 통합해 이 영역의 포함 부족이 2건이다. |
| Chips/Compute/Infrastructure | — / — | 3 | 3 | 0 | 별도 2차 계수 없음. 공식 피드·산업 보도·정부·저장소를 확인했다. AWS 이기종 클러스터는 컷오프 이후, 삼성 팹 자동화는 인쇄일보다 앞선 원공개를 기준으로 제외했다. |
| Enterprise/Applications | — / — | 3 | 3 | 0 | 별도 2차 계수 없음. 적격 3건은 전자신문 원문을 확인했다. 이전 출시·확장 보도와 AI 연관성이 확인되지 않은 SAP 후보를 제외했다. 예고 2건은 출시가 아니다. |
| Funding/M&A/Business | 1 / 2 | 3 | 2 | 1 | 표적 검색에서 거래로 볼 수 없는 상금·소개와 날짜가 확인되지 않은 기존 실증을 제외했다. 연구자 부족은 0건이나, 코난 센터를 Enterprise에 통합해 원장 포함이 1건 부족하다. Blackwell 재인용 보도는 독립 확인이 아니다. |
| Safety/Evaluation/Security | 0 / 2 | 2 | 1 | 2 | 1차 직접 확인에서 Cisco Shirudo·UK AISI 자료는 이전 공개였다. 표적 검색도 논문 재노출, 새 조치 없는 선행 발표, AI 연관성 미확인 후보를 제외했다. 연구자 부족 1건에 AI:GO의 Enterprise 통합으로 포함 부족 1건이 추가됐다. |
| Policy/Geopolitics | — / — | 3 | 3 | 0 | 별도 2차 계수 없음. 정부·국제회의 자료를 직접 확인했다. 동해 착공은 창 밖, 한·독 후속 내용은 이전 협력 재진술로 제외했다. Reuters·AP 추출은 차단됐다. |
| Korea Exposure | — / — | 3 | 3 | 0 | 별도 2차 계수 없음. 국내 매체·기업 뉴스룸을 직접 확인했다. 동해 착공과 해당 매체의 디노티시아 보도는 후행, 배송 실증은 새 이정표 미확인으로 제외했다. 디노티시아는 별도의 창 내 전자신문 보도를 근거로 인프라에만 포함했다. |

전역 중복 제거: 연구자 이벤트 26건에서 동일 공개 3건을 병합했다. KVAE 기술 공개와 가중치·코드는 AI Research, 코난 창원 센터 발표와 AI:GO 2.0 출시·격리 기능은 Enterprise/Applications에 각각 한 번만 기록했다.

시점 검증 한계: AI Research 3건과 미국 수출 공고는 원문에 표시된 달력 날짜를 유지했다. 번들이 채택한 날짜 겹침 기준으로 포함했으며, 특히 11월 28일 날짜만 표시된 연구 2건은 06:00 KST 이전 공개를 시각 단위로 확정할 수 없다. 최초 공개·재게시·이미 진행된 활동의 후속 공개를 구분했으며, 제한된 검색과 추출 실패가 적격 사건의 부재를 입증하지는 않는다.

- **수록 사건 수:** 23

### Watchlist (미확인 후보)

- 후보: Sakana AI CEO details the Sawara foundation-model roadmap (미포함 사유: B, 인터뷰는 컷오프 17시간 후 공개됐고 계획 자체는 전월 공개됨 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/28/sakana-ais-ceo-says-its-homegrown-models-are-about-more-than-japans-national-security/))
- 후보: LiteParse v2.21.4 adds OCR and table-parsing fixes (미포함 사유: B, Python 릴리스가 컷오프 68분 42초 후 공개됐고 다른 배포 기록도 창 밖 / <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/run-llama/liteparse/releases/tags/python-v2.21.4))
- 후보: Nvidia reportedly halted AI server shipments to four Southeast Asian markets (미포함 사유: C, 재인용 보도만 창 안이며 원보도 시각과 출하 중단 지시를 독립 확인하지 못함 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261127000010))
- 후보: UK rejects a nationwide environmental consultation on AI data centers (미포함 사유: B, 창 안의 보도와 달리 정부 원답변은 11월 23일 공개 / <br class="report-field-break" />출처: [www.theregister.com](https://www.theregister.com/off-prem/2026/11/27/uk-government-rejects-national-consultation-on-ai-datacenters/5312501))
- 후보: GS breaks ground on the 1.2 GW first phase of its Donghae AI data center (미포함 사유: B, 인용 보도가 컷오프 11시간 10분 후 공개됐고 창 내 공개 미확인 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261128000032))
- 후보: SAP confirms suspicious development activity; AI involvement remains unverified (미포함 사유: C, 인용 기사의 공개 시점과 AI 개입 모두 미확인 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261127000347))
- 후보: The Register reports Microsoft attribution of ARTEX use to state-linked groups (미포함 사유: B, 시작 1시간 56분 전 공개됐고 창 안의 별도 공개 미확인 / <br class="report-field-break" />출처: [www.theregister.com](https://www.theregister.com/security/2026/11/26/microsoft-hackers-in-china-n-korea-using-artex-ai-tool-to-break-into-global-tech-systems/5312433))
- 후보: AI security startup AIM Intelligence wins Korea's K-Digital Grand Championship (미포함 사유: B, 보도가 컷오프 이후이며 결선 날짜가 창 내 공개를 입증하지 않음 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261128204247))
