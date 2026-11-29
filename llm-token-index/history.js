(function () {
  "use strict";

  const HISTORY_URL = "./history.v1.json";
  const SVG_NS = "http://www.w3.org/2000/svg";
  const SHA_RE = /^[0-9a-f]{40}$/;
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  const ISO_UTC_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;
  const PROVENANCE_PREFIX = "https://github.com/anomalyco/models.dev/commit/";
  const LAG_THRESHOLD_SECONDS = 86400;

  const FULL_STATUSES = new Set(["ok", "limited_data", "insufficient_data"]);
  const RETRO_STATUSES = new Set(["ok", "insufficient_data"]);
  const EXPECTED_RELEASE_MODE = "public-preview";
  const EXPECTED_SCENARIO = {
    context_tokens: 32000,
    input_tokens: 24000,
    output_tokens: 8000,
    input_output_ratio: "75:25",
    region: "global",
    service_tier: "standard",
    unit: "USD/1M tokens",
  };
  const FULL_BOUNDS = { expected: 30, openWeight: 17, proprietary: 13 };
  const RETRO_BOUNDS = { expected: 6, openWeight: 3, proprietary: 3 };

  const SERIES_META = [
    { key: "overall_usd_per_m", cls: "total", label: "전체" },
    { key: "open_weight_usd_per_m", cls: "open_weight", label: "오픈 웨이트" },
    { key: "proprietary_usd_per_m", cls: "proprietary", label: "독점 모델" },
  ];

  function isPlainObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function isNonNegInt(value) {
    return typeof value === "number" && Number.isInteger(value) && value >= 0;
  }

  function isNonNegNum(value) {
    return typeof value === "number" && Number.isFinite(value) && value >= 0;
  }

  function isPositiveNum(value) {
    return typeof value === "number" && Number.isFinite(value) && value > 0;
  }

  function isNullableNonNegNum(value) {
    return value === null || isNonNegNum(value);
  }

  function parseCutDate(cutId) {
    if (typeof cutId !== "string" || !DATE_RE.test(cutId)) return null;
    const parts = cutId.split("-").map(Number);
    const year = parts[0];
    const month = parts[1];
    const day = parts[2];
    const ms = Date.UTC(year, month - 1, day);
    const dt = new Date(ms);
    if (dt.getUTCFullYear() !== year || dt.getUTCMonth() !== month - 1 || dt.getUTCDate() !== day) {
      return null;
    }
    return { cutId, year, month, day, dayIndex: ms / 86400000 };
  }

  function isIsoUtc(value) {
    return typeof value === "string" && ISO_UTC_RE.test(value) && Number.isFinite(Date.parse(value));
  }

  function safeProvenanceUrl(url, sha) {
    if (typeof url !== "string" || typeof sha !== "string") return null;
    if (!SHA_RE.test(sha)) return null;
    const expected = PROVENANCE_PREFIX + sha;
    return url === expected ? expected : null;
  }

  function formatUsd(value) {
    if (!isNonNegNum(value)) return "—";
    const fixed = value.toFixed(6);
    const trimmed = fixed.replace(/(\.\d{2}\d*?)0+$/, "$1");
    return "$" + trimmed;
  }

  function formatUsdExact(value) {
    if (!isNonNegNum(value)) return "—";
    return "$" + value.toFixed(6);
  }

  function formatAxisUsd(value) {
    if (!Number.isFinite(value)) return "";
    const fixed = value.toFixed(4).replace(/\.?0+$/, "");
    return "$" + (fixed === "-0" ? "0" : fixed);
  }

  function formatUtcShort(iso) {
    if (typeof iso !== "string" || iso.length < 16) return "—";
    return iso.slice(0, 10) + " " + iso.slice(11, 16) + "Z";
  }

  function formatLagDays(lagSeconds) {
    if (!isNonNegNum(lagSeconds) || lagSeconds <= 0) return "0시간";
    if (lagSeconds < 3600) return Math.round(lagSeconds / 60) + "분";
    if (lagSeconds <= LAG_THRESHOLD_SECONDS) {
      return (Math.round((lagSeconds / 3600) * 10) / 10) + "시간";
    }
    return (Math.round((lagSeconds / 86400) * 10) / 10) + "일";
  }

  function formatLagBadgeText(point) {
    const commitDate = typeof point.commit_utc === "string" ? point.commit_utc.slice(0, 10) : "—";
    return `${point.cut_id} 기준 · 실제 커밋 ${commitDate} (${formatLagDays(point.lag_seconds)} 지연)`;
  }

  function niceCeiling(maxValue) {
    if (!Number.isFinite(maxValue) || maxValue <= 0) return 1;
    const target = maxValue * 1.15;
    const exp = Math.floor(Math.log10(target));
    const base = Math.pow(10, exp);
    const scaled = target / base;
    const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
    let nice = 10;
    for (const step of steps) {
      if (scaled <= step) {
        nice = step;
        break;
      }
    }
    return nice * base;
  }

  function el(tag, props, ...children) {
    const node = document.createElement(tag);
    if (props) {
      for (const [key, value] of Object.entries(props)) {
        if (value === undefined || value === null) continue;
        if (key === "text") {
          node.textContent = String(value);
        } else if (key === "className") {
          node.className = value;
        } else if (key === "dataset") {
          for (const [dk, dv] of Object.entries(value)) {
            node.dataset[dk] = String(dv);
          }
        } else if (key === "attrs") {
          for (const [ak, av] of Object.entries(value)) {
            if (av !== undefined && av !== null) node.setAttribute(ak, String(av));
          }
        } else {
          node[key] = value;
        }
      }
    }
    for (const child of children) {
      if (child !== undefined && child !== null) node.append(child);
    }
    return node;
  }

  function svgEl(tag, attrs, text) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) {
        if (value !== undefined && value !== null) node.setAttribute(key, String(value));
      }
    }
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function renderProvenanceCell(point) {
    const td = el("td", { className: "hist-cell-prov" });
    const sha = typeof point.commit_sha === "string" && SHA_RE.test(point.commit_sha)
      ? point.commit_sha
      : null;
    const shortSha = sha ? sha.slice(0, 7) : "—";
    const safeUrl = safeProvenanceUrl(point.provenance_url, sha);
    if (safeUrl) {
      const link = el("a", {
        className: "hist-prov-link",
        text: shortSha,
        href: safeUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        attrs: {
          href: safeUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          "aria-label": `${point.cut_id} 기준 커밋 ${shortSha} (새 창에서 GitHub 열기)`,
        },
      });
      td.append(link);
    } else {
      td.append(el("span", { className: "hist-prov-plain", text: shortSha }));
    }
    return td;
  }

  function validatePricePoint(raw, bounds) {
    if (!isPlainObject(raw)) return null;
    const parsedDate = parseCutDate(raw.cut_id);
    if (!parsedDate) return null;
    if (!isIsoUtc(raw.as_of_utc) || !isIsoUtc(raw.commit_utc)) return null;
    if (typeof raw.commit_sha !== "string" || !SHA_RE.test(raw.commit_sha)) return null;
    if (!isNonNegNum(raw.lag_seconds)) return null;
    if (!isNonNegInt(raw.eligible_count) || !isNonNegInt(raw.open_weight_count) || !isNonNegInt(raw.proprietary_count)) {
      return null;
    }
    if (
      raw.eligible_count > bounds.expected ||
      raw.open_weight_count > bounds.openWeight ||
      raw.proprietary_count > bounds.proprietary ||
      raw.open_weight_count + raw.proprietary_count !== raw.eligible_count
    ) {
      return null;
    }
    const allPositive =
      isPositiveNum(raw.overall_usd_per_m) &&
      isPositiveNum(raw.open_weight_usd_per_m) &&
      isPositiveNum(raw.proprietary_usd_per_m);
    const allNull =
      raw.overall_usd_per_m === null &&
      raw.open_weight_usd_per_m === null &&
      raw.proprietary_usd_per_m === null;
    if (!allPositive && !allNull) return null;
    const isComplete =
      raw.eligible_count === bounds.expected &&
      raw.open_weight_count === bounds.openWeight &&
      raw.proprietary_count === bounds.proprietary;
    if (isComplete !== allPositive) return null;
    const isPriced = allPositive;
    return {
      cut_id: raw.cut_id,
      as_of_utc: raw.as_of_utc,
      commit_sha: raw.commit_sha,
      commit_utc: raw.commit_utc,
      lag_seconds: raw.lag_seconds,
      provenance_url: typeof raw.provenance_url === "string" ? raw.provenance_url : null,
      eligible_count: raw.eligible_count,
      open_weight_count: raw.open_weight_count,
      proprietary_count: raw.proprietary_count,
      overall_usd_per_m: raw.overall_usd_per_m,
      open_weight_usd_per_m: raw.open_weight_usd_per_m,
      proprietary_usd_per_m: raw.proprietary_usd_per_m,
      _date: parsedDate,
      _priced: isPriced,
    };
  }

  function validateSeriesSection(raw, allowedStatuses, isRetro) {
    if (!isPlainObject(raw)) return null;
    if (typeof raw.status !== "string" || !allowedStatuses.has(raw.status)) return null;
    const bounds = isRetro ? RETRO_BOUNDS : FULL_BOUNDS;
    if (
      raw.expected_count !== bounds.expected ||
      raw.open_weight_expected !== bounds.openWeight ||
      raw.proprietary_expected !== bounds.proprietary
    ) {
      return null;
    }
    if (isRetro) {
      if (raw.represents_full_basket !== false) return null;
      if (typeof raw.disclosure_ko !== "string" || raw.disclosure_ko.trim().length === 0) {
        return null;
      }
    }
    if (!Array.isArray(raw.points)) return null;

    const seen = new Set();
    const points = [];
    for (const item of raw.points) {
      const point = validatePricePoint(item, bounds);
      if (!point || seen.has(point.cut_id)) return null;
      seen.add(point.cut_id);
      points.push(point);
    }
    points.sort((a, b) => a._date.dayIndex - b._date.dayIndex);

    const pricedCount = points.filter((p) => p._priced).length;
    let effectiveStatus = raw.status;
    if (isRetro) {
      effectiveStatus = raw.status === "ok" && pricedCount >= 5 ? "ok" : "insufficient_data";
    } else if (raw.status === "ok" && pricedCount < 5) {
      effectiveStatus = pricedCount >= 2 ? "limited_data" : "insufficient_data";
    } else if (raw.status === "limited_data" && pricedCount < 2) {
      effectiveStatus = "insufficient_data";
    }

    return {
      status: effectiveStatus,
      rawStatus: raw.status,
      expected_count: raw.expected_count,
      open_weight_expected: isNonNegInt(raw.open_weight_expected) ? raw.open_weight_expected : null,
      proprietary_expected: isNonNegInt(raw.proprietary_expected) ? raw.proprietary_expected : null,
      cadence: typeof raw.cadence === "string" ? raw.cadence : (isRetro ? "monthly_utc" : "daily_utc"),
      is_flat: raw.is_flat === true,
      disclosure_ko: typeof raw.disclosure_ko === "string" ? raw.disclosure_ko : "",
      points,
      pricedCount,
    };
  }

  function validateCoverage(raw) {
    if (!isPlainObject(raw)) return null;
    if (raw.expected_count !== FULL_BOUNDS.expected) return null;
    if (!Array.isArray(raw.points)) return null;

    const seen = new Set();
    const points = [];
    for (const item of raw.points) {
      if (!isPlainObject(item)) return null;
      const parsedDate = parseCutDate(item.cut_id);
      if (!parsedDate || seen.has(item.cut_id)) return null;
      if (!isIsoUtc(item.as_of_utc) || !isIsoUtc(item.commit_utc)) return null;
      if (typeof item.commit_sha !== "string" || !SHA_RE.test(item.commit_sha)) return null;
      if (!isNonNegNum(item.lag_seconds)) return null;
      if (
        !isNonNegInt(item.path_present_count) ||
        !isNonNegInt(item.eligible_priced_count) ||
        !isNonNegInt(item.ineligible_or_unsupported_count) ||
        !isNonNegInt(item.missing_count)
      ) {
        return null;
      }
      if (item.eligible_priced_count + item.ineligible_or_unsupported_count !== item.path_present_count) {
        return null;
      }
      if (item.missing_count + item.path_present_count !== raw.expected_count) {
        return null;
      }
      seen.add(item.cut_id);
      points.push({
        cut_id: item.cut_id,
        as_of_utc: item.as_of_utc,
        commit_sha: item.commit_sha,
        commit_utc: item.commit_utc,
        lag_seconds: item.lag_seconds,
        provenance_url: typeof item.provenance_url === "string" ? item.provenance_url : null,
        path_present_count: item.path_present_count,
        eligible_priced_count: item.eligible_priced_count,
        ineligible_or_unsupported_count: item.ineligible_or_unsupported_count,
        missing_count: item.missing_count,
        _date: parsedDate,
      });
    }
    points.sort((a, b) => a._date.dayIndex - b._date.dayIndex);
    return { expected_count: raw.expected_count, points };
  }

  function validateOverlap(raw) {
    if (raw === null || raw === undefined) return { present: false, value: null };
    if (!isPlainObject(raw)) return null;
    if (raw.spliced !== false) return null;
    if (
      raw.compared_against !== undefined &&
      raw.compared_against !== "frozen_v1_index_json"
    ) {
      return null;
    }
    if (!parseCutDate(raw.cut_id)) return null;
    if (!isNonNegNum(raw.v1_overall_usd_per_m)) return null;
    if (typeof raw.exact_match !== "boolean") return null;

    const archiveIsNull = raw.archive_overall_usd_per_m === null;
    const diffIsNull = raw.abs_diff_usd_per_m === null;
    if (archiveIsNull || diffIsNull) {
      if (!archiveIsNull || !diffIsNull) return null;
      if (raw.exact_match !== false) return null;
      return {
        present: true,
        value: {
          cut_id: raw.cut_id,
          v1_overall_usd_per_m: raw.v1_overall_usd_per_m,
          archive_overall_usd_per_m: null,
          abs_diff_usd_per_m: null,
          exact_match: false,
          available: false,
        },
      };
    }

    if (
      !isNonNegNum(raw.archive_overall_usd_per_m) ||
      !isNonNegNum(raw.abs_diff_usd_per_m)
    ) {
      return null;
    }
    return {
      present: true,
      value: {
        cut_id: raw.cut_id,
        v1_overall_usd_per_m: raw.v1_overall_usd_per_m,
        archive_overall_usd_per_m: raw.archive_overall_usd_per_m,
        abs_diff_usd_per_m: raw.abs_diff_usd_per_m,
        exact_match: raw.exact_match,
        available: true,
      },
    };
  }

  function validateScenario(raw) {
    if (!isPlainObject(raw)) return null;
    if (
      raw.context_tokens !== EXPECTED_SCENARIO.context_tokens ||
      raw.input_tokens !== EXPECTED_SCENARIO.input_tokens ||
      raw.output_tokens !== EXPECTED_SCENARIO.output_tokens ||
      raw.input_output_ratio !== EXPECTED_SCENARIO.input_output_ratio ||
      raw.region !== EXPECTED_SCENARIO.region ||
      raw.service_tier !== EXPECTED_SCENARIO.service_tier ||
      raw.unit !== EXPECTED_SCENARIO.unit
    ) {
      return null;
    }
    return {
      context_tokens: raw.context_tokens,
      input_tokens: raw.input_tokens,
      output_tokens: raw.output_tokens,
      input_output_ratio: raw.input_output_ratio,
      region: raw.region,
      service_tier: raw.service_tier,
      unit: raw.unit,
    };
  }

  function validatePayload(data) {
    if (!isPlainObject(data)) return null;
    if (data.schema_version !== "history.v1") return null;
    if (data.release_mode !== EXPECTED_RELEASE_MODE) return null;
    if (!isPlainObject(data.source) || data.source.spliced_with_live_v1 !== false) return null;
    const scenario = validateScenario(data.scenario);
    if (!scenario) return null;

    const full = validateSeriesSection(data.full_basket_archive, FULL_STATUSES, false);
    if (!full) return null;

    const coverage = validateCoverage(data.basket_coverage_timeline);
    if (!coverage) return null;

    let retro = null;
    if (data.retrospective_6_cohort !== undefined && data.retrospective_6_cohort !== null) {
      retro = validateSeriesSection(data.retrospective_6_cohort, RETRO_STATUSES, true);
      if (!retro) return null;
    }

    const overlap = validateOverlap(data.overlap_reference);
    if (!overlap) return null;

    return {
      release_mode: data.release_mode,
      source: {
        name: typeof data.source.name === "string" ? data.source.name : "models.dev",
        license: typeof data.source.license === "string" ? data.source.license : "MIT",
        provenance_note_ko: typeof data.source.provenance_note_ko === "string" && data.source.provenance_note_ko
          ? data.source.provenance_note_ko
          : "Git 카탈로그 스냅샷 커밋 기준 관측치이며, 공급사 실제 과금 발효일이나 실시간 API 가용성과 다를 수 있습니다.",
      },
      scenario,
      full,
      coverage,
      retro,
      overlap: overlap.value,
    };
  }

  function isContiguousCut(cadence, prevDate, nextDate) {
    if (cadence === "monthly_utc") {
      const prevMonth = prevDate.year * 12 + prevDate.month;
      const nextMonth = nextDate.year * 12 + nextDate.month;
      return nextMonth - prevMonth === 1;
    }
    return nextDate.dayIndex - prevDate.dayIndex === 1;
  }

  function buildLineChartSvg(section, options) {
    const width = 720;
    const height = 250;
    const pad = { top: 20, right: 20, bottom: 42, left: 62 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const selected = options.selectedSeries || "overlay";
    const activeSeries = selected === "overlay"
      ? SERIES_META
      : SERIES_META.filter((s) => s.cls === selected);

    const points = section.points;
    let maxVal = 0;
    for (const pt of points) {
      for (const s of activeSeries) {
        const v = pt[s.key];
        if (isNonNegNum(v) && v > maxVal) maxVal = v;
      }
    }
    const yMax = niceCeiling(maxVal);

    const minDay = points[0]._date.dayIndex;
    const maxDay = points[points.length - 1]._date.dayIndex;
    const daySpan = maxDay - minDay;
    const xOf = (dayIndex) => {
      if (daySpan <= 0) return pad.left + plotW / 2;
      return pad.left + ((dayIndex - minDay) / daySpan) * plotW;
    };
    const yOf = (val) => pad.top + plotH - (val / yMax) * plotH;

    const svg = svgEl("svg", {
      class: "hist-svg",
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      "aria-labelledby": `${options.idPrefix}-title ${options.idPrefix}-desc`,
    });
    svg.append(
      svgEl("title", { id: `${options.idPrefix}-title` }, options.title),
      svgEl("desc", { id: `${options.idPrefix}-desc` }, options.desc)
    );

    const tickCount = 4;
    for (let i = 0; i <= tickCount; i += 1) {
      const value = (yMax * i) / tickCount;
      const y = yOf(value);
      svg.append(
        svgEl("line", {
          class: i === 0 ? "hist-axis-zero" : "hist-grid",
          x1: pad.left,
          x2: width - pad.right,
          y1: y.toFixed(2),
          y2: y.toFixed(2),
        }),
        svgEl(
          "text",
          {
            class: "hist-axis-text",
            x: pad.left - 8,
            y: (y + 4).toFixed(2),
            "text-anchor": "end",
          },
          formatAxisUsd(value)
        )
      );
    }

    svg.append(
      svgEl(
        "text",
        {
          class: "hist-axis-unit",
          x: pad.left,
          y: 12,
          "text-anchor": "start",
        },
        "USD / 100만 토큰 (0 기준)"
      )
    );

    const maxLabels = 7;
    const step = points.length > maxLabels ? Math.ceil(points.length / maxLabels) : 1;
    points.forEach((pt, idx) => {
      if (idx !== 0 && idx !== points.length - 1 && idx % step !== 0) return;
      const x = xOf(pt._date.dayIndex);
      svg.append(
        svgEl("line", {
          class: "hist-tick",
          x1: x.toFixed(2),
          x2: x.toFixed(2),
          y1: pad.top + plotH,
          y2: pad.top + plotH + 5,
        }),
        svgEl(
          "text",
          {
            class: "hist-axis-text",
            x: x.toFixed(2),
            y: pad.top + plotH + 20,
            "text-anchor": idx === 0 && points.length > 1 ? "start" : idx === points.length - 1 && points.length > 1 ? "end" : "middle",
          },
          pt.cut_id.slice(5)
        )
      );
    });

    svg.append(
      svgEl(
        "text",
        {
          class: "hist-axis-caption",
          x: (pad.left + width - pad.right) / 2,
          y: height - 4,
          "text-anchor": "middle",
        },
        "기준일 (UTC · 실제 Git 커밋 시각과 별도)"
      )
    );

    for (const s of activeSeries) {
      const segments = [];
      let prevValid = null;
      for (const pt of points) {
        const val = pt[s.key];
        if (!isNonNegNum(val)) {
          prevValid = null;
          continue;
        }
        const x = xOf(pt._date.dayIndex);
        const y = yOf(val);
        const cmd = prevValid && isContiguousCut(section.cadence, prevValid._date, pt._date) ? "L" : "M";
        segments.push(`${cmd}${x.toFixed(2)} ${y.toFixed(2)}`);
        prevValid = pt;
      }
      if (segments.length > 0) {
        svg.append(
          svgEl("path", {
            class: `hist-line ${s.cls}`,
            d: segments.join(" "),
            "data-series": s.cls,
          })
        );
      }

      for (const pt of points) {
        const val = pt[s.key];
        if (!isNonNegNum(val)) continue;
        const x = xOf(pt._date.dayIndex);
        const y = yOf(val);
        const circle = svgEl("circle", {
          class: `hist-point ${s.cls}`,
          cx: x.toFixed(2),
          cy: y.toFixed(2),
          r: "4",
          "data-cut": pt.cut_id,
          "data-series": s.cls,
        });
        circle.append(
          svgEl(
            "title",
            null,
            `${pt.cut_id} (커밋 ${formatUtcShort(pt.commit_utc)}) · ${s.label}: ${formatUsd(val)} / 100만 토큰 (${pt.eligible_count}/${section.expected_count})`
          )
        );
        svg.append(circle);
      }
    }

    return svg;
  }

  function buildSeriesLegend(selectedSeries) {
    const active = selectedSeries === "overlay"
      ? SERIES_META
      : SERIES_META.filter((s) => s.cls === selectedSeries);
    const ul = el("ul", { className: "hist-legend", attrs: { "aria-label": "차트 범례" } });
    for (const s of active) {
      ul.append(el("li", { className: s.cls, text: s.label }));
    }
    return ul;
  }

  function buildPriceTable(section, captionText) {
    const table = el("table", { className: "hist-table" });
    table.append(el("caption", { className: "hist-sr-only", text: captionText }));
    const thead = el("thead");
    const hr = el("tr");
    for (const col of ["기준일 (UTC)", "커밋 시각 (UTC)", "대상 경로", "전체 (USD/1M)", "오픈 웨이트", "독점 모델", "커밋 출처"]) {
      hr.append(el("th", { attrs: { scope: "col" }, text: col }));
    }
    thead.append(hr);
    table.append(thead);

    const tbody = el("tbody");
    for (const pt of section.points) {
      const tr = el("tr", { dataset: { cut: pt.cut_id, priced: pt._priced ? "true" : "false" } });
      tr.append(el("td", { className: "hist-num", text: pt.cut_id }));

      const commitTd = el("td", { className: "hist-num" });
      commitTd.append(el("span", { text: formatUtcShort(pt.commit_utc) }));
      if (pt.lag_seconds > LAG_THRESHOLD_SECONDS) {
        commitTd.append(
          el("span", {
            className: "hist-lag-badge",
            dataset: { lag: "true" },
            text: formatLagBadgeText(pt),
          })
        );
      }
      tr.append(commitTd);

      tr.append(el("td", { className: "hist-num", text: `${pt.eligible_count}/${section.expected_count}` }));
      tr.append(el("td", { className: "hist-num", text: pt._priced ? formatUsd(pt.overall_usd_per_m) : "미충족" }));
      tr.append(el("td", { className: "hist-num", text: pt._priced ? formatUsd(pt.open_weight_usd_per_m) : "미충족" }));
      tr.append(el("td", { className: "hist-num", text: pt._priced ? formatUsd(pt.proprietary_usd_per_m) : "미충족" }));
      tr.append(renderProvenanceCell(pt));
      tbody.append(tr);
    }
    table.append(tbody);
    return el("div", { className: "hist-table-wrap" }, table);
  }

  function buildCoverageSvg(coverage) {
    const width = 720;
    const height = 240;
    const pad = { top: 22, right: 20, bottom: 42, left: 54 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const points = coverage.points;
    const expected = coverage.expected_count;
    const minDay = points[0]._date.dayIndex;
    const maxDay = points[points.length - 1]._date.dayIndex;
    const daySpan = maxDay - minDay;

    const xOf = (dayIndex) => {
      if (daySpan <= 0) return pad.left + plotW / 2;
      return pad.left + 8 + ((dayIndex - minDay) / daySpan) * Math.max(plotW - 16, 1);
    };
    const yOf = (count) => pad.top + plotH - (count / expected) * plotH;

    const svg = svgEl("svg", {
      class: "hist-svg",
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      "aria-labelledby": "hist-cov-title hist-cov-desc",
    });
    svg.append(
      svgEl("title", { id: "hist-cov-title" }, `바스켓 ${expected}개 경로 커버리지 추이`),
      svgEl(
        "desc",
        { id: "hist-cov-desc" },
        `기준일별 유효 가격 충족 경로 수와 경로 존재·미충족 수(분모 ${expected}개)를 표시합니다.`
      )
    );

    const ticks = [0, Math.round(expected / 3), Math.round((expected * 2) / 3), expected];
    for (const val of ticks) {
      const y = yOf(val);
      svg.append(
        svgEl("line", {
          class: val === 0 ? "hist-axis-zero" : val === expected ? "hist-cov-target" : "hist-grid",
          x1: pad.left,
          x2: width - pad.right,
          y1: y.toFixed(2),
          y2: y.toFixed(2),
        }),
        svgEl(
          "text",
          {
            class: "hist-axis-text",
            x: pad.left - 8,
            y: (y + 4).toFixed(2),
            "text-anchor": "end",
          },
          `${val}/${expected}`
        )
      );
    }

    svg.append(
      svgEl(
        "text",
        { class: "hist-axis-unit", x: pad.left, y: 12, "text-anchor": "start" },
        `경로 수 (목표 ${expected}/${expected})`
      )
    );

    const xs = points.map((pt) => xOf(pt._date.dayIndex));
    for (let i = 0; i < points.length; i += 1) {
      const pt = points[i];
      const cx = xs[i];
      const leftGap = i > 0 ? cx - xs[i - 1] : 20;
      const rightGap = i < points.length - 1 ? xs[i + 1] - cx : 20;
      const barW = Math.max(2.2, Math.min(14, Math.min(leftGap, rightGap) * 0.72));
      const x = cx - barW / 2;

      const eligibleY = yOf(pt.eligible_priced_count);
      const eligibleH = Math.max(0, yOf(0) - eligibleY);
      if (eligibleH > 0) {
        const rect = svgEl("rect", {
          class: "hist-bar-eligible",
          x: x.toFixed(2),
          y: eligibleY.toFixed(2),
          width: barW.toFixed(2),
          height: eligibleH.toFixed(2),
          "data-cut": pt.cut_id,
        });
        rect.append(
          svgEl(
            "title",
            null,
            `${pt.cut_id}: 유효 ${pt.eligible_priced_count}/${expected}, 존재·미충족 ${pt.ineligible_or_unsupported_count}, 미등재 ${pt.missing_count}`
          )
        );
        svg.append(rect);
      }

      const presentY = yOf(pt.path_present_count);
      const ineligH = Math.max(0, eligibleY - presentY);
      if (ineligH > 0) {
        const rect = svgEl("rect", {
          class: "hist-bar-ineligible",
          x: x.toFixed(2),
          y: presentY.toFixed(2),
          width: barW.toFixed(2),
          height: ineligH.toFixed(2),
          "data-cut": pt.cut_id,
        });
        rect.append(
          svgEl(
            "title",
            null,
            `${pt.cut_id}: 경로 존재·미충족 ${pt.ineligible_or_unsupported_count}/${expected}`
          )
        );
        svg.append(rect);
      }

      if (pt.lag_seconds > LAG_THRESHOLD_SECONDS) {
        const marker = svgEl("circle", {
          class: "hist-lag-marker",
          cx: cx.toFixed(2),
          cy: Math.max(pad.top + 4, presentY - 6).toFixed(2),
          r: "3.5",
          "data-lag-cut": pt.cut_id,
        });
        marker.append(svgEl("title", null, formatLagBadgeText(pt)));
        svg.append(marker);
      }
    }

    const labelIndices = new Set([0, points.length - 1]);
    const approxStep = Math.max(1, Math.floor(points.length / 5));
    for (let i = approxStep; i < points.length - 1; i += approxStep) {
      if (xs[points.length - 1] - xs[i] > 42 && xs[i] - xs[0] > 42) {
        labelIndices.add(i);
      }
    }
    Array.from(labelIndices)
      .sort((a, b) => a - b)
      .forEach((idx) => {
        const pt = points[idx];
        const x = xs[idx];
        svg.append(
          svgEl("line", {
            class: "hist-tick",
            x1: x.toFixed(2),
            x2: x.toFixed(2),
            y1: pad.top + plotH,
            y2: pad.top + plotH + 5,
          }),
          svgEl(
            "text",
            {
              class: "hist-axis-text",
              x: x.toFixed(2),
              y: pad.top + plotH + 20,
              "text-anchor": idx === 0 ? "start" : idx === points.length - 1 ? "end" : "middle",
            },
            pt.cut_id.slice(5)
          )
        );
      });

    svg.append(
      svgEl(
        "text",
        {
          class: "hist-axis-caption",
          x: (pad.left + width - pad.right) / 2,
          y: height - 4,
          "text-anchor": "middle",
        },
        "기준일 (UTC · 유효+미충족=존재, 존재+미등재=30)"
      )
    );

    return svg;
  }

  function buildCoverageTable(coverage) {
    const table = el("table", { className: "hist-table" });
    table.append(el("caption", { className: "hist-sr-only", text: "바스켓 커버리지 시점별 상세 표" }));
    const thead = el("thead");
    const hr = el("tr");
    for (const col of ["기준일 (UTC)", "커밋 시각 (UTC)", "유효 가격", "존재·미충족", "미등재", "지연", "커밋 출처"]) {
      hr.append(el("th", { attrs: { scope: "col" }, text: col }));
    }
    thead.append(hr);
    table.append(thead);

    const tbody = el("tbody");
    for (const pt of coverage.points) {
      const tr = el("tr", { dataset: { cut: pt.cut_id } });
      tr.append(
        el("td", { className: "hist-num", text: pt.cut_id }),
        el("td", { className: "hist-num", text: formatUtcShort(pt.commit_utc) }),
        el("td", { className: "hist-num", text: `${pt.eligible_priced_count}/${coverage.expected_count}` }),
        el("td", { className: "hist-num", text: String(pt.ineligible_or_unsupported_count) }),
        el("td", { className: "hist-num", text: String(pt.missing_count) })
      );

      const lagTd = el("td", { className: "hist-num" });
      if (pt.lag_seconds > LAG_THRESHOLD_SECONDS) {
        lagTd.append(
          el("span", {
            className: "hist-lag-badge",
            dataset: { lag: "true" },
            text: formatLagBadgeText(pt),
          })
        );
      } else {
        lagTd.textContent = formatLagDays(pt.lag_seconds);
      }
      tr.append(lagTd);
      tr.append(renderProvenanceCell(pt));
      tbody.append(tr);
    }
    table.append(tbody);
    return el("div", { className: "hist-table-wrap" }, table);
  }

  function buildLagCallout(points) {
    const lagged = points.filter((p) => p.lag_seconds > LAG_THRESHOLD_SECONDS);
    if (lagged.length === 0) return null;
    const box = el("div", { className: "hist-lag-callout", dataset: { lagWarning: "true" } });
    box.append(el("strong", { text: "스냅샷 커밋 지연 안내 (24시간 초과): " }));
    const list = el("ul", { className: "hist-lag-list" });
    for (const pt of lagged) {
      list.append(el("li", { className: "hist-lag-badge", dataset: { lag: "true" }, text: formatLagBadgeText(pt) }));
    }
    box.append(list);
    return box;
  }

  function renderFullPanel(data) {
    const full = data.full;
    const panel = el("div", {
      id: "hist-panel-full",
      className: "hist-tabpanel",
      dataset: { status: full.status },
      attrs: { role: "tabpanel", "aria-labelledby": "hist-tab-full" },
    });

    let statusText;
    if (full.status === "ok") {
      statusText = `전체 ${full.expected_count}개 경로 일별 카탈로그 스냅샷 (${full.pricedCount}개 유효 기준일 · USD/1M 토큰 기준)`;
    } else if (full.status === "limited_data") {
      statusText = `제한된 표본 (${full.pricedCount}개 유효 기준일 · 5개 미만): 참고용으로만 표시하며 추세 판단을 보류합니다.`;
    } else {
      statusText = `표본 부족 (${full.pricedCount}개 유효 기준일 · 2개 미만): 전체 ${full.expected_count}개 경로 시계열 차트를 표시할 수 없습니다.`;
    }

    const head = el("div", { className: "hist-subhead" });
    head.append(
      el("p", {
        className: "hist-status",
        dataset: { status: full.status },
        attrs: { role: "status" },
        text: statusText,
      })
    );

    if (data.overlap) {
      const ov = data.overlap;
      let overlapText;
      if (ov.available) {
        const matchLabel = ov.exact_match ? "정확히 일치" : "차이 존재";
        overlapText = `${ov.cut_id} 실시간 지수(v1) 대비 참고 비교: v1 ${formatUsdExact(ov.v1_overall_usd_per_m)} vs 스냅샷 ${formatUsdExact(ov.archive_overall_usd_per_m)} (절대 차이 ${formatUsdExact(ov.abs_diff_usd_per_m)} · ${matchLabel}) · 별도 계열 유지(병합 안 함)`;
      } else {
        overlapText = `${ov.cut_id} 실시간 지수(v1) 대비 참고 비교: v1 ${formatUsdExact(ov.v1_overall_usd_per_m)} · 스냅샷 비교 불가 (전체 ${full.expected_count}개 경로 미완성) · 별도 계열 유지(병합 안 함)`;
      }
      panel.append(
        el("p", {
          className: "hist-overlap",
          dataset: { overlapCut: ov.cut_id },
          text: overlapText,
        })
      );
    }

    const chartBox = el("div", { className: "hist-chart-box" });
    if ((full.status === "ok" || full.status === "limited_data") && full.points.length > 0) {
      let selectedSeries = "overlay";
      const select = el("select", {
        id: "hist-full-series",
        className: "hist-select",
        attrs: { "aria-label": "이력 차트 계열 선택" },
      });
      for (const [val, label] of [
        ["overlay", "세 계열 함께"],
        ["total", "전체"],
        ["open_weight", "오픈 웨이트"],
        ["proprietary", "독점 모델"],
      ]) {
        const opt = el("option", { value: val, text: label });
        if (val === "overlay") opt.selected = true;
        select.append(opt);
      }
      select.value = "overlay";
      head.append(el("label", { className: "hist-control", text: "계열 " }, select));

      const draw = () => {
        const svg = buildLineChartSvg(full, {
          idPrefix: "hist-full-svg",
          selectedSeries,
          title: `전체 ${full.expected_count}개 경로 카탈로그 스냅샷 가격 추이`,
          desc: `USD/100만 토큰 기준(0 기준 축)으로 기준일별 전체, 오픈 웨이트, 독점 모델 가격을 표시합니다.`,
        });
        chartBox.replaceChildren(svg, buildSeriesLegend(selectedSeries));
      };
      select.addEventListener("change", () => {
        selectedSeries = select.value || "overlay";
        draw();
      });
      draw();
    } else {
      chartBox.hidden = true;
    }

    panel.append(head, chartBox);
    const lagCallout = buildLagCallout(full.points);
    if (lagCallout) panel.append(lagCallout);
    if (full.points.length > 0) {
      panel.append(buildPriceTable(full, `전체 ${full.expected_count}개 경로 카탈로그 스냅샷 상세 표`));
    }
    return panel;
  }

  function renderCoveragePanel(data) {
    const cov = data.coverage;
    const panel = el("div", {
      id: "hist-panel-coverage",
      className: "hist-tabpanel",
      hidden: true,
      attrs: { role: "tabpanel", "aria-labelledby": "hist-tab-coverage" },
    });

    panel.append(
      el("p", {
        className: "hist-desc",
        text: `고정 ${cov.expected_count}개 바스켓 중 각 기준일 Git 스냅샷에 유효 가격이 충족된 경로 수입니다. 11월 말 이전에는 경로가 순차 등재되어 전체 ${cov.expected_count}/${cov.expected_count} 이력이 11월 말부터 시작됩니다.`,
      })
    );

    if (cov.points.length > 0) {
      const legend = el("ul", { className: "hist-legend hist-cov-legend", attrs: { "aria-label": "커버리지 범례" } },
        el("li", { className: "cov-eligible", text: "유효 가격 (충족)" }),
        el("li", { className: "cov-ineligible", text: "경로 존재·미충족/제외" }),
        el("li", { className: "cov-lag", text: "커밋 지연 > 24시간" })
      );
      panel.append(el("div", { className: "hist-chart-box" }, buildCoverageSvg(cov), legend));
      const lagCallout = buildLagCallout(cov.points);
      if (lagCallout) panel.append(lagCallout);
      panel.append(buildCoverageTable(cov));
    } else {
      panel.append(el("p", { className: "hist-status", dataset: { status: "insufficient_data" }, text: "표시할 커버리지 시점이 없습니다." }));
    }

    return panel;
  }

  function renderRetroSection(data) {
    const retro = data.retro;
    const details = el("details", {
      id: "hist-retro-details",
      className: "hist-retro-details",
      dataset: { status: retro && retro.status === "ok" ? "ok" : "unavailable" },
    });
    details.append(
      el("summary", {
        className: "hist-retro-summary",
        text: "사후 6개 경로 교집합 보기 (참고용 · 생존편향 · 전체 30개 비대표)",
      })
    );

    const body = el("div", { className: "hist-retro-body" });
    body.append(
      el("div", { className: "hist-survivorship-banner", attrs: { role: "note" } },
        el("strong", { text: "사후 교집합 6개 경로 · 생존편향 · 전체 30개 지수 비대표 · 추세 연장 금지" }),
        el("p", {
          text: retro && retro.disclosure_ko
            ? retro.disclosure_ko
            : "전체 표본 시점에 연속 존재한 소수 경로의 사후 교집합이며 전체 30개 바스켓이나 시장 추세를 대표하지 않습니다.",
        })
      )
    );

    if (!retro || retro.status !== "ok" || retro.points.length === 0) {
      body.append(
        el("p", {
          className: "hist-status",
          dataset: { status: "insufficient_data" },
          text: "사후 6개 경로 코호트는 제공되지 않았거나 최소 기준(5개 유효 시점) 미달로 차트를 표시하지 않습니다.",
        })
      );
      details.append(body);
      return details;
    }

    if (retro.is_flat) {
      body.append(
        el("p", {
          className: "hist-flat-note",
          text: "관측 구간 내 6개 고정 경로 가격이 동일하게 유지되었습니다 (변동 없음 · 0 기준 축 그대로 표시).",
        })
      );
    }

    const svg = buildLineChartSvg(retro, {
      idPrefix: "hist-retro-svg",
      selectedSeries: "overlay",
      title: "사후 6개 경로 교집합 가격 추이 (생존편향 참고용)",
      desc: "전체 30개 지수와 분리된 사후 6개 경로 교집합의 월별 카탈로그 스냅샷 가격을 0 기준 축으로 표시합니다.",
    });
    body.append(el("div", { className: "hist-chart-box" }, svg, buildSeriesLegend("overlay")));

    const lagCallout = buildLagCallout(retro.points);
    if (lagCallout) body.append(lagCallout);
    body.append(buildPriceTable(retro, "사후 6개 경로 교집합 상세 표"));

    details.append(body);
    return details;
  }

  function renderFallback(root, message) {
    root.dataset.state = "error";
    const box = el("div", { className: "hist-panel hist-fallback", attrs: { role: "status" } },
      el("h2", { className: "hist-title", text: "카탈로그 스냅샷 이력 (참고용 · 실시간 지수와 분리)" }),
      el("p", { className: "hist-status", dataset: { status: "error" }, text: message })
    );
    root.replaceChildren(box);
  }

  function renderDashboard(root, data) {
    root.dataset.state = "ready";
    const container = el("div", { className: "hist-panel" });

    const header = el("div", { className: "hist-header" },
      el("div", { className: "hist-badges" },
        el("span", { className: "hist-badge hist-badge-mode", text: `공개 프리뷰 (${data.release_mode})` }),
        el("span", { className: "hist-badge hist-badge-sep", text: "실시간 수집 시계열과 병합하지 않음" })
      ),
      el("h2", { id: "hist-section-title", className: "hist-title", text: "카탈로그 스냅샷 이력 (참고용 · 실시간 지수와 분리)" }),
      el("p", { className: "hist-note", text: data.source.provenance_note_ko }),
      el("p", {
        className: "hist-meta-line",
        text: `출처: ${data.source.name} (${data.source.license}) · 단위: ${data.scenario.unit} (기준일=100 미사용) · 시나리오: ${data.scenario.context_tokens.toLocaleString("en-US")} 토큰 (${data.scenario.input_output_ratio})`,
      })
    );

    const tabFull = el("button", {
      id: "hist-tab-full",
      type: "button",
      className: "hist-tab",
      text: `전체 ${data.full.expected_count}개 경로 이력`,
      tabIndex: 0,
      attrs: { role: "tab", "aria-selected": "true", "aria-controls": "hist-panel-full" },
    });
    const tabCov = el("button", {
      id: "hist-tab-coverage",
      type: "button",
      className: "hist-tab",
      text: "바스켓 커버리지 추이",
      tabIndex: -1,
      attrs: { role: "tab", "aria-selected": "false", "aria-controls": "hist-panel-coverage" },
    });
    const tablist = el("div", {
      className: "hist-tablist",
      attrs: { role: "tablist", "aria-label": "카탈로그 스냅샷 이력 보기 전환" },
    }, tabFull, tabCov);

    const panelFull = renderFullPanel(data);
    const panelCov = renderCoveragePanel(data);
    const tabs = [
      { btn: tabFull, panel: panelFull },
      { btn: tabCov, panel: panelCov },
    ];

    function activateTab(index, moveFocus) {
      tabs.forEach((entry, i) => {
        const active = i === index;
        entry.btn.setAttribute("aria-selected", active ? "true" : "false");
        entry.btn.tabIndex = active ? 0 : -1;
        entry.panel.hidden = !active;
      });
      if (moveFocus && typeof tabs[index].btn.focus === "function") {
        tabs[index].btn.focus();
      }
    }

    tabs.forEach((entry, i) => {
      entry.btn.addEventListener("click", () => activateTab(i, false));
      entry.btn.addEventListener("keydown", (event) => {
        if (!event) return;
        const key = event.key;
        if (key === "ArrowRight" || key === "ArrowDown") {
          if (typeof event.preventDefault === "function") event.preventDefault();
          activateTab((i + 1) % tabs.length, true);
        } else if (key === "ArrowLeft" || key === "ArrowUp") {
          if (typeof event.preventDefault === "function") event.preventDefault();
          activateTab((i - 1 + tabs.length) % tabs.length, true);
        } else if (key === "Home") {
          if (typeof event.preventDefault === "function") event.preventDefault();
          activateTab(0, true);
        } else if (key === "End") {
          if (typeof event.preventDefault === "function") event.preventDefault();
          activateTab(tabs.length - 1, true);
        }
      });
    });

    const retroSection = renderRetroSection(data);
    container.append(header, tablist, panelFull, panelCov, retroSection);
    root.replaceChildren(container);
  }

  async function init() {
    const root = typeof document !== "undefined" ? document.getElementById("history-root") : null;
    if (!root) return;
    try {
      const response = await fetch(HISTORY_URL);
      if (!response || !response.ok) {
        renderFallback(root, "카탈로그 스냅샷 이력 파일(history.v1.json)을 불러올 수 없습니다. 상단 실시간 지수는 정상 표시됩니다.");
        return;
      }
      const raw = await response.json();
      const validated = validatePayload(raw);
      if (!validated) {
        renderFallback(root, "카탈로그 스냅샷 이력 형식이 올바르지 않아 표시를 중단했습니다. 상단 실시간 지수는 정상 표시됩니다.");
        return;
      }
      renderDashboard(root, validated);
    } catch (_err) {
      renderFallback(root, "카탈로그 스냅샷 이력을 불러오는 중 오류가 발생했습니다. 상단 실시간 지수는 정상 표시됩니다.");
    }
  }

  return init();
})();
