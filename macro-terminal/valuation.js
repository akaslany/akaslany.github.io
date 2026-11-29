import { renderForwardCapeSection } from "./forward-cape.js";

const YM_RE = /^\d{4}-(0[1-9]|1[0-2])$/;
const ECY_START = "2003-01";
const STYLE_ID = "valuation-view-styles";
const LOCAL_CSV_NOTE = "안내: 현재 CAPE 수치는 사용자가 직접 올린 로컬 CSV 기준이며, 공식 Shiller 원자료로 검증되지 않았습니다.";
const RANGES = [
  ["all", "전체"],
  ["tips", "2003년 이후"],
  ["recent", "최근 15년"],
];
const CARDS = [
  ["high1929", "1929년 최고 CAPE", "x", "1929년 관측 최고", "1929년 관측치 없음"],
  ["highDotcom", "닷컴 최고 CAPE", "x", "1998–2001 관측 최고", "1998–2001 관측치 없음"],
  ["latestCape", "최근 관측 CAPE", "x", "최근 유효 관측월", "CAPE 관측치 없음"],
  ["latestEcy", "최근 공통 ECY", "pp", "2003+ 공통 관측월 (1929·2000 비교 불가)", "2003+ 공통 관측치 없음"],
];
const CSS_TEXT = `[data-valuation-root]{display:grid;gap:14px;color:inherit;font:inherit}
[data-valuation-root] .val-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px}
[data-valuation-root] .val-title{margin:0;font-size:1.1rem;font-weight:700}
[data-valuation-root] .val-sub{margin:4px 0 0;font-size:.86rem;opacity:.82;line-height:1.45}
[data-valuation-root] .val-source-note{margin:0;padding:8px 11px;border-radius:8px;border:1px solid rgba(217,119,6,.45);background:rgba(217,119,6,.1);font-size:.82rem;line-height:1.45}
[data-valuation-root] .val-controls{display:flex;flex-wrap:wrap;gap:6px}
[data-valuation-root] .val-btn{min-height:36px;padding:6px 12px;border-radius:8px;border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit;font:inherit;font-size:.84rem;cursor:pointer}
[data-valuation-root] .val-btn[aria-pressed="true"]{background:rgba(37,99,235,.16);border-color:rgba(37,99,235,.75);font-weight:700}
[data-valuation-root] .val-btn:disabled{opacity:.45;cursor:not-allowed}
[data-valuation-root] .val-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px}
[data-valuation-root] .val-card{padding:10px 12px;border-radius:10px;border:1px solid rgba(127,127,127,.26);background:rgba(127,127,127,.06)}
[data-valuation-root] .val-card-label{font-size:.78rem;opacity:.8}
[data-valuation-root] .val-card-val{margin-top:4px;font-size:1.15rem;font-weight:700;font-variant-numeric:tabular-nums}
[data-valuation-root] .val-card-meta{margin-top:4px;font-size:.75rem;opacity:.75;line-height:1.35}
[data-valuation-root] .val-stage{border-radius:10px;border:1px solid rgba(127,127,127,.24);padding:8px;background:rgba(127,127,127,.03)}
[data-valuation-root] .val-chart{width:100%;height:clamp(420px,62vh,600px);min-height:380px}
[data-valuation-root] .val-empty{padding:22px 16px;font-size:.9rem;line-height:1.55;opacity:.9}
[data-valuation-root] .val-notes{margin:0;padding-left:18px;display:grid;gap:4px;font-size:.8rem;opacity:.82;line-height:1.45}`;

const mountState = new WeakMap();
const isFiniteNum = (v) => typeof v === "number" && Number.isFinite(v);
const isPosNum = (v) => isFiniteNum(v) && v > 0;
const shiftYears = (ym, d) => `${String(Number(ym.slice(0, 4)) + d).padStart(4, "0")}${ym.slice(4)}`;
const fmtVal = (pt, unit) => (pt ? `${pt.value.toFixed(2)} ${unit}` : "관측 없음");

function pickMax(cur, month, value) {
  return !cur || value > cur.value || (value === cur.value && month < cur.month) ? { month, value } : cur;
}

