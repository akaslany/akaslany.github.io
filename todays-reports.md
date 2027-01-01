---
layout: page
title: "Today's Report"
permalink: /todays-report/
latest_by_series: true
---

분야별로 가장 최근에 발행된 보고서를 한 편씩 모았습니다.

{% assign series = "fed-daily|FED 일일 브리프,global-risk|글로벌 경제 및 리스크 브리핑,ai-daily-intel|AI Daily Intel,bok-briefing|한국은행 보도자료 브리핑,us-liquidity|미국 유동성 데일리 리포트,motir-policy|산업통상부 정책 투자 리포트,us-policy-intel|미국 정책 인텔리전스 데일리,us-treasury-demand|미국 국채 수급 모니터,trump-truth|Trump Truth Social 발언 요약" | split: "," %}
<div id="latest-reports">
{% for item in series %}
{% assign parts = item | split: "|" %}
{% assign key = parts[0] %}
{% assign latest = site.categories[key] | first %}
{% if latest %}
<section data-series="{{ key }}" style="border-top:1px solid #ddd;padding:1em 0;overflow-wrap:anywhere">
<time style="float:right;color:#555" datetime="{{ latest.date | date: '%Y-%m-%d' }}">{{ latest.date | date: '%Y-%m-%d' }}</time>
<strong>{{ parts[1] }}</strong><br>
<a href="{{ latest.url | relative_url }}">{{ latest.title | escape }}</a>
</section>
{% endif %}
{% endfor %}
</div>
