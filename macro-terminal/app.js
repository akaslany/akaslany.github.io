import { KEYS, parseCSV, toCSV, sensitivity, analogs, regimeStats, validIndexes } from './model.js';
import { fetchWorkbook, mergeWorkbook } from './cape.js';
import { renderValuation } from './valuation.js';
import { buildBubbleMap } from './bubble-map.js';
let capeLoad = 0;

const capeMessage = (text) => { const node = qs('#cape-source-status'); node.hidden = !text; node.textContent = text; };
const isPublicBase = () => state.base?.meta?.distribution === 'fred-public-v1';

async function addCape(file = null) {
  if (!isPublicBase()) return;
  const attempt = ++capeLoad;
  capeMessage('Shiller 원본을 브라우저에서 읽는 중…');
  try {
    if (file && file.size > 8_000_000) throw new Error('파일이 너무 큽니다.');
    const bytes = file ? new Uint8Array(await file.arrayBuffer()) : await fetchWorkbook(state.base.meta.shiller_workbook_url);
    const label = file ? '로컬 XLS를 브라우저에서 읽음' : 'Shiller 공식 XLS를 브라우저에서 직접 읽음';
    const next = mergeWorkbook(state.base, bytes, label);
    if (attempt !== capeLoad) return;
    stopPhase();
    state.payload = next;
    state.isLocal = false;
    initDefaultsForPayload(next);
    renderAll();
    capeMessage(`${label} · CAPE·ECY 값은 GitHub에서 내려받지 않습니다.`);
  } catch {
    if (attempt === capeLoad) capeMessage('Shiller 원본을 읽지 못했습니다. FRED 지표는 계속 표시됩니다. 5번 탭에서 다시 시도하거나 공식 XLS 파일을 열 수 있습니다.');
  }
}

const CORE_KEYS = ['cape', 'cpi_yoy', 'dfii10', 'ecy', 'm2_yoy', 'spread', 'rgdp', 'profits_proxy'];
const DEFAULT_PANELS = ['cape', 'cpi_yoy', 'dfii10', 'ecy'];
const LINE_COLORS = {
  cape: '#1d4ed8', cpi_yoy: '#b91c1c', dfii10: '#0f766e', ecy: '#15803d',
  m2_yoy: '#7c3aed', spread: '#c2410c', rgdp: '#334155', profits_proxy: '#a16207', dgs10: '#64748b'
};
const REGIME_FILLS = [
  'rgba(217,119,6,0.09)', 'rgba(21,128,61,0.08)', 'rgba(185,28,28,0.09)',
  'rgba(124,58,237,0.08)', 'rgba(29,78,216,0.08)', 'rgba(15,118,110,0.10)'
];
const PLOT_CFG = { responsive: true, displaylogo: false, modeBarButtonsToRemove: ['lasso2d', 'select2d'] };
const CAMS = {
  iso: { eye: { x: 1.68, y: 1.67, z: 1.15 } },
  recent: { eye: { x: 0.95, y: 1.05, z: 0.65 }, center: { x: 0.35, y: 0, z: 0.1 } },
  front: { eye: { x: 0.05, y: 2.35, z: 0.25 } },
  side: { eye: { x: 2.35, y: 0.05, z: 0.25 } }
};

const qs = (s) => document.querySelector(s);
const qsa = (s) => Array.from(document.querySelectorAll(s));
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

function el(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'className') node.className = v;
    else if (k === 'text') node.textContent = String(v);
    else if (k === 'href') {
      if (/^(https?:\/\/|\.\/)/.test(String(v))) node.setAttribute('href', String(v));
    } else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of kids.flat()) {
    if (c == null || c === false) continue;
    node.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
  }
  return node;
}

const forceNoGL = new URLSearchParams(location.search).get('nogl') === '1';
const spaceMobile = matchMedia('(max-width: 640px), (hover: none) and (pointer: coarse)');
function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch { return false; }
}

const state = {
  base: null, payload: null, isLocal: false, tab: 'series',
  range: 'all', capeLog: false, panels: [...DEFAULT_PANELS],
  phaseX: 'cpi_yoy', phaseColor: 'dfii10', phaseRegime: 'all', phaseStep: 0, phaseTimer: null, phaseSpeed: 3,
  spaceView: null, spaceGL: null, spaceCamera: CAMS.iso, spaceCameraRevision: 0,
  refIdx: 0, customCape: null, customReal: null, shockPP: 1.0,
  analogKeys: ['cape', 'cpi_yoy', 'dfii10', 'm2_yoy', 'spread'],
  sortKey: 'start', sortDir: 1
};