export function summarizeValuation(payload) {
  const months = Array.isArray(payload?.months) ? payload.months : [];
  const s = payload?.series || {};
  const rawCape = Array.isArray(s.cape) ? s.cape : [];
  const rawReal = Array.isArray(s.dfii10) ? s.dfii10 : [];
  const rawEcy = Array.isArray(s.ecy) ? s.ecy : [];
  const capeValues = new Array(months.length);
  const ecyValues = new Array(months.length);
  let high1929 = null;
  let highDotcom = null;
  let capeLatest = null;
  let ecyLatest = null;

  for (let i = 0; i < months.length; i += 1) {
    const ym = typeof months[i] === "string" && YM_RE.test(months[i]) ? months[i] : null;
    const c = ym && isPosNum(rawCape[i]) ? rawCape[i] : null;
    const r = ym && isFiniteNum(rawReal[i]) ? rawReal[i] : null;
    const e = ym && ym >= ECY_START && c !== null && r !== null && isFiniteNum(rawEcy[i]) ? rawEcy[i] : null;
    capeValues[i] = c;
    ecyValues[i] = e;
    if (c !== null) {
      if (ym >= "1929-01" && ym <= "1929-12") high1929 = pickMax(high1929, ym, c);
      if (ym >= "1998-01" && ym <= "2001-12") highDotcom = pickMax(highDotcom, ym, c);
      if (!capeLatest || ym >= capeLatest.month) capeLatest = { month: ym, value: c };
    }
    if (e !== null && (!ecyLatest || ym >= ecyLatest.month)) ecyLatest = { month: ym, value: e };
  }
  return {
    cape: { values: capeValues, high1929, highDotcom, latest: capeLatest },
    ecy: { values: ecyValues, latest: ecyLatest },
  };
}

function padRangeEnd(startYm, lastYm) {
  const startMs = Date.UTC(Number(startYm.slice(0, 4)), Number(startYm.slice(5, 7)) - 1, 1);
  const endMs = Date.UTC(Number(lastYm.slice(0, 4)), Number(lastYm.slice(5, 7)) - 1, 1);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) return `${lastYm}-01`;
  const padMs = Math.max(86400000, Math.round((endMs - startMs) * 0.02));
  return new Date(endMs + padMs).toISOString().slice(0, 10);
}

function computeRange(months, summary, mode) {
  let first = null;
  let last = null;
  for (let i = 0; i < months.length; i += 1) {
    const ym = months[i];
    if (typeof ym !== "string" || !YM_RE.test(ym)) continue;
    if (summary.cape.values[i] === null && summary.ecy.values[i] === null) continue;
    if (!first || ym < first) first = ym;
    if (!last || ym > last) last = ym;
  }
  if (!first || !last || first === last) return null;
  let start = first;
  if (mode === "tips" && last >= ECY_START) start = ECY_START > first ? ECY_START : first;
  else if (mode === "recent") {
    const shifted = shiftYears(last, -15);
    start = shifted > first ? shifted : first;
  }
  if (start >= last) start = first;
  return [`${start}-01`, padRangeEnd(start, last)];
}

