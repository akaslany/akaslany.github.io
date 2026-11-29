// Forward CAPE & TIPS ECY scenario engine and Tab 6 section renderer.
// All raw Shiller workbook derivations remain strictly in memory (WeakMap only).

const YM_RE = /^\d{4}-(0[1-9]|1[0-2])$/;
const STYLE_ID = "forward-cape-styles";

export const ECY_START = "2003-01";
export const WINDOW_MONTHS = 120;
export const REQUIRED_CONSECUTIVE_MONTHS = 121;
// Host-verified max absolute drift on official unrounded Shiller CAPE is < 2.2e-14 across 1,749 months.
// 1e-8 guards against floating-point order noise while conservatively rejecting any real methodology/data drift.
export const CAPE_PARITY_TOLERANCE = 1e-8;
export const HORIZON_MIN = 1;
export const HORIZON_MAX = 5;
export const DEFAULT_HORIZON = 3;
export const GROWTH_MIN_PCT = -10;
export const GROWTH_MAX_PCT = 15;
export const GROWTH_MIN_RATE = GROWTH_MIN_PCT / 100;
export const GROWTH_MAX_RATE = GROWTH_MAX_PCT / 100;
export const GROWTH_STEP_PCT = 0.5;
export const GROWTH_PRESETS_PCT = Object.freeze([-4, 0, 4, 8]);
export const DEFAULT_GROWTH_PCT = 0;
export const DEFAULT_TARGET_ECY_PP = 1.0;
export const TARGET_ECY_MIN_PP = -20;
export const TARGET_ECY_MAX_PP = 30;

const BISECTION_ITERATIONS = 80;
const ENDPOINT_EPSILON = 1e-12;
const BOUND_EPSILON = 1e-12;
const SOLVER_RESIDUAL_TOLERANCE_PP = 1e-8;

const payloadContextStore = new WeakMap();
const seriesContextStore = new WeakMap();
const mountViewState = new WeakMap();
let viewUidSeq = 0;

const isFiniteNum = (v) => typeof v === "number" && Number.isFinite(v);
const isPosNum = (v) => isFiniteNum(v) && v > 0;
const isEligibleCape = (v) => isFiniteNum(v) && v > 0.1 && v < 500;
const cleanZero = (v) => (Math.abs(v) < 1e-12 ? 0 : v);

const CSS_TEXT = `[data-forward-cape-root]{margin-top:4px;padding:14px;border-radius:12px;border:1px solid rgba(127,127,127,.26);background:rgba(127,127,127,.04);display:grid;gap:14px;color:inherit;font:inherit;min-width:0;max-width:100%;box-sizing:border-box}
[data-forward-cape-root][hidden],[data-forward-cape-root] [hidden]{display:none!important}
[data-forward-cape-root] .fc-body{display:grid;gap:14px;min-width:0}
[data-forward-cape-root] .fc-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px}
[data-forward-cape-root] .fc-title{margin:0;font-size:1rem;font-weight:700}
[data-forward-cape-root] .fc-sub{margin:4px 0 0;font-size:.82rem;opacity:.82;line-height:1.45}
[data-forward-cape-root] .fc-anchor-bar{display:flex;flex-wrap:wrap;gap:8px 14px;padding:8px 11px;border-radius:8px;border:1px solid rgba(127,127,127,.22);background:rgba(127,127,127,.05);font-size:.8rem;font-variant-numeric:tabular-nums}
[data-forward-cape-root] .fc-anchor-item{display:inline-flex;gap:5px;align-items:baseline}
[data-forward-cape-root] .fc-anchor-k{opacity:.75}
[data-forward-cape-root] .fc-anchor-v{font-weight:700}
[data-forward-cape-root] .fc-notice{margin:0;padding:10px 12px;border-radius:8px;border:1px solid rgba(217,119,6,.42);background:rgba(217,119,6,.09);font-size:.84rem;line-height:1.5}
[data-forward-cape-root] .fc-notice[data-tone="info"]{border-color:rgba(127,127,127,.32);background:rgba(127,127,127,.08)}
[data-forward-cape-root] .fc-controls-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:12px;min-width:0}
[data-forward-cape-root] .fc-panel{padding:11px 12px;border-radius:10px;border:1px solid rgba(127,127,127,.22);background:rgba(127,127,127,.03);display:grid;gap:8px;align-content:start;min-width:0}
[data-forward-cape-root] .fc-label-row{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.82rem;font-weight:600}
[data-forward-cape-root] .fc-hint{font-size:.76rem;opacity:.78;line-height:1.4}
[data-forward-cape-root] .fc-error{font-size:.76rem;color:#dc2626;line-height:1.4}
[data-forward-cape-root] .fc-btn-row{display:flex;flex-wrap:wrap;gap:6px}
[data-forward-cape-root] .fc-btn{min-height:36px;padding:6px 10px;border-radius:8px;border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit;font:inherit;font-size:.81rem;cursor:pointer}
[data-forward-cape-root] .fc-btn[aria-pressed="true"]{background:rgba(37,99,235,.16);border-color:rgba(37,99,235,.78);font-weight:700}
[data-forward-cape-root] .fc-btn:focus-visible,[data-forward-cape-root] .fc-input:focus-visible,[data-forward-cape-root] .fc-range:focus-visible{outline:2px solid #2563eb;outline-offset:2px}
[data-forward-cape-root] .fc-btn:disabled,[data-forward-cape-root] .fc-input:disabled,[data-forward-cape-root] .fc-range:disabled{opacity:.45;cursor:not-allowed}
[data-forward-cape-root] .fc-input-wrap{display:flex;align-items:center;gap:8px}
[data-forward-cape-root] .fc-input{min-height:36px;width:96px;padding:6px 8px;border-radius:8px;border:1px solid rgba(127,127,127,.38);background:transparent;color:inherit;font:inherit;font-size:.88rem;font-variant-numeric:tabular-nums}
[data-forward-cape-root] .fc-input[aria-invalid="true"]{border-color:#dc2626}
[data-forward-cape-root] .fc-unit{font-size:.8rem;opacity:.78}
[data-forward-cape-root] .fc-range{width:100%;min-height:32px;accent-color:#2563eb;cursor:pointer}
[data-forward-cape-root] .fc-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:10px;min-width:0}
[data-forward-cape-root] .fc-card{padding:11px 12px;border-radius:10px;border:1px solid rgba(127,127,127,.26);background:rgba(127,127,127,.06);display:grid;gap:4px;align-content:start;min-width:0}
[data-forward-cape-root] .fc-card-label{font-size:.78rem;opacity:.82;font-weight:600}
[data-forward-cape-root] .fc-card-val{font-size:1.2rem;font-weight:700;font-variant-numeric:tabular-nums}
[data-forward-cape-root] .fc-card-meta{font-size:.76rem;opacity:.78;line-height:1.4;font-variant-numeric:tabular-nums}
[data-forward-cape-root] .fc-table-wrap{overflow-x:auto;max-width:100%;min-width:0;border-radius:8px;border:1px solid rgba(127,127,127,.2)}
[data-forward-cape-root] .fc-table{width:100%;border-collapse:collapse;font-size:.8rem;font-variant-numeric:tabular-nums}
[data-forward-cape-root] .fc-table caption{caption-side:top;text-align:left;padding:7px 10px;font-size:.78rem;font-weight:700;opacity:.86;border-bottom:1px solid rgba(127,127,127,.18);background:rgba(127,127,127,.04)}
[data-forward-cape-root] .fc-table th,[data-forward-cape-root] .fc-table td{padding:7px 10px;text-align:right;border-bottom:1px solid rgba(127,127,127,.15);white-space:nowrap}
[data-forward-cape-root] .fc-table tbody th{font-weight:600}
[data-forward-cape-root] .fc-table th:first-child,[data-forward-cape-root] .fc-table td:first-child,[data-forward-cape-root] .fc-table[data-forward-path-table] th:nth-child(2),[data-forward-cape-root] .fc-table[data-forward-path-table] td:nth-child(2){text-align:left}
[data-forward-cape-root] .fc-table tr[data-preset-row="trailing"]{background:rgba(127,127,127,.06)}
[data-forward-cape-root] .fc-table tr[data-active-horizon="true"],[data-forward-cape-root] .fc-table tr[data-active-preset="true"]{background:rgba(37,99,235,.1);font-weight:700}
[data-forward-cape-root] .fc-table tr[data-active-preset="true"] th{font-weight:700}
[data-forward-cape-root] .fc-table tr:last-child th,[data-forward-cape-root] .fc-table tr:last-child td{border-bottom:none}
[data-forward-cape-root] .fc-notes{margin:0;padding-left:18px;display:grid;gap:4px;font-size:.78rem;opacity:.82;line-height:1.45}`;

