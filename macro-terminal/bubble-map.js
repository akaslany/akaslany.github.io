import { summarizeValuation } from './valuation.js';

const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
const GDP_UNIT = '십억 2017년 연쇄 달러, SAAR';
const METRICS = {
  cpi_yoy: 'CPI YoY',
  dfii10: '10년 TIPS 실질금리',
  m2_yoy: 'M2 YoY',
};
const PERIODS = [
  ['1958-01', '1967-12', '1958–1967 전후 확장기', '#397f7a'],
  ['1970-01', '1982-12', '1970–1982 인플레이션기', '#aa694e'],
  ['1995-01', '2000-12', '1995–2000 닷컴 시기', '#7871ad'],
  ['2013-01', '2021-12', '2013–2021 QE·저실질금리 시기', '#4b80ad'],
  ['2022-01', null, '2022–최근 관측 · AI 시대', '#728849'],
];
const CPI_AXIS = 'CPI YoY (%)';
const CAPE_AXIS = 'CAPE (x)';
const NEUTRAL = '#626873';
const EVENT_COLOR = '#c81e35';
const PEAK_COLOR = '#b85b00';
const GRID = '#e5e4e0';
const WALL = '#f5f4f0';
const finite = Number.isFinite;
const positive = (value) => finite(value) && value > 0;
const monthIndex = (month) => Number(month.slice(0, 4)) * 12 + Number(month.slice(5)) - 1;
const date = (row) => `${row.month}-01`;
const year = (row) => row.index / 12;
const pct = (value) => `${value.toFixed(2)}%`;

function observations(payload) {
  const series = payload.series || {};
  const rows = [];
  const quarters = new Map();
  for (const [i, month] of (payload.months || []).entries()) {
    if (!MONTH.test(month) || month < '1900-01') continue;
    const index = monthIndex(month);
    const gdp = series.rgdp?.[i];
    if ((index + 1) % 3 === 0 && positive(gdp)) quarters.set(index, { month, value: gdp });
    const cape = series.cape?.[i];
    if (positive(cape)) rows.push({ i, month, index, cape, cpi: series.cpi_yoy?.[i] });
  }
  rows.sort((a, b) => a.index - b.index);
  const modern = rows.filter((row) => row.month >= '1948-01' && finite(row.cpi));
  for (const row of modern) {
    const monthsSinceQuarterEnd = (row.index + 1) % 3;
    row.gdp = quarters.get(row.index - monthsSinceQuarterEnd) ?? null;
  }
  return { modern, history: rows.filter((row) => row.month < '1948-01') };
}

function coordinates(rows, view) {
  if (view === '3d') {
    return { x: rows.map((row) => row ? year(row) : null), y: rows.map((row) => row?.cpi ?? null), z: rows.map((row) => row?.cape ?? null) };
  }
  return {
    x: rows.map((row) => row ? (view === 'cpi' ? row.cpi : date(row)) : null),
    y: rows.map((row) => row?.cape ?? null),
  };
}

function traceType(view) {
  return view === '3d' ? 'scatter3d' : 'scatter';
}

function trajectory(rows, view) {
  const path = [];
  for (const [i, row] of rows.entries()) {
    if (i && row.index !== rows[i - 1].index + 1) path.push(null);
    path.push(row);
  }
  return {
    type: traceType(view), mode: 'lines', name: '월별 관측 궤적', ...coordinates(path, view),
    line: { color: '#000000', width: view === '3d' ? 3 : 1.25 }, connectgaps: false,
    hoverinfo: 'skip', showlegend: false,
  };
}

function pointHover(row, metric) {
  const lines = [`<b>${row.month}</b>`, `CAPE ${row.cape.toFixed(2)}x`, `CPI YoY ${pct(row.cpi)}`];
  if (metric && metric !== 'cpi_yoy') {
    lines.push(`${METRICS[metric]} ${finite(row.color) ? pct(row.color) : '관측 없음'}`);
  }
  if (row.gdp) {
    const label = row.month === row.gdp.month ? '분기말 관측' : '직전 분기말 값 사용';
    lines.push(`실질 GDP ${row.gdp.value.toFixed(1)} (${GDP_UNIT})<br>${row.gdp.month} ${label}`);
  } else {
    lines.push('실질 GDP 관측 없음');
  }
  return lines.join('<br>');
}

