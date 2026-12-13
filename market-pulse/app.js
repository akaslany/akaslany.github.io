/* Market Pulse Static Dashboard (Zero-build Vanilla ES) */

const PILLAR_META = [
  { id: "vol_credit", title: "[1] VOL & CREDIT", weight: "35%", axis: "US" },
  { id: "macro_liquidity", title: "[2] MACRO & LIQUIDITY", weight: "35%", axis: "US" },
  { id: "global_breadth", title: "[3] GLOBAL BREADTH & CYCLICALS", weight: "30%", axis: "US" },
  { id: "kr_stress", title: "[4] KOREA MARKET STRESS", weight: "KR 100%", axis: "KR" },
];

const RISK_OFF_HINTS = {
  higher: "상승할수록 Risk-Off",
  lower: "하락할수록 Risk-Off",
  regime: "역전·급격 스팁/플래트닝 시 Risk-Off",
};

const INVERSE_QUOTES = new Set(["US10Y", "USDKRW", "VIX"]);

const STATE = {
  snapshot: null,
  history: null,
};

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clamp(num, min, max) {
  return Math.min(max, Math.max(min, num));
}

function regimeToneClass(label) {
  if (label === "CALM") return "tone-risk-on";
  if (label === "STRAIN") return "tone-strain";
  if (label === "CRISIS") return "tone-risk-off";
  return "tone-neutral";
}

function impactColorHex(impact) {
  if (impact === "risk-on") return "#10b981";
  if (impact === "risk-off") return "#ef4444";
  if (impact === "strain") return "#f59e0b";
  if (impact === "cyan") return "#06b6d4";
  return "#94a3b8";
}

function scoreColorHex(score) {
  if (score === null || score === undefined || Number.isNaN(Number(score))) return "#64748b";
  const s = Number(score);
  if (s >= 68) return "#10b981";
  if (s >= 50) return "#94a3b8";
  if (s >= 32) return "#f59e0b";
  return "#ef4444";
}

function formatNumber(val, decimals = 2) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return "N/A";
  return Number(val).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatQuoteValue(symbol, val) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return "N/A";
  const n = Number(val);
  if (symbol === "US10Y") return `${n.toFixed(2)}%`;
  if (symbol === "VIX") return n.toFixed(2);
  if (n >= 1000) return n.toLocaleString("en-US", { maximumFractionDigits: 0 });
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatSigned(val, suffix = "", decimals = 1) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return "N/A";
  const n = Number(val);
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(decimals)}${suffix}`;
}

function formatKrwTrillion(won) {
  if (won === null || won === undefined || Number.isNaN(Number(won))) return "N/A";
  return `${(Number(won) / 1e12).toFixed(2)}조`;
}

function formatKrwBillion(won) {
  if (won === null || won === undefined || Number.isNaN(Number(won))) return "N/A";
  return `${Math.round(Number(won) / 1e8).toLocaleString("en-US")}억`;
}

function shortDate(iso) {
  if (!iso) return "--";
  return String(iso).slice(5, 10);
}

function formatKstTimestamp(iso) {
  if (!iso) return "--";
  const m = String(iso).match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}:\d{2})/);
  return m ? `${m[1]} ${m[2]} KST` : String(iso);
}

function renderSparklineSvg(values, colorHex, width = 120, height = 30, fillId = "sp") {
  const nums = (values || []).map(Number).filter((v) => Number.isFinite(v));
  if (nums.length < 2) {
    return `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true"><line x1="2" y1="${height / 2}" x2="${width - 2}" y2="${height / 2}" stroke="#475569" stroke-dasharray="3 3" stroke-width="1.2"/></svg>`;
  }
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const span = max - min || 1;
  const padX = 2;
  const padY = 3;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const coords = nums.map((v, i) => {
    const x = padX + (i / (nums.length - 1)) * innerW;
    const y = padY + (1 - (v - min) / span) * innerH;
    return [Number(x.toFixed(2)), Number(y.toFixed(2))];
  });
  const linePts = coords.map(([x, y]) => `${x},${y}`).join(" ");
  const areaPts = `${coords[0][0]},${height} ${linePts} ${coords[coords.length - 1][0]},${height}`;
  const last = coords[coords.length - 1];

  return `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="${esc(fillId)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${colorHex}" stop-opacity="0.32" />
          <stop offset="100%" stop-color="${colorHex}" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <polygon points="${areaPts}" fill="url(#${esc(fillId)})" />
      <polyline points="${linePts}" fill="none" stroke="${colorHex}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="${last[0]}" cy="${last[1]}" r="2.2" fill="${colorHex}" />
    </svg>
  `;
}

function renderCompositeTrendSvg(daily) {
  const pts = (daily || []).slice(-20).filter((d) => Number.isFinite(Number(d.total_score)));
  const width = 240;
  const height = 58;
  if (pts.length < 2) {
    return `<svg viewBox="0 0 ${width} ${height}" aria-label="20일 Composite 추이"><text x="12" y="34" fill="#64748b" font-size="10">히스토리 데이터 부족</text></svg>`;
  }
  const padX = 4;
  const padY = 4;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const yFor = (val) => padY + (1 - clamp(val, 0, 100) / 100) * innerH;
  const coords = pts.map((d, i) => {
    const x = padX + (i / (pts.length - 1)) * innerW;
    const y = yFor(Number(d.total_score));
    return [Number(x.toFixed(2)), Number(y.toFixed(2))];
  });
  const linePts = coords.map(([x, y]) => `${x},${y}`).join(" ");
  const areaPts = `${coords[0][0]},${height - padY} ${linePts} ${coords[coords.length - 1][0]},${height - padY}`;
  const last = coords[coords.length - 1];
  const lastColor = scoreColorHex(pts[pts.length - 1].total_score);

  return `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="최근 20거래일 Composite 추이">
      <defs>
        <linearGradient id="comp20grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${lastColor}" stop-opacity="0.30" />
          <stop offset="100%" stop-color="${lastColor}" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <line x1="${padX}" y1="${yFor(68).toFixed(1)}" x2="${width - padX}" y2="${yFor(68).toFixed(1)}" stroke="rgba(16,185,129,0.28)" stroke-dasharray="2 2" stroke-width="1" />
      <line x1="${padX}" y1="${yFor(50).toFixed(1)}" x2="${width - padX}" y2="${yFor(50).toFixed(1)}" stroke="rgba(148,163,184,0.25)" stroke-dasharray="2 2" stroke-width="1" />
      <line x1="${padX}" y1="${yFor(32).toFixed(1)}" x2="${width - padX}" y2="${yFor(32).toFixed(1)}" stroke="rgba(239,68,68,0.28)" stroke-dasharray="2 2" stroke-width="1" />
      <polygon points="${areaPts}" fill="url(#comp20grad)" />
      <polyline points="${linePts}" fill="none" stroke="${lastColor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="${last[0]}" cy="${last[1]}" r="2.7" fill="${lastColor}" stroke="#090d16" stroke-width="1" />
    </svg>
  `;
}

