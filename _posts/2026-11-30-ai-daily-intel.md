---
layout: ai-intel
title: "AI Daily Intel — 2026-11-30"
date: 2026-11-30 06:00:00 +0900
categories: [ai-daily-intel]
tags: [AI, 인공지능, 개발자, 투자, 모델, 인프라]
permalink: /ai-intel/2026-11-30/
description: "검증 가능한 출처를 바탕으로 AI 산업·모델·인프라 신호를 정리한 일일 인텔리전스"
---

> **공개 자료 안내:** 공개적으로 확인 가능한 출처를 바탕으로 사실·주장·추론·미확인을 구분한 정보 자료입니다. 기본 판단은 관망이며, 투자 권유나 수익 보장이 아닙니다.

- **보고서 날짜:** 2026-11-30
- **기준 시각:** 2026-11-30T06:00:00+09:00
- **수집 구간:** [2026-11-29T06:00:00+09:00, 2026-11-30T06:00:00+09:00) Asia/Seoul
- **조사 범위:** 10
- **수록 사건 수:** 23

## 1 오늘의 AI 한 문장

에이전트의 예약 작업을 관리하고 중단하는 코드와 추론 인프라를 개선하는 코드가 공개됐지만, 대규모 GPU 구축과 프런티어 안전 기준은 아직 가동 실적이나 채택된 규칙이 아니라 계획과 제안이다.

## 2 핵심 신호 5