function buildPlotSpec(months, summary, rangeMode) {
  const dates = months.map((m) => (typeof m === "string" && YM_RE.test(m) ? `${m}-01` : null));
  const labels = months.map((m) => (typeof m === "string" ? m : ""));
  const xRange = computeRange(months, summary, rangeMode);
  const traces = [
    {
      type: "scatter", mode: "lines", name: "Shiller CAPE (x)", xaxis: "x", yaxis: "y",
      x: dates, y: summary.cape.values, customdata: labels, connectgaps: false,
      line: { color: "#2563eb", width: 2 },
      hovertemplate: "<b>%{customdata}</b><br>CAPE: %{y:.2f}x<extra></extra>",
    },
    {
      type: "scatter", mode: "lines", name: "TIPS ECY (pp)", xaxis: "x2", yaxis: "y2",
      x: dates, y: summary.ecy.values, customdata: labels, connectgaps: false,
      line: { color: "#0f766e", width: 2 },
      hovertemplate: "<b>%{customdata}</b><br>ECY: %{y:.2f}pp<extra></extra>",
    },
  ];
  const capePoints = new Map();
  const addCapePoint = (pt, tag, shortTag, color, isLatest = false) => {
    if (!pt) return;
    const prev = capePoints.get(pt.month);
    capePoints.set(
      pt.month,
      prev
        ? { ...prev, tag: `${prev.tag}·${tag}`, shortTag: `${prev.shortTag}·${shortTag}`, isLatest: prev.isLatest || isLatest }
        : { ...pt, tag, shortTag, color, isLatest },
    );
  };
  addCapePoint(summary.cape.high1929, "1929 최고", "1929", "#d97706");
  addCapePoint(summary.cape.highDotcom, "닷컴 최고", "닷컴", "#dc2626");
  addCapePoint(summary.cape.latest, "최근 CAPE", "최근", "#1d4ed8", true);
  const capePts = [...capePoints.values()];
  if (capePts.length) {
    traces.push({
      type: "scatter", mode: "markers", name: "CAPE 기준점", showlegend: false, xaxis: "x", yaxis: "y",
      cliponaxis: false,
      x: capePts.map((p) => `${p.month}-01`), y: capePts.map((p) => p.value),
      customdata: capePts.map((p) => `${p.tag} (${p.month})`),
      marker: { size: 8, color: capePts.map((p) => p.color), line: { color: "#ffffff", width: 1.5 } },
      hovertemplate: "<b>%{customdata}</b><br>CAPE: %{y:.2f}x<extra></extra>",
    });
  }
  const rangeStartMs = xRange ? Date.parse(`${xRange[0]}T00:00:00Z`) : NaN;
  const rangeEndMs = xRange ? Date.parse(`${xRange[1]}T00:00:00Z`) : NaN;
  const spanMs = rangeEndMs - rangeStartMs;
  const annotations = [];
  for (const p of capePts) {
    const ptDate = `${p.month}-01`;
    if (xRange && (ptDate < xRange[0] || ptDate > xRange[1])) continue;
    const ptMs = Date.parse(`${ptDate}T00:00:00Z`);
    const frac = spanMs > 0 && Number.isFinite(ptMs) ? (ptMs - rangeStartMs) / spanMs : (p.isLatest ? 1 : 0.5);
    const anchorRight = p.isLatest || frac >= 0.68;
    const anchorLeft = !anchorRight && frac <= 0.45;
    annotations.push({
      xref: "x", yref: "y", x: ptDate, y: p.value, showarrow: true, arrowhead: 0, arrowwidth: 1, standoff: 4,
      xanchor: anchorRight ? "right" : anchorLeft ? "left" : "center",
      yanchor: "bottom",
      ax: anchorRight ? -10 : anchorLeft ? 10 : 0,
      ay: p.isLatest ? -16 : -14,
      font: { size: 11 },
      text: p.shortTag,
    });
  }
  if (summary.ecy.latest) {
    const p = summary.ecy.latest;
    traces.push({
      type: "scatter", mode: "markers", name: "ECY 최근 관측", showlegend: false, xaxis: "x2", yaxis: "y2",
      cliponaxis: false,
      x: [`${p.month}-01`], y: [p.value], customdata: [`최근 공통 ECY (${p.month})`],
      marker: { size: 8, color: "#0f766e", line: { color: "#ffffff", width: 1.5 } },
      hovertemplate: "<b>%{customdata}</b><br>ECY: %{y:.2f}pp<extra></extra>",
    });
  } else {
    annotations.push({
      xref: "x2 domain", yref: "y2 domain", x: 0.5, y: 0.5, showarrow: false, font: { size: 12 },
      text: "2003년 이후 공통 ECY 관측치 없음 (1929·2000년 비교 불가)",
    });
  }
  const grid = "rgba(127,127,127,0.18)";
  const layout = {
    autosize: true, paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)",
    margin: { t: 34, r: 22, b: 40, l: 56 }, hovermode: "x",
    legend: { orientation: "h", x: 0, y: 1.09 }, annotations,
    shapes: [{
      type: "line", xref: "x2 domain", x0: 0, x1: 1, yref: "y2", y0: 0, y1: 0,
      line: { color: "rgba(127,127,127,0.7)", width: 1.2, dash: "dot" },
    }],
    xaxis: { type: "date", anchor: "y", matches: "x2", showticklabels: false, gridcolor: grid, showspikes: true, spikemode: "across", spikethickness: 1 },
    xaxis2: { type: "date", anchor: "y2", range: xRange || undefined, autorange: !xRange, hoverformat: "%Y-%m", gridcolor: grid, showspikes: true, spikemode: "across", spikethickness: 1 },
    yaxis: { domain: [0.56, 1], title: { text: "CAPE (x)" }, autorange: true, zeroline: false, gridcolor: grid },
    yaxis2: { domain: [0, 0.42], title: { text: "ECY (pp)" }, autorange: true, zeroline: false, gridcolor: grid },
  };
  return { traces, layout, config: { responsive: true, displaylogo: false, modeBarButtonsToRemove: ["lasso2d", "select2d"] } };
}

