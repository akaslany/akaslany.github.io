/**
 * Domain validation and deterministic analytical kernel for the standalone
 * GPU credit & data-center securitization companion (schema v1).
 *
 * All numeric calculations fail closed by default (return null on missing,
 * mismatched, or out-of-range inputs). Schema validation throws on unknown
 * keys, NaN/non-finite numbers, invalid graphs, HTML injection, or
 * unauthorized numeric source backing.
 */

export const SCHEMA_VERSION = 1;

export const LICENSE_STATUSES = Object.freeze([
  'factual_citation_only',
  'link_only_uncertain',
  'restricted_no_republish',
]);

/**
 * Host-maintained SEC EDGAR filing URLs permitted to back manually admitted
 * individual numeric observations by default. Non-pinned SEC pages (such as
 * staff no-action letters or arbitrary EDGAR URLs) and third-party link-only
 * sources are excluded.
 */
export const PINNED_SEC_FILING_URLS = Object.freeze(
  new Set([
    'https://www.sec.gov/Archives/edgar/data/1769628/000176962826000129/crwv-20260330.htm',
    'https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm',
    'https://www.sec.gov/Archives/edgar/data/1769628/000176962826000236/crwv-20260515.htm',
    'https://www.sec.gov/Archives/edgar/data/1769628/000119312525044231/d899798ds1.htm',
    'https://www.sec.gov/Archives/edgar/data/1769628/000176962825000033/crwv-20250728.htm',
    'https://sec.gov/Archives/edgar/data/1769628/000176962826000357/crwv-20260807.htm',
  ])
);

const LINK_ONLY_CONTEXT_SOURCE_URLS = Object.freeze(
  new Set([
    'https://www.sec.gov/Archives/edgar/data/1769628/000176962826000236/ex9912.htm',
    'https://www.bankofengland.co.uk/financial-stability-report/2026/july-2026',
  ])
);

const EXCLUDED_EVENT_SOURCE_URLS = Object.freeze(
  new Set([
    ...LINK_ONLY_CONTEXT_SOURCE_URLS,
    'https://www.sec.gov/rules-regulations/no-action-interpretive-exemptive-letters/division-corporation-finance-no-action/certain-data-center-securitizations-072926',
    'https://www.ecfr.gov/current/title-17/chapter-II/part-246',
    'https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf',
  ])
);

export const RATIO_PERMISSIVE_LICENSE_STATUSES = Object.freeze(
  new Set([
    'public_domain',
    'open_license',
    'licensed_derivative_allowed',
  ])
);

const EXTENDED_RESTRICTED_NUMERIC_RE = /(?:\$|₩|￦|€|£|US\$)\s*\d[\d,.]*(?:\s*(?:[BMKT]\b|bn\b|mn\b|tn\b|billion\b|million\b|trillion\b|조|억|만|천))?|\b(?:USD|KRW|EUR|GBP)\s*\d[\d,.]*(?:\s*(?:[BMKT]\b|bn\b|mn\b|tn\b|billion\b|million\b|trillion\b|조|억|만|천))?|\b\d[\d,.]*\s*(?:(?:billion|million|trillion|bn|mn|tn|USD|KRW|EUR|GBP|dollars?)\b|[BMKT]\b)|\d[\d,.]*\s*(?:(?:천\s*)?(?:조|억|만)(?:\s*(?:원|달러|불|유로|파운드))?|천\s*(?:원|달러|불|유로|파운드)|(?:원|달러|불|유로|파운드))|\d+(?:\.\d+)?\s*(?:%p?|퍼센트|bps?\b|베이시스\s*포인트)/i;

const TOP_REQUIRED_KEYS = Object.freeze([
  'schema_version',
  'vintage',
  'sources',
  'facilities',
  'issuance',
  'events',
]);
const TOP_ALLOWED_KEYS = new Set([...TOP_REQUIRED_KEYS, 'notes']);

const SOURCE_KEYS = Object.freeze([
  'id',
  'label',
  'url',
  'license_status',
  'aggregate_derivative_allowed',
  'verified_on',
  'stale_after_days',
]);

const FACILITY_KEYS = Object.freeze([
  'id',
  'label',
  'issuer',
  'announced_date',
  'signed_date',
  'closed_date',
  'commitment_usd',
  'drawn_usd',
  'outstanding_usd',
  'held_usd',
  'as_of_date',
  'maturity_date',
  'projected_final_payment_date',
  'commitment_end_date',
  'reference_ids',
  'amendment_of',
  'refinance_of',
  'security',
  'guarantee',
  'sofr_bps',
  'treasury_bps',
  'status',
  'note',
]);

const ISSUANCE_KEYS = Object.freeze([
  'id',
  'label',
  'value_usd',
  'period_type',
  'period_start',
  'period_end',
  'as_of_date',
  'geo',
  'asset_scope',
  'metric_kind',
  'methodology',
  'reference_ids',
]);

const EVENT_KEYS = Object.freeze([
  'id',
  'label',
  'issuer',
  'status',
  'kind',
  'observed_on',
  'expires_on',
  'reference_ids',
  'coverage',
  'note',
]);

const NOTE_KEYS = Object.freeze([
  'id',
  'label',
  'text',
  'reference_ids',
]);

const STRESS_KEYS = new Set([
  'appraisal',
  'debt',
  'maintenanceLtv',
  'saleDiscount',
  'priceDrop',
  'cfads',
  'annualPrincipal',
  'interestRate',
]);

const FACILITY_STATUSES = new Set([
  'active',
  'amended',
  'superseded',
  'refinanced',
  'matured',
  'repaid',
  'announced',
  'signed',
  'closed',
  'cancelled',
  'unobserved',
]);

const PERIOD_TYPES = new Set([
  'annual',
  'ytd',
  'quarter',
  'point_in_time',
  'cumulative',
]);

const METRIC_KINDS = new Set([
  'gross_flow',
  'net_issuance',
  'stock_outstanding',
  'gross_commitment',
  'share_pct',
]);

const COMPARABLE_RATIO_KINDS = new Set([
  'gross_flow',
  'net_issuance',
  'stock_outstanding',
  'gross_commitment',
]);

const EVENT_STATUSES = new Set([
  'unobserved',
  'stale',
  'watch',
  'triggered',
  'refuted',
  'expired',
]);

const EVENT_KINDS = new Set(['contract', 'paired']);

const LICENSE_STATUS_SET = new Set(LICENSE_STATUSES);
const ID_RE = /^[a-z0-9][a-z0-9_-]*$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const HTML_TAG_RE = /<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s+[^<>]*)?\/?>|<!--[\s\S]*?-->/;
const RESTRICTED_NUMERIC_RE =
  /(?:[$€£¥₩]\s*\d|\d+(?:[.,]\d+)?\s*(?:%|bps?\b|bn\b|mn\b|mm\b|trillion\b|billion\b|million\b|[BMKT]\b|억|조|달러))/i;

const MULTI_PART_PUBLIC_SUFFIXES = new Set([
  'co.uk',
  'org.uk',
  'gov.uk',
  'ac.uk',
  'com.au',
  'org.au',
  'gov.au',
  'co.jp',
  'go.jp',
  'or.jp',
  'co.kr',
  'go.kr',
  'or.kr',
  'com.sg',
  'gov.sg',
  'com.hk',
  'gov.hk',
]);

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function isValidIsoDate(value) {
  if (typeof value !== 'string' || !ISO_DATE_RE.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(year, month - 1, day));
  return (
    dt.getUTCFullYear() === year &&
    dt.getUTCMonth() === month - 1 &&
    dt.getUTCDate() === day
  );
}

function daysBetween(startIso, endIso) {
  const [sy, sm, sd] = startIso.split('-').map(Number);
  const [ey, em, ed] = endIso.split('-').map(Number);
  const startMs = Date.UTC(sy, sm - 1, sd);
  const endMs = Date.UTC(ey, em - 1, ed);
  return Math.round((endMs - startMs) / 86400000);
}

function assertNoHtml(value, path) {
  if (HTML_TAG_RE.test(value)) {
    throw new Error(`${path}: HTML markup is not allowed`);
  }
}

