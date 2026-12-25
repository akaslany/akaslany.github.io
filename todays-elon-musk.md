---
layout: page
title: Today's Elon Musk
permalink: /todays-elon-musk/
---

Elon Musk(`@elonmusk`)의 X(Twitter) 일일 발언과 주요 리트윗(RT) 내러티브를 **전일 UTC(한국시간 09:00 ~ 익일 09:00)** 기준으로 정리합니다. 본인 원문·인용·주요 답글과 리트윗을 분리하고, 게시자의 주장은 독립 검증된 사실과 구분해 표시합니다.

{% assign posts = site.categories["todays-elon-musk"] %}
{% if posts and posts.size > 0 %}
## 최근 보고서
{% assign recent_posts = posts | slice: 0, 5 %}
{% for post in recent_posts %}
- {{ post.date | date: "%Y-%m-%d" }} — [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
{% if posts.size > 5 %}

[이전 보고서 전체 보기 → History]({{ "/history/#todays-elon-musk" | relative_url }})
{% endif %}
{% else %}
아직 공개된 보고서가 없습니다.
{% endif %}
