import {
  validate,
  ratio,
  balance,
  dedupeFacilities,
  evaluateEvent,
  stress,
  gpuScenario,
  absScenario,
  COVERAGE_SEGMENTS,
  loadCoverageV2,
  classifyObservedAmount,
  filterCoverageV2,
  summarizeCoverageV2,
  checkCurrencyCompatibility
} from './model.mjs?v=b5f2e9ed19f49155';

const SVG_NS = 'http://www.w3.org/2000/svg';

const STRESS_DEFAULTS = Object.freeze({
  appraisal: '100',
  debt: '60',
  maintenanceLtv: '70',
  priceDrop: '20',
  saleDiscount: '20',
  cfads: '16',
  annualPrincipal: '10',
  interestRate: '6'
});

const GPU_SCENARIO_DEFAULTS = Object.freeze({
  baseline: '20',
  m1Low: '0.80',
  m1Base: '1.00',
  m1High: '1.20',
  m2Low: '0.85',
  m2Base: '1.05',
  m2High: '1.25'
});

const ABS_SCENARIO_DEFAULTS = Object.freeze({
  y1Low: '20',
  y1Base: '25',
  y1High: '30',
  y2Low: '24',
  y2Base: '30',
  y2High: '36',
  mixPct: '50'
});

const ABS_SOURCE_CARDS = [
  {
    ids: ['crefc'],
    title: 'CREFC · 미국 DC ABS 총발행 및 추적 CMBS',
    scope: '미국 데이터센터 ABS 단독 총발행과 추적 CMBS 포함 합계를 별도 범위로 구분합니다. 권리 미확정 상태에서는 수치를 반입하지 않습니다.'
  },
  {
    ids: ['sfa'],
    title: 'SFA · 결합 유동화 잔액 vs 독립 에소테릭 비중',
    scope: '결합 유동화 잔액과 독립 에소테릭 ABS 비중 점추정은 서로 다른 분모·범위이므로 동일 축 병합, 선형 보간, 역산을 금지합니다.'
  },
  {
    ids: ['sifma', 'sifma_fact'],
    title: 'SIFMA · 미국 ABS 시장 분모 (방법론 기준 A)',
    scope: 'Guggenheim 집계와 포괄 범위 및 방법론이 다르므로 미정합 분모에 대한 단순 비율(%) 표시를 숨깁니다.'
  },
  {
    ids: ['guggenheim', 'gugg'],
    title: 'Guggenheim · 미국 ABS 시장 분모 (방법론 기준 B)',
    scope: 'SIFMA 집계와 방법론이 불일치하여 정합 분자·분모 확인 전까지 비율 열을 노출하지 않습니다.'
  }
];

const JULY_RULE_CARDS = [
  {
    ids: ['sec-july', 'sec'],
    title: 'SEC 직원 의견서 (2026-07-29 · §3(a)(79) 범위 한정)',
    summary: '특정 사실관계와 구조를 갖춘 데이터센터 유동화 거래에 한정된 직원 수준의 무조치·해석 범위입니다. 전체 데이터센터 ABS나 GPU 담보 대출 전반에 대한 포괄 면제 또는 안전 보증으로 해석할 수 없습니다.'
  },
  {
    ids: ['boe-july', 'boe'],
    title: '영란은행(BoE) 2026년 7월 금융안정보고서 (§2.3)',
    summary: 'AI 데이터센터·컴퓨팅 인프라 자금조달의 현금흐름·만기 불일치 및 리파이낸싱 취약성은 개별 계약 구조(임차인 집중도, 잔존 기간, 담보 처분 조건)에 의존적임을 명시합니다.'
  }
];

/* Safe DOM helpers (zero innerHTML) */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(props)) {
    if (val === undefined || val === null) continue;
    if (key === 'className') {
      node.className = val;
    } else if (key === 'text') {
      node.textContent = String(val);
    } else if (key === 'dataset') {
      for (const [dk, dv] of Object.entries(val)) {
        node.dataset[dk] = String(dv);
      }
    } else {
      node.setAttribute(key, String(val));
    }
  }
  for (const child of children) {
    if (child === undefined || child === null || child === false) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      node.appendChild(document.createTextNode(String(child)));
    } else {
      node.appendChild(child);
    }
  }
  return node;
}

function svgEl(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) {
      node.setAttribute(k, String(v));
    }
  }
  if (text !== null) {
    node.textContent = String(text);
  }
  return node;
}

function isSafeHttpsUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function makeExternalLink(url, label, className = '') {
  if (!isSafeHttpsUrl(url)) {
    return el('span', { className: 'badge badge-amber', text: '유효한 HTTPS 링크 없음' });
  }
  return el('a', {
    href: url,
    target: '_blank',
    rel: 'noopener noreferrer',
    className: className || undefined,
    text: `${label} ↗`
  });
}

function parseUtcDate(dateStr) {
  if (typeof dateStr !== 'string') return null;
  const parts = dateStr.split('-');
  if (parts.length !== 3) return null;
  const y = Number(parts[0]);
  const m = Number(parts[1]);
  const d = Number(parts[2]);
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d)) return null;
  const ms = Date.UTC(y, m - 1, d);
  const dt = new Date(ms);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return ms;
}

function evaluationDate(vintage, now = new Date()) {
  const today = now instanceof Date && Number.isFinite(now.getTime())
    ? now.toISOString().slice(0, 10)
    : null;
  const vintageMs = parseUtcDate(vintage);
  const todayMs = parseUtcDate(today);
  if (vintageMs === null || todayMs === null) return vintage;
  return todayMs > vintageMs ? today : vintage;
}

function evaluateFreshness(verifiedOn, staleAfterDays, vintage) {
  const vMs = parseUtcDate(verifiedOn);
  const refMs = parseUtcDate(vintage);
  if (
    vMs === null ||
    refMs === null ||
    typeof staleAfterDays !== 'number' ||
    !Number.isFinite(staleAfterDays) ||
    staleAfterDays <= 0
  ) {
    return { stale: true, label: '신선도 미확인 (Stale)', badgeClass: 'badge-amber', ageDays: null };
  }
  const ageDays = Math.floor((refMs - vMs) / 86400000);
  if (ageDays < 0) {
    return {
      stale: true,
      label: `검증일 오류 (미래 날짜 ${verifiedOn} · Stale)`,
      badgeClass: 'badge-amber',
      ageDays
    };
  }
  if (ageDays > staleAfterDays) {
    return {
      stale: true,
      label: `기한 경과 (${ageDays}일 / 한도 ${staleAfterDays}일)`,
      badgeClass: 'badge-amber',
      ageDays
    };
  }
  return {
    stale: false,
    label: `검증 주기 내 (${ageDays}일 / 한도 ${staleAfterDays}일)`,
    badgeClass: 'badge-slate',
    ageDays
  };
}

function licenseMeta(status) {
  switch (status) {
    case 'factual_citation_only':
      return { label: '사실 인용 한정 (수동 검증)', cls: 'badge-blue' };
    case 'link_only_uncertain':
      return { label: '링크 전용 (권리 미확정 · 수치 차단)', cls: 'badge-amber' };
    case 'restricted_no_republish':
      return { label: '재게재 금지 (링크 전용)', cls: 'badge-crimson' };
    default:
      return { label: '권리 미확인 (차단)', cls: 'badge-amber' };
  }
}

function eventStatusMeta(status) {
  switch (status) {
    case 'triggered':
      return { label: '발동 (Triggered)', cls: 'badge-crimson' };
    case 'watch':
      return { label: '관찰 (Watch)', cls: 'badge-amber' };
    case 'stale':
      return { label: '기한 경과 (Stale)', cls: 'badge-amber' };
    case 'expired':
      return { label: '자동 만료 (Expired)', cls: 'badge-slate' };
    case 'refuted':
      return { label: '반증·해소 (Refuted)', cls: 'badge-blue' };
    case 'unobserved':
    default:
      return { label: '미관측 (Unobserved)', cls: 'badge-amber' };
  }
}

function isApproximateFacility(row) {
  const hay = `${row.status || ''} ${row.note || ''}`.toLowerCase();
  return hay.includes('approx') || hay.includes('round') || hay.includes('~') || hay.includes('근사') || hay.includes('반올림');
}

function formatUsd(val, approx = false) {
  if (val === null || val === undefined || typeof val !== 'number' || !Number.isFinite(val)) {
    return null;
  }
  const prefix = approx ? '~' : '';
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (abs >= 1e9) {
    return `${prefix}${sign}$${Number((abs / 1e9).toFixed(2))}B`;
  }
  if (abs >= 1e6) {
    return `${prefix}${sign}$${Number((abs / 1e6).toFixed(1))}M`;
  }
  return `${prefix}${sign}$${abs.toLocaleString('en-US')}`;
}

function formatBillionShort(val) {
  return `$${Number(val).toFixed(2).replace(/\.00$/, '')}B`;
}

function formatScalarUnit(val) {
  if (Math.abs(val - Math.round(val)) < 1e-9) {
    return String(Math.round(val));
  }
  return Number(val.toFixed(2)).toString();
}

function findSource(sources, candidateIds) {
  for (const id of candidateIds) {
    const found = sources.find((s) => s.id === id);
    if (found) return found;
  }
  return null;
}

function maxDate(dates) {
  const valid = dates.filter((d) => parseUtcDate(d) !== null);
  if (!valid.length) return null;
  valid.sort();
  return valid[valid.length - 1];
}

function buildSourceChips(refIds, sourceMap) {
  const wrap = el('div', { className: 'chip-row' });
  if (!Array.isArray(refIds) || !refIds.length) {
    wrap.appendChild(el('span', { className: 'badge badge-amber', text: '출처 미지정' }));
    return wrap;
  }
  for (const id of refIds) {
    const src = sourceMap.get(id);
    if (src && isSafeHttpsUrl(src.url)) {
      wrap.appendChild(makeExternalLink(src.url, src.label || id, 'source-chip'));
    } else {
      wrap.appendChild(el('span', { className: 'badge badge-slate', text: id }));
    }
  }
  return wrap;
}

/* Navigation tabs & deep links (all panels visible initially) */
function initNavigation() {
  const tabs = Array.from(document.querySelectorAll('.tab-btn[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('.panel[data-panel]'));

  function setView(target, updateHash = false) {
    const validTarget = target === 'all' || panels.some((p) => p.dataset.panel === target) ? target : 'all';
    for (const tab of tabs) {
      const active = tab.dataset.panelTarget === validTarget;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
    }
    for (const panel of panels) {
      panel.hidden = validTarget !== 'all' && panel.dataset.panel !== validTarget;
    }
    if (updateHash && validTarget !== 'all') {
      const targetEl = document.getElementById(validTarget);
      if (targetEl) {
        history.replaceState(null, '', `#${validTarget}`);
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      setView(tab.dataset.panelTarget, tab.dataset.panelTarget !== 'all');
    });
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        tabs[next].focus();
        setView(tabs[next].dataset.panelTarget, false);
      }
    });
  });

  document.querySelectorAll('.anchor-links a').forEach((link) => {
    link.addEventListener('click', () => {
      setView('all', false);
    });
  });

  function handleHash() {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const elTarget = document.getElementById(hash);
    if (!elTarget) return;
    const owningPanel = elTarget.closest('.panel[data-panel]');
    if (owningPanel && owningPanel.hidden) {
      setView('all', false);
    }
  }

  window.addEventListener('hashchange', handleHash);
  setView('all', false);
  handleHash();
}

/* Detect return scale of model.mjs functions via safe startup probes */
function detectStressScale() {
  const defaults = { ltv: 1, breachDrop: 1, collateralCoverage: 1 };
  try {
    const probe = stress({
      appraisal: 100,
      debt: 60,
      maintenanceLtv: 70,
      saleDiscount: 20,
      priceDrop: 20,
      cfads: 16,
      annualPrincipal: 10,
      interestRate: 6
    });
    if (!probe || typeof probe !== 'object') return defaults;
    return {
      ltv: Number.isFinite(probe.ltv) && probe.ltv <= 2 ? 100 : 1,
      breachDrop: Number.isFinite(probe.breachDrop) && probe.breachDrop <= 1 ? 100 : 1,
      collateralCoverage: Number.isFinite(probe.collateralCoverage) && probe.collateralCoverage <= 5 ? 100 : 1
    };
  } catch {
    return defaults;
  }
}

function detectAbsMixScale() {
  try {
    const rPct = absScenario([10, 20, 30], [10, 20, 30], 50);
    if (Array.isArray(rPct) && Array.isArray(rPct[0]) && Math.abs(rPct[0][1] - 10) < 0.01) {
      return 1;
    }
  } catch {
    /* try decimal fallback */
  }
  try {
    const rDec = absScenario([10, 20, 30], [10, 20, 30], 0.5);
    if (Array.isArray(rDec) && Array.isArray(rDec[0]) && Math.abs(rDec[0][1] - 10) < 0.01) {
      return 0.01;
    }
  } catch {
    /* fallback to pct */
  }
  return 1;
}

/* Parse numeric input strictly */
function readInputNumber(id) {
  const input = document.getElementById(id);
  if (!input) return { ok: false, empty: true, value: NaN, el: null };
  const raw = input.value.trim();
  if (raw === '') {
    return { ok: false, empty: true, value: NaN, el: input };
  }
  const num = Number(raw);
  if (!Number.isFinite(num)) {
    return { ok: false, empty: false, value: NaN, el: input };
  }
  return { ok: true, empty: false, value: num, el: input };
}