function renderHeader(snap) {
  const { as_of: asOf, freshness } = snap;
  document.getElementById("ts-kr").textContent = asOf.kr_trade_date || "--";
  document.getElementById("ts-us").textContent = asOf.us_trade_date || "--";
  document.getElementById("ts-kofia").textContent = asOf.kofia_trade_date || "N/A";

  const badge = document.getElementById("global-freshness-badge");
  const textEl = document.getElementById("global-freshness-text");
  badge.className = "freshness-badge";

  const staleList = freshness.stale_factors || [];
  const missList = freshness.missing_factors || [];
  if (freshness.status === "FAIL_CLOSED") {
    badge.classList.add("status-off");
    textEl.textContent = "FAIL CLOSED";
    badge.title = freshness.degraded_reason || "Core data invalid";
  } else if (freshness.status === "DEGRADED_DATA") {
    badge.classList.add("status-off");
    textEl.textContent = `DEGRADED DATA (${freshness.effective_weight_pct.toFixed(0)}%)`;
    badge.title = freshness.degraded_reason || "";
  } else if (freshness.status === "PARTIAL_STALE") {
    badge.classList.add("status-strain");
    const count = staleList.length + missList.length;
    textEl.textContent = `PARTIAL STALE (${count})`;
    badge.title = `지연: ${staleList.join(", ") || "없음"} | 결측: ${missList.join(", ") || "없음"}`;
  } else if (asOf.kr_market_status === "CLOSED_HOLIDAY") {
    badge.classList.add("status-cyan");
    const hName = asOf.kr_holiday_name || "공휴일";
    textEl.textContent = `FRESH · KR 휴장(${hName})`;
    badge.title = `KRX 정상 휴장일 (${hName}) — 직전 정상 KR 지표 유지`;
  } else if (asOf.kr_market_status === "CLOSED_WEEKEND") {
    badge.classList.add("status-cyan");
    textEl.textContent = "FRESH · KR 휴장(주말)";
    badge.title = "주말 KRX 휴장 — 직전 금요일 마감 기준 유지";
  } else {
    badge.classList.add("status-fresh");
    textEl.textContent = "FRESH";
    badge.title = `Calendar: ${freshness.calendar_source}`;
  }

  const degradedBanner = document.getElementById("degraded-banner");
  const degradedText = document.getElementById("degraded-text");
  if (freshness.status === "DEGRADED_DATA") {
    degradedBanner.hidden = false;
    degradedText.textContent = `Core 유효 가중치 ${freshness.effective_weight_pct.toFixed(1)}% (<75%) · ${freshness.degraded_reason || "가중치 자동 재분배 중"}`;
  } else {
    degradedBanner.hidden = true;
  }

  document.getElementById("footer-meta").textContent =
    `Generated ${asOf.generated_at_kst} · Slot ${asOf.trigger_slot} · Calendar ${freshness.calendar_source}`;
}

function renderMobileSticky(snap) {
  const { regime } = snap;
  const usEl = document.getElementById("msb-us");
  const krEl = document.getElementById("msb-kr");
  const totEl = document.getElementById("msb-total");

  usEl.textContent = `${regime.us.label} (${regime.us.score_today.toFixed(0)})`;
  usEl.className = regimeToneClass(regime.us.label);

  krEl.textContent = `${regime.kr_effective.label} (${regime.kr_effective.score_today.toFixed(0)})`;
  krEl.className = regimeToneClass(regime.kr_effective.label);

  totEl.textContent = `${regime.total.score_today.toFixed(0)} ${regime.total.label}`;
  totEl.className = regimeToneClass(regime.total.label);
}

function renderDualRegime(snap) {
  const { regime, as_of: asOf, core_factors: factors } = snap;
  document.getElementById("ref-weight-val").textContent = regime.total.ref_weight.toFixed(2);

  const shockEl = document.getElementById("fast-track-badge");
  if (regime.fast_track_active) {
    shockEl.hidden = false;
    shockEl.title = (regime.fast_track_reasons || []).join(" / ") || "Circuit Breaker Override Active";
  } else {
    shockEl.hidden = true;
  }

  const usLbl = document.getElementById("us-regime-label");
  usLbl.textContent = regime.us.label;
  usLbl.className = `regime-pill regime-${regime.us.label}`;
  const usToday = document.getElementById("us-score-today");
  usToday.textContent = regime.us.score_today.toFixed(1);
  usToday.className = `subbox-big ${regimeToneClass(regime.us.label)}`;
  document.getElementById("us-score-3d").textContent = `3D ${regime.us.score_3d.toFixed(1)}`;

  const krLbl = document.getElementById("kr-regime-label");
  krLbl.textContent = regime.kr_effective.label;
  krLbl.className = `regime-pill regime-${regime.kr_effective.label}`;
  const krToday = document.getElementById("kr-score-today");
  krToday.textContent = regime.kr_effective.score_today.toFixed(1);
  krToday.className = `subbox-big ${regimeToneClass(regime.kr_effective.label)}`;
  document.getElementById("kr-score-3d").textContent = `3D ${regime.kr_effective.score_3d.toFixed(1)}`;
  document.getElementById("kr-local-mini").textContent = `고유 ${regime.kr_local.score_today.toFixed(1)}`;

  const riskOff = (factors || [])
    .filter((f) => f.state === "risk-off" && f.score_0_100 !== null)
    .sort((a, b) => a.score_0_100 - b.score_0_100)
    .slice(0, 3)
    .map((f) => `${f.name} ${f.score_0_100.toFixed(0)}`);
  const driverText = regime.fast_track_active && regime.fast_track_reasons?.length
    ? `Shock: ${regime.fast_track_reasons[0]}`
    : riskOff.length
      ? `Driver: ${riskOff.join(" · ")}`
      : "Driver: 특이 스트레스 없음";
  document.getElementById("regime-drivers").textContent = driverText;

  const diagEl = document.getElementById("kr-diagnostic-badge");
  const badge = regime.kr_diagnostic_badge;
  diagEl.hidden = true;
  diagEl.className = "diag-badge";
  diagEl.removeAttribute("title");
  if (badge && badge.code !== "NORMAL") {
    diagEl.hidden = false;
    if (badge.code === "CAPITULATION_WATCH") {
      diagEl.classList.add("diag-cyan");
      diagEl.textContent = `◎ ${badge.label}`;
      diagEl.title =
        "과매도·강제청산 클라이맥스 참고 지표이며, 레짐 점수(CRISIS)를 상향하거나 매수 신호를 의미하지 않음";
    } else if (badge.code === "FORCED_UNWIND") {
      diagEl.classList.add("diag-rose");
      diagEl.textContent = `⚠ ${badge.label}`;
      diagEl.title = "반대매매 급증(T-1 13:00 확정) — Core 점수 가중치 0%, Risk-Off 확인 진단";
    } else {
      diagEl.classList.add("diag-amber");
      diagEl.textContent = `▲ ${badge.label}`;
      diagEl.title = "신용/예탁 비율 과열 경계(T-1 13:00 확정) — Core 점수 가중치 0%";
    }
  }

  const holidayEl = document.getElementById("kr-holiday-pill");
  if (asOf.kr_market_status === "CLOSED_HOLIDAY") {
    holidayEl.hidden = false;
    holidayEl.textContent = `KR 휴장 · ${asOf.kr_holiday_name || "공휴일"}`;
  } else {
    holidayEl.hidden = true;
  }
}

