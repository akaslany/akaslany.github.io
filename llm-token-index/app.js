"use strict";

const groups = ["total", "open_weight", "proprietary"];
const names = {total: "전체", open_weight: "오픈 웨이트", proprietary: "독점 모델"};
const dayMs = 86_400_000;
const number = new Intl.NumberFormat("ko-KR", {maximumFractionDigits: 6});
const axisNumber = new Intl.NumberFormat("ko-KR", {notation: "compact", maximumFractionDigits: 6});
const el = (id) => document.getElementById(id);
const set = (id, text) => { el(id).textContent = text; };
let payload;
let chartWidth = 0;

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function svg(tag, attributes, text) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  if (text !== undefined) element.textContent = text;
  return element;
}

function dateMs(date) {
  return Date.parse(date + "T00:00:00Z");
}

function status(text, state) {
  set("freshness", text);
  el("freshness").dataset.state = state;
}

function updateFreshness() {
  if (!payload) return;
  if (!payload.last_verified_at) {
    status("검증된 관측 없음", "empty");
  } else if (Date.now() - Date.parse(payload.last_verified_at) >= 2 * dayMs) {
    status("갱신 지연 · 마지막 검증 관측에서 48시간 경과", "stale");
  } else {
    status("마지막 검증 관측 48시간 이내", "recent");
  }
}

function link(label, value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
    const anchor = node("a", label);
    anchor.href = url.href;
    return anchor;
  } catch {
    return null;
  }
}

function showBasket() {
  set("disclosure-title", `바스켓 구성과 근거 · ${number.format(payload.basket.length)}개 경로`);
  for (const group of groups.slice(1)) {
    const section = node("section", undefined, group);
    const list = node("ul");
    for (const member of payload.basket.filter((item) => item.group === group)) {
      const row = node("li");
      const links = node("div", undefined, "member-links");
      const sources = [link("가격 근거", member.evidence), link("모델 가중치 출처", member.weight_evidence)];
      links.append(...sources.filter(Boolean));
      row.append(node("strong", member.label), node("span", member.provider_label, "member-provider"), links);
      list.append(row);
    }
    section.append(node("h3", names[group]), list);
    el("members").append(section);
  }
  el("disclosure").hidden = false;
}

function scale() {
  return document.querySelector('input[name="scale"]:checked').value;
}

function showCards() {
  const latest = payload.series.at(-1);
  const key = scale();
  const unit = key === "index" ? "기준일 = 100" : "100만 토큰당 USD";
  for (const group of groups) {
    set("price-" + group, latest ? number.format(Number(latest[key][group])) : "—");
    const count = latest ? ` · ${number.format(payload.counts[group])}개 경로` : "";
    set("detail-" + group, unit + count);
  }
}

function chart() {
  const rows = payload?.series;
  const container = el("plot");
  if (!rows?.length || !container.clientWidth) return;

  const graph = el("chart");
  const key = scale();
  const selection = el("series").value;
  const selected = selection === "overlay" ? groups : [selection];
  const width = container.clientWidth;
  chartWidth = width;
  const height = width < 500 ? 230 : 300;
  const area = {left: width < 500 ? 58 : 75, right: width - 12, top: 14, bottom: height - 33};
  const values = rows.flatMap((row) => selected.map((group) => Number(row[key][group])));
  const min = values.reduce((a, b) => Math.min(a, b), Infinity);
  const max = values.reduce((a, b) => Math.max(a, b), -Infinity);
  const pad = Math.max((max - min) * .12, max * .025, .000001);
  const low = Math.max(0, min - pad);
  const high = max + pad;
  const from = dateMs(rows[0].date);
  const until = dateMs(rows.at(-1).date);
  const x = (time) => until === from ? (area.left + area.right) / 2 :
    area.left + (time - from) / (until - from) * (area.right - area.left);
  const y = (value) => area.bottom - (value - low) / (high - low) * (area.bottom - area.top);

  graph.setAttribute("viewBox", `0 0 ${width} ${height}`);
  graph.replaceChildren(
    svg("title", {id: "chart-title"}, `관측 추이 · ${key === "index" ? "기준일 = 100" : "100만 토큰당 USD"}`),
    svg("desc", {id: "chart-description"}, el("observation").textContent + " " + selected.map((group) => names[group]).join(", ")),
  );

  for (let i = 0; i < 5; i += 1) {
    const value = low + (high - low) * i / 4;
    const lineY = y(value);
    graph.append(
      svg("line", {x1: area.left, x2: area.right, y1: lineY, y2: lineY, class: "chart-grid"}),
      svg("text", {x: area.left - 6, y: lineY + 4, "text-anchor": "end", class: "chart-text"}, axisNumber.format(value)),
    );
  }

  const ticks = rows.length === 1 ? [rows[0]] : [rows[0], rows.at(-1)];
  if (rows.length > 2 && width >= 440) {
    const middle = rows[Math.floor(rows.length / 2)];
    if (Math.min(x(dateMs(middle.date)) - area.left, area.right - x(dateMs(middle.date))) > 95) {
      ticks.splice(1, 0, middle);
    }
  }
  for (const row of ticks) {
    const anchor = ticks.length === 1 ? "middle" : row === rows[0] ? "start" :
      row === rows.at(-1) ? "end" : "middle";
    graph.append(svg("text", {x: x(dateMs(row.date)), y: height - 10, "text-anchor": anchor,
      class: "chart-text"}, row.date));
  }

  const legend = el("legend");
  legend.replaceChildren();
  for (const [seriesIndex, group] of selected.entries()) {
    let previous;
    const markers = [];
    const track = rows.map((row) => {
      const time = dateMs(row.date);
      const value = row[key][group];
      const cx = x(time);
      const cy = y(Number(value));
      const move = time - previous !== dayMs;
      previous = time;
      const point = svg("circle", {cx, cy, r: selected.length > 1 ? 5.5 - seriesIndex * 1.3 : 4,
        class: "chart-point " + group});
      point.append(svg("title", {}, `${row.date} UTC · ${names[group]} · ${number.format(Number(value))}`));
      markers.push(point);
      return `${move ? "M" : "L"}${cx.toFixed(2)},${cy.toFixed(2)}`;
    });
    graph.append(svg("path", {d: track.join(" "), class: "chart-line " + group}), ...markers);
    legend.append(node("li", names[group], group));
  }
}

