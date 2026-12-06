---
layout: ai-intel
title: "AI Daily Intel — 2026-12-06"
date: 2026-12-06 06:00:00 +0900
categories: [ai-daily-intel]
tags: [AI, 인공지능, 개발자, 투자, 모델, 인프라]
permalink: /ai-intel/2026-12-06/
description: "검증 가능한 출처를 바탕으로 AI 산업·모델·인프라 신호를 정리한 일일 인텔리전스"
---

> **공개 자료 안내:** 공개적으로 확인 가능한 출처를 바탕으로 사실·주장·추론·미확인을 구분한 정보 자료입니다. 기본 판단은 관망이며, 투자 권유나 수익 보장이 아닙니다.

- **보고서 날짜:** 2026-12-06
- **기준 시각:** 2026-12-06T06:00:00+09:00
- **수집 구간:** [2026-12-05T06:00:00+09:00, 2026-12-06T06:00:00+09:00) Asia/Seoul
- **조사 범위:** 10
- **수록 사건 수:** 15

## 1 오늘의 AI 한 문장

두 프런티어 연구소는 미공개 모델 시험 결과를 공개하며 양자내성암호 전환을 앞당기겠다고 밝혔고, 추론·개발 도구에서는 실제 배포물이 나왔지만 성능 개선과 운영 효과는 아직 별도로 검증해야 한다.

## 2 핵심 신호 5

1. **[A] OpenAI·Anthropic, 양자내성암호 전환 일정 앞당겨.** 공동성명이 확인한 것은 두 연구소의 공개와 전환 계획이다. 기술 결과의 독립 검증이나 상용 암호의 침해가 확인된 것은 아니다.
2. **[A] SGLang 1.0 정식 공개.** 게이트웨이 교체와 구형 설정 제거가 당장 확인할 변화다. 처리량과 첫 토큰 지연 개선 수치는 특정 조건에서 개별 변경을 시험한 결과다.
3. **[A] TSMC, 애리조나에 1,000억 달러 추가 투자 발표.** 확인된 신호는 추가 투자 약속이다. 집행액이나 가동 중인 생산능력으로 해석할 수 없다.
4. **[A] Nvidia, 분기보고서 제출 지연과 재무보고 내부통제 취약점 공시.** 이사회는 수출통제 위반 가능성도 조사 중이다. 회사 공시는 위반 확정이나 SEC 판단이 아니다.
5. **[A] OpenCode 2.4.5 정식 릴리스, MCP 재연결 지원.** 연결이 끊겨도 도구 목록을 유지하고 다음 호출에서 재연결한다. 운영 환경에서의 복구율은 확인되지 않았다.

## 3 영역별 AI 브리프

Evidence A는 공식 발표·공시·저장소 기록 또는 교차 확인된 발표를, B는 출처가 명시된 보도를, C는 핵심 주장의 확인이 부족한 후보를 뜻한다. 등급은 확인된 사실에만 적용되며, `unknown`은 부정이 아니라 미확인이다.