const allKeys = (p) => {
  const src = Array.isArray(KEYS) ? KEYS : [...CORE_KEYS, 'dgs10'];
  return src.filter((k) => p?.series && k in p.series);
};
const metaOf = (p, k) => p?.series_meta?.[k] || { label_ko: k, unit: '', frequency: 'monthly', status: 'active' };
const isActive = (p, k) => {
  const st = metaOf(p, k).status;
  return st === 'active' && Array.isArray(p?.series?.[k]);
};
const fmt = (v, unit = '', d = 2) => {
  if (!isNum(v)) return '—';
  const digits = unit.includes('USD') || Math.abs(v) >= 1000 ? 0 : (Math.abs(v) >= 100 ? 1 : d);
  return `${v.toLocaleString('ko-KR', { minimumFractionDigits: digits, maximumFractionDigits: digits })}${unit ? (unit === '%' || unit === 'x' ? unit : ` ${unit}`) : ''}`;
};
const latestValid = (p, k) => {
  const arr = p?.series?.[k] || [];
  for (let i = arr.length - 1; i >= 0; i--) if (isNum(arr[i])) return { i, val: arr[i], month: p.months[i] };
  return null;
};
const gdpSizes = (p, idxs) => {
  const rgdp = p.series.rgdp || [];
  const maxValue = Math.max(1, ...rgdp.filter(v => isNum(v) && v > 0));
  const vals = idxs.map((idx) => {
    for (let j = idx; j >= Math.max(0, idx - 2); j--) if (isNum(rgdp[j]) && rgdp[j] > 0) return rgdp[j];
    return null;
  });
  return vals.map((v) => (isNum(v) ? 16 * Math.sqrt(v / maxValue) : 5));
};

function setStatus(text, kind = '') {
  const box = qs('#status');
  box.textContent = text;
  box.className = `status-bar${kind ? ` is-${kind}` : ''}`;
}

function updateStatusBanner() {
  const p = state.payload;
  const sha = p?.meta?.payload_sha256 ? String(p.meta.payload_sha256).slice(0, 10) : 'local';
  const count = allKeys(p).filter((k) => isActive(p, k)).length;
  const tag = state.isLocal ? '로컬 CSV' : '원천 데이터 스냅샷';
  setStatus(`${tag} · 기준월 ${p?.meta?.data_as_of_month || p.months.at(-1)} · 지표 ${count}개(출처 탭 포함) · #${sha}`, state.isLocal ? 'local' : '');
}

function initDefaultsForPayload(p) {
  const avail = CORE_KEYS.filter((k) => isActive(p, k));
  state.panels = DEFAULT_PANELS.filter((k) => avail.includes(k));
  if (!state.panels.length) state.panels = avail.slice(0, 4);
  const macroOpts = allKeys(p).filter((k) => k !== 'cape' && k !== 'rgdp' && isActive(p, k));
  if (!macroOpts.includes(state.phaseX)) state.phaseX = macroOpts[0] || 'cpi_yoy';
  if (!macroOpts.includes(state.phaseColor)) state.phaseColor = 'year';
  const pairIdx = validIndexes(p.series.cape || [], p.series.dfii10 || []);
  const capeIdx = validIndexes(p.series.cape || [], p.series.cape || []);
  state.refIdx = pairIdx.length ? pairIdx[pairIdx.length - 1] : (capeIdx.length ? capeIdx[capeIdx.length - 1] : 0);
  state.customCape = isNum(p.series.cape?.[state.refIdx]) ? Number(p.series.cape[state.refIdx].toFixed(2)) : 30;
  state.customReal = isNum(p.series.dfii10?.[state.refIdx]) ? Number(p.series.dfii10[state.refIdx].toFixed(2)) : 2.0;
  state.analogKeys = ['cape', 'cpi_yoy', 'dfii10', 'm2_yoy', 'spread'].filter((k) => isActive(p, k));
  state.phaseStep = -1;
}

function renderKPIs() {
  const p = state.payload;
  const cards = CORE_KEYS.filter((k) => isActive(p, k)).map((k) => {
    const m = metaOf(p, k);
    const lat = latestValid(p, k);
    const span = m.first_valid && m.last_valid ? `${m.first_valid}–${m.last_valid}` : '커버리지 미상';
    const freq = m.frequency === 'quarterly' ? '분기' : '월간';
    return el('article', { className: 'kpi-card' },
      el('div', { className: 'kpi-head' }, el('span', { text: m.label_ko }), el('span', { text: freq })),
      el('div', { className: 'kpi-val', text: lat ? (k === 'rgdp' ? fmt(lat.val / 1000, '조 달러') : fmt(lat.val, m.unit)) : 'N/A' }),
      el('div', { className: 'kpi-meta', text: lat ? `최신 ${lat.month} · ${span}` : span })
    );
  });
  qs('#kpis').replaceChildren(...cards);
}