/* Render 2027/2028 Low/Base/High band + dash SVG */
function renderScenarioSvg(container, result, options) {
  container.replaceChildren();
  const [y1, y2] = result;
  const values = [...y1, ...y2];
  const maxVal = Math.max(...values, 1);
  const yMax = Math.ceil((maxVal * 1.18) / 5) * 5 || maxVal * 1.2;

  const W = 560;
  const H = 268;
  const padL = 62;
  const padR = 54;
  const padT = 44;
  const padB = 46;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const x1 = padL + plotW * 0.24;
  const x2 = padL + plotW * 0.76;
  const yPos = (v) => padT + plotH - (v / yMax) * plotH;

  const svg = svgEl('svg', {
    viewBox: `0 0 ${W} ${H}`,
    class: 'chart-svg',
    role: 'img',
    'aria-label': options.ariaLabel
  });
  svg.appendChild(svgEl('title', {}, options.title));
  svg.appendChild(svgEl('desc', {}, `${options.desc} 2027 저 ${formatBillionShort(y1[0])}, 기준 ${formatBillionShort(y1[1])}, 고 ${formatBillionShort(y1[2])}; 2028 저 ${formatBillionShort(y2[0])}, 기준 ${formatBillionShort(y2[1])}, 고 ${formatBillionShort(y2[2])}.`));

  // Background
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: W, height: H, rx: 8, fill: '#f8fafc', stroke: '#cfd6e0' }));

  // Legend header
  svg.appendChild(svgEl('rect', { x: padL, y: 12, width: 16, height: 10, fill: options.bandFill, stroke: options.strokeMain, 'stroke-width': 0.8 }));
  svg.appendChild(svgEl('text', { x: padL + 22, y: 21, 'font-size': 11, fill: '#334155', 'font-weight': '600' }, '저~고 범위 밴드'));
  svg.appendChild(svgEl('line', { x1: padL + 115, y1: 17, x2: padL + 137, y2: 17, stroke: options.strokeMain, 'stroke-width': 2.5 }));
  svg.appendChild(svgEl('text', { x: padL + 143, y: 21, 'font-size': 11, fill: '#334155', 'font-weight': '600' }, '기준(Base)'));
  svg.appendChild(svgEl('line', { x1: padL + 215, y1: 17, x2: padL + 237, y2: 17, stroke: options.strokeDash, 'stroke-width': 1.8, 'stroke-dasharray': '5 3' }));
  svg.appendChild(svgEl('text', { x: padL + 243, y: 21, 'font-size': 11, fill: '#334155', 'font-weight': '600' }, '저/고 점선 (확률 미부여)'));

  // Y gridlines
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = (yMax / ticks) * i;
    const y = yPos(v);
    svg.appendChild(svgEl('line', { x1: padL, y1: y, x2: W - padR, y2: y, stroke: '#dbe2ea', 'stroke-width': 1 }));
    svg.appendChild(svgEl('text', { x: padL - 8, y: y + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#4b5563' }, formatBillionShort(v)));
  }

  // Shaded Low-High Band polygon
  const bandPoints = `${x1},${yPos(y1[2])} ${x2},${yPos(y2[2])} ${x2},${yPos(y2[0])} ${x1},${yPos(y1[0])}`;
  svg.appendChild(svgEl('polygon', { points: bandPoints, fill: options.bandFill }));

  // High dashed line
  svg.appendChild(svgEl('line', {
    x1, y1: yPos(y1[2]), x2, y2: yPos(y2[2]),
    stroke: options.strokeDash, 'stroke-width': 2, 'stroke-dasharray': '6 4'
  }));
  // Low dashed line
  svg.appendChild(svgEl('line', {
    x1, y1: yPos(y1[0]), x2, y2: yPos(y2[0]),
    stroke: options.strokeDash, 'stroke-width': 2, 'stroke-dasharray': '3 4'
  }));
  // Base solid line
  svg.appendChild(svgEl('line', {
    x1, y1: yPos(y1[1]), x2, y2: yPos(y2[1]),
    stroke: options.strokeMain, 'stroke-width': 3
  }));

  // Points & Labels
  const series = [
    { label: '고', vals: [y1[2], y2[2]], dy: -10, color: options.strokeDash, r: 4.2 },
    { label: '기준', vals: [y1[1], y2[1]], dy: -10, color: options.strokeMain, r: 5 },
    { label: '저', vals: [y1[0], y2[0]], dy: 16, color: options.strokeDash, r: 4.2 }
  ];
  const xs = [x1, x2];
  for (const s of series) {
    s.vals.forEach((v, idx) => {
      const cx = xs[idx];
      const cy = yPos(v);
      svg.appendChild(svgEl('circle', { cx, cy, r: s.r, fill: '#ffffff', stroke: s.color, 'stroke-width': 2.2 }));
      const anchor = idx === 0 ? 'end' : 'start';
      const dx = idx === 0 ? -10 : 10;
      svg.appendChild(svgEl('text', {
        x: cx + dx,
        y: cy + (s.label === '기준' ? 4 : s.dy > 0 ? 12 : -5),
        'text-anchor': anchor,
        'font-size': 11,
        'font-weight': s.label === '기준' ? '700' : '600',
        fill: s.label === '기준' ? '#111827' : '#334155'
      }, `${s.label} ${formatBillionShort(v)}`));
    });
  }

  // X-axis baseline & labels
  svg.appendChild(svgEl('line', { x1: padL, y1: padT + plotH, x2: W - padR, y2: padT + plotH, stroke: '#64748b', 'stroke-width': 1.2 }));
  svg.appendChild(svgEl('text', { x: x1, y: H - 18, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': '700', fill: '#111827' }, '2027 (시연 가정)'));
  svg.appendChild(svgEl('text', { x: x2, y: H - 18, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': '700', fill: '#111827' }, '2028 (시연 가정)'));

  container.appendChild(svg);
}

function renderScenarioTable(container, result, unitLabel) {
  container.replaceChildren();
  const [y1, y2] = result;
  const table = el('table', { className: 'mini-table', 'aria-label': `${unitLabel} 수치 요약 표` },
    el('thead', {},
      el('tr', {},
        el('th', { scope: 'col', text: '연도 (가정)' }),
        el('th', { scope: 'col', text: '저 (Low)' }),
        el('th', { scope: 'col', text: '기준 (Base)' }),
        el('th', { scope: 'col', text: '고 (High)' })
      )
    ),
    el('tbody', {},
      el('tr', {},
        el('th', { scope: 'row', text: '2027' }),
        el('td', { text: formatBillionShort(y1[0]) }),
        el('td', { text: formatBillionShort(y1[1]) }),
        el('td', { text: formatBillionShort(y1[2]) })
      ),
      el('tr', {},
        el('th', { scope: 'row', text: '2028' }),
        el('td', { text: formatBillionShort(y2[0]) }),
        el('td', { text: formatBillionShort(y2[1]) }),
        el('td', { text: formatBillionShort(y2[2]) })
      )
    )
  );
  container.appendChild(table);
}

/* Scenario Sandbox controllers */
function initGpuScenario() {
  const ids = ['gpu-baseline', 'gpu-m1-low', 'gpu-m1-base', 'gpu-m1-high', 'gpu-m2-low', 'gpu-m2-base', 'gpu-m2-high'];
  const errEl = document.getElementById('gpu-scenario-error');
  const chartEl = document.getElementById('scenario-gpu-chart');
  const tableEl = document.getElementById('gpu-scenario-table');

  function setInvalid(elList, message) {
    for (const id of ids) {
      const inp = document.getElementById(id);
      if (inp) inp.setAttribute('aria-invalid', elList.includes(id) ? 'true' : 'false');
    }
    errEl.textContent = message;
    chartEl.replaceChildren(el('div', { className: 'chart-empty' },
      el('strong', { text: 'GPU 시나리오 계산 중단 (Fail-Closed)' }),
      el('span', { text: message })
    ));
    tableEl.replaceChildren();
  }

  function update() {
    const vals = {};
    const bad = [];
    for (const id of ids) {
      const parsed = readInputNumber(id);
      vals[id] = parsed;
      if (!parsed.ok) bad.push(id);
    }
    if (bad.length) {
      setInvalid(bad, '누락되거나 유효하지 않은 숫자 입력이 있습니다. 모든 가정치를 숫자로 입력하세요.');
      return;
    }
    const baseline = vals['gpu-baseline'].value;
    const m1 = [vals['gpu-m1-low'].value, vals['gpu-m1-base'].value, vals['gpu-m1-high'].value];
    const m2 = [vals['gpu-m2-low'].value, vals['gpu-m2-base'].value, vals['gpu-m2-high'].value];

    if (baseline <= 0) {
      setInvalid(['gpu-baseline'], '기준치(Baseline)는 0보다 큰 양수여야 합니다.');
      return;
    }
    if ([...m1, ...m2].some((v) => v < 0)) {
      setInvalid(ids.slice(1), '연도별 배수는 음수가 될 수 없습니다.');
      return;
    }
    if (m1[0] > m1[1] || m1[1] > m1[2]) {
      setInvalid(['gpu-m1-low', 'gpu-m1-base', 'gpu-m1-high'], '2027 배수는 저(Low) ≤ 기준(Base) ≤ 고(High) 순서를 지켜야 합니다.');
      return;
    }
    if (m2[0] > m2[1] || m2[1] > m2[2]) {
      setInvalid(['gpu-m2-low', 'gpu-m2-base', 'gpu-m2-high'], '2028 배수는 저(Low) ≤ 기준(Base) ≤ 고(High) 순서를 지켜야 합니다.');
      return;
    }

    let res = null;
    try {
      res = gpuScenario(baseline, m1, m2);
    } catch (e) {
      setInvalid(ids, `모델 검증 오류: ${e.message || '잘못된 시나리오 입력'}`);
      return;
    }
    if (!Array.isArray(res) || res.length !== 2 || !Array.isArray(res[0]) || !Array.isArray(res[1])) {
      setInvalid(ids, '모델 검증에 의해 시나리오 산출이 차단되었습니다.');
      return;
    }

    for (const id of ids) {
      const inp = document.getElementById(id);
      if (inp) inp.setAttribute('aria-invalid', 'false');
    }
    errEl.textContent = '';
    renderScenarioSvg(chartEl, res, {
      ariaLabel: '2027~2028 GPU 총취급 임의 시연 시나리오 차트',
      title: '2027~2028 GPU 총취급 시나리오 (시연 가정)',
      desc: '임의 시연 기준치에 복리 배수를 적용한 저/기준/고 시나리오(확률 미부여).',
      bandFill: 'rgba(29, 78, 216, 0.14)',
      strokeMain: '#1d4ed8',
      strokeDash: '#334155'
    });
    renderScenarioTable(tableEl, res, 'GPU 총취급 시연 시나리오');
  }

  for (const id of ids) {
    const inp = document.getElementById(id);
    if (inp) {
      inp.addEventListener('input', update);
      inp.addEventListener('change', update);
    }
  }

  const resetBtn = document.getElementById('reset-gpu-scenario');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('gpu-baseline').value = GPU_SCENARIO_DEFAULTS.baseline;
      document.getElementById('gpu-m1-low').value = GPU_SCENARIO_DEFAULTS.m1Low;
      document.getElementById('gpu-m1-base').value = GPU_SCENARIO_DEFAULTS.m1Base;
      document.getElementById('gpu-m1-high').value = GPU_SCENARIO_DEFAULTS.m1High;
      document.getElementById('gpu-m2-low').value = GPU_SCENARIO_DEFAULTS.m2Low;
      document.getElementById('gpu-m2-base').value = GPU_SCENARIO_DEFAULTS.m2Base;
      document.getElementById('gpu-m2-high').value = GPU_SCENARIO_DEFAULTS.m2High;
      update();
    });
  }

  update();
}

function initAbsScenario() {
  const mixScale = detectAbsMixScale();
  const ids = ['abs-y1-low', 'abs-y1-base', 'abs-y1-high', 'abs-y2-low', 'abs-y2-base', 'abs-y2-high', 'abs-mix-pct'];
  const errEl = document.getElementById('abs-scenario-error');
  const chartEl = document.getElementById('scenario-abs-chart');
  const tableEl = document.getElementById('abs-scenario-table');

  function setInvalid(elList, message) {
    for (const id of ids) {
      const inp = document.getElementById(id);
      if (inp) inp.setAttribute('aria-invalid', elList.includes(id) ? 'true' : 'false');
    }
    errEl.textContent = message;
    chartEl.replaceChildren(el('div', { className: 'chart-empty' },
      el('strong', { text: 'ABS 시나리오 계산 중단 (Fail-Closed)' }),
      el('span', { text: message })
    ));
    tableEl.replaceChildren();
  }

  function update() {
    const vals = {};
    const bad = [];
    for (const id of ids) {
      const parsed = readInputNumber(id);
      vals[id] = parsed;
      if (!parsed.ok) bad.push(id);
    }
    if (bad.length) {
      setInvalid(bad, '누락되거나 유효하지 않은 숫자 입력이 있습니다. 모든 가정치를 숫자로 입력하세요.');
      return;
    }
    const y1 = [vals['abs-y1-low'].value, vals['abs-y1-base'].value, vals['abs-y1-high'].value];
    const y2 = [vals['abs-y2-low'].value, vals['abs-y2-base'].value, vals['abs-y2-high'].value];
    const mixPct = vals['abs-mix-pct'].value;

    if ([...y1, ...y2].some((v) => v < 0)) {
      setInvalid(ids.slice(0, 6), '총발행 가정치는 음수가 될 수 없습니다.');
      return;
    }
    if (y1[0] > y1[1] || y1[1] > y1[2]) {
      setInvalid(['abs-y1-low', 'abs-y1-base', 'abs-y1-high'], '2027 총발행은 저(Low) ≤ 기준(Base) ≤ 고(High) 순서를 지켜야 합니다.');
      return;
    }
    if (y2[0] > y2[1] || y2[1] > y2[2]) {
      setInvalid(['abs-y2-low', 'abs-y2-base', 'abs-y2-high'], '2028 총발행은 저(Low) ≤ 기준(Base) ≤ 고(High) 순서를 지켜야 합니다.');
      return;
    }
    if (mixPct < 0 || mixPct > 100) {
      setInvalid(['abs-mix-pct'], 'ABS 구성 비중은 0%에서 100% 사이여야 합니다.');
      return;
    }

    let res = null;
    try {
      res = absScenario(y1, y2, mixPct * mixScale);
    } catch (e) {
      setInvalid(ids, `모델 검증 오류: ${e.message || '잘못된 시나리오 입력'}`);
      return;
    }
    if (!Array.isArray(res) || res.length !== 2 || !Array.isArray(res[0]) || !Array.isArray(res[1])) {
      setInvalid(ids, '모델 검증에 의해 ABS 시나리오 산출이 차단되었습니다.');
      return;
    }

    for (const id of ids) {
      const inp = document.getElementById(id);
      if (inp) inp.setAttribute('aria-invalid', 'false');
    }
    errEl.textContent = '';
    renderScenarioSvg(chartEl, res, {
      ariaLabel: '2027~2028 데이터센터 ABS 총발행 임의 시연 시나리오 차트',
      title: '2027~2028 DC ABS 총발행 시나리오 (시연 가정)',
      desc: '임의 유동화 총발행 가정치에 사용자 ABS 비중을 적용한 저/기준/고 시나리오(확률 미부여).',
      bandFill: 'rgba(146, 64, 14, 0.14)',
      strokeMain: '#92400e',
      strokeDash: '#475569'
    });
    renderScenarioTable(tableEl, res, 'DC ABS 총발행 시연 시나리오');
  }

  for (const id of ids) {
    const inp = document.getElementById(id);
    if (inp) {
      inp.addEventListener('input', update);
      inp.addEventListener('change', update);
    }
  }

  const resetBtn = document.getElementById('reset-abs-scenario');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('abs-y1-low').value = ABS_SCENARIO_DEFAULTS.y1Low;
      document.getElementById('abs-y1-base').value = ABS_SCENARIO_DEFAULTS.y1Base;
      document.getElementById('abs-y1-high').value = ABS_SCENARIO_DEFAULTS.y1High;
      document.getElementById('abs-y2-low').value = ABS_SCENARIO_DEFAULTS.y2Low;
      document.getElementById('abs-y2-base').value = ABS_SCENARIO_DEFAULTS.y2Base;
      document.getElementById('abs-y2-high').value = ABS_SCENARIO_DEFAULTS.y2High;
      document.getElementById('abs-mix-pct').value = ABS_SCENARIO_DEFAULTS.mixPct;
      update();
    });
  }

  update();
}

/* Balance Bridge controller */
function initBalanceBridge() {
  const openEl = document.getElementById('bridge-open');
  const drawsEl = document.getElementById('bridge-draws');
  const repayEl = document.getElementById('bridge-repayments');
  const resultEl = document.getElementById('bridge-result');

  function update() {
    const o = readInputNumber('bridge-open');
    const d = readInputNumber('bridge-draws');
    const r = readInputNumber('bridge-repayments');
    resultEl.replaceChildren();

    if (o.empty || d.empty || r.empty) {
      resultEl.appendChild(el('div', { className: 'status-banner status-amber' },
        el('strong', { text: '전역 노출 추정 불가 (범위 한정 시뮬레이션 전용)' }),
        el('span', { text: '기초 잔액(Opening)·총 인출·원금 상환 중 미관측(빈 값) 항목이 있어 기말 잔액을 산출하지 않습니다. 결측치를 0으로 대체하지 않습니다.' })
      ));
      return;
    }

    let ending = null;
    try {
      ending = balance(o.value, d.value, r.value);
    } catch {
      ending = null;
    }

    if (ending === null || !Number.isFinite(ending)) {
      resultEl.appendChild(el('div', { className: 'status-banner status-crimson' },
        el('strong', { text: '잔액 브리지 산출 차단 (회계 항등식 위반)' }),
        el('span', { text: '음수 입력 또는 기초 잔액 + 총 인출을 초과하는 원금 상환(Overdraft)은 허용되지 않습니다.' })
      ));
      return;
    }

    resultEl.appendChild(el('div', { className: 'status-banner status-blue' },
      el('strong', { text: `시뮬레이션 기말 잔액: ${formatScalarUnit(ending)} USD 단위` }),
      el('span', { text: `${formatScalarUnit(o.value)} + ${formatScalarUnit(d.value)} − ${formatScalarUnit(r.value)} = ${formatScalarUnit(ending)} (단일 입력 가정치 기준 · 시장 전역 노출 아님 · 차환 이중 차감 제외)` })
    ));
  }

  [openEl, drawsEl, repayEl].forEach((inp) => {
    if (inp) {
      inp.addEventListener('input', update);
      inp.addEventListener('change', update);
    }
  });

  const demoBtn = document.getElementById('bridge-demo-btn');
  if (demoBtn) {
    demoBtn.addEventListener('click', () => {
      openEl.value = '10';
      drawsEl.value = '6';
      repayEl.value = '2';
      update();
    });
  }

  const clearBtn = document.getElementById('bridge-clear-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      openEl.value = '';
      drawsEl.value = '';
      repayEl.value = '';
      update();
    });
  }

  update();
}

