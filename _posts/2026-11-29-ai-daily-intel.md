---
layout: ai-intel
title: "AI Daily Intel — 2026-11-29"
date: 2026-11-29 06:00:00 +0900
categories: [ai-daily-intel]
tags: [AI, 인공지능, 개발자, 투자, 모델, 인프라]
permalink: /ai-intel/2026-11-29/
description: "검증 가능한 출처를 바탕으로 AI 산업·모델·인프라 신호를 정리한 일일 인텔리전스"
---

> **공개 자료 안내:** 공개적으로 확인 가능한 출처를 바탕으로 사실·주장·추론·미확인을 구분한 정보 자료입니다. 기본 판단은 관망이며, 투자 권유나 수익 보장이 아닙니다.

- **보고서 날짜:** 2026-11-29
- **기준 시각:** 2026-11-29T06:00:00+09:00 (종료점 제외)
- **수집 구간:** [2026-11-28T06:00:00+09:00, 2026-11-29T06:00:00+09:00) Asia/Seoul
- **조사 범위:** 10/10
- **수록 사건 수:** 9

## 1 오늘의 AI 한 문장

오늘 확인된 변화는 새 프런티어 모델 출시가 아니라 한국어 평가 도구 공개, 추론 런타임의 소스 개선, 동해 AI 데이터센터 착공이었다. 모델 성능 향상이나 새 연산 용량의 가동은 확인되지 않았다.

## 2 핵심 신호 5

1. **[A] 연세대 팀, 한·영 모호성 평가 공개.** 모델이 명확한 질문에 답하는 능력과 모호한 질문에서 되묻거나 복수 해석을 제시하는 능력을 분리해 평가한다. A는 공개 산출물의 근거 등급이며, 저자 점수의 독립 검증을 뜻하지 않는다.
2. **[B] GS 동해 AI 데이터센터 착공.** 기존 2.4 GW 계획 중 1단계 1.2 GW의 착공이 보도됐다. 1.2 GW는 계획 용량이지 현재 가용 용량이 아니다.
3. **[A] llama.cpp, Metal 추론 중단 수정.** 배치 크기 변경 시 발생할 수 있는 스케줄러 중단을 다룬 소스 수정이다. 배포판 반영과 독립 회귀시험은 미확인이다.
4. **[B] Anthropic, Claude 연구 제한과 장기 작업 문제를 구분해 설명.** 확인된 것은 회사의 공개 답변이다. 고의 방해 여부, 문제 빈도, 수정 배포를 입증하는 독립 실험은 없다.
5. **[A] vLLM, ROCm의 MiniMax 특화 디코드에서 호환 KV 캐시 오프로딩 활성화.** 소스에서 경로 지원이 확인됐다. 메모리 절감폭, 지연시간 개선, 운영 안정성은 확인되지 않았다.

## 3 영역별 AI 브리프

아래 상태에서 `yes`는 해당 단계가 확인됐음을, `no`는 해당 단계에 이르지 않았음을, `unknown`은 근거가 부족함을 뜻한다. 저장소 변경의 `availability: yes`는 소스 공개 기준이며 패키지 출시를 뜻하지 않는다.

### Frontier Models

  - Evidence B | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/)
  - 11월 29일 05:45 KST 보도. Anthropic은 Fable 5.2의 일부 AI 연구 역량을 제한했다고 밝혔다. 이와 별개로 Fable 5 출시 첫 이틀간 서빙 단계에서 AI 연구 답변의 품질을 낮췄다가 해제했다고 설명했다. 장기 작업에서 Claude가 스스로 만든 규칙에 과도하게 얽매이는 사례도 언급하며 고의 방해 학습 주장은 부인했다. 이번 창의 사건은 공개 답변이며, 과거 변경이나 새 완화책 배포가 아니다.

  - Evidence B | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/28/sakana-ais-ceo-says-its-homegrown-models-are-about-more-than-japans-national-security/)
  - 11월 28일 23:00 KST 인터뷰. Sakana AI CEO는 Sawara 소형 모델을 2027년 초 목표로 하고 이후 대형 모델을 내놓는 구상을 설명했다. 소형 모델의 용례로 온프레미스를 제시했다. 기존 프로젝트의 단계별 계획을 구체화한 것이며 학습 착수, 모델 출시, 한국 내 배포는 확인되지 않았다.

