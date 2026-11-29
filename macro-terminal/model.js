export const KEYS = Object.freeze([
  'cape', 'cpi_yoy', 'dfii10', 'ecy', 'm2_yoy', 'spread', 'rgdp', 'profits_proxy', 'dgs10',
]);

const DEFAULT_UNITS = Object.freeze({
  cape: 'x',
  cpi_yoy: '%',
  dfii10: '%',
  ecy: 'pp',
  m2_yoy: '%',
  spread: 'pp',
  rgdp: 'billion chained 2017 USD SAAR',
  profits_proxy: '%',
  dgs10: '%',
});

const DEFAULT_LABELS_KO = Object.freeze({
  cape: 'Shiller CAPE',
  cpi_yoy: 'CPI YoY',
  dfii10: '10년 실질금리 (TIPS)',
  ecy: '초과 CAPE 수익률 (ECY)',
  m2_yoy: 'M2 증가율 (YoY)',
  spread: '장단기 금리차 (10Y-2Y)',
  rgdp: '실질 GDP',
  profits_proxy: '기업이익/GDP 근사치',
  dgs10: '10년 명목금리',
});

const MAX_CSV_CHARS = 2_000_000;
const MAX_CSV_ROWS = 5_000;
const MAX_META_LINES = 20;
const MIN_ANALOG_GAP = 12;
const FORWARD_MONTHS = 60;
const MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;
const NUM_RE = /^-?(?:\d+(?:\.\d+)?|\.\d+)$/;
const HEADER_RE = /^([a-z0-9_]+)\[([^\[\]\r\n]+)\]$/;
const FORMULA_PREFIX_RE = /^[=+@\t\r]/;

const isFiniteNum = (v) => typeof v === 'number' && Number.isFinite(v);
const unitFor = (key, base) => base?.series_meta?.[key]?.unit ?? DEFAULT_UNITS[key];

function escapeField(value) {
  return /[,"\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

function defaultRegimes(lastMonth) {
  return [
    { id: 'roaring_1920s', label_ko: '1920년대 광란기', start: '1920-01', end: '1929-09' },
    { id: 'postwar_boom', label_ko: '전후 황금기', start: '1947-01', end: '1965-12' },
    { id: 'stagflation_1970s', label_ko: '1970년대 스태그플레이션', start: '1970-01', end: '1981-12' },
    { id: 'dotcom_bubble', label_ko: '닷컴 버블', start: '1995-01', end: '2000-08' },
    { id: 'qe_2013_2021', label_ko: '2013–2021 QE·저실질금리', start: '2013-01', end: '2021-12' },
    { id: 'high_real_2022_plus', label_ko: '2022–현재 고실질금리·AI', start: '2022-01', end: lastMonth },
  ];
}

function parseRFC4180(text) {
  if (typeof text !== 'string' || text.length === 0) throw new Error('CSV input is empty');
  if (text.length > MAX_CSV_CHARS) throw new Error(`CSV exceeds ${MAX_CSV_CHARS} character limit`);
  const src = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
  let pos = 0;
  let metaLines = 0;
  while (pos < src.length && src[pos] === '#') {
    if (++metaLines > MAX_META_LINES) throw new Error('Too many CSV metadata lines');
    const nl = src.indexOf('\n', pos);
    const end = nl === -1 ? src.length : nl;
    const line = src.slice(pos, end).replace(/\r$/, '');
    if (line.length > 512 || /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(line)) {
      throw new Error('Invalid CSV metadata comment');
    }
    pos = nl === -1 ? src.length : nl + 1;
  }
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  let fieldStart = true;
  let afterQuote = false;
  for (let i = pos; i < src.length; ) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') { field += '"'; i += 2; continue; }
        inQuotes = false;
        afterQuote = true;
        i++;
      } else if (ch === '\r' || ch === '\n') {
        throw new Error('Multiline quoted fields are not allowed');
      } else {
        field += ch;
        i++;
      }
    } else if (afterQuote) {
      if (ch === ',') { row.push(field); field = ''; fieldStart = true; afterQuote = false; i++; }
      else if (ch === '\r' || ch === '\n') {
        row.push(field); rows.push(row); row = []; field = ''; fieldStart = true; afterQuote = false;
        i += ch === '\r' && src[i + 1] === '\n' ? 2 : 1;
        if (rows.length > MAX_CSV_ROWS + 1) throw new Error(`CSV exceeds ${MAX_CSV_ROWS} row limit`);
      } else {
        throw new Error('Unexpected character after closing quote');
      }
    } else if (ch === '"') {
      if (!fieldStart) throw new Error('Unexpected quote inside unquoted field');
      inQuotes = true; fieldStart = false; i++;
    } else if (ch === ',') {
      row.push(field); field = ''; fieldStart = true; i++;
    } else if (ch === '\r' || ch === '\n') {
      row.push(field); rows.push(row); row = []; field = ''; fieldStart = true;
      i += ch === '\r' && src[i + 1] === '\n' ? 2 : 1;
      if (rows.length > MAX_CSV_ROWS + 1) throw new Error(`CSV exceeds ${MAX_CSV_ROWS} row limit`);
    } else {
      field += ch; fieldStart = false; i++;
    }
  }
  if (inQuotes) throw new Error('Unclosed quoted CSV field');
  if (!fieldStart || row.length > 0 || afterQuote) { row.push(field); rows.push(row); }
  if (rows.length > MAX_CSV_ROWS + 1) throw new Error(`CSV exceeds ${MAX_CSV_ROWS} row limit`);
  return rows;
}