/* Stress Calculator controller */
function initStressCalculator() {
  const scale = detectStressScale();
  const fields = [
    { id: 'stress-appraisal', key: 'appraisal', label: '담보 감정가' },
    { id: 'stress-debt', key: 'debt', label: '부채 잔액' },
    { id: 'stress-maintenance-ltv', key: 'maintenanceLtv', label: '유지 LTV 한도' },
    { id: 'stress-price-drop', key: 'priceDrop', label: '담보가치 하락률' },
    { id: 'stress-sale-discount', key: 'saleDiscount', label: '강제처분 할인율' },
    { id: 'stress-cfads', key: 'cfads', label: 'CFADS' },
    { id: 'stress-principal', key: 'annualPrincipal', label: '연간 원금 상환' },
    { id: 'stress-interest', key: 'interestRate', label: '연 적용 금리' }
  ];

  const errEl = document.getElementById('stress-error');
  const resultsEl = document.getElementById('stress-results');

  function setError(badIds, message) {
    for (const f of fields) {
      const inp = document.getElementById(f.id);
      if (inp) inp.setAttribute('aria-invalid', badIds.includes(f.id) ? 'true' : 'false');
    }
    errEl.textContent = message;
    resultsEl.replaceChildren(
      el('div', { className: 'status-banner status-crimson' },
        el('strong', { text: '스트레스 결과 산출 중단 (Fail-Closed)' }),
        el('span', { text: message })
      )
    );
  }

  function update() {
    const params = {};
    const missing = [];
    for (const f of fields) {
      const parsed = readInputNumber(f.id);
      if (!parsed.ok) {
        missing.push(f.id);
      } else {
        params[f.key] = parsed.value;
      }
    }
    if (missing.length) {
      setError(missing, '비어 있거나 유효하지 않은 숫자 입력이 있습니다.');
      return;
    }
    if (params.appraisal <= 0 || params.debt <= 0) {
      setError(['stress-appraisal', 'stress-debt'], '담보 감정가와 부채 잔액은 0보다 커야 합니다.');
      return;
    }
    if (params.maintenanceLtv <= 0 || params.maintenanceLtv > 100) {
      setError(['stress-maintenance-ltv'], '유지 LTV 한도는 0% 초과 100% 이하 범위여야 합니다.');
      return;
    }
    if (params.priceDrop < 0 || params.priceDrop >= 100) {
      setError(['stress-price-drop'], '담보가치 하락률은 0% 이상 100% 미만이어야 합니다.');
      return;
    }
    if (params.saleDiscount < 0 || params.saleDiscount > 100) {
      setError(['stress-sale-discount'], '강제처분 할인율은 0%에서 100% 사이여야 합니다.');
      return;
    }
    if (params.cfads < 0 || params.annualPrincipal < 0 || params.interestRate < 0 || params.interestRate > 100) {
      setError(['stress-cfads', 'stress-principal', 'stress-interest'], 'CFADS·원금 상환은 0 이상, 금리는 0~100% 범위여야 합니다.');
      return;
    }

    let out = null;
    try {
      out = stress(params);
    } catch (e) {
      setError(fields.map((f) => f.id), `스트레스 모델 오류: ${e.message || '입력 범위 초과'}`);
      return;
    }

    if (!out || typeof out !== 'object' ||
      !Number.isFinite(out.ltv) || !Number.isFinite(out.breachDrop) ||
      !Number.isFinite(out.netProceeds) || !Number.isFinite(out.collateralCoverage) ||
      !Number.isFinite(out.curePaydown) || !Number.isFinite(out.dscr)) {
      setError(fields.map((f) => f.id), '모델 검증에 의해 스트레스 지표가 차단되었습니다(0 나누기 또는 비정상 입력).');
      return;
    }

    for (const f of fields) {
      const inp = document.getElementById(f.id);
      if (inp) inp.setAttribute('aria-invalid', 'false');
    }
    errEl.textContent = '';

    const ltvPct = out.ltv * scale.ltv;
    const breachPct = out.breachDrop * scale.breachDrop;
    const covPct = out.collateralCoverage * scale.collateralCoverage;
    const breached = ltvPct > params.maintenanceLtv + 1e-9;
    const lowDscr = out.dscr < 1.0;

    const cards = [
      {
        label: '스트레스 후 LTV',
        value: `${ltvPct.toFixed(1)}%`,
        sub: breached ? `유지 한도(${params.maintenanceLtv}%) 초과` : `입력 한도(${params.maintenanceLtv}%) 이내 (안전 보증 아님)`,
        cls: breached ? 'metric-card metric-alert' : 'metric-card'
      },
      {
        label: '한도 위반 임계 하락률',
        value: `${breachPct.toFixed(2)}%`,
        sub: '유지 LTV 도달 시 담보가치 하락률',
        cls: 'metric-card'
      },
      {
        label: '처분 순회수액 (Net Proceeds)',
        value: formatScalarUnit(out.netProceeds),
        sub: '하락·처분할인 반영 후 회수액 (USD 단위)',
        cls: 'metric-card'
      },
      {
        label: '담보 커버리지',
        value: `${covPct.toFixed(1)}%`,
        sub: '처분 순회수액 ÷ 부채 잔액',
        cls: covPct < 100 ? 'metric-card metric-alert' : 'metric-card'
      },
      {
        label: '치유 필요 상환액 (Cure Paydown)',
        value: formatScalarUnit(out.curePaydown),
        sub: out.curePaydown > 0 ? '유지 LTV 회복을 위한 필요 상환액' : '입력 가정 기준 추가 치유 상환 없음',
        cls: out.curePaydown > 0 ? 'metric-card metric-caution' : 'metric-card'
      },
      {
        label: '원리금상환비율 (DSCR)',
        value: `${out.dscr.toFixed(2)}x`,
        sub: lowDscr ? '1.00x 미만 (현금흐름 부족)' : 'CFADS ÷ (연간 원금 + 이자)',
        cls: lowDscr ? 'metric-card metric-alert' : 'metric-card'
      }
    ];

    resultsEl.replaceChildren(...cards.map((c) =>
      el('div', { className: c.cls },
        el('span', { className: 'metric-label', text: c.label }),
        el('strong', { className: 'metric-value', text: c.value }),
        el('span', { className: 'metric-sub', text: c.sub })
      )
    ));
  }

  for (const f of fields) {
    const inp = document.getElementById(f.id);
    if (inp) {
      inp.addEventListener('input', update);
      inp.addEventListener('change', update);
    }
  }

  const resetBtn = document.getElementById('reset-stress');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('stress-appraisal').value = STRESS_DEFAULTS.appraisal;
      document.getElementById('stress-debt').value = STRESS_DEFAULTS.debt;
      document.getElementById('stress-maintenance-ltv').value = STRESS_DEFAULTS.maintenanceLtv;
      document.getElementById('stress-price-drop').value = STRESS_DEFAULTS.priceDrop;
      document.getElementById('stress-sale-discount').value = STRESS_DEFAULTS.saleDiscount;
      document.getElementById('stress-cfads').value = STRESS_DEFAULTS.cfads;
      document.getElementById('stress-principal').value = STRESS_DEFAULTS.annualPrincipal;
      document.getElementById('stress-interest').value = STRESS_DEFAULTS.interestRate;
      update();
    });
  }

  update();
}