function modernMarks(rows, view, series, metric, compact) {
  const colored = Object.hasOwn(METRICS, metric);
  const points = rows.map((row) => ({ ...row, color: series?.[metric]?.[row.i] }));
  const values = colored ? points.map((row) => row.color).filter(finite) : [];
  const maxGdp = Math.max(1, ...points.map((row) => row.gdp?.value ?? 0));
  const colorRange = values.length ? paddedRange(values, 0, 0.5) : undefined;
  const traces = [];
  let showScale = true;
  for (const hasColor of colored ? [true, false] : [false]) {
    for (const hasGdp of [true, false]) {
      const group = points.filter((row) => (colored && finite(row.color)) === hasColor && Boolean(row.gdp) === hasGdp);
      if (!group.length) continue;
      const marker = {
        size: hasGdp ? group.map((row) => 3.5 + 5.5 * Math.sqrt(row.gdp.value / maxGdp)) : 4,
        symbol: hasGdp ? 'circle' : 'circle-open', opacity: 1, line: { width: 0 },
        color: hasColor ? group.map((row) => row.color) : NEUTRAL,
      };
      if (hasColor) {
        Object.assign(marker, {
          colorscale: 'Viridis', cmin: colorRange[0], cmax: colorRange[1], showscale: showScale,
          colorbar: { title: { text: `${METRICS[metric]} (%)` }, thickness: 10,
            ...(compact ? { orientation: 'h', x: 0.5, xanchor: 'center', y: -0.26, yanchor: 'top', len: 0.85 } : { len: 0.74, xpad: 5 }) },
        });
        showScale = false;
      }
      traces.push({
        type: traceType(view), mode: 'markers', name: '월별 관측', meta: { role: 'observations', hasColor, hasGdp },
        ...coordinates(group, view), text: group.map((row) => pointHover(row, colored ? metric : null)),
        hovertemplate: '%{text}<extra></extra>', showlegend: false, marker,
      });
    }
  }
  return traces;
}

function referencePoints(rows, view, peak, event) {
  const references = [event, { ...peak, kind: 'peak' }].map((ref) => ({
    ...ref,
    row: rows.find((row) => row.month === ref.month),
  }));
  const traces = references.flatMap(({ kind, label, row }) => {
    if (!row) return [];
    const isEvent = kind === 'event';
    return [{
      type: traceType(view), mode: 'markers', name: label, meta: { role: kind },
      ...coordinates([row], view), showlegend: false,
      marker: { size: isEvent ? 18 : 9, color: isEvent ? EVENT_COLOR : PEAK_COLOR,
        symbol: isEvent ? 'diamond-open' : 'diamond', line: { width: isEvent ? 2 : 0 } },
      hovertemplate: `<b>${label} · ${row.month}</b><br>관측 CAPE ${row.cape.toFixed(2)}x${isEvent ? '<br>사건월의 CAPE 수준' : ''}<extra></extra>`,
    }];
  });
  return { traces, references };
}

function paddedRange(values, fraction, minimumPad) {
  const low = Math.min(...values);
  const high = Math.max(...values);
  const pad = low === high ? minimumPad : (high - low) * fraction;
  return [low - pad, high + pad];
}

function timeBands(rows) {
  return PERIODS.flatMap(([start, end, label, color]) => {
    const within = rows.filter((row) => row.month >= start && (!end || row.month <= end));
    return within.length > 1 ? [{ first: within[0], last: within.at(-1), label, color }] : [];
  });
}

function floorBand(band, cpiBounds, floor) {
  const from = year(band.first);
  const to = year(band.last);
  const [low, high] = cpiBounds;
  return {
    type: 'mesh3d', name: band.label, x: [from, to, to, from], y: [low, low, high, high], z: [floor, floor, floor, floor],
    i: [0, 0], j: [1, 2], k: [2, 3], color: band.color, opacity: 0.19,
    lighting: { ambient: 1, diffuse: 0, specular: 0 }, hoverinfo: 'skip', showlegend: false,
  };
}

function timeBand(band) {
  return {
    type: 'rect', xref: 'x', yref: 'paper', x0: date(band.first), x1: date(band.last), y0: 0, y1: 1,
    fillcolor: band.color, opacity: 0.13, line: { width: 0 }, layer: 'below',
  };
}