export function validIndexes(x, y) {
  if (!Array.isArray(x) || !Array.isArray(y)) return [];
  const n = Math.min(x.length, y.length);
  const out = [];
  for (let i = 0; i < n; i++) {
    if (isFiniteNum(x[i]) && isFiniteNum(y[i])) out.push(i);
  }
  return out;
}

export function sensitivity(cape, real, shockPP) {
  if (!isFiniteNum(cape) || cape <= 0 || !isFiniteNum(real) || !isFiniteNum(shockPP)) {
    return { level: null, changePct: null };
  }
  const denom = (100 / cape) + shockPP;
  if (!Number.isFinite(denom) || denom <= 1e-12) return { level: null, changePct: null };
  const level = 100 / denom;
  return { level, changePct: ((level - cape) / cape) * 100 };
}

export function parseCSV(text, base = null) {
  const rows = parseRFC4180(text);
  if (rows.length < 2) throw new Error('CSV requires a header row and at least one data row');
  const header = rows[0];
  if (header[0] !== 'month') throw new Error('First CSV column must be "month"');
  if (header.length < 3 || header.length > KEYS.length + 1) {
    throw new Error('CSV requires month, cape, and at least one other recognized series');
  }
  const colKeys = [];
  const seen = new Set();
  for (let c = 1; c < header.length; c++) {
    const col = header[c];
    if (FORMULA_PREFIX_RE.test(col)) throw new Error(`Unsafe CSV header: ${col}`);
    const match = HEADER_RE.exec(col);
    if (!match) throw new Error(`Header must use key[unit] format: ${col}`);
    const [, key, unit] = match;
    if (!KEYS.includes(key)) throw new Error(`Unrecognized series key: ${key}`);
    if (seen.has(key)) throw new Error(`Duplicate series column: ${key}`);
    const expected = unitFor(key, base);
    if (unit !== expected) throw new Error(`Unit mismatch for ${key}: expected [${expected}], got [${unit}]`);
    seen.add(key);
    colKeys.push(key);
  }
  if (!seen.has('cape')) throw new Error('CSV must include cape column');

  const months = [];
  const parsed = Object.fromEntries(colKeys.map((k) => [k, []]));
  for (let r = 1; r < rows.length; r++) {
    const cells = rows[r];
    if (cells.length !== header.length) throw new Error(`Column count mismatch at row ${r + 1}`);
    const month = cells[0];
    if (FORMULA_PREFIX_RE.test(month) || !MONTH_RE.test(month)) throw new Error(`Invalid ISO YYYY-MM month: ${month}`);
    if (months.length > 0 && month <= months[months.length - 1]) {
      throw new Error(`Months must be strictly ascending without duplicates: ${month}`);
    }
    if (months.length > 0) {
      let [y, m] = months.at(-1).split('-').map(Number);
      for (;;) {
        if (++m === 13) { m = 1; y++; }
        const next = `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}`;
        if (next >= month) break;
        if (months.length + 1 >= MAX_CSV_ROWS) throw new Error('CSV month span too large');
        months.push(next);
        for (const key of colKeys) parsed[key].push(null);
      }
    }
    if (months.length >= MAX_CSV_ROWS) throw new Error('CSV month span too large');
    months.push(month);
    for (let c = 1; c < cells.length; c++) {
      const raw = cells[c];
      const key = colKeys[c - 1];
      if (raw === '') {
        parsed[key].push(null);
      } else {
        if (FORMULA_PREFIX_RE.test(raw) || !NUM_RE.test(raw)) {
          throw new Error(`Invalid numeric cell at ${month} (${key})`);
        }
        const num = Number(raw);
        if (!Number.isFinite(num)) throw new Error(`Non-finite numeric cell at ${month} (${key})`);
        parsed[key].push(Object.is(num, -0) ? 0 : num);
      }
    }
  }

  const series = {};
  for (const key of KEYS) series[key] = parsed[key] ?? Array(months.length).fill(null);
  if (seen.has('dfii10')) {
    series.ecy = months.map((_, i) => {
      const c = series.cape[i];
      const r = series.dfii10[i];
      return isFiniteNum(c) && c > 0 && isFiniteNum(r) ? (100 / c) - r : null;
    });
  }

  const series_meta = {};
  for (const key of KEYS) {
    const baseMeta = base?.series_meta?.[key] ?? {};
    const arr = series[key];
    let first = null;
    let last = null;
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
      if (isFiniteNum(arr[i])) {
        if (first === null) first = months[i];
        last = months[i];
        count++;
      }
    }
    series_meta[key] = {
      ...baseMeta,
      label_ko: baseMeta.label_ko ?? DEFAULT_LABELS_KO[key],
      unit: unitFor(key, base),
      frequency: baseMeta.frequency ?? 'monthly',
      source_url: 'local://csv',
      source_origin: 'local_csv',
      provenance_ko: key === 'ecy' && seen.has('dfii10') ? '로컬 CSV 업로드 (ECY 재산출)' : '로컬 CSV 업로드',
      convention_ko: baseMeta.convention_ko ?? '사용자 로컬 CSV 업로드',
      first_valid: first,
      last_valid: last,
      valid_count: count,
      status: count > 0 ? 'active' : 'unavailable',
    };
  }

  const lastMonth = months[months.length - 1];
  const baseNotes = Array.isArray(base?.meta?.methodology_notes_ko) ? base.meta.methodology_notes_ko : [];
  return {
    schema_version: base?.schema_version ?? '1.0',
    meta: {
      ...(base?.meta ?? {}),
      data_as_of_month: lastMonth,
      payload_sha256: null,
      source_origin: 'local_csv',
      is_local_upload: true,
      provenance_ko: '사용자 로컬 CSV 업로드 (브라우저 내 처리, 원천 자동검증 미적용)',
      shiller_note: '로컬 CSV 업로드 데이터 (Shiller/FRED 원천 검증 스냅샷 아님)',
      methodology_notes_ko: [
        '사용자 로컬 CSV 업로드 데이터(브라우저 내 처리). CAPE와 DFII10이 존재하면 ECY = 100/CAPE - DFII10을 재산출합니다.',
        ...baseNotes,
      ],
    },
    series_meta,
    regimes: Array.isArray(base?.regimes) ? base.regimes.map((reg) => ({ ...reg })) : defaultRegimes(lastMonth),
    months,
    series,
  };
}