/* Snapshot rendering: Status & Coverage KPIs */
function renderSnapshotStatus(snapshot, dedupedFacilities, authorizedIssuanceCount, evaluatedEvents) {
  const host = document.getElementById('snapshot-status');
  host.replaceChildren();

  const sources = snapshot.sources || [];
  const factualSources = sources.filter((s) => s.license_status === 'factual_citation_only');
  const linkOnlySources = sources.filter((s) => s.license_status !== 'factual_citation_only');
  const staleSources = sources.filter((s) => evaluateFreshness(s.verified_on, s.stale_after_days, evaluationDate(snapshot.vintage)).stale);

  const latestFacDate = maxDate(dedupedFacilities.map((f) => f.as_of_date || f.closed_date || f.signed_date));
  const latestIssDate = maxDate((snapshot.issuance || []).map((i) => i.as_of_date));
  const secSrc = findSource(sources, ['sec-july', 'sec']);
  const boeSrc = findSource(sources, ['boe-july', 'boe']);

  const triggeredCount = evaluatedEvents.filter((e) => e.state === 'triggered').length;
  const watchCount = evaluatedEvents.filter((e) => e.state === 'watch').length;
  const hasAnyNumeric = dedupedFacilities.length > 0 || authorizedIssuanceCount > 0;

  const hasStaleSources = staleSources.length > 0;
  const bannerClass = hasStaleSources || !hasAnyNumeric ? 'status-amber' : 'status-blue';
  const bannerTitle = hasStaleSources
    ? `스냅샷 스키마 v${snapshot.schema_version} 검증 완료 · 빈티지 ${snapshot.vintage} (출처 신선도 경고: ${staleSources.length}/${sources.length}건 기한 경과 또는 검증일 오류)`
    : hasAnyNumeric
      ? `스냅샷 스키마 v${snapshot.schema_version} 검증 완료 · 빈티지 ${snapshot.vintage} (제한적 공개 관측치 포함)`
      : `스냅샷 스키마 v${snapshot.schema_version} 검증 완료 · 빈티지 ${snapshot.vintage} (정성·출처 원장 전용 · 수치 미관측)`;
  const bannerDetail = hasStaleSources
    ? '기한 경과 또는 유효하지 않은 검증일의 출처가 포함되어 있습니다. 표시된 정적 스냅샷 수치는 자동 갱신되거나 변경되지 않았으며 원문 공시 재확인이 필요합니다.'
    : '모든 데이터셋은 개별 기준일을 유지하며 단일 날짜로 통합하지 않습니다. 미관측·지연·규제 해석은 절대 녹색으로 표시하지 않습니다.';

  // Status banner (NEVER green)
  host.appendChild(
    el('div', { className: `status-banner ${bannerClass}` },
      el('strong', { text: bannerTitle }),
      el('span', { text: bannerDetail })
    )
  );

  // Mixed as_of_date transparency strip
  host.appendChild(
    el('div', { className: 'asof-strip', 'aria-label': '데이터셋별 개별 기준일 투명성 표시' },
      el('div', { className: 'asof-item' },
        el('span', { text: '스냅샷 빈티지 (Vintage)' }),
        el('strong', { text: snapshot.vintage || '미관측' })
      ),
      el('div', { className: 'asof-item' },
        el('span', { text: 'CoreWeave SEC 시설 최신 기준일' }),
        el('strong', { text: latestFacDate || '미관측 (Unobserved)' })
      ),
      el('div', { className: 'asof-item' },
        el('span', { text: '유동화 승인 시계열 기준일' }),
        el('strong', { text: latestIssDate || '미관측 / 링크 전용' })
      ),
      el('div', { className: 'asof-item' },
        el('span', { text: '7월 규제 출처 확인일 (SEC / BoE)' }),
        el('strong', { text: `${secSrc?.verified_on || '미등록'} / ${boeSrc?.verified_on || '미등록'}` })
      )
    )
  );

  // Coverage KPIs (fact-only, zero green)
  const kpis = [
    {
      label: '등록 출처 (사실 인용 / 링크 전용)',
      value: `${sources.length}건 (${factualSources.length} / ${linkOnlySources.length})`,
      note: '링크 전용 출처는 수치 반입 차단'
    },
    {
      label: '검증 공개 GPU 시설 (중복 제거 후)',
      value: dedupedFacilities.length > 0 ? `${dedupedFacilities.length}건` : '미관측 (Unobserved)',
      note: 'CoreWeave 개별 공시 한정 · 시장 대리지표 아님'
    },
    {
      label: '승인 유동화 수치 레코드',
      value: authorizedIssuanceCount > 0 ? `${authorizedIssuanceCount}건` : '미관측 / 링크 전용',
      note: '권리 확인 시에만 정합 그룹별 표시'
    },
    {
      label: '사건 감시 보드 (발동 / 관찰)',
      value: evaluatedEvents.length > 0 ? `${evaluatedEvents.length}건 (${triggeredCount} / ${watchCount})` : '미관측 (Unobserved)',
      note: '미관측은 안전·0건 확인이 아님'
    },
    {
      label: '신선도 기한 경과(Stale) 출처',
      value: `${staleSources.length}건`,
      note: staleSources.length > 0 ? '재검증 필요 (Stale)' : '등록 주기 내 확인 (안전 보증 아님)'
    }
  ];

  host.appendChild(
    el('div', { className: 'kpi-grid', 'aria-label': '스냅샷 커버리지 사실 요약' },
      ...kpis.map((k) =>
        el('div', { className: 'kpi-card' },
          el('span', { className: 'kpi-label', text: k.label }),
          el('strong', { className: 'kpi-value', text: k.value }),
          el('span', { className: 'kpi-note', text: k.note })
        )
      )
    )
  );
}

/* CoreWeave Facility Chart (separate gross commitment vs snapshot drawn/outstanding) */
function renderCoreWeaveChart(facilities) {
  const host = document.getElementById('cw-facility-chart');
  host.replaceChildren();

  if (!facilities.length) {
    host.appendChild(
      el('div', { className: 'chart-empty' },
        el('span', { className: 'badge badge-amber', text: '미관측 (Unobserved) · 차트 데이터 없음' }),
        el('strong', { text: '현재 스냅샷에 수동 검증된 CoreWeave SEC 시설 수치 레코드가 없습니다.' }),
        el('span', { text: '외부 제3자(링크 전용) 수치는 차트에 반입하지 않습니다. 호스트가 개별 검증한 CoreWeave 공시 레코드가 반입되면 시설별 총 약정(Gross Commitment)과 시점 인출·잔액(4.0 스냅샷 포함)이 분리 표시됩니다.' })
      )
    );
    return;
  }

  const numericValues = [];
  for (const f of facilities) {
    if (typeof f.commitment_usd === 'number' && Number.isFinite(f.commitment_usd)) numericValues.push(f.commitment_usd);
    if (typeof f.drawn_usd === 'number' && Number.isFinite(f.drawn_usd)) numericValues.push(f.drawn_usd);
    if (typeof f.outstanding_usd === 'number' && Number.isFinite(f.outstanding_usd)) numericValues.push(f.outstanding_usd);
  }
  const maxUsd = Math.max(...numericValues, 1e9);
  const rowH = 82;
  const padT = 46;
  const padB = 26;
  const padL = 165;
  const padR = 92;
  const W = 620;
  const H = padT + facilities.length * rowH + padB;
  const plotW = W - padL - padR;
  const barW = (val) => Math.max(2, (val / maxUsd) * plotW);

  const svg = svgEl('svg', {
    viewBox: `0 0 ${W} ${H}`,
    class: 'chart-svg',
    role: 'img',
    'aria-label': 'CoreWeave 공시 시설별 약정·인출·시점 잔액 분리 비교 차트'
  });
  svg.appendChild(svgEl('title', {}, 'CoreWeave 공시 시설 분리 비교 차트 (시장 합산 아님)'));
  svg.appendChild(svgEl('desc', {}, '각 시설의 총 약정액, 누적 인출액, 시점 잔액(근사 공시 포함)을 별도 막대로 분리하여 표시하며 미관측 항목은 N/A로 표기합니다.'));

  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: W, height: H, rx: 8, fill: '#f8fafc', stroke: '#cfd6e0' }));

  // Legend
  svg.appendChild(svgEl('rect', { x: 16, y: 14, width: 12, height: 12, fill: '#1d4ed8' }));
  svg.appendChild(svgEl('text', { x: 34, y: 24, 'font-size': 11, 'font-weight': '700', fill: '#111827' }, '총 약정 (Gross Commitment)'));
  svg.appendChild(svgEl('rect', { x: 205, y: 14, width: 12, height: 12, fill: '#475569' }));
  svg.appendChild(svgEl('text', { x: 223, y: 24, 'font-size': 11, 'font-weight': '700', fill: '#111827' }, '누적 인출 (Drawn)'));
  svg.appendChild(svgEl('rect', { x: 348, y: 14, width: 12, height: 12, fill: '#fef3c7', stroke: '#92400e', 'stroke-width': 1.5, 'stroke-dasharray': '3 2' }));
  svg.appendChild(svgEl('text', { x: 366, y: 24, 'font-size': 11, 'font-weight': '700', fill: '#111827' }, '시점 잔액 (Outstanding · 근사 시 ~)'));

  facilities.forEach((f, idx) => {
    const y0 = padT + idx * rowH;
    const approx = isApproximateFacility(f);
    const originationDate = f.signed_date || f.closed_date || f.announced_date || null;
    const balanceAsOfDate = f.as_of_date || null;
    const refDate = originationDate || balanceAsOfDate || '일자 미관측';
    const refDateLabel = f.signed_date
      ? `체결일: ${f.signed_date}`
      : f.closed_date
        ? `종결일: ${f.closed_date}`
        : f.announced_date
          ? `공시일: ${f.announced_date}`
          : balanceAsOfDate
            ? `잔액 기준일: ${balanceAsOfDate}`
            : '일자 미관측';

    if (idx > 0) {
      svg.appendChild(svgEl('line', { x1: 12, y1: y0 - 6, x2: W - 12, y2: y0 - 6, stroke: '#e2e8f0', 'stroke-width': 1 }));
    }

    // Label + Date
    const shortLabel = (f.label || f.id || '시설').slice(0, 22);
    svg.appendChild(svgEl('text', { x: 14, y: y0 + 22, 'font-size': 11.5, 'font-weight': '700', fill: '#111827' }, shortLabel));
    svg.appendChild(svgEl('text', { x: 14, y: y0 + 38, 'font-size': 10.5, fill: '#4b5563' }, refDateLabel));
    if (approx) {
      svg.appendChild(svgEl('text', { x: 14, y: y0 + 53, 'font-size': 10, fill: '#92400e', 'font-weight': '600' }, '반올림·근사 공시 포함'));
    }

    const bars = [
      { label: '약정', val: f.commitment_usd, y: y0 + 4, fill: '#1d4ed8', stroke: 'none', dash: null, isApprox: false },
      { label: '인출', val: f.drawn_usd, y: y0 + 26, fill: '#475569', stroke: 'none', dash: null, isApprox: approx },
      { label: balanceAsOfDate ? `잔액 (${balanceAsOfDate} 기준)` : '잔액', val: f.outstanding_usd, y: y0 + 48, fill: '#fef3c7', stroke: '#92400e', dash: approx ? '4 2' : null, isApprox: approx }
    ];

    for (const b of bars) {
      const formatted = formatUsd(b.val, b.isApprox);
      if (formatted === null) {
        svg.appendChild(svgEl('text', { x: padL, y: b.y + 13, 'font-size': 10, fill: '#92400e' }, `${b.label}: 미관측 (null)`));
      } else {
        const w = barW(b.val);
        svg.appendChild(svgEl('rect', {
          x: padL,
          y: b.y,
          width: w,
          height: 16,
          rx: 2,
          fill: b.fill,
          stroke: b.stroke,
          'stroke-width': b.stroke === 'none' ? 0 : 1.4,
          'stroke-dasharray': b.dash || undefined
        }));
        svg.appendChild(svgEl('text', {
          x: padL + w + 6,
          y: b.y + 12,
          'font-size': 10.5,
          'font-weight': '700',
          fill: '#111827'
        }, `${b.label} ${formatted}`));
      }
    }
  });

  host.appendChild(svg);
}

/* Render Facilities Ledger (#facilities) */
function renderFacilities(snapshot, sourceMap) {
  const tbody = document.getElementById('facilities');
  const dedupeBanner = document.getElementById('gpu-dedupe-banner');
  const scaleLinks = document.getElementById('gpu-scale-links');
  tbody.replaceChildren();
  dedupeBanner.replaceChildren();
  scaleLinks.replaceChildren();

  const infraSrc = findSource(snapshot.sources || [], ['infra']);
  if (infraSrc) {
    scaleLinks.appendChild(makeExternalLink(infraSrc.url, `${infraSrc.label} (링크 전용)`, 'source-chip'));
  }

  let deduped = [];
  try {
    deduped = dedupeFacilities(snapshot.facilities || []);
  } catch (err) {
    dedupeBanner.appendChild(
      el('div', { className: 'callout callout-crimson' },
        el('p', { text: `시설 계보 검증 실패 (Fail-Closed): ${err.message || '잘못된 변경/차환 그래프'}` })
      )
    );
    renderCoreWeaveChart([]);
    tbody.appendChild(el('tr', {}, el('td', { colspan: '8', className: 'empty-cell', text: '시설 계보 검증 실패로 원장을 표시하지 않습니다.' })));
    return [];
  }

  const excluded = (snapshot.facilities || []).length - deduped.length;
  if (excluded > 0) {
    dedupeBanner.appendChild(
      el('span', { className: 'badge badge-slate', text: `변경(Amendment)으로 대체된 이전 시설 ${excluded}건 자동 제외됨 · 차환(Refinance) 건은 별도 보존` })
    );
  }

  renderCoreWeaveChart(deduped);

  if (!deduped.length) {
    tbody.appendChild(
      el('tr', {},
        el('td', { colspan: '8', className: 'empty-cell' },
          el('span', { className: 'badge badge-amber', text: '미관측 (Unobserved)' }),
          ' 현재 스냅샷에 반입된 검증 CoreWeave SEC 시설 레코드가 없습니다. 미관측은 0달러나 무부채를 의미하지 않습니다.'
        )
      )
    );
    return deduped;
  }

  for (const f of deduped) {
    const approx = isApproximateFacility(f);
    const fmtCell = (val, allowApprox) => {
      const str = formatUsd(val, allowApprox && approx);
      if (str === null) {
        return el('td', { className: 'num' }, el('span', { className: 'null-val', text: '미관측 (null)' }));
      }
      const td = el('td', { className: 'num' }, el('strong', { text: str }));
      if (allowApprox && approx) {
        td.appendChild(el('span', { className: 'approx-note', text: '반올림 근사치' }));
      }
      return td;
    };

    const dates = [];
    if (f.as_of_date) dates.push(`기준: ${f.as_of_date}`);
    if (f.signed_date) dates.push(`서명: ${f.signed_date}`);
    if (f.closed_date) dates.push(`종결: ${f.closed_date}`);
    if (f.announced_date) dates.push(`발표: ${f.announced_date}`);
    if (f.commitment_end_date) dates.push(`약정종료: ${f.commitment_end_date}`);
    if (f.maturity_date) dates.push(`만기: ${f.maturity_date}`);
    if (f.projected_final_payment_date) dates.push(`예상최종상환: ${f.projected_final_payment_date}`);

    const rates = [];
    if (typeof f.sofr_bps === 'number' && Number.isFinite(f.sofr_bps)) rates.push(`SOFR + ${f.sofr_bps}bps`);
    if (typeof f.treasury_bps === 'number' && Number.isFinite(f.treasury_bps)) rates.push(`Treasury + ${f.treasury_bps}bps`);

    const nameStack = el('div', { className: 'cell-stack' },
      el('strong', { text: f.label || f.id }),
      el('span', { className: 'muted', text: f.issuer || '발행사 미관측' })
    );
    if (f.status) nameStack.appendChild(el('span', { className: 'badge badge-slate', text: f.status }));
    if (f.amendment_of) nameStack.appendChild(el('span', { className: 'badge badge-blue', text: `변경(Amendment): ${f.amendment_of}` }));
    if (f.refinance_of) nameStack.appendChild(el('span', { className: 'badge badge-amber', text: `차환(Refinance): ${f.refinance_of}` }));

    const dateStack = el('div', { className: 'cell-stack' },
      ...(dates.length ? dates.map((d) => el('span', { text: d })) : [el('span', { className: 'null-val', text: '일자 미관측' })])
    );

    const termsStack = el('div', { className: 'cell-stack' },
      el('span', { text: rates.length ? rates.join(' / ') : '금리: 미관측 (null)' }),
      el('span', { text: `담보: ${f.security || '미관측 (null)'}` }),
      el('span', { text: `보증: ${f.guarantee || '미관측 (null)'}` })
    );

    const noteStack = el('div', { className: 'cell-stack' },
      el('span', { text: f.note || '주석 없음' }),
      buildSourceChips(f.reference_ids, sourceMap)
    );

    tbody.appendChild(
      el('tr', {},
        el('td', {}, nameStack),
        el('td', {}, dateStack),
        fmtCell(f.commitment_usd, false),
        fmtCell(f.drawn_usd, true),
        fmtCell(f.outstanding_usd, true),
        fmtCell(f.held_usd, true),
        el('td', {}, termsStack),
        el('td', {}, noteStack)
      )
    );
  }

  return deduped;
}