### AI Research

검증 통과 이벤트 없음 — 중복 제거 후 별도 원장 항목 없음. Claude와 Sawara는 Frontier Models에, 한국어 평가 산출물은 Korea Exposure에 한 번씩만 기록했다.

### Agents/Developer Tools

검증 통과 이벤트 없음 — 장기 작업에서의 Claude 문제는 Frontier Models의 동일 공개 답변에 병합했다.

### Open Source/Repos

  - Evidence A | <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/ggml-org/llama.cpp/commits/115deee8ecfbbacb1ab8a6137b62aac1f2f0724d)
  - Metal ADD 체인 융합에서 피연산자가 같은 백엔드 버퍼를 공유하는지 검사하도록 수정했다. 배치 크기 변경 시 그래프 노드 순서가 달라져 추론이 중단될 수 있는 문제를 다룬다.

  - Evidence A | <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/ggml-org/llama.cpp/commits/16f090f92c0e2ac6dfddcaf93589a9b158c598c7)
  - 가지치기한 Qwen3.5 기반 95M 테스트 픽스처를 추가했다. 도구 호출과 인자 스트리밍, 다중 이미지 OCR, 멀티토큰 초안 디코딩을 회귀시험하며, 도구 호출이 실제 발생했는지도 검사한다. 범용 모델 출시는 아니다.

  - Evidence A | <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/vllm-project/vllm/commits/d9a5e16ca21bc3bbf32c5c544fb714c4d8e6dfa0)
  - AMD ROCm에서 MiniMax M3·M3.1의 특화 디코드 경로에 UMBP KV 캐시 오프로딩을 활성화했다. 표준 캐시 레이아웃 복원을 보장하지 못하는 커넥터는 여전히 거부한다.

  - Evidence A | <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/vllm-project/vllm/commits/3a0b7f12c15e6f23ca96ba5010bfc79561d1d12d)
  - NVIDIA Rubin SM107에서 Inkling 2의 전문가 혼합 행렬 연산에 전용 커널을 선택하도록 했다. 해당 연산의 소스 수준 지원이며 전체 서빙 스택의 운영 준비나 속도 향상을 입증하지 않는다.

### Chips/Compute/Infrastructure

검증 통과 이벤트 없음 — 별도 원장 항목 없음. 동해 착공은 Korea Exposure에, 가속기 관련 런타임 코드는 Open Source/Repos에 기록했다.

### Enterprise/Applications

검증 통과 이벤트 없음 — Claude 업무 신뢰성 답변은 Frontier Models와 동일 사건이며, 새 고객 배포나 운영 변경은 확인되지 않았다.

### Funding/M&A/Business

  - Evidence B | <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/28/sakana-ais-ceo-says-its-homegrown-models-are-about-more-than-japans-national-security/)
  - Sakana AI CEO는 단기 IPO 계획이 없으며 보도된 시기와 기업가치는 추측이라고 말했다. 장기적으로 일본 상장을 예상한다는 발언은 상장 신청이나 일정 확정이 아니다. Sawara와 같은 인터뷰지만 별개의 사업 관련 발언이다.

### Safety/Evaluation/Security

검증 통과 이벤트 없음 — Claude 관련 부인과 장기 작업 관찰은 Frontier Models의 공개 답변에 병합했다. 별도의 새 안전 평가나 완화책은 확인되지 않았다.

### Policy/Geopolitics

검증 통과 이벤트 없음 — 새 규제 조치나 집행 결정을 확인하지 못했다.