function layout2D(view, log, { fontFamily, compact, scale = false, periods = [] }) {
  return {
    paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', font: { family: fontFamily, size: 11, color: '#18181b' },
    margin: { l: 55, r: compact ? 12 : 24, t: 32, b: compact && scale ? 128 : 54 }, hovermode: 'closest',
    xaxis: { title: { text: view === 'cpi' ? CPI_AXIS : '시점 (월)' }, type: view === 'cpi' ? 'linear' : 'date', gridcolor: GRID, automargin: true },
    yaxis: { title: { text: CAPE_AXIS }, type: log ? 'log' : 'linear', gridcolor: GRID, automargin: true },
    shapes: periods.map(timeBand),
  };
}

function layout3D(rows, log, { fontFamily, camera, cameraRevision }) {
  const axis = { gridcolor: GRID, backgroundcolor: WALL, showbackground: true };
  const z = rows.map((row) => log ? Math.log10(row.cape) : row.cape);
  const range = paddedRange(z, 0.08, log ? 0.1 : 1);
  return {
    paper_bgcolor: '#ffffff', font: { family: fontFamily, size: 11, color: '#18181b' },
    margin: { l: 0, r: 0, t: 24, b: 5 },
    scene: {
      camera, uirevision: cameraRevision, aspectmode: 'manual', aspectratio: { x: 1.55, y: 1, z: 1.05 },
      xaxis: { ...axis, title: { text: '시점 (연도)' }, range: paddedRange(rows.map(year), 0.035, 1 / 12) },
      yaxis: { ...axis, title: { text: CPI_AXIS }, range: paddedRange(rows.map((row) => row.cpi), 0.06, 0.5) },
      zaxis: { ...axis, title: { text: CAPE_AXIS }, type: log ? 'log' : 'linear', range },
    },
  };
}

export function buildBubbleMap(payload = {}, options = {}) {
  const { view = '3d', log = true, historicalLog = true, color = 'cpi_yoy', bands = true } = options;
  const { modern, history } = observations(payload);
  const { high1929, highDotcom } = summarizeValuation(payload).cape;
  const modernRefs = referencePoints(modern, view, { label: '닷컴 최고 CAPE', month: highDotcom?.month },
    { kind: 'event', label: '닷컴 하락 시작', month: '2000-03' });
  const historyRefs = referencePoints(history, 'time', { label: '1929년 최고 CAPE', month: high1929?.month },
    { kind: 'event', label: '1929년 10월 주가 폭락', month: '1929-10' });
  const historyLayout = layout2D('time', historicalLog, options);
  if (history.length > 1) historyLayout.xaxis.range = [date(history[0]), date(history.at(-1))];
  const historical = {
    ...historyRefs, count: history.length, layout: historyLayout,
    traces: history.length ? [trajectory(history, 'time'), {
      type: 'scatter', mode: 'markers', name: '월별 CAPE 관측', ...coordinates(history, 'time'),
      customdata: history.map((row) => row.month), marker: { color: NEUTRAL, size: 4 }, showlegend: false,
      hovertemplate: '<b>%{customdata}</b><br>CAPE %{y:.2f}x<extra></extra>',
    }, ...historyRefs.traces] : [],
  };
  const current = { ...modernRefs, count: modern.length, periods: [], layout: null };
  if (!modern.length) return { current, historical };

  const marks = modernMarks(modern, view, payload.series, color, options.compact);
  const periods = bands && view !== 'cpi' ? timeBands(modern) : [];
  const scale = marks.some((trace) => trace.marker.showscale);
  const scene = view === '3d';
  const layout = scene ? layout3D(modern, log, options) : layout2D(view, log, { ...options, scale, periods });
  const cpiBounds = paddedRange(modern.map((row) => row.cpi), 0, 0.25);
  const meshes = scene ? (() => {
    const [low, high] = layout.scene.zaxis.range;
    // Keep the flat bands above the floor just enough to avoid depth-buffer fighting.
    const floor = low + (high - low) * 0.015;
    return periods.map((band) => floorBand(band, cpiBounds, log ? 10 ** floor : floor));
  })() : [];
  return {
    current: { ...current, layout, periods, traces: [...meshes, trajectory(modern, view), ...marks, ...modernRefs.traces] },
    historical,
  };
}