function renderQuotes(snap, history) {
  const container = document.getElementById("quotes-strip");
  const kosdaqQuote = history?.inspector?.kosdaq_quote;

  container.innerHTML = (snap.quotes || [])
    .map((q, idx) => {
      const impactClass =
        q.risk_impact === "risk-on"
          ? "tone-risk-on"
          : q.risk_impact === "risk-off"
            ? "tone-risk-off"
            : "tone-neutral";
      const impactColor = impactColorHex(q.risk_impact);
      const impactTag = q.risk_impact === "risk-off" ? "R" : q.risk_impact === "risk-on" ? "G" : "";

      let deltaStr = "--";
      if (q.symbol === "US10Y" && q.change_bp !== null && q.change_bp !== undefined) {
        const arrow = q.change_bp > 0 ? "▲" : q.change_bp < 0 ? "▼" : "";
        deltaStr = `${formatSigned(q.change_bp, "bp", 0)} ${arrow}${impactTag}`;
      } else if (q.change_pct !== null && q.change_pct !== undefined) {
        const arrow = q.change_pct > 0 ? "▲" : q.change_pct < 0 ? "▼" : "";
        deltaStr = `${formatSigned(q.change_pct, "%", 1)} ${arrow}${impactTag}`;
      }

      let lvlTagHtml = "";
      if (q.symbol === "VIX" && q.value !== null && q.value !== undefined) {
        const v = Number(q.value);
        let cls = "badge-risk-on";
        let lbl = "LOW";
        if (v >= 28) {
          cls = "badge-risk-off";
          lbl = "HIGH";
        } else if (v >= 20) {
          cls = "badge-stale";
          lbl = "ELEV";
        } else if (v >= 15) {
          cls = "badge-neutral";
          lbl = "NORM";
        }
        lvlTagHtml = `<span class="quote-lvl-tag ${cls}" title="VIX 절대 레벨 구간">${lbl}</span>`;
      } else if (INVERSE_QUOTES.has(q.symbol)) {
        lvlTagHtml = `<span class="quote-lvl-tag badge-neutral" title="역방향 지표: 상승 시 리스크 확대">↑위험</span>`;
      }

      let subline = "";
      if (q.symbol === "KOSPI" && kosdaqQuote && kosdaqQuote.value !== null && kosdaqQuote.value !== undefined) {
        const kqChg = kosdaqQuote.change_pct !== null ? formatSigned(kosdaqQuote.change_pct, "%", 1) : "--";
        subline = `KQ ${Number(kosdaqQuote.value).toLocaleString("en-US", { maximumFractionDigits: 0 })} (${kqChg})`;
      }

      const sparkHtml = renderSparklineSvg(q.series_20d, impactColor, 120, 30, `qsp-${idx}`);
      return `
        <article class="quote-card" data-symbol="${esc(q.symbol)}">
          <div class="quote-head">
            <span class="quote-sym">${esc(q.label)}</span>
            ${lvlTagHtml}
          </div>
          <div class="quote-val-row">
            <strong class="quote-val">${esc(formatQuoteValue(q.symbol, q.value))}</strong>
            <span class="quote-chg ${impactClass}">${esc(deltaStr)}</span>
          </div>
          <div class="quote-subline">${esc(subline)}</div>
          <div class="quote-spark">${sparkHtml}</div>
          <div class="quote-foot">
            <span>20D</span>
            <span>${esc(shortDate(q.as_of_date))}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderComposite(snap, history) {
  const { regime, freshness, core_factors: factors } = snap;
  const totToday = regime.total.score_today;
  const tot3d = regime.total.score_3d;

  const bigEl = document.getElementById("comp-score-today");
  bigEl.textContent = totToday.toFixed(1);
  bigEl.className = `comp-big ${regimeToneClass(regime.total.label)}`;

  const badgeEl = document.getElementById("comp-regime-badge");
  badgeEl.textContent = regime.total.label;
  badgeEl.className = `regime-pill regime-${regime.total.label}`;

  document.getElementById("comp-score-3d").textContent = `3D Avg ${tot3d.toFixed(1)}`;
  document.getElementById("comp-eff-weight").textContent = `${freshness.effective_weight_pct.toFixed(0)}%`;
  document.getElementById("comp-ref-weight").textContent = regime.total.ref_weight.toFixed(2);

  document.getElementById("gauge-marker-today").style.left = `${clamp(totToday, 1, 99)}%`;
  document.getElementById("gauge-marker-3d").style.left = `${clamp(tot3d, 1, 99)}%`;

  const triUs = document.getElementById("tri-us");
  triUs.textContent = regime.us.score_today.toFixed(1);
  triUs.className = `tri-val ${regimeToneClass(regime.us.label)}`;

  const triKrl = document.getElementById("tri-krl");
  triKrl.textContent = regime.kr_local.score_today.toFixed(1);
  triKrl.className = `tri-val ${regimeToneClass(regime.kr_local.label)}`;

  const triKre = document.getElementById("tri-kre");
  triKre.textContent = regime.kr_effective.score_today.toFixed(1);
  triKre.className = `tri-val ${regimeToneClass(regime.kr_effective.label)}`;

  const onCnt = factors.filter((f) => f.state === "risk-on").length;
  const neutCnt = factors.filter((f) => f.state === "neutral").length;
  const offCnt = factors.filter((f) => f.state === "risk-off").length;
  const missCnt = factors.filter((f) => f.state === "missing").length;

  document.getElementById("cnt-on").textContent = String(onCnt);
  document.getElementById("cnt-neutral").textContent = String(neutCnt);
  document.getElementById("cnt-off").textContent = String(offCnt);
  const missWrap = document.getElementById("cnt-miss-wrap");
  if (missCnt > 0) {
    missWrap.hidden = false;
    document.getElementById("cnt-miss").textContent = String(missCnt);
  } else {
    missWrap.hidden = true;
  }

  const daily = history?.daily || [];
  document.getElementById("comp-20d-chart").innerHTML = renderCompositeTrendSvg(daily);
  const deltaEl = document.getElementById("comp-20d-delta");
  if (daily.length >= 2) {
    const window20 = daily.slice(-20);
    const first = Number(window20[0].total_score);
    const last = Number(window20[window20.length - 1].total_score);
    const diff = last - first;
    deltaEl.textContent = `${formatSigned(diff, "pt", 1)}`;
    deltaEl.className = `trend-delta ${diff > 2 ? "tone-risk-on" : diff < -2 ? "tone-risk-off" : "tone-neutral"}`;
  } else {
    deltaEl.textContent = "--";
  }
}

function renderPillarsMatrix(snap, history) {
  const container = document.getElementById("pillars-matrix");
  const detailsMap = history?.inspector?.factor_details || {};
  const byPillar = {
    vol_credit: [],
    macro_liquidity: [],
    global_breadth: [],
    kr_stress: [],
  };
  for (const f of snap.core_factors || []) {
    if (byPillar[f.pillar]) byPillar[f.pillar].push(f);
  }

  container.innerHTML = PILLAR_META.map((p) => {
    const items = byPillar[p.id] || [];
    const active = items.filter((f) => f.state !== "missing" && f.score_0_100 !== null && f.effective_weight > 0);
    const wSum = active.reduce((acc, f) => acc + f.effective_weight, 0);
    const pAvg = wSum > 0
      ? active.reduce((acc, f) => acc + f.score_0_100 * f.effective_weight, 0) / wSum
      : null;
    const avgClass =
      pAvg === null
        ? "badge-neutral"
        : pAvg >= 62
          ? "badge-risk-on"
          : pAvg <= 38
            ? "badge-risk-off"
            : "badge-neutral";
    const pDates = active.map((f) => f.as_of_date).filter(Boolean).sort();
    const pDate = pDates.length ? shortDate(pDates[pDates.length - 1]) : "--";

    const tilesHtml = items
      .map((f) => {
        const isMissing = f.freshness === "MISSING" || f.state === "missing" || f.score_0_100 === null;
        const isStale = !isMissing && f.freshness === "STALE";
        const clsList = ["factor-tile"];
        if (isStale) clsList.push("is-stale");
        if (isMissing) clsList.push("is-missing");

        let badgeClass = "badge-neutral";
        let badgeText = "—";
        if (isMissing) {
          badgeClass = "badge-missing";
          badgeText = "N/A";
        } else if (isStale) {
          badgeClass = "badge-stale";
          badgeText = `STALE ${f.stale_bdays}d`;
        } else if (f.state === "risk-on") {
          badgeClass = "badge-risk-on";
          badgeText = "on";
        } else if (f.state === "risk-off") {
          badgeClass = "badge-risk-off";
          badgeText = "off";
        }

        const rawDisplay = isMissing ? "N/A (제외됨)" : f.raw_display || formatNumber(f.raw, 2);
        const scoreVal = isMissing ? null : Number(f.score_0_100);
        const scoreStr = scoreVal !== null ? `${scoreVal.toFixed(0)}점` : "--";
        const barColor = scoreColorHex(scoreVal);
        const barWidth = scoreVal !== null ? clamp(scoreVal, 0, 100) : 0;

        const detail = detailsMap[f.id];
        const metaRight = isMissing
          ? "가중치 재분배"
          : detail?.regime_tag
            ? detail.regime_tag
            : detail?.percentile !== null && detail?.percentile !== undefined
              ? `p${Math.round(detail.percentile)}`
              : shortDate(f.as_of_date);
        const metaLeft = isMissing
          ? "결측"
          : `${f.is_fallback ? "FB · " : ""}${shortDate(f.as_of_date)}`;

        const rawColorClass = isMissing
          ? "tone-neutral"
          : f.state === "risk-on"
            ? "tone-risk-on"
            : f.state === "risk-off"
              ? "tone-risk-off"
              : "tone-neutral";

        return `
          <button type="button" class="${clsList.join(" ")}" data-factor-id="${esc(f.id)}">
            <div class="tile-top">
              <span class="tile-name">${esc(f.name)}</span>
              <span class="tile-badge ${badgeClass}">${esc(badgeText)}</span>
            </div>
            <div class="tile-mid">
              <strong class="tile-raw ${rawColorClass}">${esc(rawDisplay)}</strong>
              <span class="tile-score">${esc(scoreStr)}</span>
            </div>
            <div class="tile-bar">
              <div class="tile-bar-fill" style="width:${barWidth}%;background:${barColor};"></div>
            </div>
            <div class="tile-foot">
              <span>${esc(metaLeft)}</span>
              <span>${esc(metaRight)}</span>
            </div>
          </button>
        `;
      })
      .join("");

    return `
      <section class="panel pillar-card" data-pillar="${esc(p.id)}">
        <div class="pillar-head">
          <span class="pillar-title">${esc(p.title)} (${esc(p.weight)})</span>
          <div class="pillar-meta">
            <span>${esc(p.axis)} ${esc(pDate)}</span>
            <span class="pillar-avg-badge ${avgClass}">${pAvg !== null ? pAvg.toFixed(0) : "N/A"}</span>
          </div>
        </div>
        <div class="pillar-tiles">${tilesHtml}</div>
      </section>
    `;
  }).join("");
}

function renderTier2SummaryAndBento(snap, history) {
  const { tier2, as_of: asOf } = snap;
  const pos = tier2.positioning;
  const krx = tier2.kr_flow_leverage.krx_flow;
  const kofia = tier2.kr_flow_leverage.kofia;
  const exp = tier2.kr_export_momentum;
  const cross = tier2.cross_asset;
  const macro = tier2.macro_events_treasury;
  const customsReason = history?.inspector?.customs_status_reason;
  const treasuryLayers = history?.inspector?.treasury_layers || {};
  const fmsDetails = history?.inspector?.fms_details || {};

  // Collapsed 1-line summary chips inside Tier 1
  const chips = [
    `CTA SPX ${pos.cta_spx_pct !== null ? `p${Math.round(pos.cta_spx_pct)}` : "N/A"}`,
    `KOFIA ${kofia.leverage_state}${kofia.forced_liq_pctl_1y !== null ? ` (p${Math.round(kofia.forced_liq_pctl_1y)})` : ""}`,
    `수출 HS8542 ${exp.semi_hs8542_yoy_pct !== null ? formatSigned(exp.semi_hs8542_yoy_pct, "%", 1) : "N/A"}`,
    `BTC ${cross.btc_60d_pct !== null ? formatSigned(cross.btc_60d_pct, "%", 1) : "N/A"} · WTI $${formatNumber(cross.wti_usd, 1)}`,
    macro.events_7d?.length
      ? `D-${macro.events_7d[0].d_day ?? 0} ${macro.events_7d[0].title.slice(0, 18)}`
      : `Macro ${macro.macro_long_regime || "N/A"}`,
  ];
  document.getElementById("tier2-summary-chips").innerHTML = chips
    .map((txt) => `<span class="t2-chip">${esc(txt)}</span>`)
    .join("");

  // Module 1: Positioning
  document.getElementById("t2-positioning").innerHTML = `
    <div class="t2-head">
      <h3 class="t2-title">[1] 포지셔닝 &amp; 센티먼트 (CTA / FMS)</h3>
      <span class="t2-badge">${pos.stale ? "STALE" : "FRESH"} · ${esc(pos.as_of || "--")}</span>
    </div>
    <div class="t2-grid">
      <div class="t2-kv"><span class="t2-k">CTA S&amp;P500 pctl</span><strong class="t2-v">${pos.cta_spx_pct !== null ? `p${Math.round(pos.cta_spx_pct)}` : "N/A"}</strong></div>
      <div class="t2-kv"><span class="t2-k">CTA 미 10년 국채</span><strong class="t2-v">${pos.cta_ust_pct !== null ? `p${Math.round(pos.cta_ust_pct)}` : "N/A"}</strong></div>
      <div class="t2-kv"><span class="t2-k">FMS 현금비중 / 주식</span><strong class="t2-v">${pos.fms_cash_pct !== null ? `${pos.fms_cash_pct.toFixed(1)}%` : "N/A"} / ${pos.fms_equities_net !== null ? `${formatSigned(pos.fms_equities_net, "%", 0)}` : "N/A"}</strong></div>
      <div class="t2-kv"><span class="t2-k">CTA SPX z13 / FMS 채권</span><strong class="t2-v">${pos.cta_spx_z13 !== null ? formatSigned(pos.cta_spx_z13, "σ", 2) : "N/A"} / ${pos.fms_bonds_net !== null ? formatSigned(pos.fms_bonds_net, "%", 0) : "N/A"}</strong></div>
    </div>
    <div class="t2-foot">
      <span>${esc(fmsDetails.edition ? `FMS ${fmsDetails.edition}` : "hotmoney CTA/FMS")}</span>
      <span>${esc(pos.cta_spx_pct !== null && pos.cta_spx_pct <= 20 ? "극단 언와인드 영역" : "중립·추세 추종")}</span>
    </div>
  `;

  // Module 2: KR Flow, Credit & Forced Liquidation
  const kofiaBadgeCls =
    kofia.leverage_state === "FORCED_UNWIND"
      ? "diag-rose"
      : kofia.leverage_state === "CAPITULATION_WATCH"
        ? "diag-cyan"
        : kofia.leverage_state === "LEVERAGE_OVERHEAT"
          ? "diag-amber"
          : "";
  document.getElementById("t2-kr-leverage").innerHTML = `
    <div class="t2-head">
      <h3 class="t2-title">[2] 한국 수급·신용·반대매매</h3>
      <span class="t2-badge ${kofiaBadgeCls}">${esc(kofia.leverage_state)} · T-1 ${esc(kofia.bas_dt || "--")}</span>
    </div>
    <div class="t2-grid">
      <div class="t2-kv"><span class="t2-k">외인 5D / 기관 5D / 연기금</span><strong class="t2-v">${krx.foreign_5d_krw_b !== null ? `${Math.round(krx.foreign_5d_krw_b).toLocaleString("en-US")}B` : "N/A"} / ${krx.inst_5d_krw_b !== null ? `${Math.round(krx.inst_5d_krw_b).toLocaleString("en-US")}B` : "N/A"}</strong></div>
      <div class="t2-kv"><span class="t2-k">KOSDAQ &gt;MA60 / 외인 20D</span><strong class="t2-v">${krx.kosdaq_ma60_pct !== null ? `${krx.kosdaq_ma60_pct.toFixed(1)}%` : "N/A"} / ${krx.foreign_20d_krw_b !== null ? `${Math.round(krx.foreign_20d_krw_b).toLocaleString("en-US")}B` : "N/A"}</strong></div>
      <div class="t2-kv"><span class="t2-k">신용/예탁 (${formatKrwTrillion(kofia.credit_total_krw)}/${formatKrwTrillion(kofia.deposit_krw)})</span><strong class="t2-v">${kofia.credit_to_deposit_pct !== null ? `${kofia.credit_to_deposit_pct.toFixed(2)}%` : "N/A"} (${kofia.credit_to_deposit_pctl_2y !== null ? `p${Math.round(kofia.credit_to_deposit_pctl_2y)}` : "--"})</strong></div>
      <div class="t2-kv"><span class="t2-k">반대매매 금액 · 비중 (1Y)</span><strong class="t2-v">${formatKrwBillion(kofia.forced_liq_krw)} · ${kofia.forced_liq_ratio_pct !== null ? `${kofia.forced_liq_ratio_pct.toFixed(2)}%` : "N/A"} (${kofia.forced_liq_pctl_1y !== null ? `p${Math.round(kofia.forced_liq_pctl_1y)}` : "--"})</strong></div>
    </div>
    <div class="t2-foot">
      <button type="button" id="open-kofia-inspector" class="t2-action-btn">KOFIA 60D 인스펙터</button>
      <a href="/lending-credit/" class="t2-link">/lending-credit/ 상세 ↗</a>
    </div>
  `;

  // Module 3: KR Real Economy / Customs Export Momentum
  const expUnavailable = exp.momentum_state === "UNAVAILABLE";
  document.getElementById("t2-kr-export").innerHTML = `
    <div class="t2-head">
      <h3 class="t2-title">[3] 한국 실물·수출 모멘텀 (HS 8542)</h3>
      <span class="t2-badge">M-1 확정 (15일 PIT) · ${esc(exp.ref_month || "N/A")}</span>
    </div>
    ${
      expUnavailable
        ? `<div class="t2-grid">
             <div class="t2-kv"><span class="t2-k">총수출 YoY / 3M</span><strong class="t2-v tone-neutral">N/A</strong></div>
             <div class="t2-kv"><span class="t2-k">반도체(8542) 금액/중량 YoY</span><strong class="t2-v tone-neutral">N/A</strong></div>
           </div>
           <div class="t2-reason-note">${esc(customsReason || "관세청 15100475/15102108 데이터 미수신 (Graceful Skip · Core 점수 무영향)")}</div>`
        : `<div class="t2-grid">
             <div class="t2-kv"><span class="t2-k">총수출 YoY / 3M YoY</span><strong class="t2-v">${formatSigned(exp.total_export_yoy_pct, "%", 1)} / ${formatSigned(exp.total_export_3m_yoy_pct, "%", 1)}</strong></div>
             <div class="t2-kv"><span class="t2-k">HS 8542 금액 / 중량 YoY</span><strong class="t2-v">${formatSigned(exp.semi_hs8542_yoy_pct, "%", 1)} / ${formatSigned(exp.semi_hs8542_weight_yoy_pct, "%", 1)}</strong></div>
             <div class="t2-kv"><span class="t2-k">반도체 수출 비중</span><strong class="t2-v">${exp.semi_share_pct !== null ? `${exp.semi_share_pct.toFixed(1)}%` : "N/A"}</strong></div>
             <div class="t2-kv"><span class="t2-k">모멘텀 / SOX-SPX 정합</span><strong class="t2-v">${esc(exp.momentum_state)} · ${esc(exp.sox_spx_alignment)}</strong></div>
           </div>`
    }
    <div class="t2-foot">
      <button type="button" id="open-customs-inspector" class="t2-action-btn">관세청 수출 인스펙터</button>
      <span>상태: ${esc(exp.momentum_state)}</span>
    </div>
  `;

  // Module 4: Cross-Asset & Commodities
  document.getElementById("t2-cross-asset").innerHTML = `
    <div class="t2-head">
      <h3 class="t2-title">[4] 크로스애셋 &amp; 원자재 보조</h3>
      <span class="t2-badge">as-of ${esc(cross.as_of || asOf.us_trade_date)}</span>
    </div>
    <div class="t2-grid">
      <div class="t2-kv"><span class="t2-k">BTC 60D 수익률</span><strong class="t2-v">${formatSigned(cross.btc_60d_pct, "%", 1)}</strong></div>
      <div class="t2-kv"><span class="t2-k">EEM (신흥국) 20D</span><strong class="t2-v">${formatSigned(cross.eem_20d_pct, "%", 1)}</strong></div>
      <div class="t2-kv"><span class="t2-k">원자재(DBC) 20D 모멘텀</span><strong class="t2-v">${formatSigned(cross.commodity_mom_pct, "%", 1)}</strong></div>
      <div class="t2-kv"><span class="t2-k">WTI 원유 / 금 (USD)</span><strong class="t2-v">$${formatNumber(cross.wti_usd, 1)} / $${formatNumber(cross.gold_usd, 0)}</strong></div>
    </div>
    <div class="t2-foot">
      <span>Core 다중공선성 격리 보조 지표</span>
      <a href="/radar/" class="t2-link">/radar/ 섹터 로테이션 ↗</a>
    </div>
  `;

  // Module 5: Macro Events & Treasury Demand
  const eventsHtml = (macro.events_7d || []).length
    ? macro.events_7d
        .slice(0, 5)
        .map(
          (ev) => `
            <div class="event-item">
              <span class="d-day-pill">D-${ev.d_day ?? 0}</span>
              <span>${esc(ev.title)}</span>
            </div>
          `
        )
        .join("")
    : `<div class="t2-reason-note">향후 7일 등록된 주요 일정 없음</div>`;

  const layerSummary = Object.entries(treasuryLayers)
    .slice(0, 4)
    .map(([k, v]) => `${k.split(" ")[0]}:${v.rating || "--"}`)
    .join(" · ");

  document.getElementById("t2-macro-events").innerHTML = `
    <div class="t2-head">
      <h3 class="t2-title">[5] 매크로 이벤트 &amp; 국채 수급</h3>
      <span class="t2-badge">${esc(macro.macro_long_regime || "MACRO")}</span>
    </div>
    <div class="event-list">${eventsHtml}</div>
    <div class="t2-grid">
      <div class="t2-kv"><span class="t2-k">GDPNow 추정치</span><strong class="t2-v">${macro.gdpnow_pct !== null ? `${macro.gdpnow_pct.toFixed(1)}%` : "N/A"}</strong></div>
      <div class="t2-kv"><span class="t2-k">미 국채 수급 4계층</span><strong class="t2-v">${esc(layerSummary || "중립")}</strong></div>
    </div>
    <div class="t2-foot">
      <a href="/macro-terminal/" class="t2-link">/macro-terminal/ ↗</a>
      <a href="/treasury-demand/" class="t2-link">/treasury-demand/ ↗</a>
      <a href="/market-calendar/" class="t2-link">주간 일정 ↗</a>
    </div>
  `;

  document.getElementById("open-kofia-inspector")?.addEventListener("click", () => openKofiaDrawer());
  document.getElementById("open-customs-inspector")?.addEventListener("click", () => openCustomsDrawer());
}

function openDrawer({ kicker, title, html }) {
  const drawer = document.getElementById("inspector-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  document.getElementById("drawer-kicker").textContent = kicker;
  document.getElementById("drawer-title").textContent = title;
  document.getElementById("drawer-body").innerHTML = html;
  backdrop.hidden = false;
  drawer.hidden = false;
}

function closeDrawer() {
  document.getElementById("inspector-drawer").hidden = true;
  document.getElementById("drawer-backdrop").hidden = true;
}

function openFactorDrawer(factorId) {
  const snap = STATE.snapshot;
  const hist = STATE.history;
  const f = (snap?.core_factors || []).find((item) => item.id === factorId);
  if (!f) return;
  const detail = hist?.inspector?.factor_details?.[factorId] || {};
  const spark = detail.sparkline_60d || [];
  const dates = detail.sparkline_dates_60d || [];
  const chartColor = scoreColorHex(f.score_0_100);

  const html = `
    <div class="drawer-block">
      <h3>① 산출식 · 원천 · 방향성</h3>
      <div class="drawer-formula">${esc(detail.formula || f.source || "N/A")}</div>
      <div>${esc(detail.description || f.name)}</div>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>Primary / Used</span><strong>${esc(f.source || detail.primary_source || "--")}</strong></div>
        <div class="drawer-stat"><span>Risk-Off 방향</span><strong>${esc(RISK_OFF_HINTS[detail.risk_off_direction] || "--")}</strong></div>
      </div>
    </div>

    <div class="drawer-block">
      <h3>② 원값 vs 정규화 점수 (0~100)</h3>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>원값 (Raw)</span><strong>${esc(f.raw_display || formatNumber(f.raw, 3))}</strong></div>
        <div class="drawer-stat"><span>정규화 점수</span><strong style="color:${chartColor};">${f.score_0_100 !== null ? `${f.score_0_100.toFixed(1)} / 100` : "N/A (제외됨)"}</strong></div>
        <div class="drawer-stat"><span>상태 / Freshness</span><strong>${esc(f.state)} · ${esc(f.freshness)} (${f.stale_bdays}d)</strong></div>
        <div class="drawer-stat"><span>가중치 (기본 → 유효)</span><strong>${(f.base_weight * 100).toFixed(2)}% → ${(f.effective_weight * 100).toFixed(2)}%</strong></div>
      </div>
    </div>

    <div class="drawer-block">
      <h3>③ 1~3년 분포 위치</h3>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>롤링 백분위</span><strong>${detail.percentile !== null && detail.percentile !== undefined ? `p${Number(detail.percentile).toFixed(1)}` : "N/A"}</strong></div>
        <div class="drawer-stat"><span>Z-Score / 태그</span><strong>${detail.z_score !== null && detail.z_score !== undefined ? formatSigned(detail.z_score, "σ", 2) : "--"}${detail.regime_tag ? ` · ${esc(detail.regime_tag)}` : ""}</strong></div>
      </div>
    </div>

    <div class="drawer-block">
      <h3>④ 최근 60일 점수 추이 (${esc(dates[0] || "--")} ~ ${esc(dates[dates.length - 1] || "--")})</h3>
      <div class="drawer-chart">${renderSparklineSvg(spark, chartColor, 360, 110, `drw-${factorId}`)}</div>
    </div>

    <div class="drawer-block">
      <h3>⑤ 기준일 및 마지막 갱신</h3>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>지표 기준일 (as-of)</span><strong>${esc(f.as_of_date || "--")}</strong></div>
        <div class="drawer-stat"><span>스냅샷 갱신 (KST)</span><strong>${esc(formatKstTimestamp(snap.as_of.generated_at_kst))}</strong></div>
      </div>
    </div>
  `;

  openDrawer({
    kicker: `CORE FACTOR INSPECTOR · ${f.pillar.toUpperCase()}`,
    title: `${f.name} (${f.id})`,
    html,
  });
}

function openKofiaDrawer() {
  const snap = STATE.snapshot;
  const hist = STATE.history;
  const kofia = snap?.tier2?.kr_flow_leverage?.kofia;
  if (!kofia) return;
  const rows = hist?.inspector?.kofia_history_60d || [];
  const flSeries = rows.map((r) => r.forced_liq_b).filter((v) => v !== null && v !== undefined);
  const c2dSeries = rows.map((r) => r.credit_to_deposit_pct).filter((v) => v !== null && v !== undefined);

  const html = `
    <div class="drawer-block">
      <h3>① 원천 · PIT 시차 규칙 (Tier 2 비가중)</h3>
      <div class="drawer-formula">data.go.kr KOFIA 15094809 (krx_lending_credit.duckdb RO 1차 + API 2차)</div>
      <div>T-1 영업일 확정치가 익영업일 13:00 KST에 가용되며 Core 16 점수 가중치는 0%입니다.</div>
    </div>

    <div class="drawer-block">
      <h3>② 신용·예탁·반대매매 상세</h3>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>전체 신용융자 (코스피/코스닥)</span><strong>${formatKrwTrillion(kofia.credit_total_krw)} (${formatKrwTrillion(kofia.credit_kospi_krw)} / ${formatKrwTrillion(kofia.credit_kosdaq_krw)})</strong></div>
        <div class="drawer-stat"><span>고객예탁금 / 신용 20D 증감</span><strong>${formatKrwTrillion(kofia.deposit_krw)} / ${formatSigned(kofia.credit_20d_chg_pct, "%", 2)}</strong></div>
        <div class="drawer-stat"><span>신용/예탁 비율 (2Y 백분위)</span><strong>${kofia.credit_to_deposit_pct !== null ? `${kofia.credit_to_deposit_pct.toFixed(2)}%` : "N/A"} (p${kofia.credit_to_deposit_pctl_2y ?? "--"})</strong></div>
        <div class="drawer-stat"><span>반대매매 금액 · 비중 (1Y)</span><strong>${formatKrwBillion(kofia.forced_liq_krw)} · ${kofia.forced_liq_ratio_pct ?? "--"}% (p${kofia.forced_liq_pctl_1y ?? "--"})</strong></div>
      </div>
    </div>

    <div class="drawer-block">
      <h3>③ 최근 60일 반대매매 규모 추이 (십억원)</h3>
      <div class="drawer-chart">${renderSparklineSvg(flSeries, "#ef4444", 360, 100, "drw-kofia-fl")}</div>
      <h3>신용/예탁 비율 추이 (%)</h3>
      <div class="drawer-chart">${renderSparklineSvg(c2dSeries, "#f59e0b", 360, 90, "drw-kofia-c2d")}</div>
    </div>

    <div class="drawer-block">
      <h3>④ 이중 상태 머신 &amp; 기준일</h3>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>현재 판정</span><strong>${esc(kofia.leverage_state)}</strong></div>
        <div class="drawer-stat"><span>KOFIA T-1 기준일</span><strong>${esc(kofia.bas_dt || "--")}</strong></div>
      </div>
    </div>
  `;

  openDrawer({
    kicker: "TIER 2 INSPECTOR · KOFIA 15094809",
    title: "한국 신용·예탁금·반대매매 상세",
    html,
  });
}

function openCustomsDrawer() {
  const snap = STATE.snapshot;
  const hist = STATE.history;
  const exp = snap?.tier2?.kr_export_momentum;
  if (!exp) return;
  const rows = hist?.inspector?.customs_history_24m || [];
  const semiVals = rows.map((r) => (r.semi_exp_dlr ? r.semi_exp_dlr / 1e8 : null)).filter((v) => v !== null);
  const reason = hist?.inspector?.customs_status_reason;

  const html = `
    <div class="drawer-block">
      <h3>① 산출식 · 원천 · 발표 지연</h3>
      <div class="drawer-formula">data.go.kr 관세청 15100475 (HS 8542) + 15102108 (총수출)</div>
      <div>매월 15일경 전월(M-1) 확정치 반영 (PIT: 익월 15일 이후 첫 KRX 영업일). Tier 1 SOX/SPX와 실물 대조용입니다.</div>
    </div>

    <div class="drawer-block">
      <h3>② 수출 모멘텀 &amp; 정합성</h3>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>총수출 YoY / 3M YoY</span><strong>${formatSigned(exp.total_export_yoy_pct, "%", 1)} / ${formatSigned(exp.total_export_3m_yoy_pct, "%", 1)}</strong></div>
        <div class="drawer-stat"><span>반도체(HS 8542) 금액 / 중량 YoY</span><strong>${formatSigned(exp.semi_hs8542_yoy_pct, "%", 1)} / ${formatSigned(exp.semi_hs8542_weight_yoy_pct, "%", 1)}</strong></div>
        <div class="drawer-stat"><span>모멘텀 상태</span><strong>${esc(exp.momentum_state)}</strong></div>
        <div class="drawer-stat"><span>SOX/SPX 정합</span><strong>${esc(exp.sox_spx_alignment)}</strong></div>
      </div>
      ${reason ? `<div class="t2-reason-note">${esc(reason)}</div>` : ""}
    </div>

    <div class="drawer-block">
      <h3>③ 최근 24개월 반도체 수출 추이 (억 달러)</h3>
      <div class="drawer-chart">${renderSparklineSvg(semiVals, "#06b6d4", 360, 100, "drw-customs")}</div>
    </div>

    <div class="drawer-block">
      <h3>④ 기준월 및 갱신 시각</h3>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>확정 기준월</span><strong>${esc(exp.ref_month || "N/A")}</strong></div>
        <div class="drawer-stat"><span>PIT 가용일</span><strong>${esc(exp.release_date || "--")}</strong></div>
      </div>
    </div>
  `;

  openDrawer({
    kicker: "TIER 2 INSPECTOR · 관세청 HS 8542",
    title: "한국 실물·반도체 수출 모멘텀",
    html,
  });
}

function wireInteractions() {
  const toggleBtn = document.getElementById("tier2-toggle");
  const bentoEl = document.getElementById("tier2-bento");
  const ctaEl = document.getElementById("tier2-toggle-cta");

  toggleBtn.addEventListener("click", () => {
    const nextOpen = bentoEl.hidden;
    bentoEl.hidden = !nextOpen;
    toggleBtn.setAttribute("aria-expanded", String(nextOpen));
    ctaEl.textContent = nextOpen ? "접기 ▴" : "펼치기 ▾";
  });

  document.getElementById("pillars-matrix").addEventListener("click", (evt) => {
    const btn = evt.target.closest(".factor-tile[data-factor-id]");
    if (btn) openFactorDrawer(btn.dataset.factorId);
  });

  document.getElementById("drawer-close").addEventListener("click", closeDrawer);
  document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (evt) => {
    if (evt.key === "Escape" && !document.getElementById("inspector-drawer").hidden) {
      closeDrawer();
    }
  });
}

async function init() {
  wireInteractions();
  try {
    const [snapRes, histRes] = await Promise.all([
      fetch("./data/latest.json", { cache: "no-store" }),
      fetch("./data/history_90d.json", { cache: "no-store" }).catch(() => null),
    ]);
    if (!snapRes.ok) {
      throw new Error(`HTTP ${snapRes.status} loading latest.json`);
    }
    const snap = await snapRes.json();
    const hist = histRes && histRes.ok ? await histRes.json() : { daily: [], inspector: {} };

    STATE.snapshot = snap;
    STATE.history = hist;

    renderHeader(snap);
    renderMobileSticky(snap);
    renderDualRegime(snap);
    renderQuotes(snap, hist);
    renderComposite(snap, hist);
    renderPillarsMatrix(snap, hist);
    renderTier2SummaryAndBento(snap, hist);
    document.body.dataset.ready = "true";
  } catch (err) {
    console.error("Market Pulse init error:", err);
    const badge = document.getElementById("global-freshness-badge");
    badge.className = "freshness-badge status-off";
    document.getElementById("global-freshness-text").textContent = "LOAD ERROR";
    document.body.dataset.ready = "error";
  }
}

init();