export function monthToSerial(ym) {
  if (typeof ym !== "string" || !YM_RE.test(ym)) return null;
  return Number(ym.slice(0, 4)) * 12 + (Number(ym.slice(5, 7)) - 1);
}

export function serialToMonth(serial) {
  if (!Number.isInteger(serial)) return null;
  const year = Math.floor(serial / 12);
  const month = (serial % 12 + 12) % 12 + 1;
  if (year < 0 || year > 9999) return null;
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}`;
}

export function addMonths(ym, delta) {
  const serial = monthToSerial(ym);
  if (serial === null || !Number.isInteger(delta)) return null;
  return serialToMonth(serial + delta);
}

export function attachForwardCapeContext(payload, context) {
  if (!payload || typeof payload !== "object") return;
  if (payload?.series_meta?.cape?.source_origin === "local_csv") return;
  payloadContextStore.set(payload, context);
  if (payload.series && typeof payload.series === "object") {
    seriesContextStore.set(payload.series, context);
  }
}

export function getForwardCapeContext(payload) {
  if (!payload || typeof payload !== "object") return null;
  if (payload?.series_meta?.cape?.source_origin === "local_csv") return null;
  if (payloadContextStore.has(payload)) return payloadContextStore.get(payload);
  if (payload?.meta?.cape_in_browser === true && payload.series && seriesContextStore.has(payload.series)) {
    return seriesContextStore.get(payload.series);
  }
  return null;
}

/**
 * Derive an in-memory Forward CAPE context from Shiller Data rows aligned to public payload.
 * Never falls back to an older anchor when the latest eligible Shiller month fails window/parity.
 */
export function deriveForwardCapeContext(base, rawRows, options = {}) {
  const { hasPriceColumn = true, sourceLabel = "" } = options;
  if (!hasPriceColumn) {
    return { ok: false, status: "unavailable", reason: "missing_price_column", sourceLabel };
  }
  if (!Array.isArray(rawRows) || rawRows.length === 0) {
    return { ok: false, status: "unavailable", reason: "missing_workbook_rows", sourceLabel };
  }
  const months = Array.isArray(base?.months) ? base.months : [];
  const payloadMonthIndex = new Map();
  for (let i = 0; i < months.length; i += 1) {
    const ym = months[i];
    if (typeof ym === "string" && YM_RE.test(ym)) payloadMonthIndex.set(ym, i);
  }
  if (payloadMonthIndex.size === 0) {
    return { ok: false, status: "unavailable", reason: "missing_payload_months", sourceLabel };
  }

  // Lock onto the latest eligible Shiller CAPE month present in the public payload.
  // Provisional/price-only workbook rows (blank/non-positive E or missing CPI/CAPE) are not eligible.
  let anchorIdx = -1;
  let anchorMonth = "";
  for (let i = 0; i < rawRows.length; i += 1) {
    const row = rawRows[i];
    if (!row || typeof row.month !== "string" || !YM_RE.test(row.month)) continue;
    if (!payloadMonthIndex.has(row.month)) continue;
    if (!isEligibleCape(row.cape) || !isPosNum(row.earnings) || !isPosNum(row.cpi)) continue;
    if (anchorIdx < 0 || row.month > anchorMonth) {
      anchorIdx = i;
      anchorMonth = row.month;
    }
  }
  if (anchorIdx < 0) {
    return { ok: false, status: "unavailable", reason: "no_eligible_anchor", sourceLabel };
  }

  const anchorRow = rawRows[anchorIdx];
  if (!isPosNum(anchorRow.price)) {
    return { ok: false, status: "unavailable", reason: "invalid_anchor_price", anchorMonth, sourceLabel };
  }
  if (anchorIdx < WINDOW_MONTHS) {
    return { ok: false, status: "unavailable", reason: "insufficient_history", anchorMonth, sourceLabel };
  }

  const anchorSerial = monthToSerial(anchorMonth);
  const anchorCpi = anchorRow.cpi;
  const rebasedHistory = new Array(WINDOW_MONTHS);
  let trailingSum = 0;

  // Validate all 120 historical calendar months t-120..t-1 (plus anchor t = 121 consecutive rows).
  // Negative or zero historical EPS are allowed as long as finite and overall 120-month mean > 0.
  for (let k = 1; k <= WINDOW_MONTHS; k += 1) {
    const row = rawRows[anchorIdx - k];
    const expectedSerial = anchorSerial - k;
    if (!row || typeof row.month !== "string" || monthToSerial(row.month) !== expectedSerial) {
      return {
        ok: false,
        status: "unavailable",
        reason: "window_gap",
        anchorMonth,
        sourceLabel,
        diagnostics: { expectedMonth: serialToMonth(expectedSerial), foundMonth: row?.month ?? null },
      };
    }
    if (!isPosNum(row.cpi)) {
      return {
        ok: false,
        status: "unavailable",
        reason: "invalid_history_cpi",
        anchorMonth,
        sourceLabel,
        diagnostics: { month: row.month },
      };
    }
    if (!isFiniteNum(row.earnings)) {
      return {
        ok: false,
        status: "unavailable",
        reason: "invalid_history_earnings",
        anchorMonth,
        sourceLabel,
        diagnostics: { month: row.month },
      };
    }
    const rebased = (row.earnings * anchorCpi) / row.cpi;
    if (!isFiniteNum(rebased)) {
      return {
        ok: false,
        status: "unavailable",
        reason: "invalid_history_earnings",
        anchorMonth,
        sourceLabel,
        diagnostics: { month: row.month },
      };
    }
    rebasedHistory[WINDOW_MONTHS - k] = rebased;
    trailingSum += rebased;
  }

  const trailingMeanEps = trailingSum / WINDOW_MONTHS;
  if (!isPosNum(trailingMeanEps)) {
    return { ok: false, status: "unavailable", reason: "non_positive_trailing_mean", anchorMonth, sourceLabel };
  }

  const trailingCape = anchorRow.price / trailingMeanEps;
  const parityDiff = Math.abs(trailingCape - anchorRow.cape);
  if (!isPosNum(trailingCape) || !isFiniteNum(parityDiff) || parityDiff > CAPE_PARITY_TOLERANCE) {
    return {
      ok: false,
      status: "unavailable",
      reason: "parity_mismatch",
      anchorMonth,
      sourceLabel,
      diagnostics: {
        trailingCape,
        officialCape: anchorRow.cape,
        parityDiff,
        tolerance: CAPE_PARITY_TOLERANCE,
      },
    };
  }

  const payloadIdx = payloadMonthIndex.get(anchorMonth);
  const rawDfii10 = Array.isArray(base?.series?.dfii10) ? base.series.dfii10[payloadIdx] : null;
  const hasRealRate = anchorMonth >= ECY_START && isFiniteNum(rawDfii10);
  const realRate = hasRealRate ? rawDfii10 : null;
  const historicalEcy = hasRealRate ? 100 / trailingCape - realRate : null;
  const rateUnavailableReason = hasRealRate ? null : anchorMonth < ECY_START ? "pre_2003" : "missing_dfii10";

  return {
    ok: true,
    status: hasRealRate ? "ready" : "cape_only",
    sourceLabel,
    anchorMonth,
    windowStartMonth: serialToMonth(anchorSerial - WINDOW_MONTHS),
    windowEndMonth: serialToMonth(anchorSerial - 1),
    anchorPrice: anchorRow.price,
    anchorEps: anchorRow.earnings,
    anchorCpi,
    officialCape: anchorRow.cape,
    trailingCape,
    trailingMeanEps,
    parityDiff,
    rebasedHistory: Object.freeze(rebasedHistory),
    hasRealRate,
    realRate,
    historicalEcy,
    rateUnavailableReason,
  };
}

function retainedSumForMonths(rebasedHistory, horizonMonths) {
  let sum = 0;
  for (let i = horizonMonths; i < WINDOW_MONTHS; i += 1) sum += rebasedHistory[i];
  return sum;
}

function projectedSumForMonths(anchorEps, horizonMonths, growthRate) {
  if (horizonMonths === 0) return 0;
  const base = 1 + growthRate;
  let factorSum = 0;
  for (let j = 0; j < horizonMonths; j += 1) {
    factorSum += j === 0 ? 1 : Math.pow(base, j / 12);
  }
  return anchorEps * factorSum;
}

function evaluateMeanEps(context, horizonMonths, growthRate) {
  const retained = retainedSumForMonths(context.rebasedHistory, horizonMonths);
  const projected = projectedSumForMonths(context.anchorEps, horizonMonths, growthRate);
  return (retained + projected) / WINDOW_MONTHS;
}

/**
 * Compute Forward CAPE and Forward TIPS ECY for integer horizon N in [0, 5]
 * and annual real EPS growth rate g in [-0.10, +0.15].
 * Window keeps actual rebased history t-120+h..t-1 and appends e_t*(1+g)^(j/12), j=0..h-1.
 */
export function computeForwardScenario(context, horizonYears, growthRate) {
  if (!context || context.ok !== true || !Array.isArray(context.rebasedHistory) || context.rebasedHistory.length !== WINDOW_MONTHS) {
    return { ok: false, reason: "invalid_context" };
  }
  if (!Number.isInteger(horizonYears) || horizonYears < 0 || horizonYears > HORIZON_MAX) {
    return { ok: false, reason: "invalid_horizon" };
  }
  if (!isFiniteNum(growthRate) || growthRate < GROWTH_MIN_RATE - BOUND_EPSILON || growthRate > GROWTH_MAX_RATE + BOUND_EPSILON) {
    return { ok: false, reason: "invalid_growth" };
  }
  if (!isPosNum(context.anchorPrice) || !isPosNum(context.anchorEps)) {
    return { ok: false, reason: "invalid_context" };
  }
  const g = Math.min(GROWTH_MAX_RATE, Math.max(GROWTH_MIN_RATE, growthRate));
  const h = horizonYears * 12;
  const meanEps = evaluateMeanEps(context, h, g);
  if (!isPosNum(meanEps)) {
    return { ok: false, reason: "non_positive_forward_mean", horizonYears, growthRate: g };
  }
  const forwardCape = context.anchorPrice / meanEps;
  if (!isPosNum(forwardCape)) {
    return { ok: false, reason: "invalid_forward_cape", horizonYears, growthRate: g };
  }
  const hasRealRate = context.hasRealRate === true && isFiniteNum(context.realRate);
  const forwardEcy = hasRealRate ? 100 / forwardCape - context.realRate : null;
  if (hasRealRate && !isFiniteNum(forwardEcy)) {
    return { ok: false, reason: "invalid_forward_ecy", horizonYears, growthRate: g };
  }
  const deltaCape = isFiniteNum(context.trailingCape) ? forwardCape - context.trailingCape : null;
  const deltaEcy = hasRealRate && isFiniteNum(context.historicalEcy) ? forwardEcy - context.historicalEcy : null;
  return {
    ok: true,
    horizonYears,
    horizonMonths: h,
    growthRate: g,
    growthPct: g * 100,
    anchorMonth: context.anchorMonth,
    targetMonth: addMonths(context.anchorMonth, h),
    retainedMonths: WINDOW_MONTHS - h,
    projectedMonths: h,
    meanEps,
    forwardCape,
    forwardEcy,
    deltaCape,
    deltaEcy,
    trailingCape: context.trailingCape,
    historicalEcy: context.historicalEcy,
    realRate: context.realRate,
    hasRealRate,
  };
}

export function computeForwardPath(context, horizonYears, growthRate) {
  if (!Number.isInteger(horizonYears) || horizonYears < 0 || horizonYears > HORIZON_MAX) return [];
  const rows = [];
  for (let y = 0; y <= horizonYears; y += 1) {
    rows.push(computeForwardScenario(context, y, growthRate));
  }
  return rows;
}

/**
 * Solve for annual real EPS growth g in [-10%, +15%] achieving target Forward TIPS ECY (pp)
 * using monotone bisection. Never clamps out-of-range targets.
 */
export function solveRequiredRealEpsGrowth(context, horizonYears, targetEcyPp) {
  if (!context || context.ok !== true || !Array.isArray(context.rebasedHistory) || context.rebasedHistory.length !== WINDOW_MONTHS) {
    return { ok: false, status: "invalid_context", requiredGrowth: null, requiredGrowthPct: null };
  }
  if (!isPosNum(context.anchorPrice) || !isPosNum(context.anchorEps)) {
    return { ok: false, status: "invalid_context", requiredGrowth: null, requiredGrowthPct: null };
  }
  if (!context.hasRealRate || !isFiniteNum(context.realRate)) {
    return { ok: false, status: "no_real_rate", requiredGrowth: null, requiredGrowthPct: null };
  }
  if (!Number.isInteger(horizonYears) || horizonYears < HORIZON_MIN || horizonYears > HORIZON_MAX) {
    return { ok: false, status: "invalid_horizon", requiredGrowth: null, requiredGrowthPct: null };
  }
  if (!isFiniteNum(targetEcyPp)) {
    return { ok: false, status: "invalid_target", requiredGrowth: null, requiredGrowthPct: null };
  }

  const h = horizonYears * 12;
  const retained = retainedSumForMonths(context.rebasedHistory, h);
  const anchorPrice = context.anchorPrice;
  const anchorEps = context.anchorEps;
  const realRate = context.realRate;

  const evalMean = (g) => (retained + projectedSumForMonths(anchorEps, h, g)) / WINDOW_MONTHS;
  const evalEcy = (g) => (100 * evalMean(g)) / anchorPrice - realRate;

  const meanMin = evalMean(GROWTH_MIN_RATE);
  const meanMax = evalMean(GROWTH_MAX_RATE);
  if (!isPosNum(meanMax)) {
    return { ok: false, status: "invalid_domain", requiredGrowth: null, requiredGrowthPct: null, minEcy: null, maxEcy: null };
  }
  const ecyMax = 100 / (anchorPrice / meanMax) - realRate;
  const hasMinCape = isPosNum(meanMin);
  const ecyMin = hasMinCape ? 100 / (anchorPrice / meanMin) - realRate : null;

  if (hasMinCape && Math.abs(targetEcyPp - ecyMin) <= ENDPOINT_EPSILON) {
    const capeAtSolution = anchorPrice / meanMin;
    return {
      ok: true,
      status: "solved",
      requiredGrowth: GROWTH_MIN_RATE,
      requiredGrowthPct: GROWTH_MIN_PCT,
      residual: ecyMin - targetEcyPp,
      ecyAtSolution: ecyMin,
      capeAtSolution,
      minEcy: ecyMin,
      maxEcy: ecyMax,
    };
  }
  if (Math.abs(targetEcyPp - ecyMax) <= ENDPOINT_EPSILON) {
    const capeAtSolution = anchorPrice / meanMax;
    return {
      ok: true,
      status: "solved",
      requiredGrowth: GROWTH_MAX_RATE,
      requiredGrowthPct: GROWTH_MAX_PCT,
      residual: ecyMax - targetEcyPp,
      ecyAtSolution: ecyMax,
      capeAtSolution,
      minEcy: ecyMin,
      maxEcy: ecyMax,
    };
  }
  if (targetEcyPp > ecyMax) {
    return { ok: false, status: "above_max", requiredGrowth: null, requiredGrowthPct: null, minEcy: ecyMin, maxEcy: ecyMax };
  }
  if (hasMinCape && targetEcyPp < ecyMin) {
    return { ok: false, status: "below_min", requiredGrowth: null, requiredGrowthPct: null, minEcy: ecyMin, maxEcy: ecyMax };
  }
  if (!hasMinCape && targetEcyPp <= -realRate) {
    return { ok: false, status: "below_min", requiredGrowth: null, requiredGrowthPct: null, minEcy: null, maxEcy: ecyMax };
  }

  let lo = GROWTH_MIN_RATE;
  let hi = GROWTH_MAX_RATE;
  let mid = (lo + hi) / 2;
  for (let iter = 0; iter < BISECTION_ITERATIONS; iter += 1) {
    mid = (lo + hi) / 2;
    const val = evalEcy(mid);
    if (isFiniteNum(val) && Math.abs(val - targetEcyPp) <= ENDPOINT_EPSILON) break;
    if (Number.isNaN(val) || val < targetEcyPp) lo = mid;
    else hi = mid;
  }

  const meanAtSol = evalMean(mid);
  if (!isPosNum(meanAtSol)) {
    return { ok: false, status: "invalid_domain", requiredGrowth: null, requiredGrowthPct: null, minEcy: ecyMin, maxEcy: ecyMax };
  }
  const capeAtSolution = anchorPrice / meanAtSol;
  if (!isPosNum(capeAtSolution)) {
    return { ok: false, status: "invalid_domain", requiredGrowth: null, requiredGrowthPct: null, minEcy: ecyMin, maxEcy: ecyMax };
  }
  const ecyAtSolution = 100 / capeAtSolution - realRate;
  const residual = ecyAtSolution - targetEcyPp;
  if (!isFiniteNum(mid) || !isFiniteNum(ecyAtSolution) || !isFiniteNum(residual) || Math.abs(residual) > SOLVER_RESIDUAL_TOLERANCE_PP) {
    return {
      ok: false,
      status: "non_convergent",
      requiredGrowth: null,
      requiredGrowthPct: null,
      residual: isFiniteNum(residual) ? residual : null,
      minEcy: ecyMin,
      maxEcy: ecyMax,
    };
  }
  return {
    ok: true,
    status: "solved",
    requiredGrowth: mid,
    requiredGrowthPct: mid * 100,
    residual,
    ecyAtSolution,
    capeAtSolution,
    minEcy: ecyMin,
    maxEcy: ecyMax,
  };
}

function fmtNum(v, digits = 2) {
  if (!isFiniteNum(v)) return "—";
  return cleanZero(v).toFixed(digits);
}

function fmtSigned(v, unit, digits = 2) {
  if (!isFiniteNum(v)) return "—";
  const c = cleanZero(v);
  const sign = c > 0 ? "+" : "";
  return `${sign}${c.toFixed(digits)}${unit}`;
}

function parseNumericText(raw) {
  const text = String(raw ?? "").trim();
  if (!text) return { ok: false, reason: "empty", value: null };
  const value = Number(text);
  if (!Number.isFinite(value)) return { ok: false, reason: "nan", value: null };
  return { ok: true, value };
}

function describeUnavailable(payload, context) {
  if (payload?.series_meta?.cape?.source_origin === "local_csv") {
    return {
      tone: "warn",
      text: "로컬 CSV에는 Shiller 원본 가격(P)·이익(E)·CPI 시계열이 없어 Forward CAPE 시나리오를 활성화할 수 없습니다. 「레짐·CSV·출처」 탭에서 공식 Shiller XLS 워크북을 불러오면 사용할 수 있습니다.",
    };
  }
  if (!context) {
    return {
      tone: "info",
      text: "공식 Shiller XLS 워크북이 브라우저 메모리에 로드되면 Forward CAPE · TIPS ECY 시나리오가 활성화됩니다. 기존 「레짐·CSV·출처」 탭에서 공식 워크북을 불러오거나 업로드해 주세요.",
    };
  }
  const map = {
    missing_price_column: "워크북에서 명목 주가(P) 열을 확인하지 못해 Forward CAPE 시나리오를 비활성화했습니다. 기존 CAPE 차트는 정상 동작합니다.",
    parity_mismatch: "최신 유효 기준월의 Trailing CAPE 재계산 값이 공식 CAPE와 허용 오차 내에서 일치하지 않아 Forward CAPE 시나리오를 비활성화했습니다.",
    window_gap: "최신 유효 기준월 직전 연속 121개월의 Shiller 원자료(P·E·CPI)에 공백이 있어 Forward CAPE 시나리오를 비활성화했습니다.",
    insufficient_history: "최신 유효 기준월 직전 연속 121개월의 Shiller 원자료가 부족해 Forward CAPE 시나리오를 비활성화했습니다.",
    invalid_anchor_price: "최신 유효 기준월의 명목 주가(P)가 유효하지 않아 Forward CAPE 시나리오를 비활성화했습니다.",
    invalid_history_cpi: "직전 120개월 구간의 CPI 원자료가 유효하지 않아 Forward CAPE 시나리오를 비활성화했습니다.",
    invalid_history_earnings: "직전 120개월 구간의 이익(E) 원자료가 결측이어서 Forward CAPE 시나리오를 비활성화했습니다.",
    non_positive_trailing_mean: "직전 120개월 실질 평균 이익이 0 이하이므로 Forward CAPE 시나리오를 비활성화했습니다.",
    no_eligible_anchor: "공개 데이터 기간 내에서 유효한 Shiller CAPE 기준월을 찾지 못해 Forward CAPE 시나리오를 비활성화했습니다.",
  };
  return {
    tone: "warn",
    text: map[context.reason] || "최신 유효 기준월의 원자료 검증을 통과하지 못해 Forward CAPE 시나리오를 비활성화했습니다. 기존 CAPE 차트는 정상 동작합니다.",
  };
}

function el(doc, tag, cls, text) {
  const node = doc.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function ensureForwardCapeView(mount) {
  const doc = mount.ownerDocument;
  if (doc.head && !doc.getElementById(STYLE_ID)) {
    const style = el(doc, "style", null, CSS_TEXT);
    style.id = STYLE_ID;
    doc.head.appendChild(style);
  }
  const prev = mountViewState.get(mount);
  if (prev && mount.contains(prev.root)) return prev;

  const uid = `fc-${++viewUidSeq}`;
  const root = el(doc, "section", "fc-root");
  root.setAttribute("data-forward-cape-root", "true");
  root.setAttribute("aria-label", "Forward CAPE 시나리오");

  const head = el(doc, "div", "fc-head");
  const headText = el(doc, "div");
  headText.append(
    el(doc, "h3", "fc-title", "Forward CAPE · TIPS ECY 시나리오 (롤오프·실질 EPS 가정)"),
    el(doc, "p", "fc-sub", "실질 주가와 기준월 10년 TIPS 실질금리를 고정하고, 10년 이익 창 롤오프와 연간 실질 EPS 성장률 가정에 따른 산술적 변화를 확인합니다."),
  );
  head.appendChild(headText);

  const noticeEl = el(doc, "p", "fc-notice", "");
  noticeEl.setAttribute("aria-live", "polite");
  noticeEl.setAttribute("data-forward-cape-notice", "true");
  noticeEl.hidden = true;

  const bodyEl = el(doc, "div", "fc-body");
  bodyEl.setAttribute("data-forward-cape-body", "true");

  // Anchor summary strip
  const anchorBar = el(doc, "div", "fc-anchor-bar");
  anchorBar.setAttribute("data-forward-anchor-bar", "true");
  const makeAnchorItem = (key, label) => {
    const item = el(doc, "span", "fc-anchor-item");
    item.setAttribute("data-forward-anchor", key);
    const kEl = el(doc, "span", "fc-anchor-k", label);
    const vEl = el(doc, "span", "fc-anchor-v", "—");
    item.append(kEl, vEl);
    anchorBar.appendChild(item);
    return vEl;
  };
  const anchorRefs = {
    month: makeAnchorItem("month", "기준월"),
    cape: makeAnchorItem("cape", "현재 CAPE"),
    tips: makeAnchorItem("tips", "10년 TIPS"),
    ecy: makeAnchorItem("ecy", "현재 ECY"),
  };

  // Controls grid
  const controlsGrid = el(doc, "div", "fc-controls-grid");

  // Panel 1: Horizon N
  const horizonPanel = el(doc, "div", "fc-panel");
  const horizonLabelRow = el(doc, "div", "fc-label-row");
  const horizonLabel = el(doc, "label", null, "시나리오 기간 N (정수 1–5년)");
  horizonLabel.setAttribute("for", `${uid}-horizon`);
  horizonLabelRow.appendChild(horizonLabel);
  const horizonBtnsWrap = el(doc, "div", "fc-btn-row");
  horizonBtnsWrap.setAttribute("role", "group");
  horizonBtnsWrap.setAttribute("aria-label", "시나리오 기간 선택");
  const horizonButtons = new Map();
  for (let n = HORIZON_MIN; n <= HORIZON_MAX; n += 1) {
    const btn = el(doc, "button", "fc-btn", `${n}년`);
    btn.type = "button";
    btn.setAttribute("data-forward-horizon", String(n));
    horizonBtnsWrap.appendChild(btn);
    horizonButtons.set(n, btn);
  }
  const horizonInputWrap = el(doc, "div", "fc-input-wrap");
  const horizonInput = el(doc, "input", "fc-input");
  horizonInput.id = `${uid}-horizon`;
  horizonInput.type = "number";
  horizonInput.min = String(HORIZON_MIN);
  horizonInput.max = String(HORIZON_MAX);
  horizonInput.step = "1";
  horizonInput.setAttribute("inputmode", "numeric");
  horizonInput.setAttribute("data-forward-horizon-input", "true");
  horizonInputWrap.append(horizonInput, el(doc, "span", "fc-unit", "년 (12×N개월 롤오프)"));
  const horizonErrorEl = el(doc, "div", "fc-error", "");
  horizonErrorEl.setAttribute("aria-live", "polite");
  horizonErrorEl.hidden = true;
  horizonPanel.append(horizonLabelRow, horizonBtnsWrap, horizonInputWrap, horizonErrorEl);

  // Panel 2: Growth g
  const growthPanel = el(doc, "div", "fc-panel");
  const growthLabelRow = el(doc, "div", "fc-label-row");
  const growthLabel = el(doc, "label", null, "연간 실질 EPS 성장률 g (-10% ~ +15%)");
  growthLabel.setAttribute("for", `${uid}-growth`);
  growthLabelRow.appendChild(growthLabel);
  const presetWrap = el(doc, "div", "fc-btn-row");
  presetWrap.setAttribute("role", "group");
  presetWrap.setAttribute("aria-label", "실질 EPS 성장률 프리셋");
  const presetButtons = new Map();
  for (const pct of GROWTH_PRESETS_PCT) {
    const text = pct === 0 ? "0% (롤오프 기준)" : `${pct > 0 ? "+" : ""}${pct}%`;
    const btn = el(doc, "button", "fc-btn", text);
    btn.type = "button";
    btn.setAttribute("data-forward-preset", String(pct));
    presetWrap.appendChild(btn);
    presetButtons.set(pct, btn);
  }
  const growthInputWrap = el(doc, "div", "fc-input-wrap");
  const growthInput = el(doc, "input", "fc-input");
  growthInput.id = `${uid}-growth`;
  growthInput.type = "number";
  growthInput.min = String(GROWTH_MIN_PCT);
  growthInput.max = String(GROWTH_MAX_PCT);
  growthInput.step = String(GROWTH_STEP_PCT);
  growthInput.setAttribute("inputmode", "decimal");
  growthInput.setAttribute("data-forward-growth-input", "true");
  growthInputWrap.append(growthInput, el(doc, "span", "fc-unit", "% / 년"));
  const growthRange = el(doc, "input", "fc-range");
  growthRange.type = "range";
  growthRange.min = String(GROWTH_MIN_PCT);
  growthRange.max = String(GROWTH_MAX_PCT);
  growthRange.step = String(GROWTH_STEP_PCT);
  growthRange.setAttribute("aria-label", "연간 실질 EPS 성장률 슬라이더");
  growthRange.setAttribute("data-forward-growth-range", "true");
  const growthErrorEl = el(doc, "div", "fc-error", "");
  growthErrorEl.setAttribute("aria-live", "polite");
  growthErrorEl.hidden = true;
  growthPanel.append(growthLabelRow, presetWrap, growthInputWrap, growthRange, growthErrorEl);

  // Panel 3: Target ECY
  const targetPanel = el(doc, "div", "fc-panel");
  const targetLabelRow = el(doc, "div", "fc-label-row");
  const targetLabel = el(doc, "label", null, "목표 ECY에 필요한 실질 EPS 성장률");
  targetLabel.setAttribute("for", `${uid}-target-ecy`);
  targetLabelRow.appendChild(targetLabel);
  const targetInputWrap = el(doc, "div", "fc-input-wrap");
  const targetInput = el(doc, "input", "fc-input");
  targetInput.id = `${uid}-target-ecy`;
  targetInput.type = "number";
  targetInput.min = String(TARGET_ECY_MIN_PP);
  targetInput.max = String(TARGET_ECY_MAX_PP);
  targetInput.step = "0.1";
  targetInput.setAttribute("inputmode", "decimal");
  targetInput.setAttribute("data-forward-target-input", "true");
  targetInputWrap.append(targetInput, el(doc, "span", "fc-unit", "pp 목표 Forward ECY"));
  const targetHintEl = el(doc, "div", "fc-hint", "기본값 +1.0 pp (0 pp 등 임의 수치 입력 가능 · 시장 내재 기대치가 아님)");
  const targetErrorEl = el(doc, "div", "fc-error", "");
  targetErrorEl.setAttribute("aria-live", "polite");
  targetErrorEl.hidden = true;
  targetPanel.append(targetLabelRow, targetInputWrap, targetHintEl, targetErrorEl);

  controlsGrid.append(horizonPanel, growthPanel, targetPanel);

  // Result cards
  const cardsWrap = el(doc, "div", "fc-cards");
  const makeCard = (key, label) => {
    const card = el(doc, "div", "fc-card");
    card.setAttribute("data-forward-card", key);
    const labelEl = el(doc, "div", "fc-card-label", label);
    const valEl = el(doc, "div", "fc-card-val", "—");
    const metaEl = el(doc, "div", "fc-card-meta", "");
    card.append(labelEl, valEl, metaEl);
    cardsWrap.appendChild(card);
    return { card, labelEl, valEl, metaEl };
  };
  const cardRefs = {
    cape: makeCard("cape", "Forward CAPE"),
    ecy: makeCard("ecy", "Forward TIPS ECY"),
    requiredGrowth: makeCard("requiredGrowth", "목표 ECY에 필요한 실질 EPS 성장률"),
  };

  // Always-visible compact preset comparison table for selected N vs trailing
  const presetTableWrap = el(doc, "div", "fc-table-wrap");
  presetTableWrap.setAttribute("data-forward-preset-wrap", "true");
  const presetTable = el(doc, "table", "fc-table");
  presetTable.setAttribute("data-forward-preset-table", "true");
  const presetCaption = el(doc, "caption", null, "프리셋 비교 (현재 대비)");
  const presetThead = el(doc, "thead");
  const presetHeadRow = el(doc, "tr");
  for (const col of ["실질 EPS 프리셋", "CAPE (x)", "CAPE 변화", "TIPS ECY (pp)", "ECY 변화"]) {
    const th = el(doc, "th", null, col);
    th.setAttribute("scope", "col");
    presetHeadRow.appendChild(th);
  }
  presetThead.appendChild(presetHeadRow);
  const presetTbody = el(doc, "tbody");
  presetTable.append(presetCaption, presetThead, presetTbody);
  presetTableWrap.appendChild(presetTable);

  // Compact scenario path table (0Y..NY inside section 6 only)
  const tableWrap = el(doc, "div", "fc-table-wrap");
  const table = el(doc, "table", "fc-table");
  table.setAttribute("data-forward-path-table", "true");
  const thead = el(doc, "thead");
  const headRow = el(doc, "tr");
  for (const col of ["구간", "목표월", "유지/가정 월", "Forward CAPE (x)", "Forward ECY (pp)"]) {
    const th = el(doc, "th", null, col);
    th.setAttribute("scope", "col");
    headRow.appendChild(th);
  }
  thead.appendChild(headRow);
  const tbody = el(doc, "tbody");
  table.append(thead, tbody);
  tableWrap.appendChild(table);

  // Method & limitations notes
  const notes = el(doc, "ul", "fc-notes");
  for (const line of [
    "실질 주가(P)와 기준월 10년 TIPS 실질금리(DFII10)를 고정한 산술 시나리오이며, 주가·수익률 예측이나 컨센서스 Forward P/E, 통계적 신뢰구간이 아닙니다.",
    "「목표 ECY에 필요한 실질 EPS 성장률」은 -10% ~ +15% 구간 내 단조 역산 결과이며 시장 내재 기대치(implied market expectation)가 아닙니다. 해가 구간 밖이면 값을 절단하지 않고 '범위 내 해 없음'으로 표시합니다.",
    "공식 Shiller 워크북(ie_data.xls)의 기준월 직전 연속 121개월(t−120..t) P·E·CPI를 기준월 CPI로 실질 환산하며, N=0에서 공식 CAPE와 일치 검증을 통과한 경우에만 활성화됩니다.",
  ]) notes.appendChild(el(doc, "li", null, line));

  bodyEl.append(anchorBar, controlsGrid, cardsWrap, presetTableWrap, tableWrap, notes);
  root.append(head, noticeEl, bodyEl);
  mount.replaceChildren(root);

  const state = {
    root,
    doc,
    noticeEl,
    bodyEl,
    anchorRefs,
    horizonButtons,
    horizonInput,
    horizonErrorEl,
    presetButtons,
    growthInput,
    growthRange,
    growthErrorEl,
    targetInput,
    targetErrorEl,
    cardRefs,
    presetTableWrap,
    presetCaption,
    presetTbody,
    tableWrap,
    tbody,
    horizonText: String(DEFAULT_HORIZON),
    growthText: String(DEFAULT_GROWTH_PCT),
    targetEcyText: DEFAULT_TARGET_ECY_PP.toFixed(1),
    payload: null,
    context: null,
  };

  horizonInput.value = state.horizonText;
  growthInput.value = state.growthText;
  growthRange.value = String(DEFAULT_GROWTH_PCT);
  targetInput.value = state.targetEcyText;

  horizonBtnsWrap.addEventListener("click", (ev) => {
    const btn = ev.target?.closest?.("button[data-forward-horizon]");
    if (!btn || btn.disabled) return;
    const next = btn.getAttribute("data-forward-horizon");
    if (!next) return;
    state.horizonText = next;
    state.horizonInput.value = next;
    updateForwardView(state);
  });

  horizonInput.addEventListener("input", () => {
    state.horizonText = state.horizonInput.value;
    updateForwardView(state);
  });

  presetWrap.addEventListener("click", (ev) => {
    const btn = ev.target?.closest?.("button[data-forward-preset]");
    if (!btn || btn.disabled) return;
    const next = btn.getAttribute("data-forward-preset");
    if (next === null) return;
    state.growthText = next;
    state.growthInput.value = next;
    state.growthRange.value = next;
    updateForwardView(state);
  });

  growthInput.addEventListener("input", () => {
    state.growthText = state.growthInput.value;
    const parsed = parseNumericText(state.growthText);
    if (parsed.ok && parsed.value >= GROWTH_MIN_PCT && parsed.value <= GROWTH_MAX_PCT) {
      state.growthRange.value = String(parsed.value);
    }
    updateForwardView(state);
  });

  growthRange.addEventListener("input", () => {
    state.growthText = state.growthRange.value;
    state.growthInput.value = state.growthText;
    updateForwardView(state);
  });

  targetInput.addEventListener("input", () => {
    state.targetEcyText = state.targetInput.value;
    updateForwardView(state);
  });

  mountViewState.set(mount, state);
  return state;
}

function updateForwardView(state) {
  const ctx = state.context;
  if (!ctx || ctx.ok !== true) {
    const info = describeUnavailable(state.payload, ctx);
    state.noticeEl.textContent = info.text;
    state.noticeEl.setAttribute("data-tone", info.tone);
    state.noticeEl.hidden = false;
    state.bodyEl.hidden = true;
    state.anchorRefs.month.textContent = "—";
    state.anchorRefs.cape.textContent = "—";
    state.anchorRefs.tips.textContent = "—";
    state.anchorRefs.ecy.textContent = "—";
    state.cardRefs.cape.valEl.textContent = "—";
    state.cardRefs.cape.metaEl.textContent = "";
    state.cardRefs.ecy.valEl.textContent = "—";
    state.cardRefs.ecy.metaEl.textContent = "";
    state.cardRefs.requiredGrowth.valEl.textContent = "—";
    state.cardRefs.requiredGrowth.metaEl.textContent = "";
    state.cardRefs.requiredGrowth.card.setAttribute("data-solver-status", "unavailable");
    state.presetTbody.replaceChildren();
    state.presetTableWrap.hidden = true;
    state.tbody.replaceChildren();
    state.tableWrap.hidden = true;
    return;
  }

  state.noticeEl.hidden = true;
  state.bodyEl.hidden = false;

  // Anchor strip
  state.anchorRefs.month.textContent = ctx.anchorMonth;
  state.anchorRefs.cape.textContent = `${fmtNum(ctx.trailingCape)} x`;
  state.anchorRefs.tips.textContent = ctx.hasRealRate
    ? `${fmtNum(ctx.realRate)}%`
    : ctx.rateUnavailableReason === "pre_2003" ? "2003년 이전" : "관측 없음";
  state.anchorRefs.ecy.textContent = ctx.hasRealRate ? fmtSigned(ctx.historicalEcy, " pp") : "산출 불가";

  // Parse & validate horizon N
  const parsedN = parseNumericText(state.horizonText);
  const validN = parsedN.ok && Number.isInteger(parsedN.value) && parsedN.value >= HORIZON_MIN && parsedN.value <= HORIZON_MAX;
  const horizon = validN ? parsedN.value : null;
  state.horizonInput.setAttribute("aria-invalid", validN ? "false" : "true");
  state.horizonErrorEl.hidden = validN;
  state.horizonErrorEl.textContent = validN ? "" : `${HORIZON_MIN}~${HORIZON_MAX} 사이의 정수를 입력하세요.`;
  for (const [n, btn] of state.horizonButtons) {
    btn.setAttribute("aria-pressed", validN && n === horizon ? "true" : "false");
  }

  // Parse & validate growth g (%)
  const parsedG = parseNumericText(state.growthText);
  const validG = parsedG.ok && parsedG.value >= GROWTH_MIN_PCT && parsedG.value <= GROWTH_MAX_PCT;
  const growthPct = validG ? parsedG.value : null;
  state.growthInput.setAttribute("aria-invalid", validG ? "false" : "true");
  state.growthErrorEl.hidden = validG;
  state.growthErrorEl.textContent = validG ? "" : `${GROWTH_MIN_PCT}% ~ +${GROWTH_MAX_PCT}% 범위의 숫자를 입력하세요.`;
  for (const [pct, btn] of state.presetButtons) {
    btn.setAttribute("aria-pressed", validG && Math.abs(growthPct - pct) <= 1e-9 ? "true" : "false");
  }

  // Target ECY input enabled only when real rate exists
  state.targetInput.disabled = !ctx.hasRealRate;
  const parsedTarget = parseNumericText(state.targetEcyText);
  const validTarget = ctx.hasRealRate && parsedTarget.ok && parsedTarget.value >= TARGET_ECY_MIN_PP && parsedTarget.value <= TARGET_ECY_MAX_PP;
  if (!ctx.hasRealRate) {
    state.targetInput.setAttribute("aria-invalid", "false");
    state.targetErrorEl.hidden = true;
    state.targetErrorEl.textContent = "";
  } else {
    state.targetInput.setAttribute("aria-invalid", validTarget ? "false" : "true");
    state.targetErrorEl.hidden = validTarget;
    state.targetErrorEl.textContent = validTarget ? "" : `${TARGET_ECY_MIN_PP} ~ +${TARGET_ECY_MAX_PP} pp 범위의 숫자를 입력하세요.`;
  }

  // Side-by-side preset comparison for selected N (-4%, 0%, +4%, +8%) vs trailing
  if (validN) {
    const targetMonth = addMonths(ctx.anchorMonth, horizon * 12);
    state.presetCaption.textContent = `${horizon}년 프리셋 비교 (${targetMonth || "—"} vs 현재 ${ctx.anchorMonth})`;
    const presetRows = [];
    const trailingTr = el(state.doc, "tr");
    trailingTr.setAttribute("data-preset-row", "trailing");
    const trailingTh = el(state.doc, "th", null, "현재 (Trailing)");
    trailingTh.setAttribute("scope", "row");
    trailingTr.appendChild(trailingTh);
    for (const text of [
      `${fmtNum(ctx.trailingCape)} x`,
      "기준",
      ctx.hasRealRate ? fmtSigned(ctx.historicalEcy, " pp") : "—",
      ctx.hasRealRate ? "기준" : "—",
    ]) trailingTr.appendChild(el(state.doc, "td", null, text));
    presetRows.push(trailingTr);

    for (const pct of GROWTH_PRESETS_PCT) {
      const sc = computeForwardScenario(ctx, horizon, pct / 100);
      const tr = el(state.doc, "tr");
      tr.setAttribute("data-preset-row", String(pct));
      if (validG && Math.abs(growthPct - pct) <= 1e-9) {
        tr.setAttribute("data-active-preset", "true");
      }
      const label = pct === 0 ? "0% (롤오프 기준)" : `${pct > 0 ? "+" : ""}${pct}%`;
      const th = el(state.doc, "th", null, label);
      th.setAttribute("scope", "row");
      tr.appendChild(th);
      const cells = sc.ok
        ? [
          `${fmtNum(sc.forwardCape)} x`,
          fmtSigned(sc.deltaCape, "x"),
          sc.hasRealRate ? fmtSigned(sc.forwardEcy, " pp") : "—",
          sc.hasRealRate ? fmtSigned(sc.deltaEcy, " pp") : "—",
        ]
        : ["산출 불가", "—", "—", "—"];
      for (const text of cells) tr.appendChild(el(state.doc, "td", null, text));
      presetRows.push(tr);
    }
    state.presetTbody.replaceChildren(...presetRows);
    state.presetTableWrap.hidden = false;
  } else {
    state.presetTbody.replaceChildren();
    state.presetTableWrap.hidden = true;
  }

  // Forward CAPE & Forward ECY cards + path table
  if (validN && validG) {
    const scenario = computeForwardScenario(ctx, horizon, growthPct / 100);
    state.cardRefs.cape.labelEl.textContent = `Forward CAPE (${horizon}년)`;
    state.cardRefs.ecy.labelEl.textContent = `Forward TIPS ECY (${horizon}년)`;
    if (scenario.ok) {
      state.cardRefs.cape.valEl.textContent = `${fmtNum(scenario.forwardCape)} x`;
      state.cardRefs.cape.metaEl.textContent = `목표월 ${scenario.targetMonth} · 현재 대비 ${fmtSigned(scenario.deltaCape, "x")} · g=${fmtSigned(growthPct, "%", 1)}`;
      if (ctx.hasRealRate) {
        state.cardRefs.ecy.valEl.textContent = fmtSigned(scenario.forwardEcy, " pp");
        state.cardRefs.ecy.metaEl.textContent = `현재 대비 ${fmtSigned(scenario.deltaEcy, " pp")} · 10년 TIPS ${fmtNum(ctx.realRate)}% 고정`;
      } else {
        state.cardRefs.ecy.valEl.textContent = "관측 없음";
        state.cardRefs.ecy.metaEl.textContent = ctx.rateUnavailableReason === "pre_2003"
          ? "2003-01 이전 기준월로 TIPS ECY 산출 불가 (CAPE 전용)"
          : `기준월 ${ctx.anchorMonth}의 10년 TIPS 실질금리(DFII10) 없음 (CAPE 전용)`;
      }
      const pathRows = computeForwardPath(ctx, horizon, growthPct / 100);
      const trNodes = [];
      for (const item of pathRows) {
        const tr = el(state.doc, "tr");
        if (item.horizonYears === horizon) tr.setAttribute("data-active-horizon", "true");
        const label = item.horizonYears === 0 ? "현재 (0년)" : `+${item.horizonYears}년`;
        const cells = item.ok
          ? [
            label,
            item.targetMonth || "—",
            `${item.retainedMonths} / ${item.projectedMonths}`,
            `${fmtNum(item.forwardCape)} x`,
            item.hasRealRate ? fmtSigned(item.forwardEcy, " pp") : "—",
          ]
          : [label, "—", "—", "산출 불가", "—"];
        for (const text of cells) tr.appendChild(el(state.doc, "td", null, text));
        trNodes.push(tr);
      }
      state.tbody.replaceChildren(...trNodes);
      state.tableWrap.hidden = false;
    } else {
      state.cardRefs.cape.valEl.textContent = "산출 불가";
      state.cardRefs.cape.metaEl.textContent = "120개월 평균 실질 이익이 0 이하입니다.";
      state.cardRefs.ecy.valEl.textContent = "산출 불가";
      state.cardRefs.ecy.metaEl.textContent = "유효한 양수 Forward CAPE가 없어 ECY를 계산할 수 없습니다.";
      state.tbody.replaceChildren();
      state.tableWrap.hidden = true;
    }
  } else {
    state.cardRefs.cape.labelEl.textContent = "Forward CAPE";
    state.cardRefs.ecy.labelEl.textContent = "Forward TIPS ECY";
    state.cardRefs.cape.valEl.textContent = "입력 확인 필요";
    state.cardRefs.cape.metaEl.textContent = "유효한 N(1–5년)과 실질 EPS 성장률 g를 입력하세요.";
    state.cardRefs.ecy.valEl.textContent = ctx.hasRealRate ? "입력 확인 필요" : "관측 없음";
    state.cardRefs.ecy.metaEl.textContent = ctx.hasRealRate
      ? "유효한 N과 g를 입력하면 Forward TIPS ECY가 계산됩니다."
      : "기준월 동일 10년 TIPS 실질금리(DFII10) 없음 (CAPE 전용)";
    state.tbody.replaceChildren();
    state.tableWrap.hidden = true;
  }

  // Target-ECY inverse card
  const reqCard = state.cardRefs.requiredGrowth;
  if (!ctx.hasRealRate) {
    reqCard.valEl.textContent = "산출 불가";
    reqCard.metaEl.textContent = ctx.rateUnavailableReason === "pre_2003"
      ? "2003-01 이전 기준월로 TIPS ECY 역산 불가"
      : `기준월 ${ctx.anchorMonth}의 10년 TIPS 실질금리(DFII10) 없음`;
    reqCard.card.setAttribute("data-solver-status", "no_real_rate");
  } else if (!validN) {
    reqCard.valEl.textContent = "입력 확인 필요";
    reqCard.metaEl.textContent = "유효한 시나리오 기간 N(1–5년)을 입력하세요.";
    reqCard.card.setAttribute("data-solver-status", "invalid_horizon");
  } else if (!validTarget) {
    reqCard.valEl.textContent = "입력 확인 필요";
    reqCard.metaEl.textContent = "유효한 목표 ECY(pp)를 입력하세요.";
    reqCard.card.setAttribute("data-solver-status", "invalid_target");
  } else {
    const solved = solveRequiredRealEpsGrowth(ctx, horizon, parsedTarget.value);
    reqCard.card.setAttribute("data-solver-status", solved.status);
    if (solved.ok) {
      reqCard.valEl.textContent = `${fmtSigned(solved.requiredGrowthPct, "%", 2)} / 년`;
      reqCard.metaEl.textContent = `${horizon}년 목표 ${fmtSigned(parsedTarget.value, " pp")} 달성 가정 (CAPE ${fmtNum(solved.capeAtSolution)}x · 잔차 ${Math.abs(solved.residual).toExponential(1)} pp)`;
    } else if (solved.status === "above_max") {
      reqCard.valEl.textContent = "범위 내 해 없음";
      reqCard.metaEl.textContent = `목표 ${fmtSigned(parsedTarget.value, " pp")}은 최대(+${GROWTH_MAX_PCT}% → ${fmtSigned(solved.maxEcy, " pp")}) 초과 — +${GROWTH_MAX_PCT}%보다 높은 성장률 필요`;
    } else if (solved.status === "below_min") {
      reqCard.valEl.textContent = "범위 내 해 없음";
      reqCard.metaEl.textContent = isFiniteNum(solved.minEcy)
        ? `전체 구간(${GROWTH_MIN_PCT}% ~ +${GROWTH_MAX_PCT}%)에서 이미 목표 달성 (최소 ${fmtSigned(solved.minEcy, " pp")})`
        : `유효 양수 CAPE 전 구간에서 이미 목표 ${fmtSigned(parsedTarget.value, " pp")} 달성`;
    } else {
      reqCard.valEl.textContent = "산출 불가";
      reqCard.metaEl.textContent = "현재 구간에서 양수 Forward CAPE 해를 구할 수 없습니다.";
    }
  }
}

export function renderForwardCapeSection(mount, payload) {
  if (!mount) return undefined;
  const state = ensureForwardCapeView(mount);
  state.payload = payload || null;
  state.context = getForwardCapeContext(payload);
  updateForwardView(state);
  return state.context;
}