1. 에이전트 운영 제어가 구체화됐다 — OpenCode 안정판은 예약·이벤트 작업을 한곳에서 관리하고, Hermes 카나리는 중단·교체된 루프의 대기 작업을 제거한다. 후자는 안정판 반영과 독립 테스트가 남았다. <br class="report-field-break" />Evidence A · [OpenCode](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) · [Hermes](https://api.github.com/repos/NousResearch/hermes-agent/releases/tags/canary.20261129T161541Z-v0.23.5)
2. ROCm 추론 선택지가 늘었다 — vLLM에 전문가 부하분산, 단일 노드 서빙 구성, 분리형 추론의 디코드 병렬화가 각각 병합됐다. 코드 병합은 확인됐지만, 기여자 성능 수치의 독립 재현과 패키지 배포는 확인되지 않았다. <br class="report-field-break" />Evidence A · [부하분산 병합](https://api.github.com/repos/vllm-project/vllm/issues/events/37586596431)
3. 이스라엘 GPU 20만 개 초과는 공급 계획이다 — NVIDIA와 파트너 4곳이 2030년까지 단계적 구축을 발표했다. 설치·가동·고객 예약 가능 물량은 발표 목표와 구분해야 한다. <br class="report-field-break" />Evidence A · [NVIDIA](https://nvidianews.nvidia.com/news/nvidia-and-partners-power-israels-ai-infrastructure-buildout)
4. 안전성 평가를 외부에서 검토할 자료가 나왔다 — Reflection은 Iris 평가 데이터와 채점 코드를 공개했다. 영어 중심의 개발사 평가로, 한국어 성능과 정상 업무에서의 오탐률은 별도 검증이 필요하다. <br class="report-field-break" />Evidence A · [Reflection](https://reflection.ai/blog/iris-safety-release)
5. 한국 동해 사례에서 인허가 속도가 투자 변수로 제시됐다 — 이재명 대통령은 GS 동해 AI 데이터센터 인허가에 4~5개월이 걸렸다고 밝혔다. 개별 사업 설명이지, 전국에 적용되는 새 신속 인허가 제도는 아니다. <br class="report-field-break" />Evidence B · [전자신문](https://www.etnews.com/20261129000089)

## 3 영역별 AI 브리프

Evidence A는 공식 발표·저장소 기록, B는 보도 근거, C는 핵심 검증이 부족한 후보를 뜻한다. 등급은 사건의 근거를 나타내며 성능·가동·매출을 보증하지 않는다. 아래 상태는 해당 이벤트의 범위에 한정한다. 시각이 없는 공식 발표에는 번들의 달력일 중첩 규칙을 적용하되, 동일 게시물의 정확한 시각이 있으면 그 시각을 우선했다.

### Frontier Models

  - Evidence B · [출처](https://www.ft.com/content/f39caa56-dcac-4a01-83d2-64979e5709b1)
  - DeepMind 임원은 최근 Gemini 성능 향상과 출시 주기 단축의 일부를 AI 보조 연구에 돌렸다. 내부 개발에 대한 설명이지 신모델 출시나 인과효과 입증은 아니다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Evidence A · [출처](https://www.molecule.one/posts/near-autonomous-chemical-reaction-discovery-with-gemini-and-maria)
  - Molecule.one과 DeepMind는 Gemini, Maria, 자동화 실험실을 결합한 31일 프로젝트의 최종 결과를 공개했다. 참여팀은 새 화학 공정을 실험으로 확인했다고 보고했으며, 전문가가 관여했다. 통제 비교 연구는 아니다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Evidence A · [출처](https://openai.com/index/people-must-remain-in-control-of-the-future/)
  - OpenAI는 모델 역량이 단계별 임계치를 넘기 전에 안전조치의 근거를 요구하고, 첫 단계에서 행동 모니터링 가능성을 우선 검토하자고 제안했다. 채택된 기준도, 새 훈련 중단 발표도 아니다.
  - **상태:** 발표=있음; 이용 가능=없음; 코드·웨이트=없음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=없음.

### AI Research

  - Evidence B · [출처](https://www.etnews.com/20261129000044)
  - 클로봇·MIT·한국전자기술연구원·화승R&A가 제조 로봇의 예외 상황 인식·복구를 연구한다. 보도된 약 5년 사업비는 117억 3천만 원으로, 정부 지원 100억 원을 포함한다. 자동차 부품 라인 실증은 계획이며, 보도 시각이 별도로 확인된 착수 시각은 아니다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Evidence A · [출처](https://api.github.com/repos/vxxqv/donor-split-audit/releases/tags/v0.1.0)
  - Donor Split Audit v0.1.0은 학습·평가 분할 사이에 중복된 기증자, 샘플, 절편, 세포와 근거 행을 찾는다. 소스와 Python 휠이 공개됐지만, 누수가 실제 모델 점수에 미친 영향은 측정하지 않았다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.

### Agents/Developer Tools

  - Evidence A · [출처](https://github.com/anomalyco/opencode/releases/tag/v2.4.3)
  - OpenCode 2.4.3 안정판은 데스크톱에서 여러 서버의 자동화와 연결 세션을 확인하고 작업을 일시중지·재개·삭제하는 기능을 추가했다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Evidence A · [출처](https://api.github.com/repos/NousResearch/hermes-agent/releases/tags/canary.20261129T161541Z-v0.23.5)
  - Hermes v0.23.5 카나리는 자동화 루프가 중단되거나 교체되면 대기 작업을 제거하고, 대기 작업의 실행권 획득을 원자적으로 처리한다. 공개 범위는 카나리다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.

### Open Source/Repos

  - Evidence A · [출처](https://github.com/ggml-org/llama.cpp/releases/tag/b12847)
  - llama.cpp b12847 프리릴리스는 MiniCPM5 MoE 실행·변환을 지원한다. 새 모델 가중치 공개가 아니다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Evidence A · [출처](https://github.com/ggml-org/llama.cpp/releases/tag/b12845)
  - llama.cpp b12845 프리릴리스는 WebGPU 전문가 연산에 가중치 스케일링을 추가해 해당 연산의 CPU 폴백을 없앴다. 기기별 수치 일치 여부는 미확인이다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Evidence A · [출처](https://api.github.com/repos/vllm-project/vllm/issues/events/37586596431)
  - vLLM main에 DeepSeek-V4.1용 ROCm AITER MegaMoE 동적 전문가 부하분산이 병합됐다. 가용 범위는 소스이며, 패키지 공개는 미확인이다.
  - **상태:** 발표=미확인; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Evidence A · [출처](https://api.github.com/repos/vllm-project/vllm/issues/65958)
  - vLLM은 기존 Kimi-K3.1-Pro 체크포인트를 MI325X 8장 단일 노드에서 구동하는 TP8+DCP8 구성을 병합했다. 새 모델이나 엔진 릴리스가 아니다.
  - **상태:** 발표=미확인; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Evidence A · [출처](https://api.github.com/repos/vllm-project/vllm/issues/events/37613999050)
  - vLLM은 MoRIIO WRITE 모드에서 프리필과 디코드의 병렬 구성이 달라도 KV 캐시를 전달할 수 있도록 코드를 병합했다. 패키지 공개는 미확인이다.
  - **상태:** 발표=미확인; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.

### Chips/Compute/Infrastructure

  - Evidence A · [출처](https://nvidianews.nvidia.com/news/nvidia-and-partners-power-israels-ai-infrastructure-buildout)
  - NVIDIA·Crusoe·Highrise AI·Nebius·SDS AI는 2030년까지 이스라엘에 Blackwell·Rubin GPU 20만 개 초과를 단계적으로 배치할 계획이다. 한국 공급사나 계약은 확인되지 않았다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Evidence A · [출처](https://nvidianews.nvidia.com/news/nvidia-announces-expanded-national-security-and-export-controls-compliance-programs)
  - NVIDIA는 미국 외 네오클라우드 사업자에 GPU 식별·위치 확인 도구 Fleet Intelligence를 요구하겠다고 밝혔다. 기존 도구의 사용 실적은 새 요건의 발효 근거가 아니며, 신규 정부 규정도 아니다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=없음.
  - Evidence A · [출처](https://www.nuvacore.com/news/nuvacore-to-raise-over-200-million-to-redefine-cpu-performance-for-the-ai-era)
  - Nuvacore는 AI 데이터센터용 CPU 개발을 위해 Coatue 주도의 2억 달러 초과 시리즈 A를 마무리 중이라고 밝혔다. 투자 종결과 WarpCore CPU 공급은 확인되지 않았다.
  - **상태:** 발표=있음; 이용 가능=없음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.

### Enterprise/Applications

  - Evidence B · [출처](https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/)
  - AI 앱 빌더 Rocket은 신규 구매를 중단하고 기존 사용자에게 12월 31일 종료 전 코드·데이터를 내려받으라고 안내했다. 대변인은 투자 라운드 취소와 남은 운영자금 부족을 배경으로 설명했다. 서비스 종료나 법인 청산이 완료된 것은 아니다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.
  - Evidence B · [출처](https://www.etnews.com/20261128000027)
  - 네이블은 폐쇄망 문서 질의응답 서비스 NEOKA를 MCP 기반 사내 지식 접근과 게이트웨이 통제를 갖춘 에이전트 플랫폼으로 확대한다고 밝혔다. 가온칩스의 기존 NEOKA 운영은 신규 기능의 배포를 입증하지 않는다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.

### Funding/M&A/Business

  - Evidence A · [출처](https://www.apple.com/newsroom/2026/11/apple-partnerships-expand-access-to-news-content-in-siri-ai-responses/)
  - Apple은 Siri AI 답변에 과거·실시간 뉴스를 활용하고 원문으로 연결하는 언론사 계약을 발표했다. 조선일보가 참여사이고 한국어가 베타 지원 언어지만, 한국에서 개별 매체 연동이 가동 중인지와 계약 조건은 미확인이다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.

### Safety/Evaluation/Security

  - Evidence A · [출처](https://reflection.ai/blog/iris-safety-release)
  - Reflection은 Iris 평가 데이터·채점 코드와 Cyber Probe·Content Guard를 한 차례의 기술 공개로 내놓았다. 자료 가용성은 운영 환경 도입이나 한국어 성능 확인과 다르다.
  - **상태:** 발표=있음; 이용 가능=있음; 코드·웨이트=있음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=없음.
  - Evidence A · [출처](https://reflection.ai/blog/why-nist-should-develop-guidance-for-open-weight-model-safety)
  - Reflection은 공개 가중치 모델의 출시 의사결정, 시스템 위험, 안전 근거 공개와 독립 검토에 대해 NIST 자율 지침을 제안했다. Iris 기술 공개와 별개이며 NIST가 착수했다는 뜻은 아니다.
  - **상태:** 발표=있음; 이용 가능=없음; 코드·웨이트=없음; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=없음.

### Policy/Geopolitics

  - Evidence B · [출처](https://www.etnews.com/20261129000089)
  - 이재명 대통령은 GS 동해 AI 데이터센터 인허가가 통상 약 2년이라는 설명과 달리 4~5개월에 이뤄져 글로벌 고객의 납기 요구에 대응할 수 있었다고 말했다. 이 기간의 사건은 브리핑 발언이며, 전날 착공이나 신규 허가 발급이 아니다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=있음.
  - Evidence A · [출처](https://blog.google/products-and-platforms/products/search/search-services-history-controls/)
  - Google은 검색 서비스 기록을 유지하면서 검색·지도·쇼핑 등의 향후 활동을 생성형 AI 학습에서 제외하는 별도 설정을 발표했다. 수개월에 걸친 글로벌 배포 계획으로, 한국 적용 시점과 기존 수집 데이터 처리는 미확인이다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=없음.

### Korea Exposure

  - Evidence B · [출처](https://www.etnews.com/20261127000055)
  - 와이즈스톤과 Celkey AI는 헬스케어·정밀의료 AI 소프트웨어 품질시험 협력을 공개했다. 보도는 협약 공개를 뒷받침하지만 서명일, 시험 완료, 규제 승인까지 입증하지 않는다.
  - **상태:** 발표=있음; 이용 가능=미확인; 코드·웨이트=미확인; 독립 재현=미확인; 운영 사용=미확인; 매출=미확인; 규제=미확인.

한국 직접 노출은 단일 원장 원칙에 따라 클로봇은 AI Research, 네이블·가온칩스는 Enterprise/Applications, 동해 인허가는 Policy/Geopolitics, 조선일보의 Siri 참여는 Funding/M&A/Business에 기록했다.

## 4 기술→산업 전달경로

- 자동화 관리·취소 기능 → 운영자가 백그라운드 작업을 추적하고 중단 → 무인 개발 업무의 운영 부담을 줄일 가능성. 중단 직전 대기 작업과 원격 서버 동작을 검증해야 실제 효과를 판단할 수 있다.
- 추론 병렬화·캐시 개선 → 동일 하드웨어에서 수용 가능한 요청 또는 컨텍스트 확대 가능 → 서빙 비용과 하드웨어 선택에 영향. 현재 수치는 특정 구성의 기여자 시험이며 실제 혼합 트래픽에 그대로 적용할 수 없다.
- GPU 구축·인허가 → 장비, 부지, 전력·용수와 시운전이 확보돼야 고객 가용 용량으로 전환. 이스라엘 구축 계획이나 동해 인허가 사례만으로 한국 공급 계약 또는 실제 가동을 추정하지 않는다.
- 공개 안전 평가·사내 지식 접근 → 기업이 도입 전에 오탐과 권한 통제를 시험할 수 있음. 영어 평가 또는 기존 폐쇄망 시스템 운영만으로 한국어 업무나 신규 에이전트 기능의 품질을 판단할 수 없다.

## 5 AI Stack Signal Map

| 계층 | 관측 | 확인 경계 |
|---|---|---|
| 물리 인프라·반도체 | 이스라엘 GPU 구축, 동해 인허가 설명, Nuvacore 조달 계획 | 고객 가용 GPU, 추가 사업 적용, 투자 종결·실물 칩 미확인 |
| 런타임·서빙 | llama.cpp 프리릴리스 2건, vLLM main 병합 3건 | 정식 패키지·독립 벤치마크·운영 도입과 구분 |
| 모델·연구 | Gemini 내부 개발 설명, Gemini–Maria 사례, 제조 로봇 연구 | 인과 기여도, 독립 재현, 현장 성능 미확인 |
| 에이전트·응용 | OpenCode 안정판, Hermes 카나리, NEOKA 확대, Rocket 종료 예고, Siri 뉴스 계약 | 채널별 가용 범위, 신규 기능 운영, 실제 종료·연동 여부 구분 |
| 데이터·평가·거버넌스 | Donor Split Audit, Iris, Google 학습 선택권, NVIDIA 검증 요건, OpenAI·Reflection 안전 제안 | 공개 자료·기업 방침·정책 제안을 성능 입증 또는 신규 규제로 해석하지 않음 |

## 6 반증·과장·재현성 감사

아래 성능 수치는 번들에 실린 저자·기여자 측 보고다. <br class="report-field-break" />Evidence A는 병합이나 공개를 확인할 뿐 수치의 독립 재현을 뜻하지 않는다.

| 평가 | 과제·기준선 | 지표·조건 | 공개 한계·오염·독립 재현 |
|---|---|---|---|
| vLLM 동적 전문가 부하분산 | AgentX 서빙·GSM8K, 동일 AITER MegaMoE에서 부하분산 OFF와 비교 | MI355X 8장·DEP8, AgentX 동시성 512/회당 1,200초. 여분 전문가 0/8에서 p90 상호작용 지표 +5.2%/+6.4%, GPU당 처리량 +4.6%/+2.0%. GSM8K 8-shot·1,319문항: OFF 0.9280 대 0.9363/0.9257 | 서빙은 설정당 1회, GSM8K 표준오차 약 0.007. 오염 감사 보고 없음, 독립 재현 미확인 |
| vLLM Kimi-K3.1-Pro 구성 | 서빙·장문 패스키·GSM8K. 캐시는 TP8 단독, INT6 통신은 동일 TP8+DCP8의 BF16 통신과 비교 | MI325X 8장 단일 노드, MXFP4 체크포인트·INT4 전문가·FP8 캐시. 캐시 149만→829만 토큰. 동시성 1, 32k·128k 입력에서 첫 토큰 시간 4.6% 감소. GSM8K 5-shot·1,319문항에서 0.9757 대 0.9750, 패스키 양쪽 14/14 | 특정 ROCm 이미지, 합성 패스키·무작위 속도 프롬프트. 멀티노드·분리형 미시험, GSM8K 오염 감사 보고 없음, 독립 재현 미확인 |
| vLLM MoRIIO 디코드 병렬화 | 분리형 추론·KV 전송. 동일 텐서 병렬 크기에서 디코드 DCP 없는 구성이 기준 | DeepSeek-R1: MI355X 8장, 디코드 중심, 프리필 TP4·디코드 TP4+DCP4에서 캐시 3.9배, 완료 640 대 426건, GPU당 출력 +19%. Kimi-Linear: 프리필 TP2·디코드 TP2+DCP2에서 캐시 1.54배, GSM8K 점수 변화 없음 | 기준선 214건 타임아웃으로 요청당 속도의 동조건 비교가 아님. GSM8K 오염 감사 보고 없음, 독립 재현 미확인 |
| Reflection Iris | 무해 요청 준수·유해 요청 거절/전환, 오용 감지·대화 정책 위반 분류. 동일 프롬프트 모델 비교, Cyber Probe는 Kimi K3 텍스트 모니터, Content Guard는 공개 분류기와 비교 | 준수·거절/전환율, 보정 오탐 임계치에서 재현율, 요청·응답 F1. 영어 대화 1,500개·위해 범주 15개·단일/다중 턴·정책 4단계·LLM 채점. Cyber Probe는 내부 라벨 테스트셋 | 영어 및 개발사 정책에 종속. 공개·내부 평가가 다르고 Cyber Probe 집계 단위도 발표문은 세션, 프리프린트는 청크로 설명. 학습 중복 배제 및 독립 재현 미확인 |

- **비벤치마크 주장: DeepMind 인터뷰에는 AI 보조 연구의 기여를 분리할 비교군이 없다.** Gemini–Maria는 전문가·실험 자동화·모델의 효과를 분리하지 않은 사례다. Donor Split Audit의 번들 합성 예제에서 별도 R 구현과 일치한 것은 소프트웨어 점검이지 모델 벤치마크나 독립 재현이 아니다.
- **제외 후보의 수치: KRICT·KAIST 보도는 실험값에서 미지 구조를 식별하는 과제에서 이름이 명시되지 않은 기존 최고 기법 대비 45% 대 12%, 후보 분자 4천만 개를 제시했다.** 채점 규칙·분할·중복 통제 및 독립 재현은 미확인이다. Jojo4D는 비보정 동기 영상에서 카메라·동적 형상을 복원하는 과제를 순전파·최적화 방식과 비교해 카메라 오차와 밀집 복원 F1을 평가했다. 실측·합성 7개 데이터셋의 저자 결과이며 학습 중복과 독립 재현이 확인되지 않았다.
- **컷오프 후 llama.cpp b12852: 기여자는 GCN HIP 희소 어텐션을 master와 비교해 커널 시간과 토큰/초를 측정했다.** micro-qwen4exp Q4_K_M에서 32,768토큰 프롬프트 처리 10696.5→14837.2토큰/초, 1,024토큰 생성 250.9→252.9토큰/초를 보고했다. 정확한 GPU·드라이버와 독립 재현은 미확인이다. 속도 시험에 학습데이터 오염 항목은 해당하지 않으며, 이 결과는 원장과 핵심 신호에서 제외했다.

## 7 다음 확인 일정

| 시점 | 확인할 내용 |
|---|---|
| 12월 31일 종료 전 | Rocket의 실제 내보내기 마감, 데이터 보존, 호스팅 앱·도메인의 별도 이전 필요 여부 |
| 다음 안정판·태그 공개 시 | Hermes 취소 수정의 정식 반영과 독립 취소 시험, OpenCode 원격 서버 제어, vLLM 패키지 반영·독립 반복 시험 |
| 다음 기술 자료·실증 공개 시 | Gemini 개발 기여도 비교, Gemini–Maria 독립 재현, Iris 한국어·정상 업무 오탐, 클로봇 공식 선정 기록·현장 안전/복구 시험, 와이즈스톤 평가 프로토콜 |
| 시행 조건·사업 이정표 공개 시 | 동해 인허가 기록, 이스라엘 사업자별 가동·예약 가능 물량, Fleet Intelligence 적용 계약, Nuvacore 투자 종결과 실물 칩 |
| 한국 계정·고객 적용 확인 시 | Google 학습 제외 설정과 기존 데이터 처리, Siri 한국어 답변의 매체 연동, 가온칩스 NEOKA 신규 기능 운영 여부 |
| 후속 표준화 발표 시 | OpenAI 임계치 측정법과 외부 참여, NIST 작업 항목 또는 의견수렴 착수 여부 |

## 8 Coverage Audit

연구자 최종 결과 수신: 10/10. 10개 영역 모두 최종 결과를 제출했다. 이는 두 번째 패스의 수치가 모든 영역에 제공됐거나, 탐색이 전수조사였다는 뜻은 아니다.

표의 1차·2차는 `search_audit`에 보고된 선별 건수로, 검색에서 검토한 전체 후보 수가 아니다. 미제공 행의 검증 수는 `coverage_notes`와 `events`를 기준으로 읽었다. 최종 포함 수는 시각 충돌과 전역 중복을 재심사하고 단일 영역에 배정한 원장 건수다. 부족은 영역별 목표 3건 대비다.

| 영역 | 1차 / 2차 | 연구자 검증 보고 | 최종 포함 | 부족 | 탐색·편집 근거 |
|---|---:|---:|---:|---:|---|
| Frontier Models | 미제공 / 미제공 | 3 | 3 | 0 | 뉴스룸·언론·저장소를 탐색했고 3건은 출시가 아닌 공개·발언이다. Astra와 기존 출시 건은 시점 불일치. Reuters 차단·GitHub 제한, 별도 패스 집계 없음 |
| AI Research | 2 / 0 | 2 | 2 | 1 | 1차는 연구 보도·도구 공개를 확인. 2차는 Microsoft 발표의 RSS 시각과 기존 논문, arXiv 공개 일정, 이전 논문의 재노출을 확인했으나 추가 원공개 없음 |
| Agents/Developer Tools | 2 / 3 | 5 | 2 | 1 | 1차의 릴리스 2건은 유지. 2차 GitHub 변경로그 3건의 날짜만 표시된 페이지에 대해 같은 글의 공식 피드 정확 시각이 모두 컷오프 후였으므로 제외 |
| Open Source/Repos | 2 / 3 | 5 | 5 | 0 | 1차 시각 복구 후 llama.cpp 2건, 2차는 서로 다른 vLLM 병합 3건. b12852 컷오프 초과, 다른 프리릴리스는 의존성 변경 등으로 미채택 |
| Chips/Compute/Infrastructure | 미제공 / 미제공 | 3 | 3 | 0 | 공식 날짜 단위 발표 3건. 별도 패스 집계 없음. Micron 서울 채용·Gigabyte 등은 정확 시각 초과, Reuters 접근 제한 |
| Enterprise/Applications | 0 / 3 | 3 | 2 | 1 | 1차는 시각·영역 기준 통과 없음, 일부 클라우드 출처 접근 제한. 2차는 원게시 시각과 기사 표기 시각으로 3건을 확인했으나 클로봇은 AI Research에 통합 |
| Funding/M&A/Business | 2 / 3 | 5 | 1 | 2 | 1차 시각 복구 후 Rocket·Apple, 2차는 NVIDIA 2건·Google 공식 발표. Apple만 이 영역에 남기고 Rocket은 Enterprise, NVIDIA는 Chips, Google은 Policy로 배정. Microchip은 마감 15분 후 |
| Safety/Evaluation/Security | 미제공 / 미제공 | 3 | 2 | 1 | 별도 패스 집계 없이 공식 날짜 단위 공개 3건. OpenAI 제안은 Frontier에 통합. 논문 목록 재노출은 새 공개 아님. Reuters·NYT 추출 제한, 규제기관 행동 미확인 |
| Policy/Geopolitics | 1 / 3 | 4 | 2 | 1 | 1차는 동해 발언, 2차는 공식 날짜 단위 기업 발표 3건. 이 중 NVIDIA 2건은 Chips에 통합. BIS 원격접근 규칙은 이전 발표였고 Reuters·AP 일부 접근 제한 |
| Korea Exposure | 미제공 / 미제공 | 3 | 1 | 2 | 전자신문 근거 B 3건 중 클로봇·네이블을 각각 연구·응용에 통합. 연합뉴스 날짜별 페이지는 404였고, 이전 모임·마감 후 보도는 보강 근거로 사용하지 않음 |

- **전역 중복: 동일 ID와 동일 사실을 모두 대조했다.** 클로봇, 네이블, Rocket, 이스라엘 GPU 구축, NVIDIA Fleet Intelligence, Google 학습 제외 설정, OpenAI 임계치 제안은 각각 원장 1건만 유지했다. NVIDIA 새 요건의 상태는 기존 도구 가동과 분리했고, 클로봇의 가용성은 배포 사실이 확인되지 않아 `unknown`으로 남겼다. Reflection의 Iris 데이터·코드·보호 도구는 한 기술 공개로, 별도 NIST 제안은 별도 사건으로 계산했다.
- **시각 충돌: 컷오프는 11월 29일 21:00 UTC다.** JetBrains Copilot, npm 일괄 승인, Code Quality 공지의 공식 피드 시각은 각각 11월 30일 19:59:59, 17:36:51, 19:41:45 UTC다. 날짜만 보이는 페이지로 재편입하지 않았다. b12852와 Microchip 역시 원장·신호·워치리스트에 재편입하지 않았다.
- **출처 범위: Google 공식 발표와 Nuvacore의 조달 추진 공식 발표는 각각 날짜 단위 근거로 포함했다.** 아래의 컷오프 후 보도는 그 발표의 시각이나 투자 종결을 입증하지 않으며, 별도 원장 건으로 세지 않는다.

- **수록 사건 수:** 23

### Watchlist (미확인 후보)

- 후보: Anthropic 차기 모델 작업 연기 보도 (미포함 사유: <br class="report-field-break" />Evidence B, FT 정확 시각이 컷오프 이후이며 본문은 유료벽 / <br class="report-field-break" />출처: [www.ft.com](https://www.ft.com/content/834ac613-74c9-411c-b8a8-5c7ad8e27c73))
- 후보: KRICT·KAIST 실험 데이터 기반 원자 구조 추론 (미포함 사유: <br class="report-field-break" />Evidence B, 보도가 컷오프 이후이며 기간 내 1차 공개 미확인 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261130222248))
- 후보: Jojo4D 비보정 카메라 동적 3D 복원 프로젝트 페이지 (미포함 사유: <br class="report-field-break" />Evidence C, 페이지 공개일 미확인 및 연결 논문 제출일로 대체 불가 / <br class="report-field-break" />출처: [ethz-vlg.github.io](https://ethz-vlg.github.io/jojo4d/))
- 후보: Google 검색 기록과 AI 학습 제외 설정 분리 보도 (미포함 사유: <br class="report-field-break" />Evidence B, 해당 보도는 컷오프 이후이며 공식 발표만 별도 원장 근거로 채택 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/30/google-backtracks-on-controversial-ai-training-policy/))
- 후보: 무신사 체험단 신청의 모바일 앱 제한 (미포함 사유: <br class="report-field-break" />Evidence B, 보도가 컷오프 이후이고 실제 시행 시각 미확인 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261130000307))
- 후보: AWS Quick AI 문서·스프레드시트·프레젠테이션 앱 (미포함 사유: <br class="report-field-break" />Evidence B, 보도가 컷오프 이후이며 기간 내 선행 공개 미확인 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/30/amazon-launches-ai-native-docs-sheets-and-slides-to-challenge-microsoft-and-google/))
- 후보: 쿠팡의 비인가 AI 에이전트 접근 제한 (미포함 사유: <br class="report-field-break" />Evidence B, 보도가 컷오프 이후이며 회사 공지의 기간 내 게시 미확인 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261130175238))
- 후보: 뤼튼 범용 AI 서비스 종료 검토 (미포함 사유: <br class="report-field-break" />Evidence C, 회사가 종료 결정이 확정되지 않았다고 설명 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261130000398))
- 후보: Nuvacore 2억 달러 초과 시리즈 A 조달 보도 (미포함 사유: <br class="report-field-break" />Evidence B, 보도가 컷오프 이후이며 원장에는 공식 발표로 확인된 조달 추진만 기록 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/30/next-gen-cpu-startup-nuvacore-hits-2-2b-valuation/))
- 후보: New York Token Exchange의 기밀 추론 제안 (미포함 사유: <br class="report-field-break" />Evidence B, 인터뷰가 컷오프 이후이며 앞선 적격 공개 미확인 / <br class="report-field-break" />출처: [www.theregister.com](https://www.theregister.com/ai-and-ml/2026/11/30/token-seller-proposes-encrypting-your-ai-prompts-so-nobody-can-read-them/5313448))
- 후보: 공정위·한국소비자원 AI 소비자 조사 및 광고 모니터링 계획 (미포함 사유: <br class="report-field-break" />Evidence B, 기사 게시 시각이 컷오프 이후 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261130000240))
- 후보: Gigabyte의 NVIDIA 샘플 서버 말레이시아 출하 설명 (미포함 사유: <br class="report-field-break" />Evidence B, 보도가 컷오프 이후이며 기간 내 적격 출처 미확인 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/30/taiwans-gigabyte-says-nvidia-server-reportedly-in-china-was-shipped-to-malaysia/))
- 후보: 이재명 대통령의 AI 경쟁력 관련 소프트웨어 업계 지원 발언 (미포함 사유: <br class="report-field-break" />Evidence B, 연합뉴스 보도가 컷오프 이후이며 동해 인허가 발언과 별개 / <br class="report-field-break" />출처: [en.yna.co.kr](https://en.yna.co.kr/view/AEN20261130009800315))
- 후보: GS 동해 AI 데이터센터 1단계 착공 (미포함 사유: <br class="report-field-break" />Evidence B, 착공과 보도가 모두 조사 시작 전이며 기간 내 대통령 발언과 별개 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261128000032))