function present() {
  const {series: rows, methodology} = payload;
  set("version", payload.basket_version);
  set("baseline", payload.base_date ? payload.base_date + " UTC" : "—");
  if (payload.last_verified_at) {
    const time = node("time", payload.last_verified_at.replace("T", " ").replace("Z", ""));
    time.dateTime = payload.last_verified_at;
    el("last").replaceChildren(time);
  }
  updateFreshness();
  showCards();
  showBasket();
  set("scenario", `컨텍스트 ${number.format(methodology.context_tokens)}토큰 · 입력 ${number.format(methodology.input_tokens)}토큰 · 출력 ${number.format(methodology.output_tokens)}토큰`);
  const gaps = rows.some((row, i) => i > 0 && dateMs(row.date) - dateMs(rows[i - 1].date) > dayMs);
  const note = rows.length === 0 ? "검증된 관측이 아직 없습니다." :
    rows.length === 1 ? "관측 1일: 아직 추세를 판단할 수 없습니다" :
    `관측 ${number.format(rows.length)}일${gaps ? " · 관측이 없는 날짜는 선을 연결하지 않습니다." : ""}`;
  set("observation", note);
  el("plot").hidden = !rows.length;
  chart();
}

function validate(data) {
  if (data?.schema_version !== 1 || data.status !== "preview" || !Array.isArray(data.series) ||
      !Array.isArray(data.basket) || !data.methodology || !data.counts) throw new Error("Invalid preview");
  let prior = -Infinity;
  for (const row of data.series) {
    const time = dateMs(row.date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(row.date) || !Number.isFinite(time) || time <= prior ||
        !Number.isFinite(Date.parse(row.observed_at)) || !row.observed_at.startsWith(row.date + "T") ||
        !groups.every((group) => [row.index?.[group], row.usd_per_million?.[group]].every(
          (value) => typeof value === "string" && /^\d+\.\d{6}$/.test(value) && Number.isFinite(Number(value))
        ))) throw new Error("Invalid observation");
    prior = time;
  }
  if (data.base_date !== (data.series[0]?.date ?? null) ||
      data.last_verified_at !== (data.series.at(-1)?.observed_at ?? null)) throw new Error("Invalid preview dates");
  return data;
}

document.querySelector(".scale").addEventListener("change", () => {
  if (payload) showCards();
  chart();
});
el("series").addEventListener("change", chart);
window.addEventListener("focus", updateFreshness);
document.addEventListener("visibilitychange", updateFreshness);
new ResizeObserver(() => {
  if (el("plot").clientWidth !== chartWidth) chart();
}).observe(el("plot"));

fetch("index.v1.json", {credentials: "omit", redirect: "error", cache: "no-cache"})
  .then((response) => {
    if (!response.ok) throw new Error("Preview unavailable");
    return response.json();
  })
  .then(validate)
  .then((data) => {
    payload = data;
    present();
  })
  .catch(() => {
    payload = undefined;
    status("관측 자료를 불러올 수 없습니다.", "error");
    set("observation", "표시할 수 있는 관측 자료가 없습니다.");
    el("plot").hidden = true;
  });