/* Render Authorized Issuance Mini-Chart for ONE aligned scope group */
function renderIssuanceGroupSvg(groupRows, groupTitle) {
  const maxVal = Math.max(...groupRows.map((r) => r.value_usd), 1);
  const W = 520;
  const H = 200;
  const padL = 56;
  const padR = 20;
  const padT = 26;
  const padB = 46;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const slotW = plotW / Math.max(groupRows.length, 1);
  const bw = Math.min(44, slotW * 0.58);

  const svg = svgEl('svg', {
    viewBox: `0 0 ${W} ${H}`,
    class: 'chart-svg',
    role: 'img',
    'aria-label': `${groupTitle} 승인 발행 차트`
  });
  svg.appendChild(svgEl('title', {}, groupTitle));
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: W, height: H, rx: 6, fill: '#f8fafc', stroke: '#cfd6e0' }));

  groupRows.forEach((r, idx) => {
    const x = padL + idx * slotW + (slotW - bw) / 2;
    const h = Math.max(2, (r.value_usd / maxVal) * plotH);
    const y = padT + plotH - h;
    const isYtd = String(r.period_type || '').toLowerCase().includes('ytd');
    svg.appendChild(svgEl('rect', {
      x, y, width: bw, height: h, rx: 2,
      fill: isYtd ? '#fef3c7' : '#1d4ed8',
      stroke: isYtd ? '#92400e' : 'none',
      'stroke-width': isYtd ? 1.5 : 0,
      'stroke-dasharray': isYtd ? '4 2' : undefined
    }));
    svg.appendChild(svgEl('text', {
      x: x + bw / 2,
      y: y - 6,
      'text-anchor': 'middle',
      'font-size': 10,
      'font-weight': '700',
      fill: '#111827'
    }, formatUsd(r.value_usd) || 'N/A'));
    const pLabel = r.period_end ? r.period_end.slice(0, 7) : (r.as_of_date || r.label || '').slice(0, 10);
    svg.appendChild(svgEl('text', {
      x: x + bw / 2,
      y: H - 24,
      'text-anchor': 'middle',
      'font-size': 10,
      fill: '#334155'
    }, pLabel));
    if (isYtd) {
      svg.appendChild(svgEl('text', {
        x: x + bw / 2,
        y: H - 10,
        'text-anchor': 'middle',
        'font-size': 9,
        fill: '#92400e',
        'font-weight': '700'
      }, 'YTD 분리'));
    }
  });

  svg.appendChild(svgEl('line', { x1: padL, y1: padT + plotH, x2: W - padR, y2: padT + plotH, stroke: '#64748b', 'stroke-width': 1 }));
  return svg;
}

/* Render ABS Panel (#abs) */
function renderAbsPanel(snapshot, sourceMap) {
  const host = document.getElementById('abs-content');
  host.replaceChildren();

  const sources = snapshot.sources || [];
  const rawIssuance = snapshot.issuance || [];

  // Enforce license guard: refuse link_only_uncertain or restricted_no_republish numeric rows
  const authorized = [];
  let refusedCount = 0;
  for (const row of rawIssuance) {
    const refs = Array.isArray(row.reference_ids) ? row.reference_ids : [];
    const allAllowed = refs.length > 0 && refs.every((id) => {
      const s = sourceMap.get(id);
      return s && s.license_status === 'factual_citation_only';
    });
    if (allAllowed && typeof row.value_usd === 'number' && Number.isFinite(row.value_usd)) {
      authorized.push(row);
    } else {
      refusedCount += 1;
    }
  }

  if (refusedCount > 0) {
    host.appendChild(
      el('div', { className: 'callout callout-crimson' },
        el('p', { text: `권리 가드 작동(Fail-Closed): 권리 미확정 또는 재게재 금지 출처에 연결된 유동화 수치 ${refusedCount}건의 렌더링을 차단했습니다.` })
      )
    );
  }

  if (!authorized.length) {
    host.appendChild(
      el('div', { className: 'status-banner status-amber' },
        el('strong', { text: '승인된 유동화 발행 수치 없음 (미관측 · 링크 전용 출처 카드 모드)' }),
        el('span', { text: '외부 기관(CREFC·SFA·SIFMA·Guggenheim) 발행 수치의 재게재 권리가 미확정이므로 차트와 시장 비율(%)을 생성하지 않으며, 고정된 원문 HTTPS 링크 카드만 제공합니다.' })
      )
    );

    const grid = el('div', { className: 'abs-card-grid abs-card-grid--link-only' });
    for (const spec of ABS_SOURCE_CARDS) {
      const src = findSource(sources, spec.ids);
      const card = el('article', { className: 'info-card' });
      if (src) {
        const lic = licenseMeta(src.license_status);
        const fresh = evaluateFreshness(src.verified_on, src.stale_after_days, evaluationDate(snapshot.vintage));
        card.appendChild(
          el('div', { className: 'info-card-head' },
            el('h4', { text: spec.title }),
            el('span', { className: `badge ${lic.cls}`, text: lic.label })
          )
        );
        card.appendChild(el('p', { text: spec.scope }));
        card.appendChild(
          el('div', { className: 'info-meta' },
            el('span', { text: `출처명: ${src.label}` }),
            el('span', { text: `검증일: ${src.verified_on || '미관측'}` }),
            el('span', { className: `badge ${fresh.badgeClass}`, text: fresh.label })
          )
        );
        card.appendChild(el('div', {}, makeExternalLink(src.url, '원문 문서 열기', 'source-chip')));
      } else {
        card.appendChild(
          el('div', { className: 'info-card-head' },
            el('h4', { text: spec.title }),
            el('span', { className: 'badge badge-amber', text: '출처 미등록 (미관측)' })
          )
        );
        card.appendChild(el('p', { text: spec.scope }));
      }
      grid.appendChild(card);
    }
    host.appendChild(grid);
    return 0;
  }

  // Group authorized rows strictly by aligned scope tuple
  const groups = new Map();
  for (const row of authorized) {
    const key = [row.asset_scope, row.geo, row.metric_kind, row.methodology, row.period_type].join(' | ');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }

  const groupWrap = el('div', { className: 'card-grid' });
  for (const [key, rows] of groups.entries()) {
    const sorted = [...rows].sort((a, b) => String(a.period_end || a.as_of_date || '').localeCompare(String(b.period_end || b.as_of_date || '')));
    const first = sorted[0];
    const card = el('article', { className: 'info-card' },
      el('div', { className: 'info-card-head' },
        el('h4', { text: `${first.asset_scope} · ${first.geo}` }),
        el('span', { className: 'badge badge-blue', text: `${first.metric_kind} / ${first.methodology}` })
      ),
      el('p', { className: 'muted', text: `정렬 그룹: ${key}` }),
      renderIssuanceGroupSvg(sorted, key)
    );
    groupWrap.appendChild(card);
  }
  host.appendChild(groupWrap);

  // Check candidate matched ratios via model.ratio() — hide if null/throws
  const matchedRatios = [];
  for (let i = 0; i < authorized.length; i++) {
    for (let j = 0; j < authorized.length; j++) {
      if (i === j) continue;
      try {
        const pct = ratio(authorized[i], authorized[j]);
        if (typeof pct === 'number' && Number.isFinite(pct)) {
          matchedRatios.push({ num: authorized[i], den: authorized[j], pct });
        }
      } catch {
        /* ratio guard rejected incompatible scope/method */
      }
    }
  }

  const ratioBox = el('article', { className: 'subcard' });
  ratioBox.appendChild(el('div', { className: 'subcard-head' },
    el('h3', { text: '정합 분모 비율 검증 결과 (Ratio Guard)' }),
    el('span', { className: 'badge badge-slate', text: matchedRatios.length ? `${matchedRatios.length}건 정합` : '비율 숨김 (미정합)' })
  ));
  if (!matchedRatios.length) {
    ratioBox.appendChild(el('p', { className: 'muted', text: '자산군·지역·기간·방법론·포함 관계가 완전히 정합된 분자/분모 쌍이 없어 비율(%) 열을 숨겼습니다.' }));
  } else {
    const ul = el('ul', { className: 'compact-list' });
    for (const m of matchedRatios) {
      ul.appendChild(el('li', { text: `${m.num.label} ÷ ${m.den.label} = ${m.pct.toFixed(2)}% (정합 기준일 ${m.num.as_of_date})` }));
    }
    ratioBox.appendChild(ul);
  }
  host.appendChild(ratioBox);

  return authorized.length;
}

/* Render Watch Events & July Regulatory Scope Cards (#watch) */
function renderWatchPanel(snapshot, sourceMap) {
  const eventsHost = document.getElementById('watch-events');
  const julyHost = document.getElementById('july-rules-cards');
  eventsHost.replaceChildren();
  julyHost.replaceChildren();

  const events = snapshot.events || [];
  const evaluated = [];

  if (!events.length) {
    eventsHost.appendChild(
      el('div', { className: 'status-banner status-amber' },
        el('strong', { text: '등록된 감시 사건 없음 — 미관측 (Unobserved)' }),
        el('span', { text: '현재 스냅샷에는 근거 확인을 거친 감시 사건이나 경보가 등록되어 있지 않습니다. 미관측 상태는 안전(녹색)이나 무사건(0건) 확인이 아닙니다.' })
      )
    );
  } else {
    for (const ev of events) {
      let state = 'unobserved';
      try {
        state = evaluateEvent(ev, evaluationDate(snapshot.vintage), snapshot.sources || []);
      } catch {
        state = 'unobserved';
      }
      evaluated.push({ event: ev, state });
      const meta = eventStatusMeta(state);
      const card = el('article', { className: 'info-card' },
        el('div', { className: 'info-card-head' },
          el('h4', { text: ev.label || ev.id }),
          el('span', { className: `badge ${meta.cls}`, text: meta.label })
        ),
        el('div', { className: 'info-meta' },
          el('span', { text: `대상: ${ev.issuer || '미지정'}` }),
          el('span', { text: `유형: ${ev.kind || '미지정'}` }),
          el('span', { text: `관측일: ${ev.observed_on || '미관측'}` }),
          el('span', { text: `만료일: ${ev.expires_on || '미지정'}` }),
          el('span', { text: `커버리지: ${ev.coverage || '미관측'}` })
        ),
        el('p', { text: ev.note || '추가 주석 없음' }),
        buildSourceChips(ev.reference_ids, sourceMap)
      );
      eventsHost.appendChild(card);
    }
  }

  // July regulatory scope cards (NEVER green)
  for (const rule of JULY_RULE_CARDS) {
    const src = findSource(snapshot.sources || [], rule.ids);
    const card = el('article', { className: 'info-card' });
    const fresh = src ? evaluateFreshness(src.verified_on, src.stale_after_days, evaluationDate(snapshot.vintage)) : null;
    card.appendChild(
      el('div', { className: 'info-card-head' },
        el('h4', { text: rule.title }),
        el('span', { className: `badge ${fresh ? fresh.badgeClass : 'badge-amber'}`, text: fresh ? fresh.label : '출처 미등록' })
      )
    );
    card.appendChild(el('p', { text: rule.summary }));
    if (src) {
      card.appendChild(
        el('div', { className: 'info-meta' },
          el('span', { text: `확인일: ${src.verified_on || '미관측'}` }),
          makeExternalLink(src.url, '원문 보기', 'source-chip')
        )
      );
    }
    julyHost.appendChild(card);
  }

  return evaluated;
}