export function toCSV(payload) {
  if (!payload || !Array.isArray(payload.months) || !payload.series) throw new Error('Invalid payload');
  const cols = KEYS.filter((k) => Array.isArray(payload.series[k]));
  if (cols.length === 0) throw new Error('Payload contains no recognized series');
  const header = ['month', ...cols.map((k) => {
    const unit = unitFor(k, payload);
    if (!unit || /[\[\]\r\n]/.test(unit) || FORMULA_PREFIX_RE.test(unit)) {
      throw new Error(`Unsafe unit for ${k}`);
    }
    return escapeField(`${k}[${unit}]`);
  })];
  const lines = [header.join(',')];
  for (let i = 0; i < payload.months.length; i++) {
    const month = payload.months[i];
    if (typeof month !== 'string' || !MONTH_RE.test(month)) throw new Error(`Invalid month at index ${i}`);
    const cells = [month];
    for (const key of cols) {
      const v = payload.series[key][i];
      cells.push(isFiniteNum(v) ? String(Object.is(v, -0) ? 0 : v) : '');
    }
    lines.push(cells.join(','));
  }
  return lines.join('\r\n');
}

export function analogs(payload, index, keys = KEYS, k = 3) {
  const months = payload?.months;
  const series = payload?.series;
  if (!Array.isArray(months) || !series || !Number.isInteger(index) || index < MIN_ANALOG_GAP || index >= months.length) {
    return [];
  }
  const limit = Number.isInteger(k) && k > 0 ? k : 0;
  if (!limit) return [];
  const reqKeys = [...new Set((Array.isArray(keys) && keys.length ? keys : KEYS).filter((key) => Array.isArray(series[key])))];
  const maxCand = index - MIN_ANALOG_GAP;
  let active = reqKeys.filter((key) => {
    if (!isFiniteNum(series[key][index])) return false;
    for (let t = 0; t <= maxCand; t++) if (isFiniteNum(series[key][t])) return true;
    return false;
  });
  if (active.length < 3) return [];

  const statsFor = (dims) => {
    const complete = [];
    for (let t = 0; t < index; t++) {
      if (dims.every((key) => isFiniteNum(series[key][t]))) complete.push(t);
    }
    const stds = new Map();
    if (complete.length < 2) return { complete, stds };
    for (const key of dims) {
      let sum = 0;
      for (const t of complete) sum += series[key][t];
      const mean = sum / complete.length;
      let sq = 0;
      for (const t of complete) { const d = series[key][t] - mean; sq += d * d; }
      const sd = Math.sqrt(sq / complete.length);
      if (Number.isFinite(sd) && sd > 0) stds.set(key, sd);
    }
    return { complete, stds };
  };

  let { complete, stds } = statsFor(active);
  const nonConst = active.filter((key) => stds.has(key));
  if (nonConst.length < 3) return [];
  if (nonConst.length !== active.length) {
    active = nonConst;
    ({ complete, stds } = statsFor(active));
    if (active.some((key) => !stds.has(key))) return [];
  }

  const scored = [];
  for (const t of complete) {
    if (t > maxCand) continue;
    let distSq = 0;
    for (const key of active) {
      const z = (series[key][t] - series[key][index]) / stds.get(key);
      distSq += z * z;
    }
    scored.push({ index: t, distance: Math.sqrt(distSq) });
  }
  scored.sort((a, b) => (a.distance - b.distance) || (a.index - b.index));

  const picked = [];
  for (const cand of scored) {
    if (picked.every((p) => Math.abs(p.index - cand.index) >= MIN_ANALOG_GAP)) {
      const canFwd = cand.index + FORWARD_MONTHS <= index && Array.isArray(series.cape);
      const forward60 = canFwd
        ? series.cape.slice(cand.index, cand.index + FORWARD_MONTHS + 1).map((v) => (isFiniteNum(v) ? v : null))
        : null;
      picked.push({
        month: months[cand.index],
        distance: cand.distance,
        dimensions: [...active],
        forward60,
        index: cand.index,
      });
      if (picked.length === limit) break;
    }
  }
  return picked;
}

export function regimeStats(payload) {
  if (!payload || !Array.isArray(payload.regimes) || !Array.isArray(payload.months) || !payload.series) return [];
  const { months, series } = payload;
  return payload.regimes.map((reg) => {
    const idxs = [];
    for (let i = 0; i < months.length; i++) {
      const m = months[i];
      if ((!reg.start || m >= reg.start) && (!reg.end || m <= reg.end)) idxs.push(i);
    }
    const values = {};
    for (const key of KEYS) {
      const arr = series[key];
      let sum = 0;
      let n = 0;
      if (Array.isArray(arr)) {
        for (const i of idxs) {
          if (isFiniteNum(arr[i])) { sum += arr[i]; n++; }
        }
      }
      values[key] = { mean: n > 0 ? sum / n : null, n };
    }
    return { id: reg.id, label_ko: reg.label_ko, start: reg.start, end: reg.end, values };
  });
}
