"use strict";

const get = id => document.getElementById(id);
const query = get("query");
const filters = ["tier", "topic", "series"].map(get);
const sort = get("sort");
const count = get("count");
const results = get("results");
const initial = new URLSearchParams(location.search);
const normalize = text => text.normalize("NFKC").toLocaleLowerCase("ko").trim();

query.value = initial.get("q") || "";
for (const filter of filters) {
  const value = initial.get(filter.id);
  if ([...filter.options].some(option => option.value === value)) filter.value = value;
}

async function start() {
  const response = await fetch("search.json", { redirect: "error" });
  if (!response.ok) throw new Error("Catalog request failed");
  const rows = (await response.json()).map(entry => {
    const item = document.createElement("li");
    item.dataset.id = entry.id;
    const link = document.createElement("a");
    link.href = entry.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = entry.title;
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = entry.tier === "title_verified" ? "제목 확인" : "제목 미확인 (신원 확인)";
    item.append(link, badge);
    return { entry, item, terms: normalize(entry.title + " " + entry.id) };
  });

  function render() {
    const terms = normalize(query.value).split(/\s+/);
    const matching = rows.filter(({ entry, terms: haystack }) =>
      terms.every(term => haystack.includes(term)) &&
      filters.every(filter => !filter.value || entry[filter.id] === filter.value)
    );
    if (sort.value === "asc") matching.reverse();
    results.replaceChildren(...matching.map(({ item }) => item));
    count.textContent = matching.length + "건 / 전체 " + rows.length + "건";
    count.dataset.ready = "true";
    get("empty").hidden = matching.length !== 0;
  }

  query.addEventListener("input", render);
  for (const control of [...filters, sort]) control.addEventListener("change", render);
  get("reset").addEventListener("click", () => {
    query.value = "";
    for (const filter of filters) filter.value = "";
    sort.value = "desc";
    history.replaceState(null, "", location.pathname);
    render();
    query.focus();
  });
  render();
}

start().catch(error => {
  get("load-error").hidden = false;
  console.error(error);
});