/* Render Source Ledger & Notes (#sources) */
function renderSourcesPanel(snapshot, sourceMap) {
  const tbody = document.getElementById('source-ledger-body');
  const notesHost = document.getElementById('notes-list');
  tbody.replaceChildren();
  notesHost.replaceChildren();

  const sources = snapshot.sources || [];
  if (!sources.length) {
    tbody.appendChild(el('tr', {}, el('td', { colspan: '6', className: 'empty-cell', text: '등록된 출처가 없습니다 (Unobserved).' })));
  } else {
    for (const s of sources) {
      const lic = licenseMeta(s.license_status);
      const fresh = evaluateFreshness(s.verified_on, s.stale_after_days, evaluationDate(snapshot.vintage));
      tbody.appendChild(
        el('tr', {},
          el('td', {},
            el('div', { className: 'cell-stack' },
              el('strong', { text: s.label || s.id }),
              el('code', { text: s.id })
            )
          ),
          el('td', {}, el('span', { className: `badge ${lic.cls}`, text: lic.label })),
          el('td', {}, el('span', { className: 'badge badge-slate', text: s.aggregate_derivative_allowed ? '허용' : '비허용' })),
          el('td', { className: 'num', text: s.verified_on || '미관측' }),
          el('td', {}, el('span', { className: `badge ${fresh.badgeClass}`, text: fresh.label })),
          el('td', {}, makeExternalLink(s.url, '원문', 'source-chip'))
        )
      );
    }
  }

  const notes = snapshot.notes || [];
  if (!notes.length) {
    notesHost.appendChild(el('p', { className: 'muted', text: '등록된 정성 주석이 없습니다.' }));
  } else {
    for (const n of notes) {
      notesHost.appendChild(
        el('article', { className: 'info-card' },
          el('div', { className: 'info-card-head' },
            el('h4', { text: n.label || n.id }),
            el('code', { text: n.id })
          ),
          el('p', { text: n.text || '' }),
          buildSourceChips(n.reference_ids, sourceMap)
        )
      );
    }
  }
}

/* Fail-closed snapshot load error */
function renderSnapshotFailure(message) {
  const statusHost = document.getElementById('snapshot-status');
  statusHost.replaceChildren(
    el('div', { className: 'status-banner status-crimson', role: 'alert' },
      el('strong', { text: '스냅샷 로드 또는 스키마 검증 실패 (Fail-Closed)' }),
      el('span', { text: `${message} — 검증되지 않은 관측 데이터는 렌더링하지 않습니다. 독립 시나리오·스트레스 시뮬레이터는 별도로 이용할 수 있습니다.` })
    )
  );
  renderCoreWeaveChart([]);
  document.getElementById('facilities').replaceChildren(
    el('tr', {}, el('td', { colspan: '8', className: 'empty-cell', text: '스냅샷 검증 실패로 시설 원장을 표시하지 않습니다.' }))
  );
  document.getElementById('abs-content').replaceChildren(
    el('div', { className: 'status-banner status-crimson' },
      el('strong', { text: '유동화 패널 차단됨' }),
      el('span', { text: '유효한 data.v1.json 스냅샷 검증 이후에만 출처 및 데이터를 표시합니다.' })
    )
  );
  document.getElementById('watch-events').replaceChildren(
    el('div', { className: 'status-banner status-crimson' },
      el('strong', { text: '감시 보드 차단됨' }),
      el('span', { text: '스냅샷 검증에 실패하여 사건 상태를 표시할 수 없습니다.' })
    )
  );
  document.getElementById('source-ledger-body').replaceChildren(
    el('tr', {}, el('td', { colspan: '6', className: 'empty-cell', text: '스냅샷 검증 실패로 출처 원장을 표시하지 않습니다.' }))
  );
}

const covState = {
  v2Data: null,
  v1Facilities: [],
  filters: {
    segment: 'all',
    role: 'all',
    instrument_class: 'all',
    jurisdiction_group: 'all',
    deal_status: 'all',
    disclosure_state: 'all'
  }
};

function covOwn(obj, key) {
  return obj !== null && typeof obj === 'object' && Object.prototype.hasOwnProperty.call(obj, key);
}

function covTitleToken(raw) {
  if (!raw) return '미지정';
  return String(raw).replace(/_/g, ' ');
}

function covRoleLabel(role) {
  const map = Object.assign(Object.create(null), {
    borrower: '차주 (Borrower)',
    issuer: '발행자 (Issuer)',
    cloud_provider: '클라우드 사업자',
    hyperscaler: '하이퍼스케일러',
    enterprise_cloud: '엔터프라이즈 클라우드',
    neocloud: '네오클라우드',
    offtaker: '오프테이커 (Offtaker)',
    self_build: '자체 구축 (Self-build)',
    dc_landlord: 'DC 임대주 (Landlord)',
    guarantor: '보증인 (Guarantor)',
    customer: '고객사 (Customer)',
    anchor_tenant: '앵커 임차인',
    lender: '대주 (Lender)',
    vendor: '벤더 금융 (Vendor)'
  });
  const key = String(role || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
  return covOwn(map, key) ? map[key] : covTitleToken(role);
}

function covInstrumentClassLabel(cls) {
  const map = Object.assign(Object.create(null), {
    gpu_backed_credit: 'GPU 담보 크레딧',
    gpu_ddtl: 'GPU 담보 DDTL',
    ddtl: '지연인출대출 (DDTL)',
    corporate_bond: '회사채 (Corporate Bond)',
    senior_notes: '선순위 채권',
    convertible_note: '전환사채 (Convertible)',
    convertible_notes: '전환사채 (Convertible)',
    revolving_credit: '회전신용한도 (RCF)',
    term_loan: '기간대출 (Term Loan)',
    private_credit: '사모신용 (Private Credit)',
    project_finance: '프로젝트 파이낸스',
    dc_abs: '데이터센터 ABS',
    abs: '유동화 (ABS)',
    cmbs: '상업용 MBS (CMBS)',
    equipment_lease: '장비 리스·금융리스',
    vendor_financing: '벤더 금융',
    credit_facility: '신용공여 시설',
    structured_finance: '구조화 금융'
  });
  const key = String(cls || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
  return covOwn(map, key) ? map[key] : covTitleToken(cls);
}

function covDealStatusBadge(status) {
  const raw = String(status || '').trim();
  const key = raw.toLowerCase().replace(/[\s-]+/g, '_');
  if (key === 'closed' || key === 'completed' || key === 'funded' || key === 'issued' || key === 'active') {
    return el('span', { className: 'cov-badge cov-badge-closed', text: `Closed · ${covTitleToken(raw)}` });
  }
  if (key === 'announced' || key === 'signed' || key === 'proposed' || key === 'pending' || key === 'committed') {
    return el('span', { className: 'cov-badge cov-badge-announced', text: `Announced · ${covTitleToken(raw)}` });
  }
  if (!raw || key === 'unknown' || key === 'not_verified' || key === 'unverified') {
    return el('span', { className: 'cov-badge cov-badge-gap', text: 'Unknown / Not verified' });
  }
  return el('span', { className: 'cov-badge cov-badge-role', text: covTitleToken(raw) });
}

function covJurisdictionBadge(norm, raw) {
  if (norm === 'US') {
    return el('span', { className: 'cov-badge cov-badge-us', text: 'US' });
  }
  if (norm === 'International') {
    const suffix = raw && raw.toLowerCase() !== 'international' ? ` (${raw})` : '';
    return el('span', { className: 'cov-badge cov-badge-intl', text: `International${suffix}` });
  }
  return el('span', { className: 'cov-badge cov-badge-gap', text: raw ? covTitleToken(raw) : 'Unknown / Not verified' });
}

function covUnknownBlock(extraNote = null) {
  return el('div', { className: 'cov-cell-unknown' },
    el('span', { className: 'cov-unknown-label', text: 'Unknown / Not verified' }),
    el('span', { className: 'sr-only', text: ' 미확인 항목이며 숫자 0이나 무부채를 의미하지 않습니다.' }),
    el('span', { className: 'cov-unknown-hint', text: extraNote ? `≠ 0 · ${extraNote}` : '≠ 0 · 부채 없음 아님' })
  );
}

function covFormatNumber(n) {
  try {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 }).format(n);
  } catch {
    return String(n);
  }
}

function covRenderAmountNode(classified, fallbackLabel = null) {
  if (!classified || classified.state === 'unknown') {
    return covUnknownBlock(classified && classified.qualifier ? classified.qualifier : fallbackLabel);
  }
  if (classified.state === 'text') {
    return el('span', { className: 'cov-amount-text', text: classified.rawText });
  }
  const parts = [];
  if (classified.currency) parts.push(classified.currency);
  parts.push(covFormatNumber(classified.value));
  if (classified.unit) parts.push(covTitleToken(classified.unit));
  if (classified.state === 'zero') {
    return el('div', { className: 'cov-zero-verified' },
      el('strong', { text: parts.join(' ') }),
      el('span', { className: 'cov-meta-sub', text: '확인된 0 (공시 기준)' })
    );
  }
  return el('div', { className: 'cov-amount-known' },
    el('strong', { text: parts.join(' ') }),
    classified.qualifier ? el('span', { className: 'cov-meta-sub', text: classified.qualifier }) : null
  );
}

function covFormatPricingTerms(terms) {
  if (terms === null || terms === undefined || terms === '') {
    return covUnknownBlock('금리·조건 미공시');
  }
  if (typeof terms === 'string') {
    const t = terms.trim();
    if (!t || /^(unknown|n\/a|not_disclosed|not_verified)$/i.test(t)) {
      return covUnknownBlock('금리·조건 미공시');
    }
    return el('span', { text: t });
  }
  if (typeof terms === 'object' && !Array.isArray(terms)) {
    const pairs = [];
    for (const k of Object.keys(terms)) {
      if (!covOwn(terms, k)) continue;
      const v = terms[k];
      if (v !== null && v !== undefined && String(v).trim() !== '') {
        pairs.push(`${covTitleToken(k)}: ${v}`);
      }
    }
    if (pairs.length === 0) return covUnknownBlock('금리·조건 미공시');
    return el('span', { text: pairs.join(' · ') });
  }
  return el('span', { text: String(terms) });
}

function covRenderPinList(pinIds, pinsById) {
  const list = Array.isArray(pinIds) ? pinIds : [];
  if (list.length === 0) {
    return covUnknownBlock('확인된 1차 출처 없음');
  }
  const ul = el('ul', { className: 'cov-source-list' });
  for (const pid of list) {
    const pin = covOwn(pinsById, pid) ? pinsById[pid] : null;
    if (!pin) {
      ul.appendChild(el('li', { className: 'cov-source-item' }, el('span', { className: 'cov-badge cov-badge-gap', text: `출처 미연결 (${pid})` })));
      continue;
    }
    const linkNode = pin.url_safe
      ? makeExternalLink(pin.url, pin.publisher || pin.pin_id, 'cov-source-link')
      : el('span', { className: 'cov-badge cov-badge-gap', text: `${pin.publisher || pin.pin_id} (HTTPS 링크 없음)` });
    const metaLine = [covTitleToken(pin.doc_type), pin.published_date || '발행일 미상'].join(' · ');
    ul.appendChild(
      el('li', { className: 'cov-source-item' },
        el('div', { className: 'cov-source-head' },
          linkNode,
          el('span', { className: 'cov-source-meta', text: metaLine })
        ),
        pin.factual_summary ? el('p', { className: 'cov-source-summary', text: pin.factual_summary }) : null
      )
    );
  }
  return ul;
}

