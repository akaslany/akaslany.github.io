// The Shiller workbook goes directly from its official CDN to the viewer.
import { attachForwardCapeContext, deriveForwardCapeContext } from './forward-cape.js';

const MAX_XLS = 8_000_000;
const CFB = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
const finite = (x) => typeof x === 'number' && Number.isFinite(x);
const round = (x) => Number(x.toFixed(4));

export function officialWorkbookURL(raw) {
  const u = new URL(raw);
  if (u.protocol !== 'https:' || !/^img\d+\.wsimg\.com$/.test(u.hostname)
      || !/^\/blobby\/go\/[a-z0-9-]+\/downloads\/[a-z0-9-]+\/ie_data\.xls$/i.test(u.pathname)
      || u.username || u.password || u.port || u.hash || (u.search && !/^\?ver=\d+$/.test(u.search))) {
    throw new Error('Shiller 공식 파일 주소를 확인할 수 없습니다.');
  }
  return u;
}

export async function fetchWorkbook(raw) {
  const source = officialWorkbookURL(raw);
  const r = await fetch(source, { credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(16000) });
  if (!r.ok || !r.body || Number(r.headers.get('Content-Length')) > MAX_XLS) throw new Error('Shiller 원본 다운로드 실패');
  const chunks = [];
  let size = 0;
  const reader = r.body.getReader();
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_XLS) throw new Error('Shiller 파일이 너무 큽니다.');
      chunks.push(value);
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return bytes;
}

export function mergeWorkbook(base, bytes, sourceLabel) {
  if (bytes.byteLength > MAX_XLS || !CFB.every((x, i) => bytes[i] === x) || !globalThis.XLSX) throw new Error('지원하는 Shiller XLS 원본이 아닙니다.');
  const book = XLSX.read(bytes, { type: 'array', sheets: 'Data', sheetRows: 2400, cellFormula: false, cellHTML: false });
  const sheet = book.Sheets.Data;
  if (!sheet) throw new Error('Shiller Data 시트를 찾을 수 없습니다.');
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, raw: true, defval: null });
  const keys = ['Date', 'E', 'CPI', 'CAPE'];
  const labels = rows.slice(0, 30).map((row) => row.map((x) => String(x ?? '').trim()));
  const header = labels.findIndex((row) => keys.every((key) => row.filter((x) => x === key).length === 1));
  if (header < 0) throw new Error('Shiller 원본의 열 이름이 달라졌습니다.');
  const [dateCol, earningsCol, cpiCol, capeCol] = keys.map((key) => labels[header].indexOf(key));
  const priceCol = labels[header].filter((x) => x === 'P').length === 1 ? labels[header].indexOf('P') : -1;
  const points = new Map();
  const rawRows = [];
  let prev = '';
  let ended = false;
  for (const row of rows.slice(header + 1)) {
    const value = row[dateCol];
    if (!finite(value)) { if (prev) ended = true; continue; }
    const serial = Math.round(value * 100), year = Math.floor(serial / 100), month = serial % 100;
    if (ended || year < 1800 || year > 2200 || month < 1 || month > 12 || Math.abs(serial - value * 100) > 1e-5) throw new Error('Shiller 원본의 월이 잘못되었습니다.');
    const iso = `${year}-${String(month).padStart(2, '0')}`;
    if (iso <= prev) throw new Error('Shiller 원본 날짜의 순서나 중복을 확인하세요.');
    prev = iso;
    const cape = row[capeCol], earnings = row[earningsCol], cpi = row[cpiCol];
    rawRows.push({ month: iso, price: priceCol >= 0 ? row[priceCol] : null, earnings, cpi, cape });
    if (finite(cape) && cape > 0.1 && cape < 500 && finite(earnings) && earnings > 0 && finite(cpi) && cpi > 0) points.set(iso, round(cape));
  }
  const cape = base.months.map((month) => points.get(month) ?? null);
  if (cape.filter(finite).length < 1200) throw new Error('Shiller CAPE 역사가 잘렸거나 원본 형식이 달라졌습니다.');
  const ecy = cape.map((x, i) => finite(x) && finite(base.series.dfii10[i]) ? round(100 / x - base.series.dfii10[i]) : null);
  const series_meta = { ...base.series_meta };
  for (const [key, values] of Object.entries({ cape, ecy })) {
    const validMonths = base.months.filter((_, i) => finite(values[i]));
    series_meta[key] = { ...series_meta[key], status: 'active', first_valid: validMonths[0] ?? null,
      last_valid: validMonths.at(-1) ?? null, valid_count: validMonths.length,
      convention_ko: key === 'cape' ? `${sourceLabel} · 이익·CPI가 없는 잠정 월 제외` : '브라우저 계산: 100/CAPE − 10년 TIPS 금리. Shiller 공표 ECY와 다른 지표입니다.' };
  }
  const merged = { ...base, meta: { ...base.meta, cape_in_browser: true, shiller_note: sourceLabel + ' · GitHub 파일에는 CAPE·ECY 월별 값이 없습니다.' },
    series: { ...base.series, cape, ecy }, series_meta };
  try {
    attachForwardCapeContext(merged, deriveForwardCapeContext(base, rawRows, { hasPriceColumn: priceCol >= 0, sourceLabel }));
  } catch {
    // Degrade only Forward CAPE derivation; existing CAPE/ECY merge results remain intact.
  }
  return merged;
}