function assertNonEmptyString(value, path) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${path}: expected non-empty string`);
  }
  assertNoHtml(value, path);
}

function assertNullableString(value, path) {
  if (value === null) return;
  if (typeof value !== 'string') {
    throw new Error(`${path}: expected string or null`);
  }
  assertNoHtml(value, path);
}

function assertNullableIsoDate(value, path) {
  if (value === null) return;
  if (!isValidIsoDate(value)) {
    throw new Error(`${path}: expected valid YYYY-MM-DD date or null`);
  }
}

function assertNullableNonNegativeNumber(value, path, max = Infinity) {
  if (value === null) return;
  if (!isFiniteNumber(value) || value < 0 || value > max) {
    throw new Error(`${path}: expected finite number in [0, ${max}] or null`);
  }
}

function assertExactKeys(obj, expectedKeys, path) {
  if (!isPlainObject(obj)) {
    throw new Error(`${path}: expected object`);
  }
  const expectedSet = new Set(expectedKeys);
  const actualKeys = Object.keys(obj);
  for (const key of actualKeys) {
    if (!expectedSet.has(key)) {
      throw new Error(`${path}: unknown key "${key}"`);
    }
  }
  for (const key of expectedKeys) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) {
      throw new Error(`${path}: missing required key "${key}"`);
    }
  }
}

function assertHttpsUrl(value, path) {
  assertNonEmptyString(value, path);
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error(`${path}: invalid URL`);
  }
  if (parsed.protocol !== 'https:' || !parsed.hostname) {
    throw new Error(`${path}: URL must use https with a valid host`);
  }
  if (parsed.username !== '' || parsed.password !== '') {
    throw new Error(`${path}: URL must not include credentials`);
  }
}

/**
 * Infers the registrable publisher host domain from an HTTPS URL.
 *
 * Caveat: Host-domain comparison prevents two links from the same domain
 * (e.g., multiple filings on sec.gov or sibling subdomains of one outlet)
 * from counting as independent corroboration, but domain separation alone
 * cannot detect syndicated wire copy mirrored across distinct domains or
 * unrelated issuers filing on a shared regulator host. Editorial independence
 * still requires manual host verification.
 */
function extractPublisherDomain(urlString) {
  try {
    const parsed = new URL(urlString);
    if (parsed.protocol !== 'https:' || !parsed.hostname) return null;
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const parts = host.split('.').filter(Boolean);
    if (parts.length < 2) return null;
    const lastTwo = parts.slice(-2).join('.');
    if (MULTI_PART_PUBLIC_SUFFIXES.has(lastTwo) && parts.length >= 3) {
      return parts.slice(-3).join('.');
    }
    return lastTwo;
  } catch {
    return null;
  }
}

function validateReferenceIds(refIds, sourceMap, path, { requireNonEmpty = false } = {}) {
  if (!Array.isArray(refIds)) {
    throw new Error(`${path}: expected array of source IDs`);
  }
  if (requireNonEmpty && refIds.length === 0) {
    throw new Error(`${path}: must contain at least one source ID`);
  }
  const seen = new Set();
  const resolved = [];
  for (let i = 0; i < refIds.length; i += 1) {
    const refId = refIds[i];
    if (typeof refId !== 'string' || !sourceMap.has(refId)) {
      throw new Error(`${path}[${i}]: unknown source reference "${String(refId)}"`);
    }
    if (seen.has(refId)) {
      throw new Error(`${path}[${i}]: duplicate source reference "${refId}"`);
    }
    seen.add(refId);
    resolved.push(sourceMap.get(refId));
  }
  return resolved;
}

function assertNumericSourceAllowed(source, pinnedNumericSourceUrls, path) {
  if (source.license_status !== 'factual_citation_only') {
    throw new Error(
      `${path}: source "${source.id}" has license_status "${source.license_status}" and cannot back numeric data`
    );
  }
  if (!pinnedNumericSourceUrls.has(source.url)) {
    throw new Error(
      `${path}: source "${source.id}" URL is not in host-maintained pinned SEC filing allowlist`
    );
  }
}

/**
 * Validates a full v1 snapshot against the locked schema, exact field sets,
 * value/date bounds, facility amendment/refinance graph integrity, and
 * license/pin guards. Returns the validated snapshot or throws.
 */
export function validate(snapshot, options = {}) {
  if (!isPlainObject(snapshot)) {
    throw new Error('snapshot: expected plain object');
  }
  if (!isPlainObject(options)) {
    throw new Error('options: expected plain object');
  }

  const pinnedNumericSourceUrls =
    options.pinnedNumericSourceUrls instanceof Set
      ? options.pinnedNumericSourceUrls
      : PINNED_SEC_FILING_URLS;

  const topKeys = Object.keys(snapshot);
  for (const key of topKeys) {
    if (!TOP_ALLOWED_KEYS.has(key)) {
      throw new Error(`snapshot: unknown key "${key}"`);
    }
  }
  for (const key of TOP_REQUIRED_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(snapshot, key)) {
      throw new Error(`snapshot: missing required key "${key}"`);
    }
  }

  if (!Number.isInteger(snapshot.schema_version) || snapshot.schema_version !== SCHEMA_VERSION) {
    throw new Error(`snapshot.schema_version: expected integer ${SCHEMA_VERSION}`);
  }
  if (!isValidIsoDate(snapshot.vintage)) {
    throw new Error('snapshot.vintage: expected valid YYYY-MM-DD date');
  }

  if (!Array.isArray(snapshot.sources)) {
    throw new Error('snapshot.sources: expected array');
  }
  const sourceMap = new Map();
  for (let i = 0; i < snapshot.sources.length; i += 1) {
    const src = snapshot.sources[i];
    const path = `sources[${i}]`;
    assertExactKeys(src, SOURCE_KEYS, path);
    assertNonEmptyString(src.id, `${path}.id`);
    if (!ID_RE.test(src.id)) {
      throw new Error(`${path}.id: invalid identifier "${src.id}"`);
    }
    if (sourceMap.has(src.id)) {
      throw new Error(`${path}.id: duplicate source id "${src.id}"`);
    }
    assertNonEmptyString(src.label, `${path}.label`);
    assertHttpsUrl(src.url, `${path}.url`);
    if (!LICENSE_STATUS_SET.has(src.license_status)) {
      throw new Error(`${path}.license_status: invalid value "${String(src.license_status)}"`);
    }
    if (typeof src.aggregate_derivative_allowed !== 'boolean') {
      throw new Error(`${path}.aggregate_derivative_allowed: expected boolean`);
    }
    if (src.aggregate_derivative_allowed) {
      throw new Error(
        `${path}.aggregate_derivative_allowed: must be false (no aggregate derivative permission approved for v1)`
      );
    }
    if (src.license_status === 'factual_citation_only' && LINK_ONLY_CONTEXT_SOURCE_URLS.has(src.url)) {
      throw new Error(
        `${path}.license_status: context/exhibit source "${src.id}" must remain link-only and cannot use factual_citation_only`
      );
    }
    if (!isValidIsoDate(src.verified_on)) {
      throw new Error(`${path}.verified_on: expected valid YYYY-MM-DD date`);
    }
    if (!Number.isInteger(src.stale_after_days) || src.stale_after_days <= 0) {
      throw new Error(`${path}.stale_after_days: expected positive integer`);
    }
    sourceMap.set(src.id, src);
  }

  if (!Array.isArray(snapshot.facilities)) {
    throw new Error('snapshot.facilities: expected array');
  }
  const facilityIds = new Set();
  for (let i = 0; i < snapshot.facilities.length; i += 1) {
    const row = snapshot.facilities[i];
    const path = `facilities[${i}]`;
    assertExactKeys(row, FACILITY_KEYS, path);
    assertNonEmptyString(row.id, `${path}.id`);
    if (facilityIds.has(row.id)) {
      throw new Error(`${path}.id: duplicate facility id "${row.id}"`);
    }
    facilityIds.add(row.id);
    assertNonEmptyString(row.label, `${path}.label`);
    assertNonEmptyString(row.issuer, `${path}.issuer`);
    assertNullableIsoDate(row.announced_date, `${path}.announced_date`);
    assertNullableIsoDate(row.signed_date, `${path}.signed_date`);
    assertNullableIsoDate(row.closed_date, `${path}.closed_date`);
    assertNullableNonNegativeNumber(row.commitment_usd, `${path}.commitment_usd`);
    assertNullableNonNegativeNumber(row.drawn_usd, `${path}.drawn_usd`);
    assertNullableNonNegativeNumber(row.outstanding_usd, `${path}.outstanding_usd`);
    assertNullableNonNegativeNumber(row.held_usd, `${path}.held_usd`);
    assertNullableIsoDate(row.as_of_date, `${path}.as_of_date`);
    assertNullableIsoDate(row.maturity_date, `${path}.maturity_date`);
    assertNullableIsoDate(row.projected_final_payment_date, `${path}.projected_final_payment_date`);
    assertNullableIsoDate(row.commitment_end_date, `${path}.commitment_end_date`);
    const hasNumericAmount =
      row.commitment_usd !== null ||
      row.drawn_usd !== null ||
      row.outstanding_usd !== null ||
      row.held_usd !== null;
    if (hasNumericAmount && row.as_of_date === null) {
      throw new Error(`${path}.as_of_date: required when any USD amount is present`);
    }
    const resolvedRefs = validateReferenceIds(row.reference_ids, sourceMap, `${path}.reference_ids`, {
      requireNonEmpty: true,
    });
    for (const src of resolvedRefs) {
      assertNumericSourceAllowed(src, pinnedNumericSourceUrls, `${path}.reference_ids`);
    }
    assertNullableString(row.amendment_of, `${path}.amendment_of`);
    assertNullableString(row.refinance_of, `${path}.refinance_of`);
    assertNullableString(row.security, `${path}.security`);
    assertNullableString(row.guarantee, `${path}.guarantee`);
    assertNullableNonNegativeNumber(row.sofr_bps, `${path}.sofr_bps`, 10000);
    assertNullableNonNegativeNumber(row.treasury_bps, `${path}.treasury_bps`, 10000);
    if (typeof row.status !== 'string' || !FACILITY_STATUSES.has(row.status)) {
      throw new Error(`${path}.status: invalid facility status "${String(row.status)}"`);
    }
    assertNullableString(row.note, `${path}.note`);
  }
  dedupeFacilities(snapshot.facilities);

  if (!Array.isArray(snapshot.issuance)) {
    throw new Error('snapshot.issuance: expected array');
  }
  const issuanceIds = new Set();
  for (let i = 0; i < snapshot.issuance.length; i += 1) {
    const row = snapshot.issuance[i];
    const path = `issuance[${i}]`;
    assertExactKeys(row, ISSUANCE_KEYS, path);
    assertNonEmptyString(row.id, `${path}.id`);
    if (issuanceIds.has(row.id)) {
      throw new Error(`${path}.id: duplicate issuance id "${row.id}"`);
    }
    issuanceIds.add(row.id);
    assertNonEmptyString(row.label, `${path}.label`);
    assertNullableNonNegativeNumber(row.value_usd, `${path}.value_usd`);
    if (typeof row.period_type !== 'string' || !PERIOD_TYPES.has(row.period_type)) {
      throw new Error(`${path}.period_type: invalid period_type "${String(row.period_type)}"`);
    }
    assertNullableIsoDate(row.period_start, `${path}.period_start`);
    assertNullableIsoDate(row.period_end, `${path}.period_end`);
    if (row.period_type !== 'point_in_time') {
      if (row.period_start === null || row.period_end === null) {
        throw new Error(`${path}: flow period_type "${row.period_type}" requires period_start and period_end`);
      }
    }
    if (row.period_start !== null && row.period_end !== null && row.period_start > row.period_end) {
      throw new Error(`${path}: period_start must not be after period_end`);
    }
    if (!isValidIsoDate(row.as_of_date)) {
      throw new Error(`${path}.as_of_date: expected valid YYYY-MM-DD date`);
    }
    assertNonEmptyString(row.geo, `${path}.geo`);
    assertNonEmptyString(row.asset_scope, `${path}.asset_scope`);
    if (typeof row.metric_kind !== 'string' || !METRIC_KINDS.has(row.metric_kind)) {
      throw new Error(`${path}.metric_kind: invalid metric_kind "${String(row.metric_kind)}"`);
    }
    assertNonEmptyString(row.methodology, `${path}.methodology`);
    const resolvedRefs = validateReferenceIds(row.reference_ids, sourceMap, `${path}.reference_ids`, {
      requireNonEmpty: true,
    });
    for (const src of resolvedRefs) {
      assertNumericSourceAllowed(src, pinnedNumericSourceUrls, `${path}.reference_ids`);
    }
  }

  if (!Array.isArray(snapshot.events)) {
    throw new Error('snapshot.events: expected array');
  }
  const eventIds = new Set();
  for (let i = 0; i < snapshot.events.length; i += 1) {
    const row = snapshot.events[i];
    const path = `events[${i}]`;
    assertExactKeys(row, EVENT_KEYS, path);
    assertNonEmptyString(row.id, `${path}.id`);
    if (eventIds.has(row.id)) {
      throw new Error(`${path}.id: duplicate event id "${row.id}"`);
    }
    eventIds.add(row.id);
    assertNonEmptyString(row.label, `${path}.label`);
    assertNonEmptyString(row.issuer, `${path}.issuer`);
    if (typeof row.status !== 'string' || !EVENT_STATUSES.has(row.status)) {
      throw new Error(`${path}.status: invalid event status "${String(row.status)}"`);
    }
    if (typeof row.kind !== 'string' || !EVENT_KINDS.has(row.kind)) {
      throw new Error(`${path}.kind: invalid event kind "${String(row.kind)}"`);
    }
    assertNullableIsoDate(row.observed_on, `${path}.observed_on`);
    assertNullableIsoDate(row.expires_on, `${path}.expires_on`);
    if (row.observed_on !== null && row.expires_on !== null && row.expires_on < row.observed_on) {
      throw new Error(`${path}: expires_on must not precede observed_on`);
    }
    const resolvedRefs = validateReferenceIds(row.reference_ids, sourceMap, `${path}.reference_ids`);
    if (row.status === 'triggered' || row.status === 'refuted') {
      for (const src of resolvedRefs) {
        if (src.license_status === 'restricted_no_republish') {
          throw new Error(
            `${path}.reference_ids: restricted_no_republish source "${src.id}" cannot back ${row.status} event`
          );
        }
      }
    }
    assertNullableString(row.coverage, `${path}.coverage`);
    assertNullableString(row.note, `${path}.note`);
    if (row.status !== 'unobserved') {
      if (
        row.observed_on === null ||
        typeof row.coverage !== 'string' ||
        row.coverage.trim() === '' ||
        row.reference_ids.length === 0
      ) {
        throw new Error(
          `${path}: status "${row.status}" requires observed_on, coverage, and non-empty reference_ids`
        );
      }
      if (row.status !== 'watch') {
        const strongRefs = row.reference_ids
          .map((refId) => sourceMap.get(refId))
          .filter((src) => isStrongEventSource(src, pinnedNumericSourceUrls));
        if (strongRefs.length === 0) {
          throw new Error(
            `${path}.reference_ids: status "${row.status}" requires at least one strong pinned primary filing`
          );
        }
        if (row.status === 'triggered' && row.expires_on === null) {
          throw new Error(`${path}.expires_on: triggered event requires expires_on`);
        }
        if (row.kind === 'paired' && (row.status === 'triggered' || row.status === 'refuted')) {
          const strongDomains = new Set(
            strongRefs.map((src) => extractPublisherDomain(src.url)).filter(Boolean)
          );
          if (strongDomains.size < 2) {
            throw new Error(
              `${path}.reference_ids: paired "${row.status}" event requires at least two distinct strong pinned publisher domains`
            );
          }
        }
      }
    }
  }

  if (snapshot.notes !== undefined) {
    if (!Array.isArray(snapshot.notes)) {
      throw new Error('snapshot.notes: expected array when provided');
    }
    const noteIds = new Set();
    for (let i = 0; i < snapshot.notes.length; i += 1) {
      const row = snapshot.notes[i];
      const path = `notes[${i}]`;
      assertExactKeys(row, NOTE_KEYS, path);
      assertNonEmptyString(row.id, `${path}.id`);
      if (noteIds.has(row.id)) {
        throw new Error(`${path}.id: duplicate note id "${row.id}"`);
      }
      noteIds.add(row.id);
      assertNonEmptyString(row.label, `${path}.label`);
      assertNonEmptyString(row.text, `${path}.text`);
      const resolvedRefs = validateReferenceIds(row.reference_ids, sourceMap, `${path}.reference_ids`);
      const citesRestrictedOrLinkOnly = resolvedRefs.some(
        (src) => src.license_status !== 'factual_citation_only'
      );
      if (
        citesRestrictedOrLinkOnly &&
        (RESTRICTED_NUMERIC_RE.test(row.text) || EXTENDED_RESTRICTED_NUMERIC_RE.test(row.text))
      ) {
        throw new Error(
          `${path}.text: link-only or restricted source notes must remain qualitative without numeric figures`
        );
      }
    }
  }

  return snapshot;
}

/**
 * Computes percentage share (numerator / denominator * 100) only when
 * metric_kind, geo, matched fiscal window, methodology, and explicit
 * subset-vs-parent population relationship all align. Fails closed (null).
 */
export function ratio(numerator, denominator) {
  if (!isPlainObject(numerator) || !isPlainObject(denominator)) return null;

  if (
    numerator.aggregate_derivative_allowed !== true ||
    denominator.aggregate_derivative_allowed !== true ||
    typeof numerator.license_status !== 'string' ||
    typeof denominator.license_status !== 'string' ||
    !RATIO_PERMISSIVE_LICENSE_STATUSES.has(numerator.license_status) ||
    !RATIO_PERMISSIVE_LICENSE_STATUSES.has(denominator.license_status)
  ) {
    return null;
  }

  if (!isFiniteNumber(numerator.value_usd) || !isFiniteNumber(denominator.value_usd)) {
    return null;
  }
  if (numerator.value_usd < 0 || denominator.value_usd <= 0) {
    return null;
  }
  if (numerator.value_usd > denominator.value_usd) {
    return null;
  }

  if (
    typeof numerator.metric_kind !== 'string' ||
    typeof denominator.metric_kind !== 'string' ||
    numerator.metric_kind !== denominator.metric_kind ||
    !COMPARABLE_RATIO_KINDS.has(numerator.metric_kind)
  ) {
    return null;
  }

  if (
    typeof numerator.geo !== 'string' ||
    numerator.geo.trim() === '' ||
    numerator.geo !== denominator.geo
  ) {
    return null;
  }

  if (
    typeof numerator.methodology !== 'string' ||
    numerator.methodology.trim() === '' ||
    numerator.methodology !== denominator.methodology
  ) {
    return null;
  }

  if (
    typeof numerator.period_type !== 'string' ||
    !PERIOD_TYPES.has(numerator.period_type) ||
    numerator.period_type !== denominator.period_type
  ) {
    return null;
  }

  if (numerator.period_type === 'point_in_time') {
    if (
      !isValidIsoDate(numerator.as_of_date) ||
      !isValidIsoDate(denominator.as_of_date) ||
      numerator.as_of_date !== denominator.as_of_date
    ) {
      return null;
    }
  } else {
    if (
      !isValidIsoDate(numerator.period_start) ||
      !isValidIsoDate(numerator.period_end) ||
      !isValidIsoDate(denominator.period_start) ||
      !isValidIsoDate(denominator.period_end) ||
      numerator.period_start > numerator.period_end ||
      numerator.period_start !== denominator.period_start ||
      numerator.period_end !== denominator.period_end
    ) {
      return null;
    }
  }

  if (
    typeof numerator.asset_scope !== 'string' ||
    numerator.asset_scope.trim() === '' ||
    typeof denominator.asset_scope !== 'string' ||
    denominator.asset_scope.trim() === ''
  ) {
    return null;
  }

  const explicitParentScopeMatch =
    typeof numerator.parent_scope === 'string' &&
    numerator.parent_scope === denominator.asset_scope &&
    numerator.asset_scope !== denominator.asset_scope;
  const explicitSubsetOfScopeMatch =
    typeof numerator.subset_of === 'string' &&
    numerator.subset_of === denominator.asset_scope &&
    numerator.asset_scope !== denominator.asset_scope;
  const explicitSubsetOfIdMatch =
    typeof numerator.subset_of === 'string' &&
    typeof denominator.id === 'string' &&
    numerator.subset_of === denominator.id &&
    numerator.id !== denominator.id;
  const explicitChildScopeMatch =
    Array.isArray(denominator.child_scopes) &&
    denominator.child_scopes.includes(numerator.asset_scope) &&
    numerator.asset_scope !== denominator.asset_scope;

  if (
    !explicitParentScopeMatch &&
    !explicitSubsetOfScopeMatch &&
    !explicitSubsetOfIdMatch &&
    !explicitChildScopeMatch
  ) {
    return null;
  }

  const pct = (numerator.value_usd / denominator.value_usd) * 100;
  return Number.isFinite(pct) ? (pct === 0 ? 0 : pct) : null;
}

function sumFlowComponent(input, { detectRefinanceDoubleSubtract = false } = {}) {
  if (isFiniteNumber(input)) {
    return input >= 0 ? input : null;
  }
  if (!Array.isArray(input)) {
    return null;
  }
  const seenIds = new Set();
  const seenRefinanceTargets = new Set();
  let total = 0;
  for (const item of input) {
    if (isFiniteNumber(item)) {
      if (item < 0) return null;
      total += item;
      continue;
    }
    if (!isPlainObject(item) || !isFiniteNumber(item.amount_usd) || item.amount_usd < 0) {
      return null;
    }
    if (item.id !== undefined && item.id !== null) {
      if (typeof item.id !== 'string' || item.id.trim() === '' || seenIds.has(item.id)) {
        return null;
      }
      seenIds.add(item.id);
    }
    if (detectRefinanceDoubleSubtract) {
      const isRefiPayoff =
        item.kind === 'refinance_payoff' ||
        item.is_refinance === true ||
        (typeof item.refinance_of === 'string' && item.refinance_of.trim() !== '');
      if (isRefiPayoff) {
        const target = item.facility_id ?? item.refinance_of;
        if (typeof target !== 'string' || target.trim() === '' || seenRefinanceTargets.has(target)) {
          return null;
        }
        seenRefinanceTargets.add(target);
      }
    }
    total += item.amount_usd;
  }
  return Number.isFinite(total) ? total : null;
}

/**
 * Accounting bridge: Ending = Opening + Gross Draws - Principal Repayments.
 * Returns null when opening/draws/repayments are absent or invalid, when
 * repayments exceed opening + draws (overdraft), or when duplicate refinance
 * payoffs are supplied.
 */
export function balance(open, draws, repayments) {
  if (!isFiniteNumber(open) || open < 0) return null;
  const totalDraws = sumFlowComponent(draws);
  const totalRepayments = sumFlowComponent(repayments, {
    detectRefinanceDoubleSubtract: true,
  });
  if (totalDraws === null || totalRepayments === null) return null;
  if (totalRepayments > open + totalDraws) return null;
  const ending = open + totalDraws - totalRepayments;
  if (!Number.isFinite(ending) || ending < 0) return null;
  return ending === 0 ? 0 : ending;
}

/**
 * Deduplicates facility records by excluding full predecessors superseded by
 * a canonical amendment while preserving distinct and refinanced facilities.
 * Throws on invalid graphs (duplicates, self-references, dangling references,
 * cycles, forked amendment branches, or dual amendment+refinance records).
 */
export function dedupeFacilities(rows) {
  if (!Array.isArray(rows)) {
    throw new Error('dedupeFacilities: expected array');
  }
  const byId = new Map();
  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    if (!isPlainObject(row) || typeof row.id !== 'string' || row.id.trim() === '') {
      throw new Error(`dedupeFacilities[${i}]: expected facility object with non-empty id`);
    }
    if (byId.has(row.id)) {
      throw new Error(`dedupeFacilities: duplicate facility id "${row.id}"`);
    }
    byId.set(row.id, row);
  }

  const supersededIds = new Set();
  for (const row of rows) {
    const amendTarget = row.amendment_of ?? null;
    const refiTarget = row.refinance_of ?? null;
    if (amendTarget !== null && typeof amendTarget !== 'string') {
      throw new Error(`dedupeFacilities(${row.id}): amendment_of must be string or null`);
    }
    if (refiTarget !== null && typeof refiTarget !== 'string') {
      throw new Error(`dedupeFacilities(${row.id}): refinance_of must be string or null`);
    }
    if (amendTarget !== null && refiTarget !== null) {
      throw new Error(
        `dedupeFacilities(${row.id}): facility cannot set both amendment_of and refinance_of`
      );
    }
    if (amendTarget !== null) {
      if (amendTarget === row.id) {
        throw new Error(`dedupeFacilities(${row.id}): self-referencing amendment_of`);
      }
      if (!byId.has(amendTarget)) {
        throw new Error(`dedupeFacilities(${row.id}): dangling amendment_of "${amendTarget}"`);
      }
      if (supersededIds.has(amendTarget)) {
        throw new Error(
          `dedupeFacilities(${row.id}): ambiguous forked amendment for predecessor "${amendTarget}"`
        );
      }
      supersededIds.add(amendTarget);
    }
    if (refiTarget !== null) {
      if (refiTarget === row.id) {
        throw new Error(`dedupeFacilities(${row.id}): self-referencing refinance_of`);
      }
      if (!byId.has(refiTarget)) {
        throw new Error(`dedupeFacilities(${row.id}): dangling refinance_of "${refiTarget}"`);
      }
    }
  }

  // Detect cycles across combined amendment_of / refinance_of parent links.
  const visitState = new Map(); // 0/undefined = unvisited, 1 = visiting, 2 = done
  for (const row of rows) {
    if (visitState.get(row.id) === 2) continue;
    const stack = [];
    let curr = row;
    while (curr) {
      const state = visitState.get(curr.id) ?? 0;
      if (state === 1) {
        throw new Error(`dedupeFacilities: cycle detected involving "${curr.id}"`);
      }
      if (state === 2) break;
      visitState.set(curr.id, 1);
      stack.push(curr.id);
      const parentId = curr.amendment_of ?? curr.refinance_of ?? null;
      curr = parentId !== null ? byId.get(parentId) : null;
    }
    for (const id of stack) {
      visitState.set(id, 2);
    }
  }

  return rows.filter((row) => !supersededIds.has(row.id));
}

function buildSourceIndex(sources) {
  if (sources instanceof Map) return sources;
  if (Array.isArray(sources)) {
    const map = new Map();
    for (const src of sources) {
      if (isPlainObject(src) && typeof src.id === 'string') {
        map.set(src.id, src);
      }
    }
    return map;
  }
  return new Map();
}

/**
 * Evaluates an event's operational state as of `asOf`.
 * Returns one of: unobserved | stale | watch | triggered | refuted | expired.
 *
 * Rules:
 * - Missing coverage, invalid dates, or future observations => unobserved.
 * - Past expires_on => expired.
 * - Contract events require >= 1 fresh verified (factual_citation_only) source.
 * - Paired events require >= 2 fresh verified sources from distinct publisher
 *   host domains (multiple links on the same domain do not prove independence).
 * - Freshness is determined by `asOf - source.verified_on <= source.stale_after_days`.
 */
function isStrongEventSource(src, pinnedEventSourceUrls) {
  if (!isPlainObject(src)) return false;
  if (src.license_status !== 'factual_citation_only') return false;
  if (typeof src.url !== 'string') return false;
  if (EXCLUDED_EVENT_SOURCE_URLS.has(src.url)) return false;
  if (!pinnedEventSourceUrls.has(src.url)) return false;
  return extractPublisherDomain(src.url) !== null;
}

export function evaluateEvent(event, asOf, sources, options = {}) {
  if (!isPlainObject(event) || !isValidIsoDate(asOf)) return 'unobserved';
  if (!EVENT_KINDS.has(event.kind) || !EVENT_STATUSES.has(event.status)) {
    return 'unobserved';
  }
  if (typeof event.coverage !== 'string' || event.coverage.trim() === '') {
    return 'unobserved';
  }
  if (event.observed_on !== null && !isValidIsoDate(event.observed_on)) {
    return 'unobserved';
  }
  if (event.expires_on !== null && !isValidIsoDate(event.expires_on)) {
    return 'unobserved';
  }
  if (
    event.observed_on !== null &&
    event.expires_on !== null &&
    event.expires_on < event.observed_on
  ) {
    return 'unobserved';
  }
  if (event.observed_on !== null && event.observed_on > asOf) {
    return 'unobserved';
  }
  if (event.status === 'unobserved') return 'unobserved';
  if (event.observed_on === null) return 'unobserved';
  if (!Array.isArray(event.reference_ids) || event.reference_ids.length === 0) {
    return 'unobserved';
  }

  const pinnedEventSourceUrls =
    isPlainObject(options) && options.pinnedEventSourceUrls instanceof Set
      ? options.pinnedEventSourceUrls
      : isPlainObject(options) && options.pinnedNumericSourceUrls instanceof Set
        ? options.pinnedNumericSourceUrls
        : PINNED_SEC_FILING_URLS;

  const sourceIndex = buildSourceIndex(sources);
  const uniqueRefIds = [...new Set(event.reference_ids)];
  const nonRestrictedFresh = [];
  const verifiedFresh = [];
  const verifiedStale = [];

  for (const refId of uniqueRefIds) {
    const src = sourceIndex.get(refId);
    if (!isPlainObject(src)) continue;
    if (!isValidIsoDate(src.verified_on)) continue;
    if (!Number.isInteger(src.stale_after_days) || src.stale_after_days <= 0) continue;
    if (!LICENSE_STATUS_SET.has(src.license_status)) continue;
    if (src.license_status === 'restricted_no_republish') continue;

    const ageDays = daysBetween(src.verified_on, asOf);
    if (ageDays < 0) continue;
    const isFresh = ageDays <= src.stale_after_days;

    if (isFresh) {
      nonRestrictedFresh.push(src);
    }

    if (isStrongEventSource(src, pinnedEventSourceUrls)) {
      if (isFresh) {
        verifiedFresh.push(src);
      } else {
        verifiedStale.push(src);
      }
    }
  }

  const hasAnyStrong = verifiedFresh.length > 0 || verifiedStale.length > 0;
  const isPastExpiry = event.expires_on !== null && asOf > event.expires_on;

  if (event.status === 'expired' || isPastExpiry) {
    return hasAnyStrong ? 'expired' : 'unobserved';
  }
  if (event.status === 'stale') {
    return hasAnyStrong ? 'stale' : 'unobserved';
  }

  if (event.status === 'watch') {
    if (nonRestrictedFresh.length > 0) return 'watch';
    if (verifiedStale.length > 0) return 'stale';
    return 'unobserved';
  }

  // Status is 'triggered' or 'refuted'.
  if (event.status === 'triggered' && event.expires_on === null) {
    return 'unobserved';
  }

  if (event.kind === 'contract') {
    if (verifiedFresh.length >= 1) return event.status;
    if (verifiedStale.length >= 1) return 'stale';
    return 'unobserved';
  }

  // Paired events require two distinct fresh strong pinned publisher domains.
  const freshDomains = new Set();
  for (const src of verifiedFresh) {
    const domain = extractPublisherDomain(src.url);
    if (domain !== null) freshDomains.add(domain);
  }
  if (freshDomains.size >= 2) return event.status;

  const allVerifiedDomains = new Set(freshDomains);
  for (const src of verifiedStale) {
    const domain = extractPublisherDomain(src.url);
    if (domain !== null) allVerifiedDomains.add(domain);
  }
  if (allVerifiedDomains.size >= 2) return 'stale';
  if (freshDomains.size === 1) return 'watch';
  if (allVerifiedDomains.size === 1) return 'stale';
  return 'unobserved';
}

/**
 * Contractual collateral & debt-service stress calculator.
 * Percent inputs are in 0-100; USD inputs share a uniform positive/non-negative
 * scalar unit. Fails closed (returns null) on invalid inputs, unknown keys,
 * NaN, or non-positive denominators.
 */
export function stress(params) {
  if (!isPlainObject(params)) return null;
  for (const key of Object.keys(params)) {
    if (!STRESS_KEYS.has(key)) return null;
  }
  const {
    appraisal,
    debt,
    maintenanceLtv,
    saleDiscount,
    priceDrop,
    cfads,
    annualPrincipal,
    interestRate,
  } = params;

  if (
    !isFiniteNumber(appraisal) ||
    !isFiniteNumber(debt) ||
    !isFiniteNumber(maintenanceLtv) ||
    !isFiniteNumber(saleDiscount) ||
    !isFiniteNumber(priceDrop) ||
    !isFiniteNumber(cfads) ||
    !isFiniteNumber(annualPrincipal) ||
    !isFiniteNumber(interestRate)
  ) {
    return null;
  }

  if (appraisal <= 0 || debt <= 0) return null;
  if (maintenanceLtv <= 0 || maintenanceLtv > 100) return null;
  if (saleDiscount < 0 || saleDiscount > 100) return null;
  if (priceDrop < 0 || priceDrop >= 100) return null;
  if (cfads < 0 || annualPrincipal < 0) return null;
  if (interestRate < 0 || interestRate > 100) return null;

  const maintRatio = maintenanceLtv / 100;
  const stressedValue = appraisal * (1 - priceDrop / 100);
  if (!isFiniteNumber(stressedValue) || stressedValue <= 0) return null;

  const debtService = annualPrincipal + (debt * interestRate) / 100;
  if (!isFiniteNumber(debtService) || debtService <= 0) return null;

  const ltv = (debt / stressedValue) * 100;
  const breachDrop = Math.max(0, (1 - debt / (appraisal * maintRatio)) * 100);
  const netProceeds = stressedValue * (1 - saleDiscount / 100);
  const collateralCoverage = netProceeds / debt;
  const curePaydown = Math.max(0, debt - stressedValue * maintRatio);
  const dscr = cfads / debtService;

  if (
    !isFiniteNumber(ltv) ||
    !isFiniteNumber(breachDrop) ||
    !isFiniteNumber(netProceeds) ||
    !isFiniteNumber(collateralCoverage) ||
    !isFiniteNumber(curePaydown) ||
    !isFiniteNumber(dscr)
  ) {
    return null;
  }

  return {
    ltv,
    breachDrop,
    netProceeds,
    collateralCoverage,
    curePaydown,
    dscr,
  };
}

function isValidOrderedTriple(tuple) {
  if (!Array.isArray(tuple) || tuple.length !== 3) return false;
  const [low, base, high] = tuple;
  if (!isFiniteNumber(low) || !isFiniteNumber(base) || !isFiniteNumber(high)) {
    return false;
  }
  return low >= 0 && low <= base && base <= high;
}

/**
 * Two-step compounded Low/Base/High scenario for GPU credit flows.
 * Rejects invalid or ill-ordered tuples and returns [[low,base,high],[low,base,high]] or null.
 */
export function gpuScenario(baseline, firstMultipliers, secondMultipliers) {
  if (!isFiniteNumber(baseline) || baseline < 0) return null;
  if (!isValidOrderedTriple(firstMultipliers) || !isValidOrderedTriple(secondMultipliers)) {
    return null;
  }
  const first = firstMultipliers.map((m) => baseline * m);
  const second = secondMultipliers.map((m, i) => first[i] * m);
  if (!first.every(isFiniteNumber) || !second.every(isFiniteNumber)) return null;
  return [first, second];
}

/**
 * Two-period Low/Base/High scenario for ABS volume given combined totals
 * and an ABS mix share in 0-100%. Rejects ill-ordered or out-of-range inputs.
 */
export function absScenario(firstTotals, secondTotals, absMixPct) {
  if (!isValidOrderedTriple(firstTotals) || !isValidOrderedTriple(secondTotals)) {
    return null;
  }
  if (!isFiniteNumber(absMixPct) || absMixPct < 0 || absMixPct > 100) return null;
  const first = firstTotals.map((t) => (t * absMixPct) / 100);
  const second = secondTotals.map((t) => (t * absMixPct) / 100);
  if (!first.every(isFiniteNumber) || !second.every(isFiniteNumber)) return null;
  return [first, second];
}

/* =========================================================================
 * Multi-Actor Coverage v2 Loader, Validator, Filter & Guardrail Kernel
 * ========================================================================= */

export const COVERAGE_V2_SCHEMA_VERSION = '2.0.0';

export const COVERAGE_SEGMENTS = Object.freeze([
  Object.freeze({
    id: 'hyperscalers',
    label: '하이퍼스케일러',
    shortLabel: '하이퍼스케일러',
    description: '미국과 중국의 주요 대형 클라우드 사업자'
  }),
  Object.freeze({
    id: 'enterprise',
    label: '인접 엔터프라이즈 클라우드',
    shortLabel: '엔터프라이즈',
    description: 'IBM Cloud와 OVHcloud. 하이퍼스케일러 집계와 분리.'
  }),
  Object.freeze({
    id: 'neoclouds',
    label: 'Neoclouds',
    shortLabel: 'Neoclouds',
    description: 'AI·GPU 특화 클라우드 사업자 (CoreWeave는 v1 SEC DDTL 6건 상세 원장과 연계)'
  }),
  Object.freeze({
    id: 'adjacent',
    label: 'Adjacent Actors & DC Landlords',
    shortLabel: 'Adjacent Actors',
    description: '오프테이커·자체 구축 AI 연구소·데이터센터 임대주 (클라우드 사업자 집계와 분리)'
  })
]);

const COV_UNKNOWN_TOKENS = Object.freeze(
  new Set([
    'unknown',
    'not_verified',
    'unverified',
    'not_disclosed',
    'undisclosed',
    'not_observed',
    'unobserved',
    'none_observed',
    'none_verified',
    'disclosure_gap',
    'gap',
    'n/a',
    'na',
    'null',
    'missing',
    'unspecified',
    'not_specified',
    'unclear'
  ])
);

const COV_META_REQUIRED_STRINGS = Object.freeze([
  'evidence_cutoff_date',
  'scope_statement',
  'non_completeness_notice',
  'fx_conversion_policy',
  'no_market_sizing_notice'
]);

function covHasOwn(obj, key) {
  return obj !== null && typeof obj === 'object' && Object.prototype.hasOwnProperty.call(obj, key);
}

function covIsPlainObject(val) {
  return val !== null && typeof val === 'object' && !Array.isArray(val);
}

function covIsFiniteNum(val) {
  return typeof val === 'number' && Number.isFinite(val);
}

function covTrimString(val) {
  return typeof val === 'string' ? val.trim() : '';
}

function covIsSafeHttpsUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function covNormToken(val) {
  return covTrimString(val).toLowerCase().replace(/[\s-]+/g, '_');
}

function covIsUnknownToken(val) {
  if (val === null || val === undefined) return true;
  if (typeof val === 'string') {
    const tok = covNormToken(val);
    return tok === '' || COV_UNKNOWN_TOKENS.has(tok);
  }
  return false;
}

export function normalizeSegmentGroup(segment, entity = null) {
  const raw = covNormToken(segment);
  if (raw === 'enterprise_cloud_adjacent') return 'enterprise';
  if (
    raw.includes('neocloud') ||
    raw.includes('neo_cloud') ||
    raw.includes('gpu_cloud') ||
    raw.includes('ai_cloud') ||
    raw.includes('specialized_cloud')
  ) {
    return 'neoclouds';
  }
  if (
    raw.includes('adjacent') ||
    raw.includes('offtaker') ||
    raw.includes('self_build') ||
    raw.includes('landlord') ||
    raw.includes('colocation') ||
    raw.includes('reit') ||
    raw.includes('dc_owner') ||
    raw.includes('model_lab') ||
    raw.includes('ai_lab')
  ) {
    return 'adjacent';
  }
  if (
    raw.includes('hyperscaler') ||
    raw.includes('enterprise_cloud') ||
    raw.includes('enterprise') ||
    raw.includes('big_tech') ||
    raw.includes('cloud_provider')
  ) {
    return 'hyperscalers';
  }
  if (entity && Array.isArray(entity.primary_roles)) {
    const roles = entity.primary_roles.map((r) => covNormToken(r));
    if (roles.some((r) => r.includes('neocloud') || r.includes('gpu_cloud'))) return 'neoclouds';
    if (roles.some((r) => r.includes('hyperscaler') || r.includes('enterprise_cloud'))) return 'hyperscalers';
    if (roles.some((r) => r.includes('landlord') || r.includes('offtaker') || r.includes('self_build'))) return 'adjacent';
  }
  return 'adjacent';
}

export function isEnterpriseCloudEntity(entity) {
  if (!covIsPlainObject(entity)) return false;
  const seg = covNormToken(entity.segment);
  if (seg.includes('enterprise') || seg.includes('tier2') || seg.includes('sovereign')) {
    return true;
  }
  const idName = `${covTrimString(entity.entity_id)} ${covTrimString(entity.display_name)}`;
  return /\b(ibm|ovh|ovhcloud)\b/i.test(idName);
}

export function normalizeJurisdictionGroup(val) {
  const raw = covNormToken(val);
  if (!raw) return 'Unknown';
  if (raw === 'us' || raw === 'u_s' || raw === 'usa' || raw === 'united_states') {
    return 'US';
  }
  if (
    raw === 'international' ||
    raw === 'non_us' ||
    raw === 'ex_us' ||
    raw === 'intl' ||
    raw === 'global' ||
    raw === 'eu' ||
    raw === 'uk' ||
    raw === 'europe' ||
    raw === 'apac' ||
    raw === 'asia' ||
    raw === 'china' ||
    raw === 'cn' ||
    raw === 'france' ||
    raw === 'fr' ||
    raw === 'germany' ||
    raw === 'de' ||
    raw === 'netherlands' ||
    raw === 'nl' ||
    raw === 'australia' ||
    raw === 'au' ||
    raw === 'japan' ||
    raw === 'jp' ||
    raw === 'korea' ||
    raw === 'kr'
  ) {
    return 'International';
  }
  return covTrimString(val);
}

/**
 * Classifies an observed numeric field while strictly separating
 * null/missing/unknown from verified 0 (Unknown/Null != 0 != no debt).
 */
export function classifyObservedAmount(rawVal) {
  if (rawVal === null || rawVal === undefined) {
    return { state: 'unknown', value: null, unit: null, currency: null, qualifier: null, rawText: null, isZero: false };
  }
  if (typeof rawVal === 'number') {
    if (!covIsFiniteNum(rawVal)) {
      return { state: 'unknown', value: null, unit: null, currency: null, qualifier: null, rawText: null, isZero: false };
    }
    return {
      state: rawVal === 0 ? 'zero' : 'known',
      value: rawVal,
      unit: null,
      currency: null,
      qualifier: null,
      rawText: null,
      isZero: rawVal === 0
    };
  }
  if (typeof rawVal === 'string') {
    const trimmed = rawVal.trim();
    if (!trimmed || covIsUnknownToken(trimmed)) {
      return { state: 'unknown', value: null, unit: null, currency: null, qualifier: trimmed || null, rawText: null, isZero: false };
    }
    return { state: 'text', value: null, unit: null, currency: null, qualifier: null, rawText: trimmed, isZero: false };
  }
  if (covIsPlainObject(rawVal)) {
    const unit = covTrimString(rawVal.unit) || null;
    const currency = covTrimString(rawVal.currency).toUpperCase() || null;
    const qualifier = covTrimString(rawVal.qualifier) || null;
    const inner = covHasOwn(rawVal, 'value') ? rawVal.value : null;
    if (inner === null || inner === undefined || inner === '') {
      return { state: 'unknown', value: null, unit, currency, qualifier, rawText: null, isZero: false };
    }
    if (typeof inner === 'number' && covIsFiniteNum(inner)) {
      return {
        state: inner === 0 ? 'zero' : 'known',
        value: inner,
        unit,
        currency,
        qualifier,
        rawText: null,
        isZero: inner === 0
      };
    }
    if (typeof inner === 'string' && !covIsUnknownToken(inner)) {
      return { state: 'text', value: null, unit, currency, qualifier, rawText: inner.trim(), isZero: false };
    }
    return { state: 'unknown', value: null, unit, currency, qualifier, rawText: null, isZero: false };
  }
  return { state: 'unknown', value: null, unit: null, currency: null, qualifier: null, rawText: null, isZero: false };
}

function covValidateOptionalFiniteNumber(val, fieldLabel) {
  if (val === null || val === undefined) return;
  if (typeof val === 'number' && !covIsFiniteNum(val)) {
    throw new Error(`Invalid non-finite number in ${fieldLabel}`);
  }
  if (covIsPlainObject(val) && covHasOwn(val, 'value') && typeof val.value === 'number' && !covIsFiniteNum(val.value)) {
    throw new Error(`Invalid non-finite number in ${fieldLabel}.value`);
  }
}

function covIsCollateralUnspecified(inst) {
  const linkage = covTrimString(inst.collateral_linkage);
  if (!linkage) return true;
  const norm = covNormToken(linkage);
  return (
    COV_UNKNOWN_TOKENS.has(norm) ||
    norm.includes('unspecified') ||
    norm.includes('not_disclosed') ||
    norm.includes('not_specified') ||
    norm.includes('unverified') ||
    norm.includes('unknown')
  );
}

function covIsCoreWeaveEntityId(entityId) {
  return /coreweave|crwv/i.test(covTrimString(entityId));
}

function covIsCoreWeaveV1Overlap(inst) {
  if (!covIsPlainObject(inst)) return false;
  if (inst.overlaps_v1 === true || inst.v1_bridge_duplicate === true || Boolean(covTrimString(inst.v1_facility_id))) {
    return true;
  }
  if (!covIsCoreWeaveEntityId(inst.entity_id)) return false;
  const cls = covNormToken(inst.instrument_class);
  const note = `${covTrimString(inst.collateral_note)} ${covTrimString(inst.use_of_proceeds_note)}`.toLowerCase();
  if (inst.rollup_eligible === false && (cls.includes('ddtl') || cls.includes('gpu') || note.includes('v1') || note.includes('sec'))) {
    return true;
  }
  return false;
}

function covComputeEntityDisclosureState(entity, entityInstruments) {
  const prov = covNormToken(entity.provenance_status);
  const hasGapNote = Boolean(covTrimString(entity.disclosure_gap_note));
  const hasInstruments = entityInstruments.length > 0;
  let hasUnknownMatrixCell = false;
  if (covIsPlainObject(entity.instrument_coverage_matrix)) {
    for (const k of Object.keys(entity.instrument_coverage_matrix)) {
      if (!covHasOwn(entity.instrument_coverage_matrix, k)) continue;
      const cell = entity.instrument_coverage_matrix[k];
      const statusStr = covIsPlainObject(cell) ? (cell.status ?? cell.state ?? null) : cell;
      if (covIsUnknownToken(statusStr)) {
        hasUnknownMatrixCell = true;
        break;
      }
    }
  }
  if (!hasInstruments || prov.includes('gap') || prov.includes('none_verified') || prov.includes('unverified') || prov === 'unknown') {
    return hasInstruments ? 'partial' : 'disclosure_gap';
  }
  if (hasGapNote || hasUnknownMatrixCell || prov.includes('partial')) {
    return 'partial';
  }
  return 'disclosed';
}

export function createCoverageV2Fallback(reason = 'coverage.v2.json을 불러올 수 없습니다.') {
  return {
    v2Available: false,
    error: String(reason || 'coverage.v2.json을 불러올 수 없습니다.'),
    schema_version: null,
    meta: null,
    entities: [],
    instruments: [],
    source_pins: [],
    intake_disposition_log: [],
    indexes: {
      entitiesById: Object.create(null),
      instrumentsById: Object.create(null),
      pinsById: Object.create(null),
      instrumentsByEntityId: Object.create(null),
      childInstrumentsByParentId: Object.create(null)
    }
  };
}

export function validateCoverageV2(raw) {
  if (!covIsPlainObject(raw)) {
    throw new Error('coverage.v2.json 최상위 구조가 JSON 객체가 아닙니다.');
  }
  if (raw.schema_version !== COVERAGE_V2_SCHEMA_VERSION) {
    throw new Error(`지원하지 않는 coverage schema_version: ${String(raw.schema_version)}`);
  }
  if (!covIsPlainObject(raw.meta)) {
    throw new Error('coverage.v2.json meta 객체가 누락되었습니다.');
  }
  for (const key of COV_META_REQUIRED_STRINGS) {
    if (!covHasOwn(raw.meta, key) || !covTrimString(raw.meta[key])) {
      throw new Error(`meta.${key} 필수 문자열이 누락되었습니다.`);
    }
  }
  if (!Array.isArray(raw.entities)) {
    throw new Error('coverage.v2.json entities 배열이 누락되었습니다.');
  }
  if (!Array.isArray(raw.instruments)) {
    throw new Error('coverage.v2.json instruments 배열이 누락되었습니다.');
  }
  if (!Array.isArray(raw.source_pins)) {
    throw new Error('coverage.v2.json source_pins 배열이 누락되었습니다.');
  }
  if (raw.intake_disposition_log !== undefined && !Array.isArray(raw.intake_disposition_log)) {
    throw new Error('coverage.v2.json intake_disposition_log는 배열이어야 합니다.');
  }

  const pinsById = Object.create(null);
  const normalizedPins = raw.source_pins.map((pin, idx) => {
    if (!covIsPlainObject(pin)) {
      throw new Error(`source_pins[${idx}] 항목이 객체가 아닙니다.`);
    }
    const pinId = covTrimString(pin.pin_id);
    if (!pinId) {
      throw new Error(`source_pins[${idx}].pin_id가 누락되었습니다.`);
    }
    if (covHasOwn(pinsById, pinId)) {
      throw new Error(`중복된 pin_id: ${pinId}`);
    }
    const rawUrl = covTrimString(pin.url);
    const urlSafe = covIsSafeHttpsUrl(rawUrl);
    const normPin = {
      ...pin,
      pin_id: pinId,
      entity_id: covTrimString(pin.entity_id) || null,
      instrument_id: covTrimString(pin.instrument_id) || null,
      role_scope: covTrimString(pin.role_scope) || '',
      url: urlSafe ? rawUrl : '',
      url_safe: urlSafe,
      publisher: covTrimString(pin.publisher) || pinId,
      doc_type: covTrimString(pin.doc_type) || 'primary_source',
      published_date: covTrimString(pin.published_date) || null,
      factual_summary: covTrimString(pin.factual_summary) || '',
      verified_numeric_fields: Array.isArray(pin.verified_numeric_fields)
        ? [...pin.verified_numeric_fields]
        : (covIsPlainObject(pin.verified_numeric_fields) ? { ...pin.verified_numeric_fields } : []),
      verified_claims: Array.isArray(pin.verified_claims) ? pin.verified_claims.map((c) => String(c)) : [],
      reprint_free_attestation: covHasOwn(pin, 'reprint_free_attestation') ? pin.reprint_free_attestation : null
    };
    pinsById[pinId] = normPin;
    return normPin;
  });

  const entitiesById = Object.create(null);
  const instrumentsByEntityId = Object.create(null);
  const normalizedEntities = raw.entities.map((ent, idx) => {
    if (!covIsPlainObject(ent)) {
      throw new Error(`entities[${idx}] 항목이 객체가 아닙니다.`);
    }
    const entityId = covTrimString(ent.entity_id);
    const displayName = covTrimString(ent.display_name);
    if (!entityId || !displayName) {
      throw new Error(`entities[${idx}]의 entity_id 또는 display_name이 누락되었습니다.`);
    }
    if (covHasOwn(entitiesById, entityId)) {
      throw new Error(`중복된 entity_id: ${entityId}`);
    }
    const safeMatrix = Object.create(null);
    if (covIsPlainObject(ent.instrument_coverage_matrix)) {
      for (const mk of Object.keys(ent.instrument_coverage_matrix)) {
        if (covHasOwn(ent.instrument_coverage_matrix, mk)) {
          safeMatrix[mk] = ent.instrument_coverage_matrix[mk];
        }
      }
    }
    const normEnt = {
      ...ent,
      entity_id: entityId,
      display_name: displayName,
      parent_or_group: covTrimString(ent.parent_or_group) || null,
      segment: covTrimString(ent.segment) || 'adjacent',
      segment_group: normalizeSegmentGroup(ent.segment, ent),
      is_enterprise_cloud: isEnterpriseCloudEntity(ent),
      is_coreweave: covIsCoreWeaveEntityId(entityId),
      jurisdiction_group: covTrimString(ent.jurisdiction_group) || 'Unknown',
      jurisdiction_group_norm: normalizeJurisdictionGroup(ent.jurisdiction_group),
      primary_roles: Array.isArray(ent.primary_roles)
        ? ent.primary_roles.map((r) => covTrimString(r)).filter(Boolean)
        : [],
      inclusion_criterion: covTrimString(ent.inclusion_criterion) || '',
      provenance_status: covTrimString(ent.provenance_status) || 'unknown',
      entity_source_pin_ids: Array.isArray(ent.entity_source_pin_ids)
        ? ent.entity_source_pin_ids.map((id) => covTrimString(id)).filter(Boolean)
        : [],
      instrument_coverage_matrix: safeMatrix,
      disclosure_gap_note: covTrimString(ent.disclosure_gap_note) || null,
      disclosure_state: 'disclosure_gap'
    };
    entitiesById[entityId] = normEnt;
    instrumentsByEntityId[entityId] = [];
    return normEnt;
  });

  const instrumentsById = Object.create(null);
  const childInstrumentsByParentId = Object.create(null);
  const normalizedInstruments = raw.instruments.map((inst, idx) => {
    if (!covIsPlainObject(inst)) {
      throw new Error(`instruments[${idx}] 항목이 객체가 아닙니다.`);
    }
    const instrumentId = covTrimString(inst.instrument_id);
    const entityId = covTrimString(inst.entity_id);
    if (!instrumentId || !entityId) {
      throw new Error(`instruments[${idx}]의 instrument_id 또는 entity_id가 누락되었습니다.`);
    }
    if (covHasOwn(instrumentsById, instrumentId)) {
      throw new Error(`중복된 instrument_id: ${instrumentId}`);
    }
    covValidateOptionalFiniteNumber(inst.stated_amount, `instruments[${idx}].stated_amount`);
    covValidateOptionalFiniteNumber(inst.usd_equivalent, `instruments[${idx}].usd_equivalent`);
    covValidateOptionalFiniteNumber(inst.drawn_amount, `instruments[${idx}].drawn_amount`);
    covValidateOptionalFiniteNumber(inst.outstanding_amount, `instruments[${idx}].outstanding_amount`);

    const ownerEntity = covHasOwn(entitiesById, entityId) ? entitiesById[entityId] : null;
    const rawJurisdiction = covTrimString(inst.jurisdiction_group) || (ownerEntity ? ownerEntity.jurisdiction_group : 'Unknown');
    const parentPackageId = covTrimString(inst.parent_package_id) || null;
    const isPackageRollup = inst.is_package_rollup === true;
    const rollupEligible = inst.rollup_eligible === true;
    const relatedParties = Array.isArray(inst.related_parties)
      ? inst.related_parties
          .filter((rp) => covIsPlainObject(rp) || typeof rp === 'string')
          .map((rp) => (typeof rp === 'string'
            ? { entity_id_or_name: rp.trim(), role: 'related_party' }
            : {
                entity_id_or_name: covTrimString(rp.entity_id_or_name || rp.name || rp.entity_id) || 'Unknown',
                role: covTrimString(rp.role) || 'related_party'
              }))
      : [];

    const normInst = {
      ...inst,
      instrument_id: instrumentId,
      entity_id: entityId,
      entity_display_name: ownerEntity ? ownerEntity.display_name : entityId,
      segment_group: ownerEntity ? ownerEntity.segment_group : 'adjacent',
      related_parties: relatedParties,
      instrument_class: covTrimString(inst.instrument_class) || 'unspecified',
      deal_status: covTrimString(inst.deal_status) || 'unknown',
      jurisdiction_group: rawJurisdiction,
      jurisdiction_group_norm: normalizeJurisdictionGroup(rawJurisdiction),
      parent_package_id: parentPackageId,
      is_package_rollup: isPackageRollup,
      rollup_eligible: rollupEligible,
      stated_amount_classified: classifyObservedAmount(inst.stated_amount),
      usd_equivalent_classified: classifyObservedAmount(inst.usd_equivalent),
      drawn_amount_classified: classifyObservedAmount(inst.drawn_amount),
      outstanding_amount_classified: classifyObservedAmount(inst.outstanding_amount),
      fx_basis: covTrimString(inst.fx_basis) || null,
      pricing_terms: covHasOwn(inst, 'pricing_terms') ? inst.pricing_terms : null,
      signed_date: covTrimString(inst.signed_date) || null,
      announced_date: covTrimString(inst.announced_date) || null,
      closed_date: covTrimString(inst.closed_date) || null,
      maturity_date: covTrimString(inst.maturity_date) || null,
      collateral_linkage: covTrimString(inst.collateral_linkage) || null,
      collateral_unspecified: covIsCollateralUnspecified(inst),
      collateral_note: covTrimString(inst.collateral_note) || null,
      use_of_proceeds_note: covTrimString(inst.use_of_proceeds_note) || null,
      source_pin_ids: Array.isArray(inst.source_pin_ids)
        ? inst.source_pin_ids.map((id) => covTrimString(id)).filter(Boolean)
        : [],
      v1_overlap: covIsCoreWeaveV1Overlap(inst)
    };

    instrumentsById[instrumentId] = normInst;
    if (!covHasOwn(instrumentsByEntityId, entityId)) {
      instrumentsByEntityId[entityId] = [];
    }
    instrumentsByEntityId[entityId].push(normInst);
    if (parentPackageId) {
      if (!covHasOwn(childInstrumentsByParentId, parentPackageId)) {
        childInstrumentsByParentId[parentPackageId] = [];
      }
      childInstrumentsByParentId[parentPackageId].push(normInst);
    }
    return normInst;
  });

  for (const ent of normalizedEntities) {
    const owned = covHasOwn(instrumentsByEntityId, ent.entity_id) ? instrumentsByEntityId[ent.entity_id] : [];
    ent.disclosure_state = covComputeEntityDisclosureState(ent, owned);
  }

  const meta = {
    ...raw.meta,
    evidence_cutoff_date: covTrimString(raw.meta.evidence_cutoff_date),
    scope_statement: covTrimString(raw.meta.scope_statement),
    non_completeness_notice: covTrimString(raw.meta.non_completeness_notice),
    fx_conversion_policy: covTrimString(raw.meta.fx_conversion_policy),
    no_market_sizing_notice: covTrimString(raw.meta.no_market_sizing_notice),
    coreweave_v1_bridge_ref: covTrimString(raw.meta.coreweave_v1_bridge_ref) || 'data.v1.json'
  };

  return {
    v2Available: true,
    error: null,
    schema_version: COVERAGE_V2_SCHEMA_VERSION,
    meta,
    entities: normalizedEntities,
    instruments: normalizedInstruments,
    source_pins: normalizedPins,
    intake_disposition_log: Array.isArray(raw.intake_disposition_log) ? [...raw.intake_disposition_log] : [],
    indexes: {
      entitiesById,
      instrumentsById,
      pinsById,
      instrumentsByEntityId,
      childInstrumentsByParentId
    }
  };
}

export function parseCoverageV2Safe(raw) {
  try {
    return validateCoverageV2(raw);
  } catch (err) {
    return createCoverageV2Fallback(err && err.message ? err.message : 'coverage.v2.json 스키마 검증 실패');
  }
}

export async function loadCoverageV2(url = './coverage.v2.json?v=b5f2e9ed19f49155', fetchImpl = globalThis.fetch) {
  if (typeof fetchImpl !== 'function') {
    return createCoverageV2Fallback('fetch API를 사용할 수 없습니다.');
  }
  let raw;
  try {
    const res = await fetchImpl(url, { cache: 'no-store' });
    if (!res || !res.ok) {
      const code = res ? res.status : 'NO_RESPONSE';
      return createCoverageV2Fallback(`coverage.v2.json 조회 실패 (HTTP ${code})`);
    }
    raw = await res.json();
  } catch (err) {
    return createCoverageV2Fallback(
      `coverage.v2.json 불러오기 실패: ${err && err.message ? err.message : '네트워크 또는 JSON 오류'}`
    );
  }
  return parseCoverageV2Safe(raw);
}

/**
 * Prevents CoreWeave v1 (SEC DDTL) and v2 instrument double-counting.
 */
export function dedupeCoreWeaveV1V2(v1Facilities = [], v2Instruments = []) {
  const v1List = Array.isArray(v1Facilities) ? v1Facilities : [];
  const v2List = Array.isArray(v2Instruments) ? v2Instruments : [];
  const hasV1CoreWeave = v1List.length > 0;
  const v2NonOverlapping = [];
  const v2Overlapping = [];

  for (const inst of v2List) {
    if (!covIsPlainObject(inst)) continue;
    const isOverlap = inst.v1_overlap === true || (hasV1CoreWeave && covIsCoreWeaveV1Overlap(inst));
    if (isOverlap) {
      v2Overlapping.push(inst);
    } else {
      v2NonOverlapping.push(inst);
    }
  }

  return {
    v1Count: v1List.length,
    v2NonOverlappingInstruments: v2NonOverlapping,
    v2OverlappingInstruments: v2Overlapping,
    overlapCount: v2Overlapping.length
  };
}

/**
 * Checks currency compatibility across rollup-eligible instruments only.
 * Never sums mixed currencies and never produces a market-size total.
 */
export function checkCurrencyCompatibility(instruments = []) {
  const list = Array.isArray(instruments) ? instruments : [];
  const eligible = list.filter((inst) => covIsPlainObject(inst) && inst.rollup_eligible === true && inst.v1_overlap !== true);
  const currencySet = new Set();
  const countByCurrency = Object.create(null);

  for (const inst of eligible) {
    const classified = inst.stated_amount_classified || classifyObservedAmount(inst.stated_amount);
    if (classified.currency) {
      currencySet.add(classified.currency);
      countByCurrency[classified.currency] = (countByCurrency[classified.currency] || 0) + 1;
    }
  }

  const currencies = Array.from(currencySet).sort();
  const mixed = currencies.length > 1;
  return {
    rollupEligibleCount: eligible.length,
    excludedCount: list.length - eligible.length,
    currencies,
    countByCurrency,
    mixedCurrencyBlocked: mixed,
    compatible: !mixed,
    marketSizingBlocked: true,
    aggregateFinancialTotal: null
  };
}

/**
 * Produces structural counts only (entities, segment counts, gaps, rollup-eligible counts).
 * Never sums sample financial amounts into a market size or aggregate dollar total.
 */
export function summarizeCoverageV2(v2Data, v1Facilities = null) {
  if (!v2Data || !v2Data.v2Available) {
    return {
      v2Available: false,
      totalEntities: 0,
      bySegment: { hyperscalers: 0, neoclouds: 0, enterprise: 0, adjacent: 0 },
      disclosureGapEntityCount: 0,
      partialDisclosureEntityCount: 0,
      disclosedEntityCount: 0,
      totalInstruments: 0,
      rollupEligibleInstrumentCount: 0,
      excludedRollupInstrumentCount: 0,
      coreWeaveV1OverlapCount: 0,
      totalSourcePins: 0,
      currenciesObserved: [],
      hasMixedCurrencies: false,
      marketSizingBlocked: true,
      aggregateFinancialTotal: null
    };
  }

  const bySegment = { hyperscalers: 0, neoclouds: 0, enterprise: 0, adjacent: 0 };
  let disclosureGapEntityCount = 0;
  let partialDisclosureEntityCount = 0;
  let disclosedEntityCount = 0;

  for (const ent of v2Data.entities) {
    const sg = ent.segment_group;
    if (covHasOwn(bySegment, sg)) {
      bySegment[sg] += 1;
    } else {
      bySegment.adjacent += 1;
    }
    if (ent.disclosure_state === 'disclosure_gap') {
      disclosureGapEntityCount += 1;
    } else if (ent.disclosure_state === 'partial') {
      partialDisclosureEntityCount += 1;
    } else {
      disclosedEntityCount += 1;
    }
  }

  const deduped = dedupeCoreWeaveV1V2(v1Facilities || [], v2Data.instruments);
  const currencyCheck = checkCurrencyCompatibility(deduped.v2NonOverlappingInstruments);

  return {
    v2Available: true,
    totalEntities: v2Data.entities.length,
    bySegment,
    disclosureGapEntityCount,
    partialDisclosureEntityCount,
    disclosedEntityCount,
    totalInstruments: v2Data.instruments.length,
    rollupEligibleInstrumentCount: currencyCheck.rollupEligibleCount,
    excludedRollupInstrumentCount: v2Data.instruments.length - currencyCheck.rollupEligibleCount,
    coreWeaveV1OverlapCount: deduped.overlapCount,
    totalSourcePins: v2Data.source_pins.length,
    currenciesObserved: currencyCheck.currencies,
    hasMixedCurrencies: currencyCheck.mixedCurrencyBlocked,
    marketSizingBlocked: true,
    aggregateFinancialTotal: null
  };
}

/**
 * Multi-dimensional filter engine for coverage v2.
 * Supports: segment, role, instrument_class, jurisdiction_group, deal_status, disclosure_state.
 */
export function filterCoverageV2(v2Data, filters = {}) {
  if (!v2Data || !v2Data.v2Available) {
    return {
      entities: [],
      instruments: [],
      instrumentsByEntityId: Object.create(null),
      segmentCounts: { hyperscalers: 0, neoclouds: 0, enterprise: 0, adjacent: 0 }
    };
  }

  const segFilter = covNormToken(filters.segment);
  const roleFilter = covNormToken(filters.role);
  const classFilter = covNormToken(filters.instrument_class);
  const jurFilter = covNormToken(filters.jurisdiction_group);
  const statusFilter = covNormToken(filters.deal_status);
  const discFilter = covNormToken(filters.disclosure_state);

  const hasSeg = Boolean(segFilter && segFilter !== 'all');
  const hasRole = Boolean(roleFilter && roleFilter !== 'all');
  const hasClass = Boolean(classFilter && classFilter !== 'all');
  const hasJur = Boolean(jurFilter && jurFilter !== 'all');
  const hasStatus = Boolean(statusFilter && statusFilter !== 'all');
  const hasDisc = Boolean(discFilter && discFilter !== 'all');

  const candidateEntities = v2Data.entities.filter((ent) => {
    if (hasSeg) {
      const segGroup = covNormToken(ent.segment_group);
      const rawSeg = covNormToken(ent.segment);
      if (segGroup !== segFilter && rawSeg !== segFilter) return false;
    }
    if (hasRole) {
      const roles = ent.primary_roles.map((r) => covNormToken(r));
      if (!roles.includes(roleFilter)) return false;
    }
    if (hasJur) {
      const entJurNorm = covNormToken(ent.jurisdiction_group_norm);
      const entJurRaw = covNormToken(ent.jurisdiction_group);
      if (entJurNorm !== jurFilter && entJurRaw !== jurFilter) return false;
    }
    if (hasDisc) {
      const ds = covNormToken(ent.disclosure_state);
      const prov = covNormToken(ent.provenance_status);
      if (discFilter === 'gap' || discFilter === 'disclosure_gap' || discFilter === 'unknown') {
        if (ds !== 'disclosure_gap' && !ent.disclosure_gap_note) return false;
      } else if (ds !== discFilter && prov !== discFilter) {
        return false;
      }
    }
    return true;
  });

  const candidateEntitySet = new Set(candidateEntities.map((e) => e.entity_id));

  const matchedInstruments = v2Data.instruments.filter((inst) => {
    if (!candidateEntitySet.has(inst.entity_id)) return false;
    if (hasClass && covNormToken(inst.instrument_class) !== classFilter) return false;
    if (hasStatus && covNormToken(inst.deal_status) !== statusFilter) return false;
    if (hasJur) {
      const instJurNorm = covNormToken(inst.jurisdiction_group_norm);
      const instJurRaw = covNormToken(inst.jurisdiction_group);
      if (instJurNorm !== jurFilter && instJurRaw !== jurFilter) return false;
    }
    return true;
  });

  const instrumentsByEntityId = Object.create(null);
  for (const inst of matchedInstruments) {
    if (!covHasOwn(instrumentsByEntityId, inst.entity_id)) {
      instrumentsByEntityId[inst.entity_id] = [];
    }
    instrumentsByEntityId[inst.entity_id].push(inst);
  }

  const finalEntities = candidateEntities.filter((ent) => {
    if (!hasClass && !hasStatus) return true;
    const owned = covHasOwn(instrumentsByEntityId, ent.entity_id) ? instrumentsByEntityId[ent.entity_id] : [];
    if (owned.length > 0) return true;
    if (hasClass && !hasStatus && hasDisc && (discFilter === 'disclosure_gap' || discFilter === 'gap' || discFilter === 'unknown')) {
      for (const mk of Object.keys(ent.instrument_coverage_matrix)) {
        if (covHasOwn(ent.instrument_coverage_matrix, mk) && covNormToken(mk) === classFilter) {
          return true;
        }
      }
    }
    return false;
  });

  const segmentCounts = { hyperscalers: 0, neoclouds: 0, enterprise: 0, adjacent: 0 };
  for (const ent of finalEntities) {
    if (covHasOwn(segmentCounts, ent.segment_group)) {
      segmentCounts[ent.segment_group] += 1;
    } else {
      segmentCounts.adjacent += 1;
    }
  }

  return {
    entities: finalEntities,
    instruments: matchedInstruments,
    instrumentsByEntityId,
    segmentCounts
  };
}
