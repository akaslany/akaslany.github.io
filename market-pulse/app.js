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

const NYFED_RMP_SOURCE_URL =
  "https://www.newyorkfed.org/markets/domestic-market-operations/monetary-policy-implementation/treasury-securities/treasury-securities-operational-details";
const NYFED_LINK_RE = /^https:\/\/(?:www|markets)\.newyorkfed\.org\//i;
const VALID_RMP_SIGNALS = new Set([
  "PIVOT_RESUME",
  "EXPAND",
  "HOLD_ACTIVE",
  "TAPER",
  "PAUSE",
  "HOLD_ZERO",
  "UNAVAILABLE",
]);
const VALID_RMP_TONES = new Set(["on", "cyan", "strain", "neutral"]);

const STATE = {
  snapshot: null,
  history: null,
  lastFocusedEl: null,
};

function isFiniteNum(value) {
  return value !== null && value !== undefined && value !== "" && Number.isFinite(Number(value));
}

function numOrNull(value) {
  return isFiniteNum(value) ? Number(value) : null;
}

function normalizeSnapshot(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const asOfSrc = src.as_of && typeof src.as_of === "object" ? src.as_of : {};
  const freshSrc = src.freshness && typeof src.freshness === "object" ? src.freshness : {};
  const regSrc = src.regime && typeof src.regime === "object" ? src.regime : {};
  const normSub = (sub, fbLabel = "NEUTRAL") =>
    sub && typeof sub === "object"
      ? {
          score_today: numOrNull(sub.score_today),
          score_3d: numOrNull(sub.score_3d),
          label: sub.label || fbLabel,
          ref_weight: numOrNull(sub.ref_weight),
        }
      : null;

  const t2Src = src.tier2 && typeof src.tier2 === "object" ? src.tier2 : {};
  const posSrc = t2Src.positioning && typeof t2Src.positioning === "object" ? t2Src.positioning : {};
  const krflSrc = t2Src.kr_flow_leverage && typeof t2Src.kr_flow_leverage === "object" ? t2Src.kr_flow_leverage : {};
  const krxSrc = krflSrc.krx_flow && typeof krflSrc.krx_flow === "object" ? krflSrc.krx_flow : {};
  const kofiaSrc = krflSrc.kofia && typeof krflSrc.kofia === "object" ? krflSrc.kofia : {};
  const expSrc = t2Src.kr_export_momentum && typeof t2Src.kr_export_momentum === "object" ? t2Src.kr_export_momentum : {};
  const crossSrc = t2Src.cross_asset && typeof t2Src.cross_asset === "object" ? t2Src.cross_asset : {};
  const macroSrc = t2Src.macro_events_treasury && typeof t2Src.macro_events_treasury === "object" ? t2Src.macro_events_treasury : {};
  const rmpSrc = t2Src.fed_rmp && typeof t2Src.fed_rmp === "object" ? t2Src.fed_rmp : null;

  return {
    schema_version: src.schema_version || "1.0",
    build_id: src.build_id || null,
    as_of: {
      generated_at_kst: asOfSrc.generated_at_kst || null,
      trigger_slot: asOfSrc.trigger_slot || "manual",
      us_trade_date: asOfSrc.us_trade_date || null,
      kr_trade_date: asOfSrc.kr_trade_date || null,
      kofia_trade_date: asOfSrc.kofia_trade_date || null,
      kofia_available_at_kst: asOfSrc.kofia_available_at_kst || null,
      customs_ref_month: asOfSrc.customs_ref_month || null,
      kr_market_status: asOfSrc.kr_market_status || "OPEN",
      kr_holiday_name: asOfSrc.kr_holiday_name || null,
      us_updated_at_kst: asOfSrc.us_updated_at_kst || null,
      kr_updated_at_kst: asOfSrc.kr_updated_at_kst || null,
      next_expected_refresh_at_kst: asOfSrc.next_expected_refresh_at_kst || null,
      pipeline_status: asOfSrc.pipeline_status || "OK",
      preflight_warnings: Array.isArray(asOfSrc.preflight_warnings) ? asOfSrc.preflight_warnings : [],
    },
    freshness: {
      status: freshSrc.status || "FRESH",
      effective_weight_pct: numOrNull(freshSrc.effective_weight_pct) ?? 0,
      stale_factors: Array.isArray(freshSrc.stale_factors) ? freshSrc.stale_factors : [],
      missing_factors: Array.isArray(freshSrc.missing_factors) ? freshSrc.missing_factors : [],
      calendar_source: freshSrc.calendar_source || "unknown",
      degraded_reason: freshSrc.degraded_reason || null,
    },
    regime: {
      us: normSub(regSrc.us),
      kr_local: normSub(regSrc.kr_local),
      kr_effective: normSub(regSrc.kr_effective) || { score_today: null, score_3d: null, label: "STRAIN" },
      total: normSub(regSrc.total) || { score_today: null, score_3d: null, label: "STRAIN", ref_weight: null },
      scoring_scope: regSrc.scoring_scope || "FULL_US_KR",
      effective_us_share: numOrNull(regSrc.effective_us_share) ?? 0.65,
      effective_kr_share: numOrNull(regSrc.effective_kr_share) ?? 0.35,
      fast_track_active: Boolean(regSrc.fast_track_active),
      fast_track_reasons: Array.isArray(regSrc.fast_track_reasons) ? regSrc.fast_track_reasons : [],
      kr_diagnostic_badge: regSrc.kr_diagnostic_badge || null,
    },
    quotes: Array.isArray(src.quotes)
      ? src.quotes.map((q) => ({
          symbol: q?.symbol || "--",
          label: q?.label || q?.symbol || "--",
          value: numOrNull(q?.value),
          change_pct: numOrNull(q?.change_pct),
          change_bp: numOrNull(q?.change_bp),
          as_of_date: q?.as_of_date || null,
          risk_impact: q?.risk_impact || "unknown",
          series_20d: Array.isArray(q?.series_20d) ? q.series_20d : [],
        }))
      : [],
    core_factors: Array.isArray(src.core_factors)
      ? src.core_factors.map((f) => ({
          id: f?.id || "",
          name: f?.name || f?.id || "--",
          pillar: f?.pillar || "vol_credit",
          raw: numOrNull(f?.raw),
          raw_display: f?.raw_display || null,
          score_0_100: numOrNull(f?.score_0_100),
          state: f?.state || "missing",
          freshness: f?.freshness || "MISSING",
          stale_bdays: numOrNull(f?.stale_bdays) ?? 0,
          base_weight: numOrNull(f?.base_weight) ?? 0,
          effective_weight: numOrNull(f?.effective_weight) ?? 0,
          coverage_weight: numOrNull(f?.coverage_weight),
          as_of_date: f?.as_of_date || null,
          source: f?.source || "",
          is_fallback: Boolean(f?.is_fallback),
        }))
      : [],
    tier2: {
      positioning: {
        cta_spx_pct: numOrNull(posSrc.cta_spx_pct),
        cta_ust_pct: numOrNull(posSrc.cta_ust_pct),
        cta_spx_z13: numOrNull(posSrc.cta_spx_z13),
        fms_cash_pct: numOrNull(posSrc.fms_cash_pct),
        fms_equities_net: numOrNull(posSrc.fms_equities_net),
        fms_bonds_net: numOrNull(posSrc.fms_bonds_net),
        as_of: posSrc.as_of || null,
        stale: Boolean(posSrc.stale),
        cta_stale: posSrc.cta_stale ?? null,
        fms_stale: posSrc.fms_stale ?? null,
        cta_as_of: posSrc.cta_as_of || null,
        fms_as_of: posSrc.fms_as_of || null,
        cta_spx_pct_is_estimated: Boolean(posSrc.cta_spx_pct_is_estimated),
        cta_spx_pct_method: posSrc.cta_spx_pct_method || null,
        unavailable_reason: posSrc.unavailable_reason || null,
      },
      kr_flow_leverage: {
        krx_flow: {
          foreign_5d_krw_b: numOrNull(krxSrc.foreign_5d_krw_b),
          foreign_20d_krw_b: numOrNull(krxSrc.foreign_20d_krw_b),
          inst_5d_krw_b: numOrNull(krxSrc.inst_5d_krw_b),
          inst_20d_krw_b: numOrNull(krxSrc.inst_20d_krw_b),
          pension_5d_krw_b: numOrNull(krxSrc.pension_5d_krw_b),
          pension_20d_krw_b: numOrNull(krxSrc.pension_20d_krw_b),
          kosdaq_ma60_pct: numOrNull(krxSrc.kosdaq_ma60_pct),
          as_of: krxSrc.as_of || null,
        },
        kofia: {
          bas_dt: kofiaSrc.bas_dt || null,
          credit_total_krw: numOrNull(kofiaSrc.credit_total_krw),
          credit_kospi_krw: numOrNull(kofiaSrc.credit_kospi_krw),
          credit_kosdaq_krw: numOrNull(kofiaSrc.credit_kosdaq_krw),
          deposit_krw: numOrNull(kofiaSrc.deposit_krw),
          credit_to_deposit_pct: numOrNull(kofiaSrc.credit_to_deposit_pct),
          credit_to_deposit_pctl_2y: numOrNull(kofiaSrc.credit_to_deposit_pctl_2y),
          credit_20d_chg_pct: numOrNull(kofiaSrc.credit_20d_chg_pct),
          credit_kospi_20d_chg_pct: numOrNull(kofiaSrc.credit_kospi_20d_chg_pct),
          credit_kosdaq_20d_chg_pct: numOrNull(kofiaSrc.credit_kosdaq_20d_chg_pct),
          deposit_20d_chg_pct: numOrNull(kofiaSrc.deposit_20d_chg_pct),
          rp_balance_krw: numOrNull(kofiaSrc.rp_balance_krw),
          unsettled_krw: numOrNull(kofiaSrc.unsettled_krw),
          unsettled_20d_chg_pct: numOrNull(kofiaSrc.unsettled_20d_chg_pct),
          forced_liq_krw: numOrNull(kofiaSrc.forced_liq_krw),
          forced_liq_ratio_pct: numOrNull(kofiaSrc.forced_liq_ratio_pct),
          forced_liq_pctl_1y: numOrNull(kofiaSrc.forced_liq_pctl_1y),
          leverage_state: kofiaSrc.leverage_state || "UNAVAILABLE",
          contrarian_capitulation_flag: Boolean(kofiaSrc.contrarian_capitulation_flag),
          stale: Boolean(kofiaSrc.stale),
          expected_bas_dt: kofiaSrc.expected_bas_dt || null,
          lag_bdays: numOrNull(kofiaSrc.lag_bdays),
          sample_count: numOrNull(kofiaSrc.sample_count),
          insufficient_reason: kofiaSrc.insufficient_reason || null,
          source: kofiaSrc.source || null,
        },
      },
      kr_export_momentum: {
        ref_month: expSrc.ref_month || null,
        release_date: expSrc.release_date || null,
        total_export_yoy_pct: numOrNull(expSrc.total_export_yoy_pct),
        total_export_3m_yoy_pct: numOrNull(expSrc.total_export_3m_yoy_pct),
        semi_hs8542_yoy_pct: numOrNull(expSrc.semi_hs8542_yoy_pct),
        semi_hs8542_3m_yoy_pct: numOrNull(expSrc.semi_hs8542_3m_yoy_pct),
        semi_hs8542_weight_yoy_pct: numOrNull(expSrc.semi_hs8542_weight_yoy_pct),
        semi_share_pct: numOrNull(expSrc.semi_share_pct),
        momentum_state: expSrc.momentum_state || "UNAVAILABLE",
        sox_spx_alignment: expSrc.sox_spx_alignment || "UNAVAILABLE",
        stale: Boolean(expSrc.stale),
      },
      cross_asset: {
        btc_60d_pct: numOrNull(crossSrc.btc_60d_pct),
        eem_20d_pct: numOrNull(crossSrc.eem_20d_pct),
        commodity_mom_pct: numOrNull(crossSrc.commodity_mom_pct),
        wti_usd: numOrNull(crossSrc.wti_usd),
        gold_usd: numOrNull(crossSrc.gold_usd),
        as_of: crossSrc.as_of || null,
      },
      macro_events_treasury: {
        events_7d: Array.isArray(macroSrc.events_7d) ? macroSrc.events_7d : [],
        gdpnow_pct: numOrNull(macroSrc.gdpnow_pct),
        treasury_demand: macroSrc.treasury_demand || null,
        macro_long_regime: macroSrc.macro_long_regime || null,
      },
      fed_rmp: {
        available: Boolean(rmpSrc),
        current_period_label: rmpSrc?.current_period_label ? String(rmpSrc.current_period_label) : null,
        current_period_start: rmpSrc?.current_period_start || null,
        current_period_end: rmpSrc?.current_period_end || null,
        current_rmp_bn: numOrNull(rmpSrc?.current_rmp_bn),
        prev_rmp_bn: numOrNull(rmpSrc?.prev_rmp_bn),
        delta_bn: numOrNull(rmpSrc?.delta_bn),
        current_reinvest_bn: numOrNull(rmpSrc?.current_reinvest_bn),
        trailing_12m_rmp_bn: numOrNull(rmpSrc?.trailing_12m_rmp_bn),
        trailing_12m_period_count: numOrNull(rmpSrc?.trailing_12m_period_count) ?? 0,
        trailing_12m_range: rmpSrc?.trailing_12m_range ? String(rmpSrc.trailing_12m_range) : null,
        rolling_12p_incl_current_bn: numOrNull(rmpSrc?.rolling_12p_incl_current_bn),
        consecutive_zero_months: numOrNull(rmpSrc?.consecutive_zero_months) ?? 0,
        zero_streak_active: Boolean(rmpSrc?.zero_streak_active),
        direction_signal: VALID_RMP_SIGNALS.has(rmpSrc?.direction_signal) ? rmpSrc.direction_signal : "UNAVAILABLE",
        direction_label_ko: rmpSrc?.direction_label_ko ? String(rmpSrc.direction_label_ko) : "데이터 미수신",
        status_tone: VALID_RMP_TONES.has(rmpSrc?.status_tone) ? rmpSrc.status_tone : "neutral",
        pivot_note_ko: rmpSrc?.pivot_note_ko ? String(rmpSrc.pivot_note_ko) : null,
        recent_periods: Array.isArray(rmpSrc?.recent_periods)
          ? rmpSrc.recent_periods
              .filter((p) => p && typeof p === "object" && isFiniteNum(p.rmp_bn))
              .map((p) => ({
                period_label: String(p.period_label || "--"),
                period_start: p.period_start || null,
                period_end: p.period_end || null,
                rmp_bn: Number(p.rmp_bn),
                reinvest_bn: numOrNull(p.reinvest_bn),
                category: String(p.category || "rmp_zero"),
              }))
          : [],
        as_of: rmpSrc?.as_of || null,
        fetched_at_kst: rmpSrc?.fetched_at_kst || null,
        stale: Boolean(rmpSrc?.stale),
        unavailable_reason: rmpSrc?.unavailable_reason ? String(rmpSrc.unavailable_reason) : null,
        source: rmpSrc?.source ? String(rmpSrc.source) : "nyfed_treasury_ops",
      },
    },
  };
}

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
  if (!isFiniteNum(score)) return "#64748b";
  const s = Number(score);
  if (s >= 68) return "#10b981";
  if (s >= 50) return "#94a3b8";
  if (s >= 32) return "#f59e0b";
  return "#ef4444";
}