function populateControls() {
  const p = state.payload;
  const activeCore = CORE_KEYS.filter((k) => isActive(p, k));
  qs('#series-toggles').replaceChildren(
    el('span', { className: 'ctrl-label', text: '패널' }),
    ...activeCore.map((k) => {
      const cb = el('input', { type: 'checkbox', value: k, checked: state.panels.includes(k), onchange: () => {
        const next = qsa('#series-toggles input:checked').map((n) => n.value);
        if (!next.length) { cb.checked = true; return; }
        state.panels = next;
        renderSeries();
      } });
      return el('label', {}, cb, metaOf(p, k).label_ko);
    })
  );

  const macroKeys = allKeys(p).filter((k) => k !== 'cape' && k !== 'rgdp' && isActive(p, k));
  const fillSelect = (sel, opts, cur) => {
    qs(sel).replaceChildren(...opts.map(([v, t]) => el('option', { value: v, text: t, selected: v === cur })));
  };
  const mOpts = macroKeys.map((k) => [k, `${metaOf(p, k).label_ko}${k === 'dgs10' ? ' (명목)' : ''}`]);
  const cOpts = [...mOpts, ['year', '연도 (시간)']];
  fillSelect('#phase-x', mOpts, state.phaseX);
  fillSelect('#phase-color', cOpts, state.phaseColor);
  fillSelect('#phase-regime', [['all', '전체 기간'], ...(p.regimes || []).map((r) => [r.id, r.label_ko])], state.phaseRegime);

  const refIdxs = validIndexes(p.series.cape || [], p.series.dfii10 || []);
  const fallbackIdxs = refIdxs.length ? refIdxs : validIndexes(p.series.cape || [], p.series.cape || []);
  const refOpts = [...fallbackIdxs].reverse().filter((_, idx) => idx < 36 || idx % 6 === 0)
    .map((i) => [String(i), `${p.months[i]} (CAPE ${fmt(p.series.cape[i], 'x', 1)})`]);
  fillSelect('#scen-ref', refOpts, String(state.refIdx));
  qs('#scen-cape').value = state.customCape;
  qs('#scen-real').value = state.customReal;
  qs('#scen-shock').value = state.shockPP;

  const dimPool = CORE_KEYS.filter((k) => k !== 'rgdp' && isActive(p, k));
  qs('#scen-dims').replaceChildren(
    el('span', { className: 'ctrl-label', text: '비교 축(3+)' }),
    ...dimPool.map((k) => {
      const cb = el('input', { type: 'checkbox', value: k, checked: state.analogKeys.includes(k), onchange: () => {
        const next = qsa('#scen-dims input:checked').map((n) => n.value);
        if (next.length < 3) { cb.checked = true; return; }
        state.analogKeys = next;
        renderScenario();
      } });
      return el('label', {}, cb, metaOf(p, k).label_ko);
    })
  );
}

function renderSeries() {
  const p = state.payload;
  const lastM = p.months[p.months.length - 1];
  const startMap = { all: p.months[0], '1947': '1947-01', '1962': '1962-01', '2003': '2003-01', '2013': '2013-01' };
  const xStart = startMap[state.range] > p.months[0] ? startMap[state.range] : p.months[0];
  const panels = state.panels.filter((k) => isActive(p, k));
  const traces = [];
  const layout = {
    margin: { l: 58, r: 18, t: 16, b: 36 },
    paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff',
    font: { family: getComputedStyle(document.body).fontFamily, size: 11, color: '#18181b' },
    hovermode: 'x', showlegend: false,
    grid: { rows: panels.length, columns: 1, subplots: panels.map((_, i) => [`xy${i ? i + 1 : ''}`]), roworder: 'top to bottom' },
    xaxis: { range: [xStart, lastM], showspikes: true, spikemode: 'across', spikesnap: 'cursor', spikecolor: '#78716c', spikethickness: 1, gridcolor: '#f1efe9' },
    shapes: []
  };

  (p.regimes || []).forEach((r, idx) => {
    const x1 = r.end > lastM ? lastM : r.end;
    if (r.start <= lastM) {
      layout.shapes.push({ type: 'rect', xref: 'x', yref: 'paper', x0: r.start, x1, y0: 0, y1: 1, fillcolor: REGIME_FILLS[idx % REGIME_FILLS.length], line: { width: 0 }, layer: 'below' });
    }
  });
  qs('#series-regimes').replaceChildren(...(p.regimes || []).map((r, idx) =>
    el('span', { className: 'regime-item' },
      el('span', { className: 'regime-swatch', style: `background:${REGIME_FILLS[idx % REGIME_FILLS.length].replace(/0\.\d+\)/, '0.45)')}` }),
      `${r.label_ko} (${r.start}–${r.end > lastM ? lastM : r.end})`
    )
  ));

  panels.forEach((k, idx) => {
    const yAxis = `y${idx ? idx + 1 : ''}`;
    const m = metaOf(p, k);
    const vals = p.series[k];
    const isQ = m.frequency === 'quarterly';
    if (k === 'm2_yoy' || k === 'spread') {
      traces.push({
        type: 'scatter', mode: 'lines', x: p.months, y: vals.map((v) => (isNum(v) ? Math.min(v, 0) : null)),
        xaxis: 'x', yaxis: yAxis, fill: 'tozeroy', fillcolor: 'rgba(185,28,28,0.22)', line: { width: 0 }, hoverinfo: 'skip'
      });
    }
    traces.push({
      type: 'scatter', mode: isQ ? 'markers' : 'lines', x: p.months, y: vals, xaxis: 'x', yaxis: yAxis,
      name: m.label_ko, connectgaps: false,
      line: { color: LINE_COLORS[k] || '#1d4ed8', width: 1.7 },
      marker: { color: LINE_COLORS[k] || '#1d4ed8', size: isQ ? 3.5 : 3 },
      hovertemplate: `${m.label_ko}: %{y:.2f} ${m.unit}<extra></extra>`
    });
    layout[`yaxis${idx ? idx + 1 : ''}`] = {
      title: { text: `${m.label_ko} (${m.unit})`, font: { size: 11 } },
      type: k === 'cape' && state.capeLog ? 'log' : 'linear',
      gridcolor: '#f1efe9', zerolinecolor: '#cbd5e1', automargin: true
    };
  });
  Plotly.react(qs('#series-chart'), traces, layout, PLOT_CFG);
}