### Frontier Models

  - Evidence A — OpenAI와 Anthropic은 이전 몇 달간 미공개 모델을 시험하며 기존 암호 일부에서 약점을 각각 발견했다고 12월 5일 공동 공개했다. 양사는 NIST 양자내성암호 표준에는 영향이 없다고 밝혔으며, 자체 전환을 2027년 상반기로 앞당기고 핵심 시스템은 더 일찍 마친다는 계획을 제시했다. 새 사건은 공동 공개이며, 발견·모델 출시·정부 지침 발표가 아니다.
  - **출처 URL:** [www.anthropic.com](https://www.anthropic.com/news/joint-statement-cryptography) / [openai.com](https://openai.com/index/joint-statement-recent-advances-cryptography/)

### AI Research

검증 통과 이벤트 없음 — 이 영역에서 검증된 공동성명 1건은 Frontier Models 원장에 통합했다.

### Agents/Developer Tools

  - Evidence A — 정식 2.4.5에서 MCP 연결이 끊겨도 도구 목록을 유지하고 다음 호출에서 재연결한다. 세션 시작 시 저장된 도구 목록을 활용하며, 실험적 데스크톱 질문 UI와 기존 일정을 옮기지 않는 자동화 즉시 실행 기능도 추가했다.
  - **출처 URL:** [api.github.com](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.5)

  - Evidence A — Codex 0.176.0 alpha.21 배포물과 소스 비교에서 목표 생성·조회·갱신 도구의 `goals` 네임스페이스 이동을 확인했다. 정식 버전 반영은 확인되지 않았다.
  - **출처 URL:** [api.github.com](https://api.github.com/repos/openai/codex/releases/tags/rust-v0.176.0-alpha.21)

  - Evidence A — Gemini CLI nightly의 Docker 샌드박스 빌드가 Node.js 22와 번들형 CLI를 사용하는 다단계 구성으로 바뀌었다. 확인 범위는 nightly 소스와 CLI 배포물이며, 정식 버전이나 컨테이너 레지스트리 배포는 확인되지 않았다.
  - **출처 URL:** [api.github.com](https://api.github.com/repos/google-gemini/gemini-cli/releases/tags/v0.73.0-nightly.20261205.g8ba1fdb29)

### Open Source/Repos

  - Evidence A — llama.cpp b13018 프리릴리스가 재배열한 Q5_K 가중치용 Arm SVE 커널을 추가했다. 태그 소스와 빌드는 공개됐으나 성능 수치는 기여자 측정이다.
  - **출처 URL:** [api.github.com](https://api.github.com/repos/ggml-org/llama.cpp/releases/tags/b13018)

  - Evidence A — 정식 1.0이 기존 게이트웨이를 Rust 기반 `sgl-router`로 교체했다. 실험적 Rust HTTP 프런트엔드는 기본 비활성화이며, 일부 0.5 설정과 이전에 허용하던 잘못된 요청은 더 이상 허용되지 않는다.
  - **출처 URL:** [github.com](https://github.com/sgl-project/sglang/releases/tag/v1.0.0) / [api.github.com](https://api.github.com/repos/sgl-project/sglang/releases/tags/v1.0.0)

  - Evidence A — Ollama v0.40.22-rc0가 MLX 러너의 비활성 대화 캐시를 보존하고 EmbeddingGemma 2 이미지 입력을 참조 설정의 280토큰 예산에 맞췄다. 정식판이 아닌 릴리스 후보이다.
  - **출처 URL:** [api.github.com](https://api.github.com/repos/ollama/ollama/releases/469980850)

  - Evidence A — LangChain 1.5.3.dev1이 클라이언트 측 도구 검색 미들웨어를 추가했다. BM25 검색기는 도구 이름과 설명을 함께 평가한다. 정식 1.5.3 배포가 아닌 개발 빌드다.
  - **출처 URL:** [api.github.com](https://api.github.com/repos/langchain-ai/langchain/releases/469750533)

### Chips/Compute/Infrastructure

  - Evidence B — The Register는 영국 하원 위원회가 잉글랜드 대형 데이터센터 계획제도 초안에 대한 의견을 받기 시작했다고 위원장 실명 인용과 함께 보도했다. IT 부하 100MW 기준안, 전력망, 전기요금, 용수 등이 검토 대상이다. 확인된 시각은 보도 시각이며, 의회 원문의 개시 시각과 제도 채택은 확인되지 않았다.
  - **출처 URL:** [www.theregister.com](https://www.theregister.com/on-prem/2026/12/05/mps-probe-the-price-of-britains-ai-infrastructure-ambitions/5314647)

### Enterprise/Applications

  - Evidence B — The Verge가 인용한 myQ 개정 약관은 가구의 출입 패턴을 파악하는 AI 기능 계획, 고객 콘텐츠에 대한 광범위한 이용권, 일부 영상의 AI 학습 이용 가능성을 담고 있다. 시행 예정일은 2027년 1월 6일이다. 대변인은 참여·거부 선택이 가능하다고 설명했으나, 약관 원문 직접 확인이 막혔고 선택권의 범위·실제 학습·기능 출시도 확인되지 않았다.
  - **출처 URL:** [www.theverge.com](https://www.theverge.com/tech/1050757/chamberlain-garage-door-smart-home-camera-tos-terms-service-train-ai-license)

### Funding/M&A/Business

  - Evidence A — TechCrunch는 애리조나 5번째 팹 착공식에서 웨이저자 CEO가 밝힌 1,000억 달러 추가 투자를 보도했고, CNBC도 증액분을 별도로 보도했다. 기간 기준은 정확한 보도 시각이며 발언 시각은 미확인이다. 누적액은 자료 간 차이가 있어 확정하지 않는다.
  - **출처 URL:** [techcrunch.com](https://techcrunch.com/2026/12/04/tsmc-adds-100b-to-arizona-factory-because-everyone-is-thirsty-for-chips/)

  - Evidence A — EDGAR가 Nvidia의 분기보고서 지연 통지를 12월 5일 06:45:13 KST에 접수했다. 회사는 재무보고 내부통제의 중대한 취약점과 수출통제 위반 가능성을 살피는 이사회 조사를 공개했다. 회사는 취약점으로 기존 재무제표에 왜곡표시가 생기지는 않았다고 밝혔다. `regulatory: yes`는 공시 접수를 뜻한다.
  - **출처 URL:** [www.sec.gov](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000095/0001045810-26-000095-index.htm)

### Safety/Evaluation/Security

검증 통과 이벤트 없음 — 이 영역에서 검증된 공동성명 1건은 Frontier Models 원장에 통합했다.

### Policy/Geopolitics

검증 통과 이벤트 없음 — 이 영역의 적격 기록은 TSMC 투자와 Nvidia 공시를 Funding/M&A/Business에, 공동성명을 Frontier Models에 통합했다.

### Korea Exposure

  - Evidence B — SPG 대표는 미국 기술기업 세 곳에 휴머노이드 액추에이터 시험용 샘플을 보냈고 한 곳과 공동 개발 중이라고 인터뷰에서 밝혔다. 기간 내 사건은 인터뷰 공개다. 고객명, 양산 발주, 매출 인식은 확인되지 않았다.
  - **출처 URL:** [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261204160349)

  - Evidence B — 12월 7일 국회도서관에서 열릴 한국 AI 안전 포럼 출범 세미나의 주최 측과 AI 안전 평가·검증, 민관 협력 의제가 공개됐다. 확인된 것은 계획 공개이며 실제 출범이나 제도 도입이 아니다.
  - **출처 URL:** [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261205123144)

  - Evidence A — Qwen3.8 Flash Next의 한국어 응답에서 의도하지 않은 한자를 줄이려는 rank-1 GGUF 어댑터가 공개됐다. 공개 커밋과 배포물은 확인됐지만 학습 코드 공개나 실사용 개선은 확인되지 않았다.
  - **출처 URL:** [huggingface.co](https://huggingface.co/api/models/111iillil11iil/Qwen3.8-Flash-Next-Korean-Hanja-Ridge-LoRA/commits/main)

## 4 기술→산업 전달경로

- **사전 모델 평가 → 보안 운영:** 두 연구소의 전환 일정 변경은 확인됐지만 기술 결과의 적용 범위는 미확인이다. 국내 금융·통신·공공 운영자에게는 암호 자산과 전환 일정을 점검할 참고 신호이지, 새 국내 의무나 침해 증거는 아니다.
- **추론 런타임 → 배포 비용과 운영:** SGLang은 라우팅과 설정 호환성, llama.cpp는 호환 Arm CPU의 추론 경로를 바꾼다. 실제 비용 절감 판단에는 각 조직의 하드웨어·부하에서 동일 기준 비교가 필요하다.
- **투자·계획 → 생산능력:** TSMC 증액은 삼성 파운드리의 미국 첨단공정 경쟁과 관련되지만 고객 이동은 확인되지 않았다. 영국의 데이터센터 심사는 설비 공급사의 프로젝트 일정에 영향을 줄 수 있으나 새 규정이나 계약은 아니다.
- **부품 시험·언어 보정 → 국내 상용화:** SPG 샘플 평가와 한국어 어댑터 공개는 검증을 시작할 근거다. 고객 인증·양산 발주, 또는 별도 한국어 평가·운영 적용이 확인되기 전에는 매출이나 품질 개선으로 볼 수 없다.

## 5 AI Stack Signal Map

| 스택 | 관측 신호 | 아직 확인되지 않은 것 |
|---|---|---|
| 모델·데이터 | 미공개 모델 시험 결과의 공식 공개, myQ의 고객 영상 학습 가능성, 한국어 한자 보정 어댑터 | 신규 프런티어 모델 출시, myQ의 실제 학습, 어댑터 실사용 효과 |
| 에이전트·개발 | OpenCode 정식판, Codex 알파, Gemini CLI nightly, LangChain 개발 빌드 | 프리릴리스의 정식 반영, 운영 안정성 |
| 서빙·로컬 추론 | SGLang 정식판, llama.cpp 프리릴리스, Ollama 릴리스 후보 | 독립 성능 재현, 운영 환경의 호환성과 효과 |
| 물리 인프라·공급망 | TSMC 투자 약속, 영국 데이터센터 계획 심사, Nvidia 공시, SPG 샘플 시험 공개 | 신규 생산능력, 제도 채택, 한국 주문 변화, 양산 발주 |
| 안전·거버넌스 | 양자내성암호 전환 계획, 한국 AI 안전 포럼 의제 공개 | 전환 완료, 기술 결과의 독립 검증, 평가 체계 도입 |

## 6 반증·과장·재현성 감사

| 대상 | 과제·기준선·지표 | 조건·공개 범위·독립 재현 |
|---|---|---|
| SGLang 1.0 | DeepSeek-V4.1-Flash 서빙에서 스케줄러 변경 없는 개발 빌드 대비 GPU당 처리량 최대 59% 증가 주장. 별도 공유 접두사 시험은 분할 인코딩 없는 커밋 대비 평균 첫 토큰 지연 36–49% 감소. | 처리량은 GB300과 prefill/decode 분리 조건이며 공개된 한 실행은 약 55% 개선. 지연은 B300 4개, TP 4, AgentX에서 동시성 수준별 워밍업 후 15분씩 측정. 합성 설정이 실서비스를 대표하는지 미확인. 전체 1.0 대 0.5 비교가 아니며 독립 재현 미확인. |
| llama.cpp Q5_K SVE | 양자화 행렬–벡터 연산과 128토큰 생성. 기존 NEON 대비 단일 스레드 커널 약 1.7–1.8배, 4–8스레드 생성 약 1.5–1.6배. 범용 구현 대비 정규화 RMSE는 5.4e-7 이하. | Graviton3 256비트 SVE, Llama 3.1 8B Q5_K_S에서 기여자가 측정. SVE I8MM과 지원 벡터 길이가 필요하며 다른 벡터 길이는 NEON으로 돌아간다. 학습 데이터 오염은 이 성능 시험에 해당하지 않으며 독립 재현 미확인. |
| 한국어 한자 어댑터 | 동일 양자화 베이스 대비 비의도 한자 포함 응답 2/15→0/15. 의도한 한자 6/6, 영어·코드 4/4, 도구 호출 3/3 유지라는 제작자 보고. | Magnitude 0.3.15에서 소규모 합성 프롬프트를 짝지어 비교. 별도 합성 200문항에는 짝지은 기준선이 없고 일부 응답은 토큰 한도에 도달했다. 학습·평가 중복, 실제 오류율, 독립 재현 모두 미확인. |
| ColdWeight — <br class="report-field-break" />Evidence C, 미포함 | 동일 Darwin-35B 가중치에서 외부 근거 제공 여부를 비교. MultiLoKo 개발셋 250문항 EM 20.0→56.0, HotpotQA 150문항 EM 33.3→74.7이라는 저자 보고. | 가중치 갱신 없이 추론 시 근거를 제공했다. HotpotQA는 정답 근거 문장을 제공해 검색 전체의 성능을 측정하지 않는다. 근거 선택 파이프라인 비공개, 오염 배제와 독립 재현 미확인. 후속 기사는 독립 재현이 아니다. |
| SEMQ 임베딩 반복성 — <br class="report-field-break" />Evidence B, 기간 외 | 동일 입력의 기준 벡터와 반복 응답을 비교해 비트 단위 완전 일치율을 집계한다. 검색 정확도 비교가 아니다. | 고정 BEIR 입력 1,000개, 프로세스·동시성 조건, API 약 76시간 후 재시험. 보도와 미리보기 표의 모델 수가 달라 버전을 고정해야 한다. 학습 데이터 중복 평가와 독립 재현은 확인되지 않았다. |

공동성명은 벤치마크가 아니다. 방법·정확한 발견 시점이 비공개여서 두 연구소의 진술을 독립 재현으로 볼 수 없다. Ollama의 Metal 가속 언급에는 정량 비교가 없고, Pangram 인터뷰는 통제 평가가 아니며, 경총 설문은 생산성 실험이나 실제 배포의 독립 측정이 아니다. 공시·약관·투자·샘플 공개 역시 각각 위반 확정·실제 학습·투자 집행·매출을 입증하지 않는다.

## 7 다음 확인 일정

- **12월 7일:** 한국 AI 안전 포럼의 실제 출범 여부와 평가 프로토콜 또는 작업계획 공개 여부.
- **후속 공시·원문 공개 시:** Nvidia 10-Q와 내부통제 개선·이사회 조사 경과, TSMC 팹별 집행·가동 일정, 영국 의회의 의견 접수 원문과 권고.
- **정식 릴리스 또는 독립 시험 시:** Codex 네임스페이스, Gemini CLI 샌드박스, Ollama 캐시, LangChain 검색의 정식 반영 여부. OpenCode 재연결, SGLang 0.5 설정 호환성 및 동일 조건 성능, llama.cpp Arm 성능, 한국어 어댑터의 별도 평가셋 재현 여부.
- **2027년 1월 6일 예정:** myQ 최종 약관, 영상 학습 거부권과 별도 콘텐츠 이용권의 범위, 실제 기능 제공 지역.
- **2027년 상반기 계획 및 2분기 확인 지점:** 두 연구소의 양자내성암호 전환 이행과 핵심 시스템 선행 완료 여부. SPG는 2분기 북미 매출 가능성을 언급했으나 고객 인증·양산 발주·매출 공시를 별도로 확인해야 한다.

## 8 Coverage Audit

연구원 10/10의 최종 결과 레코드를 수신했다. 완료는 결과 제출을 뜻하며 검색의 완전성을 보증하지 않는다. 아래 1차·2차 수치는 연구원의 `search_audit`에 기록된 후보 계수로, 탈락·관찰 대상을 포함한 전체 검색 후보 수가 아니다. 검증은 연구원별, 포함은 전역 중복 제거 후 원장 기준이다. 목표 미달은 포함 건수 기준이며, 괄호 안 수치는 연구원 감사에 기록된 검증 미달이다.

| 영역 | 1차 / 2차 후보 계수 | 검증 | 포함 | 목표 미달 | 두 차례 탐색 및 편집 근거 |
|---|---:|---:|---:|---:|---|
| Frontier Models | 1 / 0 | 1 | 1 | 2 (2) | 1차 공식 공동성명과 후속 보도는 한 사건. 2차 공식 랩·저장소 직접 확인에서 Qwen·MiniMax 등은 기간 전이거나 별도 공개가 미확인됐고 Reuters 접근도 막혔다. |
| AI Research | 1 / 0 | 1 | 0 | 3 (2) | 1차 양사 성명 외 사전논문은 기간 전이거나 목록 날짜가 불일치했다. 2차 arXiv 범위 조회에서 추가 적격 제출이 없었고, 임베딩 보도는 시작 14분 전, Pangram은 새 연구가 아니었다. 유일 검증 건은 중복 통합했다. |
| Agents/Developer Tools | 2 / 1 | 3 | 3 | 0 (0) | 1차 범용 검색 대신 릴리스·소스 비교 확인. 2차 직접 조회 후 goose와 Claude Code는 정확한 공개 시각으로 기간 외 격리했다. 서술상 추가 건수와 최종 감사가 달라 최종 감사 및 살아남은 릴리스 3건을 적용했다. Gemini CLI는 기능·정식 출시가 아닌 nightly 패키징 변경으로만 포함했다. |
| Open Source/Repos | 1 / 3 | 4 | 4 | 0 (0) | 1차 llama.cpp, 2차 GitHub 공개 시각과 배포물로 3건 추가. ColdWeight는 글 공개만으로 신규 배포를 입증하지 못했고, Transformers·ggml 등은 기간 전에 공개됐다. |
| Chips/Compute/Infrastructure | 2 / 0 | 2 | 1 | 2 (1) | 1차 SGLang과 영국 의견 접수 보도 확인. 2차 Samsung–Modexus 독립 확인 부족, 임베딩 보도는 기간 전, 일부 국내 보도는 마감 후였으며 일부 자료는 요청 제한에 걸렸다. SGLang은 저장소 원장에 통합했다. |
| Enterprise/Applications | 1 / 0 | 1 | 1 | 2 (2) | 1차 myQ 외 기존 제품 리뷰·이전 시연·YouTube 재보도를 제외했다. 2차 공식 페이지와 매체 직접 확인에서도 Salesforce는 기간 전, 국내 설문과 학생 구독 보도는 마감 후였다. |
| Funding/M&A/Business | 2 / 1 | 3 | 2 | 1 (0) | 1차 TSMC와 myQ를 확인. 2차 EDGAR 접수 시각으로 1차에서 보류한 Nvidia를 검증했다. myQ는 Enterprise/Applications에 통합했다. |
| Safety/Evaluation/Security | 1 / 0 | 1 | 0 | 3 (2) | 1차 기간 복구를 시도했고 SEMQ는 기간 외로 격리했다. 2차 직접 확인에서 Apollo 건의 적격 원보도 시각이 확인되지 않았고 다른 후보는 오래된 재게재 또는 마감 후였다. 유일 검증 건은 공동성명과 통합했다. |
| Policy/Geopolitics | 미제공 / 미제공 | 감사 수치 미제공; 적격 레코드 3 | 0 | 3 (미제공) | `search_audit`와 별도 2차 기록이 없어 패스별 계수를 복원하지 않았다. `coverage_notes`상 의회 녹취·EU 라운드테이블은 기간 전, 국내 학생 구독 보도는 마감 후였고 일부 매체는 접근이 막혔다. 제출된 3건은 모두 다른 영역 원장에 통합했다. |
| Korea Exposure | 0 / 3 | 3 | 3 | 0 (0) | 1차 직접 조회에서 용인 브리핑은 기간 전, 인수설은 미확인이었다. 2차 국내 기사와 저장소 공개 기록으로 3건을 검증했다. 이전 부처 발표·공시의 후속 보도와 마감 후 기사는 제외했다. |

중복 제거는 동일 ID뿐 아니라 동일 공개·릴리스·공시 단위로 적용했다. 양사 공동성명은 Frontier Models, SGLang은 Open Source/Repos, myQ는 Enterprise/Applications, TSMC 투자와 Nvidia 지연 통지는 Funding/M&A/Business에 각각 한 번만 기록했다. 공동성명의 방법·코드 비공개와 신규 규제조치가 아니라는 점은 안전·정책 연구원의 상태를 반영했다. TSMC는 교차 확인된 증액 발표에 A를 적용했으며, 인프라 쪽에서 제외된 날짜만 있는 착공 자료를 별도 사건으로 넣지 않았다. 정확한 발행 시각을 우선했고 날짜만 있는 자료는 번들의 달력일 기준을 따랐다. 시각이 있는 후속 기사라도 이전 사건을 반복하면 새 사건으로 넣지 않았다. 검색 장애와 원문 접근 제한이 있어 미포함을 사건 부재로 해석하지 않는다.

### Watchlist (미확인 후보)

- 후보: Qwen4-35B-A3B 공개 가중치 보도 [<br class="report-field-break" />Evidence B] (미포함 사유: 보도 날짜가 12월 4일이고 기간 내 별도 출시·업데이트 미확인 / <br class="report-field-break" />출처: [venturebeat.com](https://venturebeat.com/ai))
- 후보: SEMQ 임베딩 반복성 벤치마크 [<br class="report-field-break" />Evidence B] (미포함 사유: 기간 시작 14분 전 보도, 별도의 기간 내 원공개 미확인 / <br class="report-field-break" />출처: [www.theregister.com](https://www.theregister.com/ai-and-ml/2026/12/04/researchers-try-and-pin-down-exactly-how-fickle-ai-is-with-its-changing-answers/5314777))
- 후보: Pangram CEO의 인간·AI 혼합 글 탐지 한계 발언 [<br class="report-field-break" />Evidence B] (미포함 사유: 실명 발언이지만 새 연구·벤치마크·연구 배포가 아님 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/06/pangram-ceo-says-we-should-not-pretend-its-ai-detector-is-infallible/))
- 후보: ColdWeight 평가와 Darwin 가중치 [<br class="report-field-break" />Evidence C] (미포함 사유: 글은 적격 날짜이나 기간 내 신규 배포 미확인, 평가 파이프라인 비공개 / <br class="report-field-break" />출처: [huggingface.co](https://huggingface.co/blog/SeaWolf-AI/stop-baking-facts-into-weights-coldweight-takes-a))
- 후보: 삼성전자–Modexus 인수 협상설 [<br class="report-field-break" />Evidence C] (미포함 사유: 국내 보도가 동일한 익명 출처 Bloomberg 보도에 의존, 당사자 확인과 서명된 계약 없음 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261205000074) / [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261205163358))
- 후보: YouTube 완전 AI 생성 음원 구독 정산 제외 방침 [<br class="report-field-break" />Evidence B] (미포함 사유: 원발표는 날짜만 있는 12월 4일 자료이며 기간 내 기사는 별도 시행이나 신규 공개가 아님 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/12/05/youtube-says-its-cutting-off-fully-ai-tracks-from-subscription-payouts/))
- 후보: 경총 기업 AI 도입 설문 [<br class="report-field-break" />Evidence B] (미포함 사유: 보도는 마감 6시간 후, 마감 전 원발표 미확인 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261206000031))
- 후보: 한국 대학생 생성형 AI 공동 구독 지원 계획 [<br class="report-field-break" />Evidence B] (미포함 사유: 전자신문과 연합뉴스 보도 모두 마감 후, 마감 전 교육부 원발표 미확인 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261206000075) / [en.yna.co.kr](https://en.yna.co.kr/view/AEN20261206001500315?section=national/national))
- 후보: TTA AI 생성 오디오 워터마크 평가 지침 [<br class="report-field-break" />Evidence B] (미포함 사유: 실제 채택은 12월 4일이며 12월 5일 기사는 새 채택이나 원공개를 입증하지 못함 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261205122654))
- 후보: Solidigm 뉴욕 NAND 팹 부지 옵션 만료 [<br class="report-field-break" />Evidence B] (미포함 사유: 옵션은 12월 3일 만료, 12월 5일 인용 보도에서 신규 진전 미확인 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261205120307))

- **수록 사건 수:** 15