function factorStateColorHex(state, score = null) {
  if (state === "risk-on") return "#10b981";
  if (state === "neutral") return "#94a3b8";
  if (state === "risk-off") return "#ef4444";
  if (state === "missing") return "#64748b";
  if (!isFiniteNum(score)) return "#64748b";
  const s = Number(score);
  if (s >= 62) return "#10b981";
  if (s <= 38) return "#ef4444";
  return "#94a3b8";
}

function formatNumber(val, decimals = 2) {
  if (!isFiniteNum(val)) return "N/A";
  return Number(val).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatQuoteValue(symbol, val) {
  if (!isFiniteNum(val)) return "N/A";
  const n = Number(val);
  if (symbol === "US10Y") return `${n.toFixed(2)}%`;
  if (symbol === "VIX") return n.toFixed(2);
  if (n >= 1000) return n.toLocaleString("en-US", { maximumFractionDigits: 0 });
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatSigned(val, suffix = "", decimals = 1) {
  if (!isFiniteNum(val)) return "N/A";
  const n = Number(val);
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(decimals)}${suffix}`;
}

function formatKrwTrillion(won) {
  if (!isFiniteNum(won)) return "N/A";
  return `${(Number(won) / 1e12).toFixed(2)}조`;
}

function formatKrwBillion(won) {
  if (!isFiniteNum(won)) return "N/A";
  return `${Math.round(Number(won) / 1e8).toLocaleString("en-US")}억`;
}

function formatFlowB(val) {
  if (!isFiniteNum(val)) return "N/A";
  const n = Math.round(Number(val));
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toLocaleString("en-US")}B`;
}

function sanitizeNyFedUrl(rawUrl) {
  if (typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  return NYFED_LINK_RE.test(trimmed) ? trimmed : null;
}

function formatUsdBn(val, { signed = false } = {}) {
  if (!isFiniteNum(val)) return "N/A";
  const n = Number(val);
  const abs = Math.abs(n);
  if (abs < 1e-6) return "$0";
  const prefix = signed ? (n > 0 ? "+" : "-") : (n < 0 ? "-" : "");
  if (Math.abs(abs - Math.round(abs)) < 1e-6) {
    return `${prefix}$${Math.round(abs)}B`;
  }
  const formatted = abs.toFixed(2).replace(/\.?0+$/, "");
  return `${prefix}$${formatted}B`;
}

function rmpToneClass(tone) {
  if (tone === "cyan") return "tone-cyan";
  if (tone === "on") return "tone-risk-on";
  if (tone === "strain") return "tone-strain";
  return "tone-neutral";
}

function getKstDateIso(nowMs = Date.now()) {
  const kst = new Date(nowMs + 9 * 3600_000);
  const y = kst.getUTCFullYear();
  const m = String(kst.getUTCMonth() + 1).padStart(2, "0");
  const d = String(kst.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function recomputeKstMacroEvents(events, nowMs = Date.now(), windowDays = 7) {
  const todayIso = getKstDateIso(nowMs);
  const [ty, tm, td] = todayIso.split("-").map(Number);
  const todayUtc = Date.UTC(ty, tm - 1, td);
  const out = [];
  for (const ev of events || []) {
    if (!ev || typeof ev !== "object") continue;
    const evDate = ev.event_date ? String(ev.event_date).slice(0, 10) : null;
    let dDay = numOrNull(ev.d_day);
    if (evDate && /^\d{4}-\d{2}-\d{2}$/.test(evDate)) {
      const [ey, em, ed] = evDate.split("-").map(Number);
      const evUtc = Date.UTC(ey, em - 1, ed);
      dDay = Math.round((evUtc - todayUtc) / 86_400_000);
    }
    if (dDay === null || dDay < 0 || dDay > windowDays) continue;
    out.push({ ...ev, d_day: dDay });
  }
  out.sort((a, b) => a.d_day - b.d_day || String(a.title || "").localeCompare(String(b.title || "")));
  return out;
}

function formatDDay(dDay) {
  if (!isFiniteNum(dDay)) return "D-?";
  const n = Math.round(Number(dDay));
  return n === 0 ? "D-Day" : `D-${n}`;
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

function renderFedRmpBarChartSvg(rmp, { width = 260, height = 124, compact = true } = {}) {
  const periods = Array.isArray(rmp?.recent_periods) ? rmp.recent_periods : [];
  if (!periods.length) {
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="NY Fed 월간 RMP 매입 계획 데이터 없음"><title>NY Fed 월간 RMP 매입 계획 데이터 없음</title><text x="14" y="${Math.round(height / 2)}" fill="#94a3b8" font-size="10.5">월간 RMP 계획 데이터 없음</text></svg>`;
  }

  const firstLbl = periods[0].period_label || "--";
  const lastLbl = periods[periods.length - 1].period_label || "--";
  const curAmtStr = formatUsdBn(periods[periods.length - 1].rmp_bn);
  const ariaLabel = `NY Fed 월간 RMP 매입 계획 ${firstLbl}~${lastLbl} 추이: 최근 ${lastLbl} ${curAmtStr} ${rmp?.direction_label_ko || ""}`.trim();

  const padL = 28;
  const padR = 8;
  const padT = 18;
  const padB = 18;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const baseY = padT + plotH;

  const vals = periods.map((p) => Math.max(0, Number(p.rmp_bn) || 0));
  const maxBar = Math.max(...vals, 0);
  const yMax = Math.max(10, maxBar) * 1.18;
  const yFor = (val) => baseY - (clamp(val, 0, yMax) / yMax) * plotH;

  const topTickVal = maxBar > 0 ? Math.round(maxBar) : 10;
  const midTickVal = maxBar > 0 ? Math.round(maxBar / 2) : 5;
  const topY = yFor(topTickVal);
  const midY = yFor(midTickVal);

  const n = periods.length;
  const slotW = plotW / n;
  const barW = Math.max(4, Math.min(20, slotW * 0.62));

  // Detect contiguous zero-amount runs for highlight bands
  const zeroRuns = [];
  let runStart = null;
  for (let i = 0; i < n; i += 1) {
    if (vals[i] <= 1e-6) {
      if (runStart === null) runStart = i;
    } else if (runStart !== null) {
      zeroRuns.push({ start: runStart, end: i - 1 });
      runStart = null;
    }
  }
  if (runStart !== null) {
    zeroRuns.push({ start: runStart, end: n - 1 });
  }

  const bandsSvg = zeroRuns
    .filter((run) => {
      const runLen = run.end - run.start + 1;
      return runLen >= 2 || (runLen === 1 && run.end === n - 1 && rmp?.direction_signal === "PAUSE");
    })
    .map((run) => {
      const runLen = run.end - run.start + 1;
      const x1 = padL + run.start * slotW + 1;
      const x2 = padL + (run.end + 1) * slotW - 1;
      const bandW = Math.max(8, x2 - x1);
      const cx = x1 + bandW / 2;
      const labelTxt = `${runLen}개월 중단`;
      return `
        <rect x="${x1.toFixed(1)}" y="${(padT + 1).toFixed(1)}" width="${bandW.toFixed(1)}" height="${(plotH - 1).toFixed(1)}" rx="3" fill="rgba(245, 158, 11, 0.08)" stroke="rgba(245, 158, 11, 0.38)" stroke-dasharray="3 2" stroke-width="1" />
        <text x="${cx.toFixed(1)}" y="${(padT + 11).toFixed(1)}" fill="#fde68a" font-size="${compact ? "9" : "9.5"}" font-weight="700" text-anchor="middle">${esc(labelTxt)}</text>
      `;
    })
    .join("");

  let lastFill = "#22d3ee";
  let lastStroke = "#a5f3fc";
  let lastLabelFill = "#a5f3fc";
  if (rmp?.direction_signal === "EXPAND" || rmp?.direction_signal === "HOLD_ACTIVE") {
    lastFill = "#10b981";
    lastStroke = "#a7f3d0";
    lastLabelFill = "#a7f3d0";
  } else if (rmp?.direction_signal === "TAPER") {
    lastFill = "#f59e0b";
    lastStroke = "#fde68a";
    lastLabelFill = "#fde68a";
  }

  const barsSvg = periods
    .map((p, idx) => {
      const val = vals[idx];
      const cx = padL + (idx + 0.5) * slotW;
      const bx = cx - barW / 2;
      const isLast = idx === n - 1;

      if (val > 1e-6) {
        const by = yFor(val);
        const bh = Math.max(2, baseY - by);
        const fill = isLast ? lastFill : "rgba(56, 189, 248, 0.42)";
        const stroke = isLast ? lastStroke : "rgba(56, 189, 248, 0.65)";
        const strokeW = isLast ? "1.2" : "1";
        const valLabel = isLast
          ? `<text x="${cx.toFixed(1)}" y="${Math.max(padT - 3, by - 4).toFixed(1)}" fill="${lastLabelFill}" font-size="${compact ? "9.5" : "10"}" font-weight="700" text-anchor="middle">${esc(formatUsdBn(val))}</text>`
          : "";
        return `
          <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />
          ${valLabel}
        `;
      }

      const zeroStroke = isLast ? "#fde68a" : "rgba(245, 158, 11, 0.72)";
      const zeroLabel = isLast
        ? `<text x="${cx.toFixed(1)}" y="${(baseY - 6).toFixed(1)}" fill="#fde68a" font-size="${compact ? "9.5" : "10"}" font-weight="700" text-anchor="middle">$0</text>`
        : "";
      return `
        <line x1="${bx.toFixed(1)}" y1="${(baseY - 1).toFixed(1)}" x2="${(bx + barW).toFixed(1)}" y2="${(baseY - 1).toFixed(1)}" stroke="${zeroStroke}" stroke-width="2" stroke-dasharray="2 1" />
        ${zeroLabel}
      `;
    })
    .join("");

  // Non-overlapping X-axis tick selection
  const tickSet = new Set([0, n - 1]);
  if (compact) {
    if (n >= 5) {
      const midIdx = Math.floor((n - 1) * 0.34);
      if (midIdx >= 2 && midIdx <= n - 3) tickSet.add(midIdx);
    }
    const mainZeroRun = zeroRuns.find((run) => run.end - run.start + 1 >= 2);
    if (mainZeroRun && mainZeroRun.start >= 2 && mainZeroRun.start <= n - 3) {
      const tooClose = Array.from(tickSet).some((t) => Math.abs(t - mainZeroRun.start) < 2);
      if (!tooClose) tickSet.add(mainZeroRun.start);
    }
  } else {
    for (let i = 0; i < n; i += 2) {
      if (n - 1 - i >= 2) tickSet.add(i);
    }
    for (const run of zeroRuns) {
      if (run.end - run.start + 1 >= 2 && run.start > 0 && n - 1 - run.start >= 2) {
        tickSet.add(run.start);
      }
    }
  }

  const xLabelsSvg = Array.from(tickSet)
    .sort((a, b) => a - b)
    .map((idx) => {
      const cx = padL + (idx + 0.5) * slotW;
      const isLast = idx === n - 1;
      const anchor = idx === 0 && n > 6 ? "start" : isLast && n > 6 ? "end" : "middle";
      const tx = anchor === "start" ? padL : anchor === "end" ? width - padR : cx;
      return `<text x="${tx.toFixed(1)}" y="${(height - 4).toFixed(1)}" fill="${isLast ? "#f1f5f9" : "#94a3b8"}" font-size="${compact ? "8.5" : "9"}" font-weight="${isLast ? "700" : "500"}" text-anchor="${anchor}">${esc(periods[idx].period_label)}</text>`;
    })
    .join("");

  const midLineAndText =
    midTickVal > 0 && midTickVal < topTickVal && Math.abs(topY - midY) >= 12
      ? `<line x1="${padL}" y1="${midY.toFixed(1)}" x2="${width - padR}" y2="${midY.toFixed(1)}" stroke="rgba(148,163,184,0.16)" stroke-dasharray="2 2" stroke-width="1" />
         <text x="${padL - 4}" y="${(midY + 3).toFixed(1)}" fill="#94a3b8" font-size="8.5" text-anchor="end">$${midTickVal}B</text>`
      : "";

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(ariaLabel)}">
      <title>${esc(ariaLabel)}</title>
      <line x1="${padL}" y1="${topY.toFixed(1)}" x2="${width - padR}" y2="${topY.toFixed(1)}" stroke="rgba(148,163,184,0.16)" stroke-dasharray="2 2" stroke-width="1" />
      <text x="${padL - 4}" y="${(topY + 3).toFixed(1)}" fill="#94a3b8" font-size="8.5" text-anchor="end">$${topTickVal}B</text>
      ${midLineAndText}
      <line x1="${padL}" y1="${baseY.toFixed(1)}" x2="${width - padR}" y2="${baseY.toFixed(1)}" stroke="rgba(148,163,184,0.30)" stroke-width="1" />
      <text x="${padL - 4}" y="${(baseY + 2).toFixed(1)}" fill="#94a3b8" font-size="8.5" text-anchor="end">$0</text>
      ${bandsSvg}
      ${barsSvg}
      ${xLabelsSvg}
    </svg>
  `;
}

function evaluateClientFreshness(snap, nowMs = Date.now()) {
  const asOf = snap?.as_of || {};
  const nextIso = asOf.next_expected_refresh_at_kst;
  const genIso = asOf.generated_at_kst;
  const nextMs = nextIso ? Date.parse(nextIso) : NaN;
  const genMs = genIso ? Date.parse(genIso) : NaN;
  const graceMs = 4 * 3600_000;
  if (Number.isFinite(nextMs)) {
    if (nowMs > nextMs + graceMs) {
      const lagHours = Math.max(1, Math.round((nowMs - nextMs) / 3600_000));
      return {
        expired: true,
        lagHours,
        reason: `예상 Core 갱신(${formatKstTimestamp(nextIso)}) +${lagHours}h 경과 — 갱신 중단 의심`,
      };
    }
    return { expired: false, lagHours: 0, reason: null };
  }
  if (Number.isFinite(genMs) && nowMs - genMs > 72 * 3600_000) {
    const lagHours = Math.round((nowMs - genMs) / 3600_000);
    return {
      expired: true,
      lagHours,
      reason: `스냅샷 생성(${formatKstTimestamp(genIso)}) 이후 ${lagHours}h 경과 — 데이터 만료`,
    };
  }
  return { expired: false, lagHours: 0, reason: null };
}

function selectMatchingHistory(snap, hist) {
  const empty = { daily: [], inspector: {}, mismatch: true };
  if (!hist || typeof hist !== "object") return empty;
  if (snap?.build_id && hist.build_id && snap.build_id !== hist.build_id) {
    return empty;
  }
  if (snap?.as_of?.generated_at_kst && hist.generated_at_kst && snap.as_of.generated_at_kst !== hist.generated_at_kst) {
    return empty;
  }
  return {
    daily: Array.isArray(hist.daily) ? hist.daily : [],
    inspector: hist.inspector && typeof hist.inspector === "object" ? hist.inspector : {},
    mismatch: false,
  };
}

function renderHeader(snap) {
  const { as_of: asOf, freshness } = snap;
  document.getElementById("ts-kr").textContent = asOf.kr_trade_date || "--";
  document.getElementById("ts-us").textContent = asOf.us_trade_date || "--";
  document.getElementById("ts-kofia").textContent = asOf.kofia_trade_date || "N/A";

  const badge = document.getElementById("global-freshness-badge");
  const textEl = document.getElementById("global-freshness-text");
  badge.className = "freshness-badge";

  const expiry = evaluateClientFreshness(snap);
  const staleList = freshness.stale_factors || [];
  const missList = freshness.missing_factors || [];
  if (expiry.expired) {
    badge.classList.add("status-off");
    textEl.textContent = `EXPIRED (+${expiry.lagHours}h)`;
    badge.title = expiry.reason || "Core data expired";
  } else if (freshness.status === "FAIL_CLOSED") {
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
  if (expiry.expired) {
    degradedBanner.hidden = false;
    degradedText.textContent = `갱신 만료 경고: ${expiry.reason}`;
  } else if (freshness.status === "DEGRADED_DATA") {
    degradedBanner.hidden = false;
    degradedText.textContent = `Core 유효 가중치 ${freshness.effective_weight_pct.toFixed(1)}% (<75%) · ${freshness.degraded_reason || "가중치 자동 재분배 중"}`;
  } else {
    degradedBanner.hidden = true;
  }

  const usUpd = asOf.us_updated_at_kst ? ` · US갱신 ${formatKstTimestamp(asOf.us_updated_at_kst)}` : "";
  const krUpd = asOf.kr_updated_at_kst ? ` · KR갱신 ${formatKstTimestamp(asOf.kr_updated_at_kst)}` : "";
  document.getElementById("footer-meta").textContent =
    `Generated ${asOf.generated_at_kst} · Slot ${asOf.trigger_slot}${usUpd}${krUpd} · Calendar ${freshness.calendar_source}`;
}

function renderMobileSticky(snap) {
  const { regime } = snap;
  const usEl = document.getElementById("msb-us");
  const krEl = document.getElementById("msb-kr");
  const totEl = document.getElementById("msb-total");

  if (regime.us && isFiniteNum(regime.us.score_today)) {
    usEl.textContent = `${regime.us.label} (${regime.us.score_today.toFixed(0)})`;
    usEl.className = regimeToneClass(regime.us.label);
  } else {
    usEl.textContent = "N/A";
    usEl.className = "tone-neutral";
  }

  krEl.textContent = isFiniteNum(regime.kr_effective?.score_today)
    ? `${regime.kr_effective.label} (${regime.kr_effective.score_today.toFixed(0)})`
    : `${regime.kr_effective?.label || "--"} (N/A)`;
  krEl.className = regimeToneClass(regime.kr_effective?.label);

  totEl.textContent = isFiniteNum(regime.total?.score_today)
    ? `${regime.total.score_today.toFixed(0)} ${regime.total.label}`
    : `N/A ${regime.total?.label || "--"}`;
  totEl.className = regimeToneClass(regime.total?.label);
}

function renderDualRegime(snap) {
  const { regime, as_of: asOf, core_factors: factors } = snap;
  document.getElementById("ref-weight-val").textContent = isFiniteNum(regime.total?.ref_weight) ? regime.total.ref_weight.toFixed(2) : "--";

  const shockEl = document.getElementById("fast-track-badge");
  if (regime.fast_track_active) {
    shockEl.hidden = false;
    shockEl.title = (regime.fast_track_reasons || []).join(" / ") || "Circuit Breaker Override Active";
  } else {
    shockEl.hidden = true;
  }

  const usLbl = document.getElementById("us-regime-label");
  const usToday = document.getElementById("us-score-today");
  if (regime.us && isFiniteNum(regime.us.score_today)) {
    usLbl.textContent = regime.us.label;
    usLbl.className = `regime-pill regime-${regime.us.label}`;
    usToday.textContent = regime.us.score_today.toFixed(1);
    usToday.className = `subbox-big ${regimeToneClass(regime.us.label)}`;
    document.getElementById("us-score-3d").textContent = isFiniteNum(regime.us.score_3d) ? `3D ${regime.us.score_3d.toFixed(1)}` : "3D N/A";
  } else {
    usLbl.textContent = "N/A";
    usLbl.className = "regime-pill";
    usToday.textContent = "N/A";
    usToday.className = "subbox-big tone-neutral";
    document.getElementById("us-score-3d").textContent = "3D N/A";
  }

  const krLbl = document.getElementById("kr-regime-label");
  krLbl.textContent = regime.kr_effective.label;
  krLbl.className = `regime-pill regime-${regime.kr_effective.label}`;
  const krToday = document.getElementById("kr-score-today");
  krToday.textContent = isFiniteNum(regime.kr_effective?.score_today) ? regime.kr_effective.score_today.toFixed(1) : "N/A";
  krToday.className = `subbox-big ${regimeToneClass(regime.kr_effective.label)}`;
  document.getElementById("kr-score-3d").textContent = isFiniteNum(regime.kr_effective?.score_3d) ? `3D ${regime.kr_effective.score_3d.toFixed(1)}` : "3D N/A";
  document.getElementById("kr-local-mini").textContent = regime.kr_local && isFiniteNum(regime.kr_local.score_today)
    ? `고유 ${regime.kr_local.score_today.toFixed(1)}`
    : "고유 N/A (US 대체)";

  const riskOff = (factors || [])
    .filter((f) => f.state === "risk-off" && isFiniteNum(f.score_0_100))
    .sort((a, b) => a.score_0_100 - b.score_0_100)
    .slice(0, 3)
    .map((f) => `${f.name} ${Number(f.score_0_100).toFixed(0)}`);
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
  const totToday = isFiniteNum(regime.total?.score_today) ? regime.total.score_today : 0;
  const tot3d = isFiniteNum(regime.total?.score_3d) ? regime.total.score_3d : 0;

  const bigEl = document.getElementById("comp-score-today");
  bigEl.textContent = isFiniteNum(regime.total?.score_today) ? regime.total.score_today.toFixed(1) : "N/A";
  bigEl.className = `comp-big ${regimeToneClass(regime.total.label)}`;

  const badgeEl = document.getElementById("comp-regime-badge");
  badgeEl.textContent = regime.total.label;
  badgeEl.className = `regime-pill regime-${regime.total.label}`;

  document.getElementById("comp-score-3d").textContent = isFiniteNum(regime.total?.score_3d) ? `3D Avg ${tot3d.toFixed(1)}` : "3D Avg --";
  document.getElementById("comp-eff-weight").textContent = `${(freshness.effective_weight_pct ?? 0).toFixed(0)}%`;
  document.getElementById("comp-ref-weight").textContent = isFiniteNum(regime.total?.ref_weight) ? regime.total.ref_weight.toFixed(2) : "--";

  document.getElementById("gauge-marker-today").style.left = `${clamp(totToday, 1, 99)}%`;
  document.getElementById("gauge-marker-3d").style.left = `${clamp(tot3d, 1, 99)}%`;

  const triUsLbl = document.getElementById("tri-us-lbl");
  const triKrlLbl = document.getElementById("tri-krl-lbl");
  const effUsPct = Math.round((regime.effective_us_share ?? 0.65) * 100);
  const effKrPct = Math.round((regime.effective_kr_share ?? 0.35) * 100);
  if (triUsLbl) triUsLbl.textContent = `US (${effUsPct}%)`;
  if (triKrlLbl) triKrlLbl.textContent = regime.kr_local ? `KR 고유 (${effKrPct}%)` : "KR 고유 (결측)";

  const triUs = document.getElementById("tri-us");
  if (regime.us && isFiniteNum(regime.us.score_today)) {
    triUs.textContent = regime.us.score_today.toFixed(1);
    triUs.className = `tri-val ${regimeToneClass(regime.us.label)}`;
  } else {
    triUs.textContent = "N/A";
    triUs.className = "tri-val tone-neutral";
  }

  const triKrl = document.getElementById("tri-krl");
  if (regime.kr_local && isFiniteNum(regime.kr_local.score_today)) {
    triKrl.textContent = regime.kr_local.score_today.toFixed(1);
    triKrl.className = `tri-val ${regimeToneClass(regime.kr_local.label)}`;
  } else {
    triKrl.textContent = "N/A";
    triKrl.className = "tri-val tone-neutral";
  }

  const triKre = document.getElementById("tri-kre");
  triKre.textContent = isFiniteNum(regime.kr_effective?.score_today) ? regime.kr_effective.score_today.toFixed(1) : "N/A";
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

        const fullRawDisplay = isMissing ? "N/A (제외됨)" : f.raw_display || formatNumber(f.raw, 2);
        const detail = detailsMap[f.id];
        let rawDisplay = fullRawDisplay;
        if (!isMissing && detail?.regime_tag && fullRawDisplay.endsWith(` (${detail.regime_tag})`)) {
          rawDisplay = fullRawDisplay.slice(0, -(` (${detail.regime_tag})`).length);
        }
        const scoreVal = isMissing || !isFiniteNum(f.score_0_100) ? null : Number(f.score_0_100);
        const scoreStr = scoreVal !== null ? `${scoreVal.toFixed(0)}점` : "--";
        const barColor = factorStateColorHex(f.state, scoreVal);
        const barWidth = scoreVal !== null ? clamp(scoreVal, 0, 100) : 0;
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
              <strong class="tile-raw ${rawColorClass}" title="${esc(fullRawDisplay)}">${esc(rawDisplay)}</strong>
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
  const rmp = tier2.fed_rmp;
  const customsReason = history?.inspector?.customs_status_reason;
  const rmpError = history?.inspector?.tier2_errors?.fed_rmp;
  const treasuryLayers = history?.inspector?.treasury_layers || {};
  const fmsDetails = history?.inspector?.fms_details || {};

  const liveEvents = recomputeKstMacroEvents(macro.events_7d || []);

  // Build 6th Tier 2 summary chip for NY Fed RMP (compact <= 16 chars to preserve Tier 1 single row)
  const rmpSig = rmp?.direction_signal || "UNAVAILABLE";
  let rmpChipText = "RMP N/A";
  let rmpChipCls = "";
  if (rmpSig === "PIVOT_RESUME") {
    rmpChipText = `RMP ${formatUsdBn(rmp.current_rmp_bn)} · 재개`;
    rmpChipCls = "t2-chip-cyan";
  } else if (rmpSig === "EXPAND") {
    rmpChipText = `RMP ${formatUsdBn(rmp.current_rmp_bn)} · 확대`;
    rmpChipCls = "t2-chip-on";
  } else if (rmpSig === "HOLD_ACTIVE") {
    rmpChipText = `RMP ${formatUsdBn(rmp.current_rmp_bn)} · 유지`;
    rmpChipCls = "t2-chip-on";
  } else if (rmpSig === "TAPER") {
    rmpChipText = `RMP ${formatUsdBn(rmp.current_rmp_bn)} · 축소`;
    rmpChipCls = "t2-chip-amber";
  } else if (rmpSig === "PAUSE") {
    rmpChipText = "RMP $0 · 중단전환";
    rmpChipCls = "t2-chip-amber";
  } else if (rmpSig === "HOLD_ZERO") {
    rmpChipText = rmp.consecutive_zero_months > 0 ? `RMP $0 · ${rmp.consecutive_zero_months}M중단` : "RMP $0 · 중단";
  }
  if (rmp?.stale && rmpSig !== "UNAVAILABLE") {
    rmpChipCls = "t2-chip-amber";
  }

  // Collapsed 1-line summary chips inside Tier 1
  const chips = [
    { text: `CTA SPX ${isFiniteNum(pos.cta_spx_pct) ? `p${Math.round(pos.cta_spx_pct)}` : "N/A"}`, cls: "" },
    {
      text: `KOFIA ${kofia.leverage_state}${isFiniteNum(kofia.forced_liq_pctl_1y) ? ` (p${Math.round(kofia.forced_liq_pctl_1y)})` : ""}`,
      cls: "",
    },
    { text: `수출 HS8542 ${isFiniteNum(exp.semi_hs8542_yoy_pct) ? formatSigned(exp.semi_hs8542_yoy_pct, "%", 1) : "N/A"}`, cls: "" },
    { text: `BTC ${isFiniteNum(cross.btc_60d_pct) ? formatSigned(cross.btc_60d_pct, "%", 1) : "N/A"} · WTI $${formatNumber(cross.wti_usd, 1)}`, cls: "" },
    {
      text: liveEvents.length
        ? `${formatDDay(liveEvents[0].d_day)} ${String(liveEvents[0].title || "").slice(0, 18)}`
        : `Macro ${macro.macro_long_regime || "N/A"}`,
      cls: "",
    },
    { text: rmpChipText, cls: rmpChipCls },
  ];
  document.getElementById("tier2-summary-chips").innerHTML = chips
    .map((item) => `<span class="t2-chip${item.cls ? ` ${item.cls}` : ""}">${esc(item.text)}</span>`)
    .join("");

  // Module 1: Positioning
  document.getElementById("t2-positioning").innerHTML = `
    <div class="t2-head">
      <h3 class="t2-title">[1] 포지셔닝 &amp; 센티먼트 (CTA / FMS)</h3>
      <span class="t2-badge">${pos.stale ? "STALE" : "FRESH"} · ${esc(pos.as_of || "--")}</span>
    </div>
    <div class="t2-grid">
      <div class="t2-kv"><span class="t2-k">CTA S&amp;P500 pctl</span><strong class="t2-v">${isFiniteNum(pos.cta_spx_pct) ? `p${Math.round(pos.cta_spx_pct)}` : "N/A"}</strong></div>
      <div class="t2-kv"><span class="t2-k">CTA 미 10년 국채</span><strong class="t2-v">${isFiniteNum(pos.cta_ust_pct) ? `p${Math.round(pos.cta_ust_pct)}` : "N/A"}</strong></div>
      <div class="t2-kv"><span class="t2-k">FMS 현금비중 / 주식</span><strong class="t2-v">${isFiniteNum(pos.fms_cash_pct) ? `${pos.fms_cash_pct.toFixed(1)}%` : "N/A"} / ${isFiniteNum(pos.fms_equities_net) ? `${formatSigned(pos.fms_equities_net, "%", 0)}` : "N/A"}</strong></div>
      <div class="t2-kv"><span class="t2-k">CTA SPX z13 / FMS 채권</span><strong class="t2-v">${isFiniteNum(pos.cta_spx_z13) ? formatSigned(pos.cta_spx_z13, "σ", 2) : "N/A"} / ${isFiniteNum(pos.fms_bonds_net) ? formatSigned(pos.fms_bonds_net, "%", 0) : "N/A"}</strong></div>
    </div>
    <div class="t2-foot">
      <span>${esc(fmsDetails.edition ? `FMS ${fmsDetails.edition}` : "hotmoney CTA/FMS")}</span>
      <span>${esc(isFiniteNum(pos.cta_spx_pct) && pos.cta_spx_pct <= 20 ? "극단 언와인드 영역" : "중립·추세 추종")}</span>
    </div>
  `;

  // Module 2: KR Flow, Credit & Forced Liquidation
  const kofiaBadgeCls =
    kofia.leverage_state === "FORCED_UNWIND"
      ? "diag-rose"
      : kofia.leverage_state === "CAPITULATION_WATCH"
        ? "diag-cyan"
        : kofia.leverage_state === "LEVERAGE_OVERHEAT" || kofia.leverage_state === "STALE"
          ? "diag-amber"
          : "";
  const kofiaLagText = kofia.lag_bdays && kofia.lag_bdays > 0 ? `지연 +${kofia.lag_bdays}B` : "T-1";
  document.getElementById("t2-kr-leverage").innerHTML = `
    <div class="t2-head">
      <h3 class="t2-title">[2] 한국 수급·신용·반대매매</h3>
      <span class="t2-badge ${kofiaBadgeCls}">${esc(kofia.leverage_state)} · ${kofiaLagText} ${esc(kofia.bas_dt || "--")}</span>
    </div>
    <div class="t2-grid">
      <div class="t2-kv"><span class="t2-k">외인 5D / 기관 5D / 연기금 5D</span><strong class="t2-v">${formatFlowB(krx.foreign_5d_krw_b)} / ${formatFlowB(krx.inst_5d_krw_b)} / ${formatFlowB(krx.pension_5d_krw_b)}</strong></div>
      <div class="t2-kv"><span class="t2-k">KOSDAQ &gt;MA60 / 외인·기관 20D</span><strong class="t2-v">${isFiniteNum(krx.kosdaq_ma60_pct) ? `${krx.kosdaq_ma60_pct.toFixed(1)}%` : "N/A"} / ${formatFlowB(krx.foreign_20d_krw_b)} · ${formatFlowB(krx.inst_20d_krw_b)}</strong></div>
      <div class="t2-kv"><span class="t2-k">신용/예탁 (${formatKrwTrillion(kofia.credit_total_krw)}/${formatKrwTrillion(kofia.deposit_krw)})</span><strong class="t2-v">${isFiniteNum(kofia.credit_to_deposit_pct) ? `${kofia.credit_to_deposit_pct.toFixed(2)}%` : "N/A"} (${isFiniteNum(kofia.credit_to_deposit_pctl_2y) ? `p${Math.round(kofia.credit_to_deposit_pctl_2y)}` : "--"})</strong></div>
      <div class="t2-kv"><span class="t2-k">미수금 / 반대매매 · 비중 (1Y)</span><strong class="t2-v">${formatKrwBillion(kofia.unsettled_krw)} / ${formatKrwBillion(kofia.forced_liq_krw)} · ${isFiniteNum(kofia.forced_liq_ratio_pct) ? `${kofia.forced_liq_ratio_pct.toFixed(2)}%` : "N/A"} (${isFiniteNum(kofia.forced_liq_pctl_1y) ? `p${Math.round(kofia.forced_liq_pctl_1y)}` : "--"})</strong></div>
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
  const renderEventRow = (ev) => `
    <div class="event-item">
      <span class="d-day-pill">${esc(formatDDay(ev.d_day))}</span>
      <span>${esc(ev.title)}</span>
    </div>
  `;
  const primaryEvents = liveEvents.slice(0, 5);
  const extraEvents = liveEvents.slice(5);
  const eventsHtml = liveEvents.length
    ? `${primaryEvents.map(renderEventRow).join("")}${
        extraEvents.length
          ? `<div id="macro-events-extra" class="event-list" hidden>${extraEvents.map(renderEventRow).join("")}</div>
             <button type="button" id="toggle-macro-events" class="t2-action-btn" aria-expanded="false">+${extraEvents.length}건 더보기 (총 ${liveEvents.length}건)</button>`
          : ""
      }`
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
      <div class="t2-kv"><span class="t2-k">GDPNow 추정치</span><strong class="t2-v">${isFiniteNum(macro.gdpnow_pct) ? `${macro.gdpnow_pct.toFixed(1)}%` : "N/A"}</strong></div>
      <div class="t2-kv"><span class="t2-k">미 국채 수급 4계층</span><strong class="t2-v">${esc(layerSummary || macro.treasury_demand || "N/A")}</strong></div>
    </div>
    <div class="t2-foot">
      <a href="/macro-terminal/" class="t2-link">/macro-terminal/ ↗</a>
      <a href="/treasury-demand/" class="t2-link">/treasury-demand/ ↗</a>
      <a href="/market-calendar/" class="t2-link">주간 일정 ↗</a>
    </div>
  `;

  document.getElementById("toggle-macro-events")?.addEventListener("click", (evt) => {
    const extraEl = document.getElementById("macro-events-extra");
    const btn = evt.currentTarget;
    if (!extraEl || !btn) return;
    const nextOpen = extraEl.hidden;
    extraEl.hidden = !nextOpen;
    btn.setAttribute("aria-expanded", String(nextOpen));
    btn.textContent = nextOpen ? "접기" : `+${extraEvents.length}건 더보기 (총 ${liveEvents.length}건)`;
  });
  document.getElementById("open-kofia-inspector")?.addEventListener("click", () => openKofiaDrawer());
  document.getElementById("open-customs-inspector")?.addEventListener("click", () => openCustomsDrawer());

  // Module 6: NY Fed Reserve Management Purchases (RMP)
  const rmpEl = document.getElementById("t2-fed-rmp");
  if (rmpEl) {
    const rmpUnavailable = !rmp || rmpSig === "UNAVAILABLE" || !rmp.recent_periods.length;
    let rmpBadgeCls = "";
    let rmpBadgeText = "UNAVAILABLE";
    if (!rmpUnavailable) {
      if (rmp.stale) {
        rmpBadgeCls = "diag-amber";
        rmpBadgeText = `STALE · ${rmp.current_period_label || "--"}`;
      } else {
        rmpBadgeText = `${rmp.direction_label_ko} · ${rmp.current_period_label || "--"}`;
        if (rmp.status_tone === "cyan") rmpBadgeCls = "diag-cyan";
        else if (rmp.status_tone === "on") rmpBadgeCls = "diag-on";
        else if (rmp.status_tone === "strain") rmpBadgeCls = "diag-amber";
      }
    }

    const rmpToneCls = rmpToneClass(rmp?.status_tone);
    const deltaStr = isFiniteNum(rmp?.delta_bn) ? formatUsdBn(rmp.delta_bn, { signed: true }) : "N/A";
    const t12Range = rmp?.trailing_12m_range || "완료 12M";
    const t12Val = formatUsdBn(rmp?.trailing_12m_rmp_bn);
    const reinvVal = formatUsdBn(rmp?.current_reinvest_bn);
    const dirSub =
      rmp?.consecutive_zero_months > 0
        ? `${rmp.consecutive_zero_months}M 중단`
        : rmp?.current_period_start
          ? shortDate(rmp.current_period_start)
          : "--";

    rmpEl.innerHTML = `
      <div class="t2-head">
        <h3 class="t2-title">[6] 연준 지준관리매입 (NY Fed RMP)</h3>
        <span class="t2-badge${rmpBadgeCls ? ` ${rmpBadgeCls}` : ""}">${esc(rmpBadgeText)}</span>
      </div>
      ${
        rmpUnavailable
          ? `<div class="t2-grid">
               <div class="t2-kv"><span class="t2-k">현재 RMP 계획</span><strong class="t2-v tone-neutral">N/A</strong></div>
               <div class="t2-kv"><span class="t2-k">직전 1Y 누적</span><strong class="t2-v tone-neutral">N/A</strong></div>
             </div>
             <div class="t2-reason-note">${esc(rmp?.unavailable_reason || rmpError || "NY Fed RMP 월간 계획 데이터 미수신 (Graceful Skip · Core 점수 무영향)")}</div>`
          : `<div class="rmp-body">
               <div class="rmp-chart-col">
                 <div class="rmp-chart-wrap">${renderFedRmpBarChartSvg(rmp, { width: 260, height: 124, compact: true })}</div>
                 <div class="rmp-chart-note">※ 재투자 매입 제외 순수 RMP 월간 계획($B) · Core 점수 비가중</div>
               </div>
               <div class="rmp-kpi-grid">
                 <div class="rmp-kpi">
                   <span class="t2-k">현재 계획 (${esc(rmp.current_period_label || "--")})</span>
                   <strong class="t2-v ${rmpToneCls}">${esc(formatUsdBn(rmp.current_rmp_bn))}<span class="rmp-kpi-sub">(${esc(deltaStr)} MoM)</span></strong>
                 </div>
                 <div class="rmp-kpi">
                   <span class="t2-k">직전 1Y 누적 (${esc(t12Range)})</span>
                   <strong class="t2-v">${esc(t12Val)}<span class="rmp-kpi-sub">(재투자 제외)</span></strong>
                 </div>
                 <div class="rmp-kpi">
                   <span class="t2-k">재투자 참고 (제외)</span>
                   <strong class="t2-v">${esc(reinvVal)}<span class="rmp-kpi-sub">(별도 집계)</span></strong>
                 </div>
                 <div class="rmp-kpi">
                   <span class="t2-k">방향 전환</span>
                   <strong class="t2-v ${rmpToneCls}">${esc(rmp.direction_label_ko)}<span class="rmp-kpi-sub">(${esc(dirSub)})</span></strong>
                 </div>
               </div>
             </div>
             ${rmp.pivot_note_ko ? `<div class="rmp-pivot-note ${rmpToneCls}">${esc(rmp.pivot_note_ko)}</div>` : ""}`
      }
      <div class="t2-foot">
        <button type="button" id="open-fed-rmp-inspector" class="t2-action-btn">NY Fed RMP 인스펙터</button>
        <a href="${NYFED_RMP_SOURCE_URL}" target="_blank" rel="noopener noreferrer" class="t2-link">NY Fed 원문 ↗</a>
      </div>
    `;
    document.getElementById("open-fed-rmp-inspector")?.addEventListener("click", () => openFedRmpDrawer());
  }
}

function getFocusableDrawerElements(drawer) {
  return Array.from(
    drawer.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
  ).filter((el) => !el.hidden);
}

function setBackgroundInert(isInert) {
  for (const bgId of ["page-shell", "mobile-sticky-bar"]) {
    const el = document.getElementById(bgId);
    if (!el) continue;
    el.inert = Boolean(isInert);
    if (isInert) {
      el.setAttribute("aria-hidden", "true");
    } else {
      el.removeAttribute("aria-hidden");
    }
  }
}

function openDrawer({ kicker, title, html }) {
  const drawer = document.getElementById("inspector-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  if (!STATE.lastFocusedEl && typeof document.activeElement?.focus === "function") {
    STATE.lastFocusedEl = document.activeElement;
  }
  document.getElementById("drawer-kicker").textContent = kicker;
  document.getElementById("drawer-title").textContent = title;
  document.getElementById("drawer-body").innerHTML = html;
  setBackgroundInert(true);
  backdrop.hidden = false;
  drawer.hidden = false;
  const focusables = getFocusableDrawerElements(drawer);
  if (focusables.length && typeof focusables[0].focus === "function") {
    focusables[0].focus();
  } else if (typeof drawer.focus === "function") {
    drawer.focus();
  }
}

function closeDrawer() {
  document.getElementById("inspector-drawer").hidden = true;
  document.getElementById("drawer-backdrop").hidden = true;
  setBackgroundInert(false);
  const prev = STATE.lastFocusedEl;
  STATE.lastFocusedEl = null;
  if (prev && prev.isConnected !== false && typeof prev.focus === "function") {
    prev.focus();
  }
}

function openFactorDrawer(factorId) {
  const snap = STATE.snapshot;
  const hist = STATE.history;
  const f = (snap?.core_factors || []).find((item) => item.id === factorId);
  if (!f) return;
  const detail = hist?.inspector?.factor_details?.[factorId] || {};
  const spark = detail.sparkline_60d || [];
  const dates = detail.sparkline_dates_60d || [];
  const chartColor = factorStateColorHex(f.state, f.score_0_100);
  const effectiveDirection = detail.risk_off_direction || (f.id === "kr_vol_dd" ? "lower" : null);
  const pctlLabel = f.id === "kr_vol_dd" ? "복합 스트레스 백분위 (높을수록 스트레스)" : "롤링 분포 백분위";
  const zLabel = "위험보정 Z-Score (음수=위험확대) / 태그";

  const html = `
    <div class="drawer-block">
      <h3>① 산출식 · 원천 · 방향성</h3>
      <div class="drawer-formula">${esc(detail.formula || f.source || "N/A")}</div>
      <div>${esc(detail.description || f.name)}</div>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>Primary / Used</span><strong>${esc(f.source || detail.primary_source || "--")}</strong></div>
        <div class="drawer-stat"><span>Risk-Off 방향</span><strong>${esc(RISK_OFF_HINTS[effectiveDirection] || "--")}</strong></div>
      </div>
    </div>

    <div class="drawer-block">
      <h3>② 원값 vs 정규화 점수 (0~100)</h3>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>원값 (Raw)</span><strong>${esc(f.raw_display || formatNumber(f.raw, 3))}</strong></div>
        <div class="drawer-stat"><span>정규화 점수</span><strong style="color:${chartColor};">${isFiniteNum(f.score_0_100) ? `${f.score_0_100.toFixed(1)} / 100` : "N/A (제외됨)"}</strong></div>
        <div class="drawer-stat"><span>상태 / Freshness</span><strong>${esc(f.state)} · ${esc(f.freshness)} (${f.stale_bdays}d)</strong></div>
        <div class="drawer-stat"><span>가중치 (기본 → 기여${f.coverage_weight !== null && f.coverage_weight !== undefined ? " / 커버리지" : ""})</span><strong>${(f.base_weight * 100).toFixed(2)}% → ${(f.effective_weight * 100).toFixed(2)}%${f.coverage_weight !== null && f.coverage_weight !== undefined ? ` (${(f.coverage_weight * 100).toFixed(2)}%)` : ""}</strong></div>
      </div>
    </div>

    <div class="drawer-block">
      <h3>③ 분포 위치 &amp; 위험보정 Z-Score</h3>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>${esc(pctlLabel)}</span><strong>${isFiniteNum(detail.percentile) ? `p${Number(detail.percentile).toFixed(1)}` : "N/A"}</strong></div>
        <div class="drawer-stat"><span>${esc(zLabel)}</span><strong>${isFiniteNum(detail.z_score) ? formatSigned(detail.z_score, "σ", 2) : "--"}${detail.regime_tag ? ` · ${esc(detail.regime_tag)}` : ""}</strong></div>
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
      <h3>② 신용·예탁·미수·반대매매 상세</h3>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>전체 신용융자 (코스피/코스닥)</span><strong>${formatKrwTrillion(kofia.credit_total_krw)} (${formatKrwTrillion(kofia.credit_kospi_krw)} / ${formatKrwTrillion(kofia.credit_kosdaq_krw)})</strong></div>
        <div class="drawer-stat"><span>신용 20D (전체 / 코스피 / 코스닥)</span><strong>${formatSigned(kofia.credit_20d_chg_pct, "%", 2)} / ${formatSigned(kofia.credit_kospi_20d_chg_pct, "%", 2)} / ${formatSigned(kofia.credit_kosdaq_20d_chg_pct, "%", 2)}</strong></div>
        <div class="drawer-stat"><span>고객예탁금 (20D) / RP잔고</span><strong>${formatKrwTrillion(kofia.deposit_krw)} (${formatSigned(kofia.deposit_20d_chg_pct, "%", 2)}) / ${formatKrwTrillion(kofia.rp_balance_krw)}</strong></div>
        <div class="drawer-stat"><span>신용/예탁 비율 (2Y 백분위)</span><strong>${isFiniteNum(kofia.credit_to_deposit_pct) ? `${kofia.credit_to_deposit_pct.toFixed(2)}%` : "N/A"} (p${isFiniteNum(kofia.credit_to_deposit_pctl_2y) ? Math.round(kofia.credit_to_deposit_pctl_2y) : "--"})</strong></div>
        <div class="drawer-stat"><span>위탁매매 미수금 (20D)</span><strong>${formatKrwBillion(kofia.unsettled_krw)} (${formatSigned(kofia.unsettled_20d_chg_pct, "%", 2)})</strong></div>
        <div class="drawer-stat"><span>반대매매 금액 · 비중 (1Y)</span><strong>${formatKrwBillion(kofia.forced_liq_krw)} · ${isFiniteNum(kofia.forced_liq_ratio_pct) ? `${kofia.forced_liq_ratio_pct.toFixed(2)}%` : "N/A"} (p${isFiniteNum(kofia.forced_liq_pctl_1y) ? Math.round(kofia.forced_liq_pctl_1y) : "--"})</strong></div>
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

function openFedRmpDrawer(snap = STATE.snapshot, hist = STATE.history) {
  const rmp = snap?.tier2?.fed_rmp;
  if (!rmp) return;

  const histRows = Array.isArray(hist?.inspector?.fed_rmp_history_24m) && hist.inspector.fed_rmp_history_24m.length
    ? hist.inspector.fed_rmp_history_24m
    : rmp.recent_periods || [];
  const rowsDesc = [...histRows].reverse();
  const rmpErr = hist?.inspector?.tier2_errors?.fed_rmp || rmp.unavailable_reason;
  const deltaStr = isFiniteNum(rmp.delta_bn) ? formatUsdBn(rmp.delta_bn, { signed: true }) : "N/A";
  const rollingRange =
    rmp.recent_periods.length >= 2
      ? `${rmp.recent_periods[Math.max(0, rmp.recent_periods.length - 12)].period_label}~${rmp.recent_periods[rmp.recent_periods.length - 1].period_label}`
      : "--";

  const tableRowsHtml = rowsDesc.length
    ? rowsDesc
        .map((row) => {
          const sUrl = sanitizeNyFedUrl(row.schedule_url);
          const rUrl = sanitizeNyFedUrl(row.results_url);
          const links = [
            sUrl ? `<a href="${esc(sUrl)}" target="_blank" rel="noopener noreferrer" class="rmp-table-link">일정</a>` : "",
            rUrl ? `<a href="${esc(rUrl)}" target="_blank" rel="noopener noreferrer" class="rmp-table-link">결과</a>` : "",
          ]
            .filter(Boolean)
            .join(" · ");
          const schedWindow =
            row.period_start && row.period_end
              ? `${shortDate(row.period_start)}~${shortDate(row.period_end)}`
              : "--";
          return `
            <tr>
              <td>${esc(row.period_label || "--")}</td>
              <td>${esc(schedWindow)}</td>
              <td class="rmp-num">${esc(formatUsdBn(row.rmp_bn))}</td>
              <td class="rmp-num">${esc(formatUsdBn(row.reinvest_bn))}</td>
              <td>${esc(row.category || "--")}</td>
              <td>${links || "--"}</td>
            </tr>
          `;
        })
        .join("")
    : `<tr><td colspan="6">수집된 월간 운용 상세 내역 없음</td></tr>`;

  const html = `
    <div class="drawer-block">
      <h3>① 원천 · 정책 의미 · PIT 규칙</h3>
      <div class="drawer-formula">NY Fed Open Market Trading Desk (Treasury Securities Operational Details)</div>
      <div>재투자 매입(reinvestment purchases)을 제외한 순수 <strong>RMP(Reserve Management Purchases)</strong> 월간 계획입니다. <code>period_start &lt;= as_of_date</code> 엄격 PIT 규칙으로 필터링되며 Tier 1 Core 16 점수 가중치는 0%입니다.</div>
      <div><a href="${NYFED_RMP_SOURCE_URL}" target="_blank" rel="noopener noreferrer" class="t2-link">NY Fed 공식 운용 상세 원문 ↗</a></div>
    </div>

    <div class="drawer-block">
      <h3>② 핵심 지표 및 누적 비교</h3>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>현재 계획 (${esc(rmp.current_period_label || "--")})</span><strong class="${rmpToneClass(rmp.status_tone)}">${esc(formatUsdBn(rmp.current_rmp_bn))} (${esc(deltaStr)} MoM)</strong></div>
        <div class="drawer-stat"><span>방향 전환 / 연속 중단</span><strong>${esc(rmp.direction_label_ko)} (${rmp.consecutive_zero_months}M)</strong></div>
        <div class="drawer-stat"><span>직전 완료 12기간 누적 (${esc(rmp.trailing_12m_range || "--")})</span><strong>${esc(formatUsdBn(rmp.trailing_12m_rmp_bn))}</strong></div>
        <div class="drawer-stat"><span>현 기간 포함 12기간 누적 (${esc(rollingRange)})</span><strong>${esc(formatUsdBn(rmp.rolling_12p_incl_current_bn))}</strong></div>
        <div class="drawer-stat"><span>동기간 재투자 참고 (별도)</span><strong>${esc(formatUsdBn(rmp.current_reinvest_bn))}</strong></div>
        <div class="drawer-stat"><span>정책 피벗 메모</span><strong>${esc(rmp.pivot_note_ko || "--")}</strong></div>
      </div>
    </div>

    <div class="drawer-block">
      <h3>③ 월간 RMP 계획 확대 차트 (재투자 제외)</h3>
      <div class="drawer-chart rmp-drawer-chart">${renderFedRmpBarChartSvg(rmp, { width: 380, height: 140, compact: false })}</div>
    </div>

    <div class="drawer-block">
      <h3>④ 최근 월간 운용 상세 (${rowsDesc.length}건)</h3>
      <div class="rmp-table-wrap">
        <table class="rmp-table">
          <thead>
            <tr>
              <th scope="col">기간</th>
              <th scope="col">운용일정</th>
              <th scope="col" class="rmp-num">RMP($B)</th>
              <th scope="col" class="rmp-num">재투자($B)</th>
              <th scope="col">구분</th>
              <th scope="col">링크</th>
            </tr>
          </thead>
          <tbody>${tableRowsHtml}</tbody>
        </table>
      </div>
    </div>

    <div class="drawer-block">
      <h3>⑤ 기준일 · 캐시 수집 시각 · 진단 메모</h3>
      <div class="drawer-stat-grid">
        <div class="drawer-stat"><span>현 기간 기준일 (period_start)</span><strong>${esc(rmp.as_of || "--")}</strong></div>
        <div class="drawer-stat"><span>캐시 수집 시각 (KST)</span><strong>${esc(formatKstTimestamp(rmp.fetched_at_kst))}</strong></div>
        <div class="drawer-stat"><span>신선도 상태</span><strong>${rmp.stale ? "STALE" : "FRESH"}</strong></div>
        <div class="drawer-stat"><span>원천 식별자</span><strong>${esc(rmp.source)}</strong></div>
      </div>
      ${rmpErr ? `<div class="t2-reason-note">${esc(rmpErr)}</div>` : ""}
    </div>
  `;

  openDrawer({
    kicker: "TIER 2 INSPECTOR · NY FED RMP",
    title: "연준 지준관리매입 (NY Fed RMP)",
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
    const drawer = document.getElementById("inspector-drawer");
    if (!drawer || drawer.hidden) return;
    if (evt.key === "Escape") {
      evt.preventDefault();
      closeDrawer();
      return;
    }
    if (evt.key === "Tab") {
      const focusables = getFocusableDrawerElements(drawer);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (evt.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
        evt.preventDefault();
        last.focus();
      } else if (!evt.shiftKey && document.activeElement === last) {
        evt.preventDefault();
        first.focus();
      }
    }
  });
}

function safeRenderSection(name, fn) {
  try {
    fn();
  } catch (err) {
    console.warn(`Section render failed (${name}):`, err);
  }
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
    const rawSnap = await snapRes.json();
    const snap = normalizeSnapshot(rawSnap);
    let rawHist = null;
    if (histRes && histRes.ok) {
      try {
        rawHist = await histRes.json();
      } catch (histErr) {
        console.warn("history_90d.json parse failed; continuing in degraded mode:", histErr);
        rawHist = null;
      }
    }
    const hist = selectMatchingHistory(snap, rawHist);
    if (hist.mismatch) {
      console.warn("history_90d.json missing or mismatched build_id; skipping historical overlay");
    }

    STATE.snapshot = snap;
    STATE.history = hist;

    safeRenderSection("header", () => renderHeader(snap));
    safeRenderSection("mobileSticky", () => renderMobileSticky(snap));
    safeRenderSection("dualRegime", () => renderDualRegime(snap));
    safeRenderSection("quotes", () => renderQuotes(snap, hist));
    safeRenderSection("composite", () => renderComposite(snap, hist));
    safeRenderSection("pillars", () => renderPillarsMatrix(snap, hist));
    safeRenderSection("tier2", () => renderTier2SummaryAndBento(snap, hist));
    document.body.dataset.ready = "true";

    setInterval(() => {
      if (STATE.snapshot) {
        safeRenderSection("header", () => renderHeader(STATE.snapshot));
        safeRenderSection("tier2", () => renderTier2SummaryAndBento(STATE.snapshot, STATE.history));
      }
    }, 60_000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && STATE.snapshot) {
        safeRenderSection("header", () => renderHeader(STATE.snapshot));
        safeRenderSection("tier2", () => renderTier2SummaryAndBento(STATE.snapshot, STATE.history));
      }
    });
  } catch (err) {
    console.error("Market Pulse init error:", err);
    const badge = document.getElementById("global-freshness-badge");
    badge.className = "freshness-badge status-off";
    document.getElementById("global-freshness-text").textContent = "LOAD ERROR";
    document.body.dataset.ready = "error";
  }
}

if (typeof document !== "undefined" && !globalThis.__MP_NO_AUTO_INIT__) {
  init();
}