function el(doc, tag, cls, text) {
  const node = doc.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function ensureView(mount) {
  const doc = mount.ownerDocument;
  if (doc.head && !doc.getElementById(STYLE_ID)) {
    const style = el(doc, "style", null, CSS_TEXT);
    style.id = STYLE_ID;
    doc.head.appendChild(style);
  }
  if (!mount.id) mount.id = "valuation-view";
  const prev = mountState.get(mount);
  if (prev && mount.contains(prev.root)) return prev;

  const root = el(doc, "section", "val-root");
  root.setAttribute("data-valuation-root", "true");
  root.setAttribute("aria-label", "밸류에이션 비교");
  const head = el(doc, "div", "val-head");
  const titleWrap = el(doc, "div");
  titleWrap.append(
    el(doc, "h2", "val-title", "역사적 밸류에이션 비교 (CAPE · ECY)"),
    el(doc, "p", "val-sub", "높은 CAPE와 낮은 ECY는 서로 다른 맥락의 두 지표이며, 단일 버블 척도나 폭락 예측 신호가 아닙니다."),
  );
  const controls = el(doc, "div", "val-controls");
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "밸류에이션 조회 기간");
  const buttons = new Map();
  for (const [key, label] of RANGES) {
    const btn = el(doc, "button", "val-btn", label);
    btn.type = "button";
    btn.setAttribute("data-valuation-range", key);
    controls.appendChild(btn);
    buttons.set(key, btn);
  }
  head.append(titleWrap, controls);

  const sourceNoteEl = el(doc, "p", "val-source-note", LOCAL_CSV_NOTE);
  sourceNoteEl.setAttribute("role", "note");
  sourceNoteEl.setAttribute("data-valuation-source-note", "local_csv");
  sourceNoteEl.hidden = true;

  const cardsWrap = el(doc, "div", "val-cards");
  const cardRefs = new Map();
  for (const [key, label] of CARDS) {
    const card = el(doc, "div", "val-card");
    card.setAttribute("data-valuation-point", key);
    const valEl = el(doc, "div", "val-card-val", "관측 없음");
    const metaEl = el(doc, "div", "val-card-meta", "");
    card.append(el(doc, "div", "val-card-label", label), valEl, metaEl);
    cardsWrap.appendChild(card);
    cardRefs.set(key, { valEl, metaEl });
  }
  const stage = el(doc, "div", "val-stage");
  const chartEl = el(doc, "div", "val-chart");
  chartEl.id = "valuation-chart";
  chartEl.setAttribute("role", "img");
  chartEl.setAttribute("aria-label", "Shiller CAPE와 TIPS ECY 동기화 시계열 차트");
  const emptyEl = el(doc, "div", "val-empty");
  emptyEl.setAttribute("role", "status");
  emptyEl.hidden = true;
  stage.append(chartEl, emptyEl);

  const notes = el(doc, "ul", "val-notes");
  for (const line of [
    "상단 Shiller CAPE(x)는 관측된 원자료만 표시하며 결측 구간을 보간하지 않습니다. 1929년과 1998–2001년 고점은 실제 관측치에서만 산출합니다.",
    "하단 TIPS ECY(pp)는 2003-01 이후 동일 월의 유효한 양수 CAPE와 10년 TIPS 실질금리(DFII10)가 함께 있을 때만 표시하며, 1929년·2000년에는 비교 불가합니다.",
    "하단의 0 pp 점선은 산술적 중립선일 뿐 기준선이나 임계값이 아닙니다.",
  ]) notes.appendChild(el(doc, "li", null, line));

  const forwardSlotEl = el(doc, "div", "val-forward-slot");
  forwardSlotEl.setAttribute("data-forward-cape-slot", "true");
  root.append(head, sourceNoteEl, cardsWrap, stage, notes, forwardSlotEl);
  mount.replaceChildren(root);

  const state = { root, sourceNoteEl, chartEl, emptyEl, forwardSlotEl, buttons, cardRefs, selectedRange: prev?.selectedRange || "all", months: [], summary: null, plotly: null };
  controls.addEventListener("click", (ev) => {
    const btn = ev.target?.closest?.("button[data-valuation-range]");
    const next = btn && !btn.disabled ? btn.getAttribute("data-valuation-range") : null;
    if (!next || next === state.selectedRange) return;
    state.selectedRange = next;
    syncControls(state, Boolean(state.summary?.cape.latest));
    if (state.summary?.cape.latest) drawChart(state);
  });
  mountState.set(mount, state);
  return state;
}