function covRenderCoverageMatrix(matrix) {
  const keys = matrix && typeof matrix === 'object' ? Object.keys(matrix).filter((k) => covOwn(matrix, k)) : [];
  if (keys.length === 0) {
    return covUnknownBlock('수단별 커버리지 미기재');
  }
  const wrap = el('div', { className: 'cov-matrix-list' });
  for (const k of keys) {
    const val = matrix[k];
    const statusRaw = val && typeof val === 'object' ? (val.status ?? val.state ?? val.value ?? null) : val;
    const noteRaw = val && typeof val === 'object' && val.note ? String(val.note) : null;
    const statusNorm = String(statusRaw || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
    const isUnknown = !statusRaw || statusNorm === 'unknown' || statusNorm === 'not_verified' || statusNorm === 'unverified' || statusNorm === 'not_disclosed' || statusNorm === 'none_observed' || statusNorm === 'none_verified' || statusNorm === 'disclosure_gap' || statusNorm === 'gap' || statusNorm === 'n/a' || statusNorm === 'na' || statusNorm === 'missing' || statusNorm === 'unobserved' || statusNorm === 'not_observed';
    const item = el('div', { className: 'cov-matrix-item' },
      el('span', { className: 'cov-matrix-key', text: covInstrumentClassLabel(k) }),
      isUnknown
        ? el('span', { className: 'cov-badge cov-badge-gap', text: 'Unknown / Not verified (≠ 0)' })
        : el('span', { className: 'cov-badge cov-badge-role', text: covTitleToken(statusRaw) }),
      noteRaw ? el('span', { className: 'cov-meta-sub', text: noteRaw }) : null
    );
    wrap.appendChild(item);
  }
  return wrap;
}

function covNavigateToV1CoreWeave() {
  const gpuTab = document.getElementById('tab-gpu');
  if (gpuTab) {
    gpuTab.click();
  } else {
    const gpuSection = document.getElementById('gpu');
    if (gpuSection) gpuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function covCollectFilterOptions(v2Data) {
  const roleSet = new Set();
  const classSet = new Set();
  const jurSet = new Set(['US', 'International']);
  const statusSet = new Set();

  for (const ent of v2Data.entities) {
    for (const r of ent.primary_roles) roleSet.add(r);
    if (ent.jurisdiction_group_norm && ent.jurisdiction_group_norm !== 'Unknown') {
      jurSet.add(ent.jurisdiction_group_norm);
    }
    for (const mk of Object.keys(ent.instrument_coverage_matrix)) {
      if (covOwn(ent.instrument_coverage_matrix, mk)) classSet.add(mk);
    }
  }
  for (const inst of v2Data.instruments) {
    if (inst.instrument_class) classSet.add(inst.instrument_class);
    if (inst.deal_status) statusSet.add(inst.deal_status);
    if (inst.jurisdiction_group_norm && inst.jurisdiction_group_norm !== 'Unknown') {
      jurSet.add(inst.jurisdiction_group_norm);
    }
  }

  return {
    roles: Array.from(roleSet).sort(),
    instrumentClasses: Array.from(classSet).sort(),
    jurisdictions: Array.from(jurSet),
    dealStatuses: Array.from(statusSet).sort()
  };
}

function covRenderSegmentSection(segmentDef, entities, instruments, v2Data) {
  const pinsById = v2Data.indexes.pinsById;
  const childrenByParent = v2Data.indexes.childInstrumentsByParentId;
  const instByEntity = Object.create(null);
  for (const inst of instruments) {
    if (!covOwn(instByEntity, inst.entity_id)) instByEntity[inst.entity_id] = [];
    instByEntity[inst.entity_id].push(inst);
  }

  const section = el('article', { className: 'subcard cov-segment-block', 'aria-labelledby': `cov-seg-heading-${segmentDef.id}` });
  const head = el('div', { className: 'subcard-head cov-segment-head' },
    el('div', {},
      el('h3', { id: `cov-seg-heading-${segmentDef.id}`, text: `${segmentDef.label} (${entities.length}개사 · ${instruments.length}건)` }),
      el('p', { className: 'cov-seg-desc', text: segmentDef.description })
    ),
    el('span', { className: 'badge badge-slate', text: `사업자 ${entities.length} · 수단 ${instruments.length}` })
  );
  section.appendChild(head);

  if (segmentDef.id === 'adjacent') {
    section.appendChild(
      el('div', { className: 'status-banner status-amber cov-adjacent-notice', role: 'note' },
        el('strong', { text: '클라우드 사업자 집계와 분리 (Adjacent Actors & DC Landlords)' }),
        el('span', { text: '오프테이커·자체 구축 AI 연구소·데이터센터 임대주의 조달 내역은 Hyperscalers 및 Neoclouds 집계와 분리하여 표시합니다. 고객·보증인·임차인 연계만으로 시설 부채를 귀속하지 않습니다.' })
      )
    );
  }

  if (entities.length === 0) {
    section.appendChild(
      el('p', { className: 'cov-empty-note', text: '현재 필터 조건에 해당하는 사업자가 이 세그먼트에 없습니다.' })
    );
    return section;
  }

  const sortedEntities = [...entities].sort((a, b) => {
    if (segmentDef.id === 'hyperscalers' && a.is_enterprise_cloud !== b.is_enterprise_cloud) {
      return a.is_enterprise_cloud ? 1 : -1;
    }
    return a.display_name.localeCompare(b.display_name);
  });

  const entityTable = el('table', { className: 'data-table cov-table' },
    el('caption', { text: `${segmentDef.label} 추적 사업자 및 공시 상태 원장 (${sortedEntities.length}개사)` }),
    el('thead', {},
      el('tr', {},
        el('th', { scope: 'col', text: '사업자 · 관할' }),
        el('th', { scope: 'col', text: '역할' }),
        el('th', { scope: 'col', text: '수단 커버리지 매트릭스' }),
        el('th', { scope: 'col', text: '공시 상태 · 공백 고지' }),
        el('th', { scope: 'col', text: '1차 원문 출처' })
      )
    )
  );
  const entBody = el('tbody');
  for (const ent of sortedEntities) {
    const ownedInsts = covOwn(instByEntity, ent.entity_id) ? instByEntity[ent.entity_id] : [];
    const nameCell = el('th', { scope: 'row', className: 'cov-entity-th' },
      el('div', { className: 'cov-entity-title' },
        el('strong', { text: ent.display_name }),
        covJurisdictionBadge(ent.jurisdiction_group_norm, ent.jurisdiction_group),
        ent.is_enterprise_cloud ? el('span', { className: 'cov-badge cov-badge-enterprise', text: 'Enterprise Cloud (별도 구분)' }) : null
      ),
      ent.parent_or_group && ent.parent_or_group !== ent.display_name
        ? el('div', { className: 'cov-meta-sub', text: `모회사/그룹: ${ent.parent_or_group}` })
        : null,
      ent.inclusion_criterion
        ? el('div', { className: 'cov-meta-sub', text: `선정 기준: ${ent.inclusion_criterion}` })
        : null,
      ent.is_coreweave
        ? el('div', { className: 'cov-bridge-wrap' },
            el('button', {
              type: 'button',
              className: 'cov-bridge-btn',
              'data-bridge-target': 'gpu',
              text: `CoreWeave v1 SEC DDTL 상세 보기 (${covState.v1Facilities.length || 6}건) →`
            })
          )
        : null
    );

    const rolesCell = el('td');
    if (ent.primary_roles.length === 0) {
      rolesCell.appendChild(covUnknownBlock('역할 미기재'));
    } else {
      const rWrap = el('div', { className: 'cov-badge-row' });
      for (const r of ent.primary_roles) {
        rWrap.appendChild(el('span', { className: 'cov-badge cov-badge-role', text: covRoleLabel(r) }));
      }
      rolesCell.appendChild(rWrap);
    }

    const matrixCell = el('td', {},
      el('div', { className: 'cov-meta-sub', text: `확인된 수단: ${ownedInsts.length}건` }),
      covRenderCoverageMatrix(ent.instrument_coverage_matrix)
    );

    const discBadgeText = ent.disclosure_state === 'disclosure_gap'
      ? '공시 공백 / 미확인 (≠ 0)'
      : (ent.disclosure_state === 'partial' ? '부분 공시 · 일부 공백' : '1차 출처 확인');
    const discBadgeClass = ent.disclosure_state === 'disclosure_gap'
      ? 'cov-badge cov-badge-gap'
      : (ent.disclosure_state === 'partial' ? 'cov-badge cov-badge-announced' : 'cov-badge cov-badge-closed');

    const gapCell = el('td', {},
      el('div', { className: 'cov-badge-row' },
        el('span', { className: discBadgeClass, text: discBadgeText }),
        el('span', { className: 'cov-badge cov-badge-role', text: covTitleToken(ent.provenance_status) })
      ),
      ent.disclosure_gap_note
        ? el('p', { className: 'cov-gap-note', text: ent.disclosure_gap_note })
        : (ent.disclosure_state === 'disclosure_gap'
            ? covUnknownBlock('공개 1차 출처 기준 확인된 거래 없음')
            : null)
    );
    const pinCell = el('td', {}, covRenderPinList(ent.entity_source_pin_ids, pinsById));
    entBody.appendChild(el('tr', {}, nameCell, rolesCell, matrixCell, gapCell, pinCell));
  }
  entityTable.appendChild(entBody);
  section.appendChild(el('div', { className: 'table-wrap cov-table-wrap' }, entityTable));

  if (instruments.length > 0) {
    const instTable = el('table', { className: 'data-table cov-table cov-inst-table' },
      el('caption', { text: `${segmentDef.label} 확인된 자금조달 수단 원장 (${instruments.length}건 · 표본 금액 합산 없음)` }),
      el('thead', {},
        el('tr', {},
          el('th', { scope: 'col', text: '사업자 · 수단 · 상태' }),
          el('th', { scope: 'col', text: '표기 금액 · 인출/잔액' }),
          el('th', { scope: 'col', text: '조건 · 주요 일정' }),
          el('th', { scope: 'col', text: '담보 연계 · 자금용도' }),
          el('th', { scope: 'col', text: '1차 원문 출처' })
        )
      )
    );
    const instBody = el('tbody');
    for (const inst of instruments) {
      const childList = covOwn(childrenByParent, inst.instrument_id) ? childrenByParent[inst.instrument_id] : [];
      const metaBadges = el('div', { className: 'cov-badge-row' },
        el('span', { className: 'cov-badge cov-badge-role', text: covInstrumentClassLabel(inst.instrument_class) }),
        covJurisdictionBadge(inst.jurisdiction_group_norm, inst.jurisdiction_group),
        covDealStatusBadge(inst.deal_status),
        inst.is_package_rollup ? el('span', { className: 'cov-badge cov-badge-enterprise', text: '패키지 상위' }) : null,
        inst.parent_package_id ? el('span', { className: 'cov-badge cov-badge-role', text: `하위 트랜치 (상위: ${inst.parent_package_id})` }) : null,
        inst.rollup_eligible !== true ? el('span', { className: 'cov-badge cov-badge-excluded', text: '중복합산 제외' }) : null,
        inst.v1_overlap ? el('span', { className: 'cov-badge cov-badge-excluded', text: 'v1 SEC 원장 연계 · 중복집계 제외' }) : null
      );
      const relatedBlock = inst.related_parties.length > 0
        ? el('div', { className: 'cov-related-list' },
            el('span', { className: 'cov-meta-sub', text: '관련 당사자 (부채 비귀속): ' }),
            ...inst.related_parties.map((rp) =>
              el('span', { className: 'cov-badge cov-badge-role', text: `${rp.entity_id_or_name} (${covRoleLabel(rp.role)})` })
            )
          )
        : null;

      const childBlock = childList.length > 0
        ? el('div', { className: 'cov-parent-link', text: `하위 트랜치 연계 (${childList.length}건): ${childList.map((c) => c.instrument_id).join(', ')}` })
        : null;

      const idCell = el('th', { scope: 'row', className: 'cov-entity-th' },
        el('div', { className: 'cov-entity-title' },
          el('strong', { text: inst.entity_display_name }),
          el('code', { text: inst.instrument_id })
        ),
        metaBadges,
        childBlock,
        relatedBlock
      );
      const amountCell = el('td', {},
        el('div', { className: 'cov-field-block' },
          el('span', { className: 'cov-field-label', text: '표기 금액' }),
          covRenderAmountNode(inst.stated_amount_classified)
        ),
        inst.usd_equivalent_classified.state !== 'unknown' || inst.fx_basis
          ? el('div', { className: 'cov-field-block' },
              el('span', { className: 'cov-field-label', text: 'USD 환산 (참고)' }),
              covRenderAmountNode(inst.usd_equivalent_classified, '환산 기준 미기재'),
              inst.fx_basis ? el('span', { className: 'cov-meta-sub', text: `FX 기준: ${inst.fx_basis}` }) : null
            )
          : null,
        el('div', { className: 'cov-field-block' },
          el('span', { className: 'cov-field-label', text: '인출액 (Drawn)' }),
          covRenderAmountNode(inst.drawn_amount_classified)
        ),
        el('div', { className: 'cov-field-block' },
          el('span', { className: 'cov-field-label', text: '잔액 (Outstanding)' }),
          covRenderAmountNode(inst.outstanding_amount_classified)
        )
      );
      const dates = [
        ['발표', inst.announced_date],
        ['서명', inst.signed_date],
        ['종결', inst.closed_date],
        ['만기', inst.maturity_date]
      ];
      const dateList = el('ul', { className: 'cov-date-list' });
      let anyDate = false;
      for (const [lbl, val] of dates) {
        if (val) {
          anyDate = true;
          dateList.appendChild(el('li', {}, el('strong', { text: `${lbl}: ` }), el('span', { text: val })));
        }
      }
      if (!anyDate) {
        dateList.appendChild(el('li', {}, covUnknownBlock('일정 미공시')));
      }
      const termsCell = el('td', {},
        el('div', { className: 'cov-field-block' },
          el('span', { className: 'cov-field-label', text: '금리·조건' }),
          covFormatPricingTerms(inst.pricing_terms)
        ),
        el('div', { className: 'cov-field-block' },
          el('span', { className: 'cov-field-label', text: '일정' }),
          dateList
        )
      );
      const collateralCell = el('td', {},
        el('div', { className: 'cov-badge-row' },
          inst.collateral_unspecified
            ? el('span', { className: 'cov-badge cov-badge-collateral', text: '담보 연계 미명시' })
            : el('span', { className: 'cov-badge cov-badge-role', text: `담보: ${covTitleToken(inst.collateral_linkage)}` })
        ),
        inst.collateral_note ? el('p', { className: 'cov-note-text', text: inst.collateral_note }) : null,
        inst.use_of_proceeds_note ? el('p', { className: 'cov-note-text', text: `자금용도: ${inst.use_of_proceeds_note}` }) : null
      );
      const pinCell = el('td', {}, covRenderPinList(inst.source_pin_ids, pinsById));
      instBody.appendChild(el('tr', {}, idCell, amountCell, termsCell, collateralCell, pinCell));
    }
    instTable.appendChild(instBody);
    section.appendChild(el('div', { className: 'table-wrap cov-table-wrap' }, instTable));
  }

  section.querySelectorAll('.cov-bridge-btn').forEach((btn) => {
    btn.addEventListener('click', covNavigateToV1CoreWeave);
  });

  return section;
}

function covRenderDispositionLog(logItems, pinsById) {
  if (!Array.isArray(logItems) || logItems.length === 0) return null;
  const details = el('details', { className: 'subcard cov-details' },
    el('summary', { className: 'cov-details-summary', text: `수집·편입 판정 로그 (Intake Disposition Log · ${logItems.length}건)` })
  );
  const table = el('table', { className: 'data-table cov-table' },
    el('caption', { text: '후보 사업자·거래 편입 및 보류 판정 기록' }),
    el('thead', {},
      el('tr', {},
        el('th', { scope: 'col', text: '대상' }),
        el('th', { scope: 'col', text: '판정 (Disposition)' }),
        el('th', { scope: 'col', text: '사유 · 비고' }),
        el('th', { scope: 'col', text: '출처' })
      )
    )
  );
  const tbody = el('tbody');
  for (const item of logItems) {
    if (!item || typeof item !== 'object') continue;
    const subject = item.display_name || item.candidate || item.entity_id || item.instrument_id || item.item || '미기재';
    const disp = item.disposition || item.status || item.decision || 'unknown';
    const reason = item.reason || item.rationale || item.note || item.notes || '';
    const pinIds = Array.isArray(item.source_pin_ids) ? item.source_pin_ids : [];
    tbody.appendChild(
      el('tr', {},
        el('th', { scope: 'row', text: String(subject) }),
        el('td', {}, el('span', { className: 'cov-badge cov-badge-role', text: covTitleToken(disp) })),
        el('td', { text: reason ? String(reason) : '사유 미기재' }),
        el('td', {}, pinIds.length > 0 ? covRenderPinList(pinIds, pinsById) : el('span', { className: 'cov-meta-sub', text: '해당 없음' }))
      )
    );
  }
  table.appendChild(tbody);
  details.appendChild(el('div', { className: 'table-wrap cov-table-wrap' }, table));
  return details;
}

function renderCoverageV2Fallback(fallback) {
  const statusHost = document.getElementById('coverage-status');
  const contentHost = document.getElementById('coverage-content');
  if (!statusHost || !contentHost) return;

  statusHost.replaceChildren(
    el('div', { className: 'status-banner status-amber', role: 'status' },
      el('strong', { text: '멀티-액터 커버리지(v2) 미사용 — v1 안전 폴백 동작 중' }),
      el('span', { text: `${fallback.error} — 기존 v1 CoreWeave SEC DDTL 원장, 출처 원장 및 시나리오·스트레스 도구는 정상 유지됩니다.` })
    )
  );
  const bridgeBtn = el('button', {
    type: 'button',
    className: 'cov-bridge-btn',
    text: 'v1 CoreWeave SEC 상세 원장으로 이동 →'
  });
  bridgeBtn.addEventListener('click', covNavigateToV1CoreWeave);

  contentHost.replaceChildren(
    el('article', { className: 'subcard' },
      el('h3', { text: 'v2 확장 데이터 부재 시 안전 폴백 안내' }),
      el('p', { text: 'coverage.v2.json을 불러오지 못하거나 스키마 검증을 통과하지 못하면 미검증 데이터를 렌더링하지 않고 v1 단독 모드로 안전하게 유지합니다.' }),
      bridgeBtn
    )
  );
}

function renderCoverageV2View() {
  const statusHost = document.getElementById('coverage-status');
  const contentHost = document.getElementById('coverage-content');
  const v2Data = covState.v2Data;
  if (!statusHost || !contentHost || !v2Data) return;

  if (!v2Data.v2Available) {
    renderCoverageV2Fallback(v2Data);
    return;
  }

  const totalSummary = summarizeCoverageV2(v2Data, covState.v1Facilities);
  const filtered = filterCoverageV2(v2Data, covState.filters);
  const filteredCurrencyCheck = checkCurrencyCompatibility(filtered.instruments);
  const options = covCollectFilterOptions(v2Data);

  statusHost.replaceChildren(
    el('div', { className: 'status-banner status-blue', role: 'status' },
      el('strong', { text: `멀티-액터 커버리지 v${v2Data.schema_version} 검증 완료 · 출처 컷오프 ${v2Data.meta.evidence_cutoff_date}` }),
      el('span', { text: `${v2Data.meta.scope_statement} ${v2Data.meta.no_market_sizing_notice}` })
    ),
    el('div', { className: 'cov-meta-bar' },
      el('p', {}, el('strong', { text: '비완전성 고지: ' }), el('span', { text: v2Data.meta.non_completeness_notice })),
      el('p', {}, el('strong', { text: '통화·환산 원칙: ' }), el('span', { text: v2Data.meta.fx_conversion_policy }))
    )
  );
  const frag = document.createDocumentFragment();

  const kpiGrid = el('div', { className: 'cov-kpi-grid', role: 'region', 'aria-label': '추적 표본 건수 요약 (금액 합산 제외)' },
    el('div', { className: 'metric-card cov-kpi-card' },
      el('span', { className: 'metric-label', text: '추적 사업자 (표본)' }),
      el('span', { className: 'metric-value', text: `${filtered.entities.length} / ${totalSummary.totalEntities}개사` }),
      el('span', { className: 'metric-sub', text: `하이퍼스케일러 ${totalSummary.bySegment.hyperscalers} · 네오클라우드 ${totalSummary.bySegment.neoclouds} · 엔터프라이즈 ${totalSummary.bySegment.enterprise} · 기타 ${totalSummary.bySegment.adjacent}` })
    ),
    el('div', { className: 'metric-card cov-kpi-card metric-caution' },
      el('span', { className: 'metric-label', text: '공시 공백·미확인 사업자' }),
      el('span', { className: 'metric-value', text: `${totalSummary.disclosureGapEntityCount}개사` }),
      el('span', { className: 'metric-sub', text: 'Unknown / Null ≠ 0 ≠ 부채 없음' })
    ),
    el('div', { className: 'metric-card cov-kpi-card' },
      el('span', { className: 'metric-label', text: '거래·약정 기록 (선별 표본)' }),
      el('span', { className: 'metric-value', text: `${filtered.instruments.length}건` }),
      el('span', { className: 'metric-sub', text: '원장 행 수 · 패키지와 트랜치 금액 합산 금지' })
    ),
    el('div', { className: 'metric-card cov-kpi-card' },
      el('span', { className: 'metric-label', text: '1차 원문 출처 핀 · 통화' }),
      el('span', { className: 'metric-value', text: `${totalSummary.totalSourcePins}건` }),
      el('span', { className: 'metric-sub', text: filteredCurrencyCheck.mixedCurrencyBlocked ? `복수 통화 관측(${filteredCurrencyCheck.currencies.join(', ')}) · 혼합 합산 차단` : (filteredCurrencyCheck.currencies.length ? `관측 통화: ${filteredCurrencyCheck.currencies.join(', ')} · 시장규모 합산 금지` : '시장규모 합산 금지') })
    )
  );
  frag.appendChild(kpiGrid);

  const segTabsSpec = [
    { id: 'all', label: `전체 세그먼트 (${totalSummary.totalEntities})` },
    ...COVERAGE_SEGMENTS.map((s) => ({
      id: s.id,
      label: `${s.label} (${covOwn(totalSummary.bySegment, s.id) ? totalSummary.bySegment[s.id] : 0})`
    }))
  ];

  const segTablist = el('div', { className: 'cov-seg-tablist', role: 'tablist', 'aria-label': '세그먼트 분리 탐색' });
  const segButtons = segTabsSpec.map((spec) => {
    const active = covState.filters.segment === spec.id;
    const btn = el('button', {
      type: 'button',
      role: 'tab',
      id: `cov-seg-tab-${spec.id}`,
      className: 'cov-seg-tab',
      'aria-selected': active ? 'true' : 'false',
      tabindex: active ? '0' : '-1',
      dataset: { segmentTarget: spec.id },
      text: spec.label
    });
    segTablist.appendChild(btn);
    return btn;
  });

  segButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      covState.filters.segment = btn.dataset.segmentTarget;
      renderCoverageV2View();
    });
    btn.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = (idx + 1) % segButtons.length;
      if (e.key === 'ArrowLeft') next = (idx - 1 + segButtons.length) % segButtons.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = segButtons.length - 1;
      if (next !== null) {
        e.preventDefault();
        const nextId = segButtons[next].dataset.segmentTarget;
        covState.filters.segment = nextId;
        renderCoverageV2View();
        const refocused = document.getElementById(`cov-seg-tab-${nextId}`);
        if (refocused) refocused.focus();
      }
    });
  });
  frag.appendChild(segTablist);

  function buildSelectField(id, labelText, filterKey, optList) {
    const select = el('select', { id, className: 'cov-select', 'aria-label': labelText });
    for (const opt of optList) {
      const oNode = el('option', { value: opt.value, text: opt.label });
      if (covState.filters[filterKey] === opt.value) oNode.selected = true;
      select.appendChild(oNode);
    }
    select.addEventListener('change', () => {
      covState.filters[filterKey] = select.value;
      renderCoverageV2View();
    });
    return el('div', { className: 'cov-filter-field' },
      el('label', { for: id, text: labelText }),
      select
    );
  }

  const filterBar = el('div', { className: 'subcard cov-filter-bar', role: 'region', 'aria-label': '멀티-액터 필터' },
    el('div', { className: 'cov-filter-grid' },
      buildSelectField('cov-filter-segment', '세그먼트', 'segment', [
        { value: 'all', label: '전체 세그먼트' },
        ...COVERAGE_SEGMENTS.map((s) => ({ value: s.id, label: s.label }))
      ]),
      buildSelectField('cov-filter-role', '역할 (Role)', 'role', [
        { value: 'all', label: '전체 역할' },
        ...options.roles.map((r) => ({ value: r, label: covRoleLabel(r) }))
      ]),
      buildSelectField('cov-filter-instrument-class', '수단 유형 (Instrument Class)', 'instrument_class', [
        { value: 'all', label: '전체 수단 유형' },
        ...options.instrumentClasses.map((c) => ({ value: c, label: covInstrumentClassLabel(c) }))
      ]),
      buildSelectField('cov-filter-jurisdiction', '관할 (Jurisdiction)', 'jurisdiction_group', [
        { value: 'all', label: '전체 관할' },
        ...options.jurisdictions.map((j) => ({ value: j, label: j }))
      ]),
      buildSelectField('cov-filter-deal-status', '거래 상태 (Deal Status)', 'deal_status', [
        { value: 'all', label: '전체 거래 상태' },
        ...options.dealStatuses.map((s) => ({ value: s, label: covTitleToken(s) }))
      ]),
      buildSelectField('cov-filter-disclosure', '공시 상태 (Disclosure)', 'disclosure_state', [
        { value: 'all', label: '전체 공시 상태' },
        { value: 'disclosed', label: '1차 출처 확인 (Disclosed)' },
        { value: 'partial', label: '부분 공시 (Partial)' },
        { value: 'disclosure_gap', label: '공시 공백 / 미확인 (Gap)' }
      ])
    ),
    el('div', { className: 'cov-filter-actions' },
      el('p', {
        id: 'cov-filter-summary',
        className: 'cov-filter-summary',
        'aria-live': 'polite',
        text: `필터 결과: 사업자 ${filtered.entities.length}개사 · 확인된 수단 ${filtered.instruments.length}건 (롤업 적격 ${filteredCurrencyCheck.rollupEligibleCount}건 · 표본 금액 합산 비활성)`
      }),
      (() => {
        const resetBtn = el('button', { type: 'button', id: 'cov-filter-reset', className: 'cov-reset-btn', text: '필터 초기화' });
        resetBtn.addEventListener('click', () => {
          covState.filters = {
            segment: 'all',
            role: 'all',
            instrument_class: 'all',
            jurisdiction_group: 'all',
            deal_status: 'all',
            disclosure_state: 'all'
          };
          renderCoverageV2View();
        });
        return resetBtn;
      })()
    )
  );
  frag.appendChild(filterBar);

  const visibleSegments = covState.filters.segment === 'all'
    ? COVERAGE_SEGMENTS
    : COVERAGE_SEGMENTS.filter((s) => s.id === covState.filters.segment);

  for (const segDef of visibleSegments) {
    const segEntities = filtered.entities.filter((e) => e.segment_group === segDef.id);
    const segEntityIds = new Set(segEntities.map((e) => e.entity_id));
    const segInstruments = filtered.instruments.filter((inst) => segEntityIds.has(inst.entity_id));
    frag.appendChild(covRenderSegmentSection(segDef, segEntities, segInstruments, v2Data));
  }

  const logSection = covRenderDispositionLog(v2Data.intake_disposition_log, v2Data.indexes.pinsById);
  if (logSection) frag.appendChild(logSection);

  contentHost.replaceChildren(frag);
}