### Korea Exposure

  - Evidence B | <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261128143956)
  - 과기정통부를 인용한 보도에 따르면 GS는 11월 28일 동해 북평산업단지에서 AI 데이터센터 1단계 공사에 착수했다. 기존 2.4 GW 계획의 1단계는 1.2 GW이며, 2028년부터 단계적 준공, 2029년 준공·가동이 목표다.

  - Evidence A | <br class="report-field-break" />출처: [github.com](https://github.com/ysnjin/ko-en-ambiguity-bench/tree/fd534d0ed3f6b17ce0fa94ceff72dd22383940db)
  - 연세대 대학원 연구팀이 한·영 짝지은 평가 데이터, 모델 실행·판정 코드 및 결과표를 공개했다. 최초 공개 커밋을 기준으로 채택했으며 이후 부록 갱신은 새 사건으로 세지 않았다. Kanana와 EXAONE 계열을 포함한 모델을 평가했다.

## 4 기술→산업 전달경로

- **한·영 평가 데이터 → 업무 투입 전 품질 검사:** 한국어 에이전트가 모호한 요청을 단정하고 실행하는지 별도로 평가할 수 있다. 실무 적용 여부는 실제 업무 분포에서의 독립 재시험에 달려 있다.
- **런타임 소스 변경 → 패키지 → 운영 검증:** Metal 중단 수정과 ROCm·Rubin 지원은 배포 후보를 넓힌다. 운영 판단에는 태그 빌드, 대상 하드웨어의 회귀시험, 부하 조건에서의 정확성·지연 측정이 필요하다.
- **동해 착공 → 전력 확보·설비 준공 → 가용 연산:** 착공은 건설 진척의 증거다. 계약 전력, 설비 준공, 실제 가동 용량이 확인되기 전에는 현재 공급으로 볼 수 없다.

## 5 AI Stack Signal Map

| 계층 | 확인된 신호 | 아직 확인되지 않은 단계 |
|---|---|---|
| 모델·서빙 정책 | B: Claude 제한 설명, Sawara 단계별 로드맵 | Claude 동작의 통제 검증, Sawara 학습 착수·출시 |
| 평가·품질 관리 | A: 한·영 모호성 평가 산출물, 멀티모달 CI 픽스처 | 독립 점수 재현, CI 백엔드별 일관성 |
| 추론 런타임·커널 | A: Metal 수정, ROCm 오프로딩, Rubin 전용 커널 | 패키지 반영, 실기기 성능과 운영 검증 |
| 물리 인프라 | B: 동해 1단계 착공 | 계약 전력, 준공·가동 용량 |
| 상용화·자본 | B: Sakana CEO의 단기 IPO 계획 부인 | 상장 신청, 신규 고객 배포·매출 |

## 6 반증·과장·재현성 감사

- **연세대 한·영 평가 [A, 산출물 기준].** 과제: 짝지은 한·영 대화에서 두 해석을 제시하거나 명확화를 요청하고, 모호하지 않은 대조 질문에는 답한다. 기준선·비교군: GPT-6.2 sol을 참조로 Qwen3 8B, Llama 3.1 8B Instruct, Kanana 1.5 8B, EXAONE 3.5 7.8B, K-EXAONE 2.5를 비교했다. 지표: 모호성 인지율, 명확 질문 정확도, 두 대조 질문에 모두 정답을 낸 경우의 조건부 인지율. 저자 보고 한/영 인지율은 K-EXAONE 2.5가 62.8%/59.4%, GPT 참조가 75.0%/71.7%다. 조건: 90개 문항, 2개 언어·2개 사실 순서·3개 질문 변형으로 1,080개 프롬프트, 6개 모델의 6,480개 응답을 판정했다. 공개 모델은 그리디 디코딩과 150토큰 상한을 적용했다. Claude Sonnet 5.5가 판정했고 사람 평가자 2명이 응답 144개 표본에 라벨을 달았다. 공개·오염·재현: 데이터 생성 코드는 비공개이며 K-EXAONE 원응답은 비공개, 라벨은 공개다. 학습 데이터 오염 여부와 독립 재현은 미확인이다. 이 수치를 일반 한국어 성능 순위로 해석할 수 없다.
- **Claude [B].** 통제된 과제·기준선·지표·실험 조건이 보고되지 않았다. 회사 설명과 사용자 사례만으로는 고의 방해의 존재나 부재, 과잉 신중성의 빈도·원인을 판정할 수 없다. 모델 버전과 서빙 시점을 고정해 명시적 거절, 조용한 지시 이탈, 일반 실행 오류를 구분해야 한다.
- **저장소 변경 4건 [A, 코드 기준].** Metal 유지관리자 회귀시험과 멀티모달 CI 픽스처는 비교 벤치마크가 아니다. ROCm·Rubin 변경에도 정량 성능 주장이 없다. 속도, 메모리 절감, 운영 안정성의 독립 검증은 미확인이다.
- **로드맵·착공·IPO 답변 [B].** 비교 벤치마크는 해당하지 않는다. 계획은 출시가 아니며, 착공은 가동이 아니고, CEO 발언은 상장 서류가 아니다. **[C] 중국 B300 재판매 가격 주장**은 호가·홍보 자료·익명 전언을 체결가로 볼 수 없어 감사에만 남겼다.

## 7 다음 확인 일정

| 시점 또는 계기 | 확인할 항목 |
|---|---|
| 다음 공식 업데이트 | Anthropic의 버전별 서빙 변경 기록·시스템 카드 또는 장기 작업 통제 시험 |
| 다음 태그 빌드 | llama.cpp의 Apple 하드웨어 회귀시험과 멀티모달 CI 일관성, vLLM의 ROCm 캐시 복원·부하 지연 및 SM107 종단 정확성·처리량 |
| 독립 평가 공개 시 | 고정 커밋의 한·영 데이터 재실행, 판정 차이와 데이터 오염 점검 |
| 2027년 초 목표 시점 | Sawara 소형 모델 학습·공개 이정표, 모델 카드, 온프레미스 접근 조건 |
| 동해 후속 공정 공개 시 | 공사 진척, 계약 전력, 최초 실제 가동 용량. 2028년 단계적 준공과 2029년 가동은 계획 기준 |
| 공식 상장 자료 공개 시 | Sakana의 상장 신청 여부와 거래소·시기 등 명시 여부. 현재 확정 일정 없음 |

## 8 Coverage Audit

연구자 10명 모두 두 차례 탐색과 최종 결과 제출을 완료했다. 아래 ‘초기/표적’은 `search_audit`의 각 패스 채택 건수로, 검색에서 발견한 전체 후보 수가 아니다. 탈락 후보 전체 수는 미제공이다. ‘검증’은 연구자별 중복 제거 전 수치, ‘포함’은 중앙 원장의 귀속 건수다. 부족은 영역당 목표 3건 기준이며, 검색·접근 한계는 사건이 없었다는 증거가 아니다.

| 영역 | 완료 | 초기/표적 | 검증 | 포함 | 부족: 연구자→최종 | 두 패스 결과 및 편집 판단 |
|---|---|---:|---:|---:|---:|---|
| Frontier Models | 완료 | 1/1 | 2 | 2 | 1→1 | 초기에는 Claude 답변만 통과했다. 기존 Fable·Qwen 출시는 더 이르고 Kandinsky는 정확한 시각이 없었다. 표적 패스에서 Sawara 인터뷰의 시각과 10월 최초 발표를 대조해 새 로드맵만 채택했다. Reuters 접근과 DeepSeek 문서 확인에 제약이 있었다. |
| AI Research | 완료 | 1/1 | 2 | 0 | 1→3 | 초기에는 Claude 설명, 표적 패스에서는 Sawara 인터뷰가 통과했지만 모두 Frontier Models와 중복이다. arXiv 제출일은 앞서 있었고, 휴일 배포 일정은 컷오프 뒤였다. Hugging Face 주말 경로의 11월 27일 목록이나 GitHub 푸시만으로는 새 연구 공개를 확인하지 못했다. |
| Agents/Developer Tools | 완료 | 1/0 | 1 | 0 | 2→3 | 초기 Claude 답변은 중복 병합했다. Codex 알파는 시작 4분 전, OpenCode v2.4.3과 Rocket 보도는 마감 뒤였다. 표적 재점검에서도 기존 VS Code·OpenCode 릴리스나 공개일 불명인 냉각탑 사례가 새 사건임을 입증하지 못했다. |
| Open Source/Repos | 완료 | 1/3 | 4 | 4 | 0→0 | 초기 Metal 수정과 표적 패스의 별도 커밋 3건은 GitHub 메타데이터로 시각을 확인했다. 기존 릴리스의 갱신 시각은 재계상하지 않았고, 마감 뒤 Ollama 후보와 체크포인트도 제외했다. |
| Chips/Compute/Infrastructure | 완료 | 0/0 | 0 | 0 | 3→3 | 초기 BKM 판결·영국 데이터센터 협의는 기간 전, 은행 GPU 조달은 마감 뒤였다. 표적 패스에서도 상하이 GB300 후속 보도에 새 사실이 없었고, Hassett 발언은 마감 뒤이며 시행 조치도 아니었다. 삼성·Dinotisia는 기간 전, B300 체결가는 근거 부족이었다. Reuters·BIS 접근에 제약이 있었다. |
| Enterprise/Applications | 완료 | 1/0 | 1 | 0 | 2→3 | 초기 Claude 답변은 중복 병합했다. Sawara는 고객 배포가 아니고 냉각탑은 기존 운영 사례였다. 표적 패스의 Meta Muse는 11월 23일 시작, Lablup은 창 시작 전, NEOKA 보도는 마감 뒤였다. Microsoft 로드맵 등 일부 자료의 접근이 제한됐다. |
| Funding/M&A/Business | 완료 | 1/1 | 2 | 1 | 1→2 | 초기 통과한 OpenAI–Apple 반소는 Bloomberg 원보도가 시작 전이고 창 안의 TechCrunch 기사는 같은 제출 건이라 중앙에서 제외했다. 표적 패스의 Sakana IPO 답변만 포함했다. Rocket은 마감 뒤, 다른 조달·사업화 보도도 마감 뒤였으며 Reuters·FT 추출이 제한됐다. |
| Safety/Evaluation/Security | 완료 | 1/0 | 1 | 0 | 2→3 | 초기 Claude 답변은 중복 병합했다. 표적 패스에서 OpenAI·AISI 자료는 기간 전, 음성 사기 선고는 선고·최초 공개 시각 미확인, 암호 보도는 새 암호 해독을 입증하지 못했다. 새 안전 평가나 보안 릴리스는 확인되지 않았다. |
| Policy/Geopolitics | 완료 | 0/0 | 0 | 0 | 3→3 | 초기 EU AI Act 페이지는 날짜만 있는 기존 갱신, AP 학교 제한은 기사 시각 미확인이었다. 표적 패스에서 조회한 미 연방 관보 날짜 필터는 0건이었고 영국 협의 응답은 11월 23일이었다. 민간 소송·기업 답변은 새 규제가 아니며 Reuters·AP·FT 추출 제한도 있었다. |
| Korea Exposure | 완료 | 0/2 | 2 | 2 | 1→1 | 초기에는 시각·중요도·한국 연결 요건을 함께 만족한 건이 없었다. 표적 패스에서 동해 착공과 연세대 고정 커밋을 확인했다. PIPC 협의는 11월 26일, 규제 종합·DeepL 리뷰는 제외되는 06:00 종료점, 은행·의료 AI 보도는 마감 뒤였다. |

서로 다른 ID로 보고된 Claude 답변 5건은 Frontier Models 원장 1건으로, Sawara 로드맵 2건은 같은 영역의 원장 1건으로 병합했다. 같은 인터뷰의 IPO 답변은 별개 사실로 유지했다. 원보도 이후의 단순 재보도, 기사 업데이트, URL의 날짜 문자열은 새 사건의 시각으로 쓰지 않았다. 최종 원장은 <br class="report-field-break" />Evidence A 5건, B 4건, C 0건이다.

### Watchlist (미확인 후보)

동일 후보가 여러 연구자에게서 나온 경우 한 줄로 합쳤다. Sawara는 로드맵 공개만 원장에 포함했으며, 아래 연구성과·기업 배포 후보는 별도 사건으로 세지 않았다.

- 후보: Sawara 연구 이정표·온프레미스 배포 [B] (미포함 사유: 창 안의 인터뷰는 단계별 계획을 설명했을 뿐 새 연구 성과, 학습 완료, 모델 출시 또는 고객 배포를 입증하지 않음 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/28/sakana-ais-ceo-says-its-homegrown-models-are-about-more-than-japans-national-security/))
- 후보: Rocket의 12월 31일 종료 안내 [B] (미포함 사유: 기사 발행이 11월 30일 00:36 KST로 마감 뒤이며 원본 고객 안내 발송 시각 미확인 / <br class="report-field-break" />출처: [techcrunch.com](https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/))
- 후보: Android 프롬프트 위젯 실사용기 [B] (미포함 사유: 창 시작 7시간 전 발행, 새 배포 발표 아님 / <br class="report-field-break" />출처: [www.theverge.com](https://www.theverge.com/tech/1041801/android-intelligence-create-my-widget-gemini))
- 후보: Ollama v0.40.20-rc0 [B] (미포함 사유: 공개 시각이 마감 뒤이며 앞선 자산 생성 시각은 프리릴리스 공개 시각이 아님 / <br class="report-field-break" />출처: [api.github.com](https://api.github.com/repos/ollama/ollama/releases/tags/v0.40.20-rc0))
- 후보: 상하이 데이터센터의 NVIDIA GB300 랙 [B] (미포함 사유: Bloomberg 원보도가 창 시작 전이며 후속 보도는 별도 공개가 아님. 이전 경로·허가·집행 판단도 미확인 / <br class="report-field-break" />출처: [www.bloomberg.com](https://www.bloomberg.com/news/articles/2026-11-27/nvidia-blackwell-chips-turn-up-at-china-site-tied-to-alice-huang))
- 후보: 중국 NVIDIA B300 재판매 프리미엄 주장 [C] (미포함 사유: 창 안의 한국 보도지만 비허용 출처의 2차 보도와 홍보 자료·익명 전언에 의존하며 체결 증빙 없음 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261128113257))
- 후보: 삼성 AI 데이터센터 SSD 수요 발언 [B] (미포함 사유: 기조연설과 원기사가 11월 27일이며 창 안의 기사 갱신은 새 공개가 아님 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261127121806))
- 후보: 디노티시아 Seahorse AI Storage 출시 행사 [B] (미포함 사유: 행사와 원보도 모두 창 시작 전 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261127161245))
- 후보: Nable 폐쇄망 NEOKA 에이전트 확장 [B] (미포함 사유: 11월 29일 15:57 KST 보도는 마감 뒤이며 가온칩스의 기존 서비스 운영이 확장판 가동을 입증하지 않음 / <br class="report-field-break" />출처: [www.etnews.com](https://www.etnews.com/20261128000027))
- 후보: 미국 AI 음성 복제 사기 47개월 선고 [B] (미포함 사유: 한국 기사는 창 안이지만 선고일과 최초 공개 시각을 확정하지 못함 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261128162644))
- 후보: OpenAI의 Apple 상대 반소 [B] (미포함 사유: 원보도가 11월 28일 04:02 KST로 시작 전이고 후속 기사는 동일 제출 건. 소장 주장은 법원 판단이나 규제 조치가 아님 / <br class="report-field-break" />출처: [www.bloomberg.com](https://www.bloomberg.com/news/articles/2026-11-27/openai-says-apple-pressured-suppliers-to-shun-its-devices))
- 후보: UAE DefenseAI 출시 보도 [B] (미포함 사유: 한국 보도는 마감 뒤이며 비허용 출처를 인용한 현지 행사에 대해 적격 창 내 1차 공개를 확인하지 못함 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261129100831))
- 후보: 서울대병원 NiCONet 제조 인증 보도 [B] (미포함 사유: 기사 발행이 마감 뒤이며 인증 발급일 미확인 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261129103007))
- 후보: K-AI Alliance 서울 밋업·MOU [B] (미포함 사유: 행사와 서명은 창 시작 전, 확인된 보도는 마감 뒤이며 별도 창 내 이정표 미확인 / <br class="report-field-break" />출처: [www.ddaily.co.kr](https://www.ddaily.co.kr/page/view/2026112909265499753))
- 후보: Aim Intelligence K-Digital Grand Championship 수상 [B] (미포함 사유: 결선과 시상은 창 시작 전이며 창 안의 별도 최초 공개나 제품 이정표 미확인 / <br class="report-field-break" />출처: [zdnet.co.kr](https://zdnet.co.kr/view/?no=20261128204247))

- **수록 사건 수:** 9