function syncControls(state, enabled) {
  for (const [key, btn] of state.buttons) {
    btn.disabled = !enabled;
    btn.setAttribute("aria-pressed", key === state.selectedRange ? "true" : "false");
  }
}

function drawChart(state) {
  const lib = state.plotly || (typeof globalThis !== "undefined" ? globalThis.Plotly : null);
  const plotFn = lib && (typeof lib.react === "function" ? lib.react : lib.newPlot);
  if (typeof plotFn !== "function") {
    state.chartEl.hidden = true;
    state.emptyEl.hidden = false;
    state.emptyEl.textContent = "차트 엔진(Plotly)을 불러오지 못해 밸류에이션 그래프를 표시할 수 없습니다.";
    return undefined;
  }
  const { traces, layout, config } = buildPlotSpec(state.months, state.summary, state.selectedRange);
  return plotFn.call(lib, state.chartEl, traces, layout, config);
}

export function renderValuation(mount, payload, plotly) {
  if (!mount) return undefined;
  const state = ensureView(mount);
  const summary = summarizeValuation(payload);
  state.months = Array.isArray(payload?.months) ? payload.months : [];
  state.summary = summary;
  state.plotly = plotly || null;
  state.sourceNoteEl.hidden = payload?.series_meta?.cape?.source_origin !== "local_csv";

  const points = {
    high1929: summary.cape.high1929,
    highDotcom: summary.cape.highDotcom,
    latestCape: summary.cape.latest,
    latestEcy: summary.ecy.latest,
  };
  for (const [key, , unit, okNote, emptyNote] of CARDS) {
    const pt = points[key];
    const ref = state.cardRefs.get(key);
    ref.valEl.textContent = fmtVal(pt, unit);
    ref.metaEl.textContent = pt ? `${pt.month} · ${okNote}` : emptyNote;
  }
  try {
    renderForwardCapeSection(state.forwardSlotEl, payload);
  } catch {
    // Keep historical CAPE/ECY view intact if forward scenario rendering fails.
  }
  const hasCape = Boolean(summary.cape.latest);
  syncControls(state, hasCape);
  if (!hasCape) {
    const lib = state.plotly || (typeof globalThis !== "undefined" ? globalThis.Plotly : null);
    if (lib && typeof lib.purge === "function") lib.purge(state.chartEl);
    state.chartEl.hidden = true;
    state.emptyEl.hidden = false;
    state.emptyEl.textContent = "현재 유효한 Shiller CAPE 관측치가 없습니다. 기존 「레짐·CSV·출처」 탭에서 공식 Shiller 워크북을 업로드하거나 원천 직접 불러오기를 다시 시도해 주세요.";
    return undefined;
  }
  state.emptyEl.hidden = true;
  state.chartEl.hidden = false;
  return drawChart(state);
}