function getPhaseIndexes() {
  const p = state.payload;
  let idxs = validIndexes(p.series[state.phaseX] || [], p.series.cape || []);
  if (state.phaseRegime !== 'all') {
    const r = (p.regimes || []).find((x) => x.id === state.phaseRegime);
    if (r) idxs = idxs.filter((i) => p.months[i] >= r.start && p.months[i] <= r.end);
  }
  return idxs;
}

function renderPhase() {
  const p = state.payload;
  const idxs = getPhaseIndexes();
  const slider = qs('#phase-slider');
  if (!idxs.length) {
    qs('#phase-hud').replaceChildren(el('span', { text: '선택한 변수 조합에 공통 관측월이 없습니다.' }));
    Plotly.react(qs('#phase-chart'), [], { annotations: [{ text: '공통 관측 데이터 없음', showarrow: false }] }, PLOT_CFG);
    return;
  }
  slider.max = String(idxs.length - 1);
  if (state.phaseStep < 0 || state.phaseStep >= idxs.length) state.phaseStep = idxs.length - 1;
  slider.value = String(state.phaseStep);

  const curIdx = idxs[state.phaseStep];
  const curMonth = p.months[curIdx];
  qs('#phase-step-label').textContent = `시점: ${curMonth}`;
  const hudKeys = ['cape', state.phaseX, state.phaseColor === 'year' ? 'dfii10' : state.phaseColor, 'ecy', 'rgdp']
    .filter((v, i, a) => a.indexOf(v) === i && isActive(p, v));
  qs('#phase-hud').replaceChildren(
    el('span', { className: 'hud-item' }, '기준월', el('strong', { text: curMonth })),
    ...hudKeys.map((k) => el('span', { className: 'hud-item' }, metaOf(p, k).label_ko, el('strong', { text: fmt(p.series[k][curIdx], metaOf(p, k).unit) })))
  );

  const sub = idxs.slice(0, state.phaseStep + 1);
  const xArr = p.series[state.phaseX];
  const cKey = state.phaseColor;
  const cVals = sub.map((i) => (cKey === 'year' ? Number(p.months[i].slice(0, 4)) : p.series[cKey][i]));
  const xm = metaOf(p, state.phaseX);
  const cm = cKey === 'year' ? { label_ko: '연도', unit: '' } : metaOf(p, cKey);
  const sizes = gdpSizes(p, sub);

  const traces = [
    {
      type: 'scatter', mode: 'lines', x: idxs.map((i) => xArr[i]), y: idxs.map((i) => p.series.cape[i]),
      line: { color: 'rgba(120,113,108,0.22)', width: 1 }, hoverinfo: 'skip', showlegend: false
    },
    {
      type: 'scatter', mode: 'lines+markers',
      x: sub.map((i) => xArr[i]), y: sub.map((i) => p.series.cape[i]),
      text: sub.map((i) => `${p.months[i]}<br>${xm.label_ko}: ${fmt(xArr[i], xm.unit)}<br>CAPE: ${fmt(p.series.cape[i], 'x')}<br>${cm.label_ko}: ${cKey === 'year' ? p.months[i].slice(0, 4) : fmt(p.series[cKey][i], cm.unit)}<br>실질GDP: ${fmt(p.series.rgdp?.[i], metaOf(p, 'rgdp').unit)}`),
      hovertemplate: '%{text}<extra></extra>',
      line: { color: 'rgba(24,24,27,0.35)', width: 1.2 },
      marker: { size: sizes, color: cVals, colorscale: 'RdBu', reversescale: true, showscale: true, colorbar: { title: { text: cm.label_ko, font: { size: 11 } }, thickness: 12 }, line: { color: '#ffffff', width: 0.5 } },
      showlegend: false
    },
    {
      type: 'scatter', mode: 'markers+text', x: [xArr[curIdx]], y: [p.series.cape[curIdx]],
      text: [curMonth], textposition: 'top center', hoverinfo: 'skip', showlegend: false,
      marker: { size: 13, color: '#18181b', line: { color: '#ffffff', width: 2 } }
    }
  ];
  Plotly.react(qs('#phase-chart'), traces, {
    margin: { l: 58, r: 24, t: 18, b: 48 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff',
    xaxis: { title: `${xm.label_ko} (${xm.unit})`, gridcolor: '#f1efe9', zerolinecolor: '#94a3b8' },
    yaxis: { title: 'Shiller CAPE (x)', gridcolor: '#f1efe9' }
  }, PLOT_CFG);
}

function stopPhase() {
  if (state.phaseTimer) { clearInterval(state.phaseTimer); state.phaseTimer = null; }
  const btn = qs('#phase-play');
  if (btn) btn.textContent = '재생';
}

function renderSpaceReferences(selector, references) {
  qs(selector).replaceChildren(...references.map(({ kind, label, month, row }) =>
    el('li', { className: `space-ref-${kind}` },
      el('span', { 'aria-hidden': 'true', text: kind === 'event' ? '◇ ' : '◆ ' }),
      `${label} · ${month ? `${month} · ` : ''}${row ? `CAPE ${row.cape.toFixed(2)}x` : '차트 관측 없음'}`
    )
  ));
}

function saveSpaceCamera(changes) {
  if (changes['scene.camera']) state.spaceCamera = structuredClone(changes['scene.camera']);
}

async function drawSpace() {
  const target = qs('#space-chart');
  const viewControl = qs('#space-view');
  const compact = spaceMobile.matches;
  const restricted = compact || forceNoGL || state.spaceGL === false;
  const preferred = state.spaceView || '3d';
  let view = preferred === '3d' && restricted ? 'time' : preferred;
  const options = {
    view, compact,
    log: qs('#space-scale').value === 'log',
    historicalLog: qs('#space-history-scale').value === 'log',
    color: qs('#space-color').value,
    bands: qs('#space-bands').checked,
    camera: structuredClone(state.spaceCamera),
    cameraRevision: state.spaceCameraRevision,
    fontFamily: getComputedStyle(document.body).fontFamily,
  };
  let { current, historical } = buildBubbleMap(state.payload, options);
  if (view === '3d' && current.count >= 2 && state.spaceGL === null) state.spaceGL = hasWebGL();
  const canUse3D = !restricted && current.count >= 2 && state.spaceGL !== false;
  if (view === '3d' && !canUse3D) {
    view = 'time';
    ({ current, historical } = buildBubbleMap(state.payload, { ...options, view }));
  }
  viewControl.querySelector('[value="3d"]').disabled = !canUse3D;
  viewControl.value = view;
  qs('#space-controls').hidden = !current.count;
  qs('#space-cams').hidden = view !== '3d';
  qs('#space-bands-wrap').hidden = view === 'cpi' || current.count < 2;
  qs('#space-fallback-note').hidden = !current.count || !(restricted || state.spaceGL === false);
  qs('#space-band-key').hidden = !current.periods.length;
  qs('#space-periods').replaceChildren(...current.periods.map(({ label, color }) =>
    el('li', { className: 'regime-item' },
      el('span', { className: 'regime-swatch', 'aria-hidden': 'true', style: `--period-color: ${color}` }), label)
  ));
  renderSpaceReferences('#space-references', current.references);
  renderSpaceReferences('#space-history-references', historical.references);

  const historyTarget = qs('#space-history-chart');
  historyTarget.hidden = !historical.count;
  qs('#space-history-empty').hidden = Boolean(historical.count);
  qs('#space-history-scale-wrap').hidden = !historical.count;
  if (historical.count) await Plotly.react(historyTarget, historical.traces, historical.layout, PLOT_CFG);
  else if (historyTarget.data) Plotly.purge(historyTarget);

  target.hidden = !current.count;
  qs('#space-empty').hidden = Boolean(current.count);
  if (target.data && (!current.count || (target.dataset.view === '3d') !== (view === '3d'))) Plotly.purge(target);
  target.dataset.view = view;
  if (!current.count || state.tab !== 'space') return;
  try {
    await Plotly.react(target, current.traces, current.layout, PLOT_CFG);
    if (view === '3d') {
      if (!target.querySelector('canvas') || target.querySelector('.no-webgl')) throw new Error('WebGL canvas unavailable');
      target.removeListener('plotly_relayout', saveSpaceCamera);
      target.on('plotly_relayout', saveSpaceCamera);
    }
  } catch (error) {
    if (view !== '3d') throw error;
    state.spaceGL = false;
    void renderSpace();
  }
}

let spaceDrawing = false;
let spaceDirty = false;
async function renderSpace() {
  spaceDirty = true;
  if (spaceDrawing) return;
  spaceDrawing = true;
  try {
    while (spaceDirty && state.payload && state.tab === 'space') {
      spaceDirty = false;
      await drawSpace();
    }
  } finally {
    spaceDrawing = false;
  }
}

function renderScenario(renderCharts = true) {
  if (!isActive(state.payload, 'cape')) {
    qs('#scen-metrics').textContent = 'Shiller CAPE를 불러오면 민감도와 유사 국면을 계산합니다.';
    qs('#scen-analogs-wrap').replaceChildren();
    for (const selector of ['#scenario-sens-chart', '#scenario-analog-chart']) {
      const node = qs(selector);
      if (node.data) Plotly.purge(node);
    }
    return;
  }
  const p = state.payload;
  const cape = Number(state.customCape);
  const real = Number(state.customReal);
  const shock = Number(state.shockPP);
  qs('#scen-shock-label').textContent = `실질금리 충격: ${shock >= 0 ? '+' : ''}${shock.toFixed(2)}pp`;

  const ecyNow = isNum(cape) && cape > 0 && isNum(real) ? (100 / cape) - real : null;
  const res = sensitivity(cape, real, shock);
  const validRes = res && isNum(res.level) && isNum(res.changePct);

  qs('#scen-metrics').replaceChildren(
    el('div', { className: 'kpi-card' },
      el('div', { className: 'kpi-head' }, el('span', { text: '기준 시점 · 입력 ECY' }), el('span', { text: p.months[state.refIdx] || '—' })),
      el('div', { className: 'kpi-val', text: fmt(ecyNow, 'pp') }),
      el('div', { className: 'kpi-meta', text: `CAPE ${fmt(cape, 'x')} · 실질금리 ${fmt(real, '%')}` })
    ),
    el('div', { className: 'kpi-card' },
      el('div', { className: 'kpi-head' }, el('span', { text: '조건부 CAPE (ECY 불변 가정)' }), el('span', { text: '비예측' })),
      el('div', { className: 'kpi-val', text: validRes ? fmt(res.level, 'x') : '산출 불가' }),
      el('div', { className: 'kpi-meta', text: validRes ? `충격 후 실질금리 ${fmt(real + shock, '%')}` : '분모(100/CAPE + 충격) ≤ 0' })
    ),
    el('div', { className: 'kpi-card' },
      el('div', { className: 'kpi-head' }, el('span', { text: '조건부 변화율' }), el('span', { text: `${shock >= 0 ? '+' : ''}${shock.toFixed(2)}pp` })),
      el('div', { className: 'kpi-val', text: validRes ? `${res.changePct >= 0 ? '+' : ''}${res.changePct.toFixed(1)}%` : '—' }),
      el('div', { className: 'kpi-meta', text: '할인율 민감도 기계적 산출치' })
    )
  );

  const matches = analogs(p, state.refIdx, state.analogKeys, 3) || [];
  const tbl = el('table', { className: 'data-table' },
    el('thead', {}, el('tr', {}, ...['순위', '유사 시점', 'Z-거리', '공통 차원', '당시 CAPE', '60개월 후 실제 CAPE'].map((h) => el('th', { text: h })))),
    el('tbody', {}, ...(matches.length ? matches.map((a, idx) => {
      const dimTxt = Array.isArray(a.dimensions) ? `${a.dimensions.length}개` : `${a.dimensions ?? '—'}개`;
      const c0 = Number.isInteger(a.index) ? p.series.cape?.[a.index] : null;
      const c60 = a.forward60?.[60];
      const chg = isNum(c0) && c0 > 0 && isNum(c60) ? ` (${((c60 / c0 - 1) * 100).toFixed(1)}%)` : '';
      return el('tr', {},
        el('td', { text: `#${idx + 1}` }), el('td', { text: a.month }),
        el('td', { text: fmt(a.distance, '', 2) }), el('td', { text: dimTxt }),
        el('td', { text: fmt(c0, 'x') }), el('td', { text: isNum(c60) ? `${fmt(c60, 'x')}${chg}` : '기준월 내 관측 없음' })
      );
    }) : [el('tr', {}, el('td', { colspan: '6', text: '공통 관측 차원(3개 이상)을 만족하는 과거 유사 국면이 없습니다.' }))]))
  );
  qs('#scen-analogs-wrap').replaceChildren(tbl);
  if (!renderCharts) return;

  const shocks = Array.from({ length: 56 }, (_, i) => Number((-2.5 + i * 0.1).toFixed(2)));
  const levels = shocks.map((s) => { const r = sensitivity(cape, real, s); return r && isNum(r.level) ? r.level : null; });
  Plotly.react(qs('#scenario-sens-chart'), [
    { type: 'scatter', mode: 'lines', x: shocks, y: levels, line: { color: '#1d4ed8', width: 2 }, name: '조건부 CAPE', hovertemplate: '충격 %{x:+.2f}pp → CAPE %{y:.2f}x<extra></extra>' },
    ...(validRes ? [{ type: 'scatter', mode: 'markers', x: [shock], y: [res.level], marker: { size: 10, color: '#b91c1c' }, name: '현재 설정', hovertemplate: '선택 충격 %{x:+.2f}pp → %{y:.2f}x<extra></extra>' }] : [])
  ], {
    margin: { l: 50, r: 16, t: 12, b: 42 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', showlegend: false,
    xaxis: { title: '실질금리 충격 (pp)', gridcolor: '#f1efe9', zerolinecolor: '#94a3b8' },
    yaxis: { title: '조건부 CAPE (x)', gridcolor: '#f1efe9' }
  }, PLOT_CFG);

  const analogColors = ['#1d4ed8', '#0f766e', '#c2410c'];
  const analogTraces = matches.filter(a => Array.isArray(a.forward60)).map((a, idx) => {
    const path = a.forward60;
    return {
      type: 'scatter', mode: 'lines', x: path.map((_, m) => m), y: path,
      name: `${a.month} (d=${fmt(a.distance, '', 2)})`, line: { color: analogColors[idx % 3], width: 2 },
      hovertemplate: `${a.month} +%{x}개월: CAPE %{y:.2f}x<extra></extra>`
    };
  });
  Plotly.react(qs('#scenario-analog-chart'), analogTraces, {
    margin: { l: 50, r: 16, t: 12, b: 42 }, paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff',
    legend: { orientation: 'h', y: 1.12, font: { size: 11 } },
    xaxis: { title: '유사 시점 이후 경과 개월 (실제 과거 경로)', gridcolor: '#f1efe9' },
    yaxis: { title: '실제 CAPE (x)', gridcolor: '#f1efe9' },
    annotations: analogTraces.length ? [] : [{ text: '표시할 과거 유사 국면 없음', showarrow: false }]
  }, PLOT_CFG);
}

function renderRegimes() {
  const p = state.payload;
  const rows = [...(regimeStats(p) || [])];
  const cols = CORE_KEYS.filter((k) => isActive(p, k));
  rows.sort((a, b) => {
    const va = state.sortKey === 'start' ? a.start : (state.sortKey === 'label' ? a.label_ko : a.values?.[state.sortKey]?.mean);
    const vb = state.sortKey === 'start' ? b.start : (state.sortKey === 'label' ? b.label_ko : b.values?.[state.sortKey]?.mean);
    if (va == null && vb == null) return 0;
    if (va == null) return 1;
    if (vb == null) return -1;
    return (va < vb ? -1 : va > vb ? 1 : 0) * state.sortDir;
  });

  const th = (key, label) => el('th', {
    className: 'sortable',
    text: `${label}${state.sortKey === key ? (state.sortDir > 0 ? ' ▲' : ' ▼') : ''}`,
    onclick: () => { state.sortDir = state.sortKey === key ? -state.sortDir : -1; state.sortKey = key; renderRegimes(); }
  });
  const head = el('thead', {}, el('tr', {}, th('label', '레짐'), th('start', '기간'), ...cols.map((k) => th(k, metaOf(p, k).label_ko))));
  const body = el('tbody', {}, ...rows.map((r) => el('tr', {},
    el('td', { text: r.label_ko }),
    el('td', { text: `${r.start}–${r.end}` }),
    ...cols.map((k) => {
      const cell = r.values?.[k];
      const has = cell && isNum(cell.mean) && cell.n > 0;
      return el('td', {}, has ? fmt(cell.mean, metaOf(p, k).unit) : 'N/A', el('span', { className: 'cell-sub', text: `n=${cell?.n ?? 0}` }));
    })
  )));
  qs('#regime-table').replaceChildren(head, body);
}

function renderProvenance() {
  const p = state.payload;
  const keys = Object.keys(p.series_meta || {});
  const tbl = el('table', { className: 'data-table prov-table' },
    el('thead', {}, el('tr', {}, ...['지표', '키', '단위·빈도', '관측 기간', '유효수', '상태', '기준 및 원천'].map((h) => el('th', { text: h })))),
    el('tbody', {}, ...keys.map((k) => {
      const m = metaOf(p, k);
      const links = (m.source_url || '').split(' + ').filter(u => /^https:\/\//.test(u)).map(u =>
        el('a', { href: u, target: '_blank', rel: 'noopener noreferrer', text: ` ${new URL(u).hostname}` }));
      return el('tr', {},
        el('td', { text: m.label_ko }), el('td', { text: k }),
        el('td', { text: `${m.unit || '—'} · ${m.frequency === 'quarterly' ? '분기' : '월간'}` }),
        el('td', { text: m.first_valid && m.last_valid ? `${m.first_valid}–${m.last_valid}` : '—' }),
        el('td', { text: String(m.valid_count ?? '—') }), el('td', { text: m.status || 'active' }),
        el('td', {}, m.convention_ko || '', ...links)
      );
    }))
  );
  qs('#prov-table-wrap').replaceChildren(tbl);
  const notes = [...(p.meta?.methodology_notes_ko || []), ...(p.meta?.shiller_note ? [`Shiller 원천 메모: ${p.meta.shiller_note}`] : [])];
  qs('#prov-notes').replaceChildren(
    el('strong', { text: '방법론 및 유의사항' }),
    el('ul', {}, ...notes.map((n) => el('li', { text: n })))
  );
}

function renderActiveTab() {
  if (!state.payload) return;
  if (state.tab === 'series') renderSeries();
  else if (state.tab === 'phase') renderPhase();
  else if (state.tab === 'space') renderSpace();
  else if (state.tab === 'scenario') renderScenario(true);
  else if (state.tab === 'regimes') renderRegimes();
  else if (state.tab === 'valuation') renderValuation(qs('#valuation-view'), state.payload, window.Plotly);
}

function switchTab(tab) {
  stopPhase();
  state.tab = tab;
  qsa('[data-tab]').forEach((b) => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
  });
  qsa('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== tab; });
  renderActiveTab();
}

function renderAll() {
  updateStatusBanner();
  renderKPIs();
  populateControls();
  renderRegimes();
  renderProvenance();
  renderScenario(state.tab === 'scenario');
  renderActiveTab();
}

function bindEvents() {
  qsa('[data-tab]').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  qsa('[data-range]').forEach((b) => b.addEventListener('click', () => {
    state.range = b.dataset.range;
    qsa('[data-range]').forEach((n) => n.classList.toggle('active', n === b));
    renderSeries();
  }));
  qsa('[data-scale]').forEach((b) => b.addEventListener('click', () => {
    state.capeLog = b.dataset.scale === 'log';
    qsa('[data-scale]').forEach((n) => n.classList.toggle('active', n === b));
    renderSeries();
  }));
  qs('#phase-x').addEventListener('change', (e) => { stopPhase(); state.phaseX = e.target.value; state.phaseStep = -1; renderPhase(); });
  qs('#phase-color').addEventListener('change', (e) => { state.phaseColor = e.target.value; renderPhase(); });
  qs('#phase-regime').addEventListener('change', (e) => { stopPhase(); state.phaseRegime = e.target.value; state.phaseStep = -1; renderPhase(); });
  qs('#phase-speed').addEventListener('change', (e) => { state.phaseSpeed = Number(e.target.value); });
  qs('#phase-slider').addEventListener('input', (e) => { stopPhase(); state.phaseStep = Number(e.target.value); renderPhase(); });
  qs('#phase-play').addEventListener('click', () => {
    if (state.phaseTimer) { stopPhase(); return; }
    const idxs = getPhaseIndexes();
    if (!idxs.length) return;
    if (state.phaseStep >= idxs.length - 1) state.phaseStep = 0;
    qs('#phase-play').textContent = '정지';
    state.phaseTimer = setInterval(() => {
      state.phaseStep = Math.min(idxs.length - 1, state.phaseStep + state.phaseSpeed);
      renderPhase();
      if (state.phaseStep >= idxs.length - 1) stopPhase();
    }, 120);
  });

  qs('#space-view').addEventListener('change', (e) => { state.spaceView = e.target.value; renderSpace(); });
  for (const selector of ['#space-scale', '#space-color', '#space-bands', '#space-history-scale']) {
    qs(selector).addEventListener('change', renderSpace);
  }
  qsa('[data-cam]').forEach((b) => b.addEventListener('click', () => {
    state.spaceCamera = CAMS[b.dataset.cam];
    state.spaceCameraRevision += 1;
    renderSpace();
  }));
  spaceMobile.addEventListener('change', () => { if (state.tab === 'space') renderSpace(); });
  qs('#space-chart').addEventListener('webglcontextlost', (e) => {
    if (e.target.tagName !== 'CANVAS') return;
    e.stopPropagation();
    state.spaceGL = false;
    renderSpace();
  }, true);

  qs('#scen-ref').addEventListener('change', (e) => {
    state.refIdx = Number(e.target.value);
    const p = state.payload;
    if (isNum(p.series.cape?.[state.refIdx])) state.customCape = Number(p.series.cape[state.refIdx].toFixed(2));
    if (isNum(p.series.dfii10?.[state.refIdx])) state.customReal = Number(p.series.dfii10[state.refIdx].toFixed(2));
    qs('#scen-cape').value = state.customCape;
    qs('#scen-real').value = state.customReal;
    renderScenario(true);
  });
  qs('#scen-cape').addEventListener('input', (e) => { state.customCape = Number(e.target.value); renderScenario(true); });
  qs('#scen-real').addEventListener('input', (e) => { state.customReal = Number(e.target.value); renderScenario(true); });
  qs('#scen-shock').addEventListener('input', (e) => {
    state.shockPP = Number(e.target.value);
    qsa('[data-shock]').forEach((n) => n.classList.toggle('active', Number(n.dataset.shock) === state.shockPP));
    renderScenario(true);
  });
  qsa('[data-shock]').forEach((b) => b.addEventListener('click', () => {
    state.shockPP = Number(b.dataset.shock);
    qs('#scen-shock').value = state.shockPP;
    qsa('[data-shock]').forEach((n) => n.classList.toggle('active', n === b));
    renderScenario(true);
  }));

  qs('#csv-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    ++capeLoad;
    try {
      const parsed = parseCSV(await file.text(), state.base);
      state.payload = parsed;
      state.isLocal = true;
      capeMessage('');
      initDefaultsForPayload(parsed);
      renderAll();
      setStatus(`로컬 CSV 적용 완료: ${file.name} (${parsed.months.length}개월)`, 'local');
    } catch (err) {
      setStatus(`CSV 오류: ${err?.message || '형식을 확인하세요.'}`, 'error');
    }
  });
  qs('#csv-export').addEventListener('click', () => {
    if (!state.payload) return;
    const blob = new Blob([toCSV(state.payload.meta.cape_in_browser ? state.base : state.payload)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = el('a', { download: 'macro_monthly_export.csv' });
    a.href = url;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  qs('#csv-reset').addEventListener('click', () => {
    if (!state.base) return;
    ++capeLoad;
    state.payload = state.base;
    state.isLocal = false;
    qs('#csv-input').value = '';
    initDefaultsForPayload(state.base);
    renderAll();
    if (isPublicBase()) void addCape();
  });
  qs('#cape-retry').addEventListener('click', () => { void addCape(); });
  qs('#cape-file').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) void addCape(file);
    e.target.value = '';
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      qsa(`#panel-${state.tab} .js-plotly-plot`).forEach((node) => Plotly.Plots.resize(node));
    }, 120);
  });
}

async function boot() {
  bindEvents();
  try {
    const res = await fetch('./data/macro_monthly.v1.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.base = data;
    state.payload = data;
    initDefaultsForPayload(data);
    renderAll();
    if (isPublicBase()) {
      qs('#cape-retry').hidden = !data.meta.shiller_workbook_url;
      qs('#cape-file-label').hidden = false;
      void addCape();
    }
  } catch (err) {
    setStatus(`데이터 로드 실패 (${err?.message || '오류'}). 탭 5에서 로컬 CSV를 불러올 수 있습니다.`, 'error');
  }
}

boot();