async function loadAndRenderCoverageV2() {
  const result = await loadCoverageV2('./coverage.v2.json?v=b5f2e9ed19f49155');
  covState.v2Data = result;
  renderCoverageV2View();
}

async function loadAndRenderSnapshot() {
  let raw;
  try {
    const res = await fetch('./data.v1.json?v=b5f2e9ed19f49155', { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} (${res.statusText || '파일 조회 실패'})`);
    }
    raw = await res.json();
  } catch (err) {
    renderSnapshotFailure(`data.v1.json 불러오기 오류: ${err.message}`);
    return;
  }

  let snapshot;
  try {
    snapshot = validate(raw);
  } catch (err) {
    renderSnapshotFailure(`스키마 검증 오류: ${err.message}`);
    return;
  }

  const sourceMap = new Map((snapshot.sources || []).map((s) => [s.id, s]));
  const dedupedFacilities = renderFacilities(snapshot, sourceMap);
  const authorizedIssuanceCount = renderAbsPanel(snapshot, sourceMap);
  const evaluatedEvents = renderWatchPanel(snapshot, sourceMap);
  renderSourcesPanel(snapshot, sourceMap);
  renderSnapshotStatus(snapshot, dedupedFacilities, authorizedIssuanceCount, evaluatedEvents);

  covState.v1Facilities = Array.isArray(dedupedFacilities) ? dedupedFacilities : [];
  if (covState.v2Data && covState.v2Data.v2Available) {
    renderCoverageV2View();
  }
}

function boot() {
  initNavigation();
  initGpuScenario();
  initAbsScenario();
  initBalanceBridge();
  initStressCalculator();
  loadAndRenderSnapshot();
  loadAndRenderCoverageV2();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
