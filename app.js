"use strict";

const byId = id => document.getElementById(id);
const themeFilters = byId("theme-filters");
const districtFilter = byId("district-filter");
const communityFilter = byId("community-filter");
const storyPanel = byId("story-panel");
const storyPreview = byId("story-preview");
const searchForm = byId("map-search");
const searchInput = byId("search-input");
const searchOptions = byId("search-options");
const searchPopup = byId("search-popup");
const searchClear = byId("search-clear");
const mobile = matchMedia("(max-width: 820px)");
const districtIds = Object.keys(regions);
const filterDistrictIds = districtIds.filter(id => regions[id].filter);
const themeIds = ["", "alerts", "drills", "patrol", "ecology", "care", "drainage"];
const phaseSymbols = ["◒", "↧", "↗"];
const normalizeSearch = value => value.normalize("NFKC").toLowerCase().replace(/[’']/g, "").trim();
const csvNumber = point => communityForStory.get(point.id)?.id ?? point.id;
const searchText = new Map(points.map(point => [point.id, stories[point.id].map((story, index) =>
  normalizeSearch([regions[point.district].names[index], themes[point.theme].names[index],
    communitySearchText(communityForStory.get(point.id)), ...story.flat()].join(" "))
)]));
const extraSearchCache = new Map();
let aiSearchOverride = null;

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function searchTextFor(id) {
  const base = searchText.get(id) ?? [];
  if (typeof window.getExtraSearchText !== "function") return base;
  const readyToCache = typeof changxingFullStory !== "undefined";
  if (readyToCache && extraSearchCache.has(id)) return extraSearchCache.get(id);
  const extra = normalizeSearch(String(window.getExtraSearchText(id) || ""));
  const combined = extra ? base.map(value => `${value} ${extra}`) : base;
  if (readyToCache) extraSearchCache.set(id, combined);
  return combined;
}

function storyMatchesQuery(point, query) {
  const normalized = normalizeSearch(query);
  if (!normalized) return true;
  const texts = searchTextFor(point.id);
  const terms = normalized.split(/\s+/);
  return texts.some(value => terms.every(term => value.includes(term)))
    || texts.some(value => synonymMatches(value, normalized));
}

function matches(point, filters) {
  const queryMatches = !filters.query
    || (aiSearchOverride && aiSearchOverride.query === filters.query
      ? aiSearchOverride.idSet.has(point.id)
      : storyMatchesQuery(point, filters.query));
  return (!filters.theme || point.theme === filters.theme)
    && (!filters.district || point.district === filters.district)
    && (!filters.basin || communityForStory.get(point.id).basins.includes(filters.basin))
    && queryMatches;
}

function locationState() {
  const params = new URLSearchParams(location.hash.slice(1));
  const theme = params.get("theme");
  const district = params.get("district");
  const lang = params.get("lang");
  const filters = {
    lang: Object.hasOwn(translations, lang) ? lang : "zh",
    theme: Object.hasOwn(themes, theme) ? theme : "",
    district: districtIds.includes(district) ? district : "",
    basin: Object.hasOwn(basinNames, params.get("basin")) ? params.get("basin") : "",
    query: params.get("q")?.trim() ?? "",
  };
  const storyPoint = points.find(item => item.id === Number(params.get("story")));
  const selectedPoint = points.find(item => item.id === Number(params.get("selected")));
  const story = storyPoint && matches(storyPoint, filters) ? storyPoint.id : null;
  const selected = selectedPoint && matches(selectedPoint, filters) ? selectedPoint.id : story;
  return { ...filters, selected, story };
}

let state = locationState();
let t = translations[state.lang];

function stateUrl(next) {
  const params = new URLSearchParams();
  if (next.lang !== "zh") params.set("lang", next.lang);
  if (next.theme) params.set("theme", next.theme);
  if (next.district) params.set("district", next.district);
  if (next.basin) params.set("basin", next.basin);
  if (next.query) params.set("q", next.query);
  if (next.selected && next.selected !== next.story) params.set("selected", next.selected);
  if (next.story) params.set("story", next.story);
  return `#${params}`;
}

function clearAiSearchResults() {
  aiSearchOverride = null;
  const note = byId("ai-search-note");
  if (note) {
    note.hidden = true;
    note.innerHTML = "";
  }
}

function navigate(updates) {
  if (updates.query !== undefined && aiSearchOverride && updates.query !== aiSearchOverride.query) {
    clearAiSearchResults();
  }
  const next = { ...state, ...updates };
  if (updates.story) next.selected = updates.story;
  const opened = points.find(point => point.id === next.story);
  if (opened && !matches(opened, next)) next.story = null;
  const picked = points.find(point => point.id === next.selected);
  if (picked && !matches(picked, next)) next.selected = null;
  if (Object.keys(next).every(key => next[key] === state[key])) return;
  history.pushState(null, "", stateUrl(next));
  state = next;
  render();
}

function pointStory(point) {
  return stories[point.id][t.index];
}

let searchSuggestions = [];
let activeSuggestion = -1;

function searchChoices(query) {
  const categories = [
    ...themeIds.slice(1).map(theme => ({ names: [...themes[theme].names, ...themeAliases[theme]], detail: t.themes, updates: { theme } })),
    ...filterDistrictIds.map(district => ({ names: [...regions[district].names, ...(districtAliases[district] || [])], detail: t.district, updates: { district } })),
    ...Object.entries(basinNames).map(([basin, names]) => ({ names, detail: label("basin"), updates: { basin } })),
  ];
  const storyChoices = points.map(point => ({
    names: stories[point.id].map(([name]) => name),
    detail: `${regions[point.district].names[t.index]} · ${pointStory(point)[1]}`,
    updates: { story: point.id, selected: point.id },
    point,
  }));
  const terms = query.split(/\s+/);
  const records = communities.filter(row => !row.story).map(({ district, name }) => ({
    names: [name, name, name, name], detail: regions[district].names[t.index], updates: { query: name },
  }));
  const choices = [...categories, ...storyChoices, ...records];
  return choices.flatMap(choice => {
    const names = choice.names.map(normalizeSearch);
    let rank = 2;
    if (names.includes(query)) rank = 0;
    else if (names.some(name => name.startsWith(query))) rank = 1;
    else if (!names.some(name => terms.every(term => name.includes(term)))
      && !(choice.point && storyMatchesQuery(choice.point, query))) return [];
    return [{ ...choice, rank }];
  }).sort((a, b) => a.rank - b.rank).slice(0, 10);
}

function setActiveSuggestion(index) {
  searchOptions.children[activeSuggestion]?.setAttribute("aria-selected", "false");
  activeSuggestion = index;
  const option = searchOptions.children[index];
  if (!option) {
    searchInput.removeAttribute("aria-activedescendant");
    return;
  }
  searchInput.setAttribute("aria-activedescendant", option.id);
  option.setAttribute("aria-selected", "true");
  option.scrollIntoView({ block: "nearest" });
}

function closeSearchSuggestions() {
  setActiveSuggestion(-1);
  searchSuggestions = [];
  searchOptions.replaceChildren();
  searchPopup.hidden = true;
  searchInput.setAttribute("aria-expanded", "false");
  byId("search-status").textContent = "";
}

function showSearchSuggestions() {
  searchClear.hidden = !searchInput.value && !state.query;
  const query = normalizeSearch(searchInput.value);
  if (!query) {
    closeSearchSuggestions();
    return;
  }
  setActiveSuggestion(-1);
  searchSuggestions = searchChoices(query);
  searchOptions.replaceChildren(...searchSuggestions.map((choice, index) => {
    const option = document.createElement("li");
    option.id = `search-option-${index}`;
    option.dataset.suggestion = index;
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", "false");
    const name = document.createElement("strong");
    name.textContent = choice.names[t.index];
    const detail = document.createElement("span");
    detail.textContent = choice.detail;
    option.append(name, detail);
    return option;
  }));
  const hasSuggestions = searchSuggestions.length > 0;
  searchOptions.hidden = !hasSuggestions;
  byId("search-empty").hidden = hasSuggestions;
  searchPopup.hidden = false;
  searchInput.setAttribute("aria-expanded", String(hasSuggestions));
  byId("search-status").textContent = hasSuggestions ? t.searchCount(searchSuggestions.length) : t.searchEmpty;
}

function applySearch(updates) {
  clearAiSearchResults();
  closeSearchSuggestions();
  navigate({ theme: "", district: "", basin: "", selected: null, story: null, query: "", ...updates });
  searchInput.value = state.query;
  searchClear.hidden = !state.query;
  if (!state.story && !points.some(point => matches(point, state)) && byId("directory-list").children.length) viewDirectory();
  else focusStoryPanel();
}

function applyAiSearchResults(payload = {}) {
  const ids = Array.isArray(payload.ids) ? payload.ids.map(Number).filter(id => points.some(point => point.id === id)) : [];
  const query = typeof payload.query === "string" ? payload.query.trim() : searchInput.value.trim();
  aiSearchOverride = ids.length ? {
    query,
    ids,
    idSet: new Set(ids),
    snippets: payload.snippets ?? {},
    summary: payload.summary ?? "",
  } : null;
  closeSearchSuggestions();
  const next = {
    ...state,
    theme: payload.theme ?? "",
    district: payload.district ?? "",
    basin: payload.basin ?? "",
    story: null,
    selected: ids[0] ?? null,
    query,
  };
  history.pushState(null, "", stateUrl(next));
  state = next;
  searchInput.value = state.query;
  searchClear.hidden = !state.query;
  render();
  const note = byId("ai-search-note");
  if (note && (payload.summaryHtml || payload.summary)) {
    if (payload.summaryHtml) note.innerHTML = payload.summaryHtml;
    else note.textContent = payload.summary;
    note.hidden = false;
  }
  focusStoryPanel();
}
window.applyAiSearchResults = applyAiSearchResults;
window.clearAiSearchResults = clearAiSearchResults;

function themeStyle(theme) {
  return `--theme:${theme.color};--marker:${theme.marker};--theme-light:${theme.light}`;
}

function positionStyle(item) {
  return `--x:${item.x}%;--y:${item.y}%`;
}

function renderControls(scopedPoints) {
  themeFilters.innerHTML = themeIds.map(id => {
    const theme = themes[id];
    return `<button type="button" class="theme-button" data-theme="${id}" aria-pressed="${state.theme === id}"${theme ? ` style="${themeStyle(theme)}"` : ""}>
      ${theme ? `<span class="theme-dot" aria-hidden="true"></span>${theme.names[t.index]}` : t.allThemes}
    </button>`;
  }).join("");

  const options = filterDistrictIds.map(id => `<option value="${id}">${regions[id].names[t.index]}</option>`);
  districtFilter.innerHTML = `<option value="">${t.allDistricts}</option>${options.join("")}`;
  districtFilter.value = state.district;
  byId("basin-label").textContent = label("basin");
  byId("basin-filter").innerHTML = `<option value="">${label("allBasins")}</option>`
    + Object.entries(basinNames).map(([id, names]) => `<option value="${id}">${names[t.index]}</option>`).join("");
  byId("basin-filter").value = state.basin;
  byId("district-label").textContent = t.district;

  if (communityFilter) {
    const byCsv = [...scopedPoints].sort((a, b) => csvNumber(a) - csvNumber(b));
    byId("community-label").textContent = t.community;
    communityFilter.innerHTML = `<option value="">${t.allCommunities(byCsv.length)}</option>`
      + byCsv.map(point => {
        const num = csvNumber(point);
        const name = pointStory(point)[0];
        const dist = regions[point.district].names[t.index];
        return `<option value="${point.id}">${num}. ${name} · ${dist}${point.id === 13 ? " ★" : ""}</option>`;
      }).join("");
    const activeId = state.selected ?? state.story;
    communityFilter.value = activeId && byCsv.some(point => point.id === activeId) ? String(activeId) : "";
  }

  themeFilters.setAttribute("aria-label", t.themes);
  byId("reset-map").hidden = !state.theme && !state.district && !state.query && !state.basin && !state.selected;
  byId("reset-map").textContent = t.reset;
}

function renderMap() {
  byId("district-display").textContent = ["行政區名", "District names", "행정구 이름", "行政区名"][t.index];
  byId("district-layer").innerHTML = Object.entries(regions).map(([id, region]) => {
    const style = positionStyle(region);
    const name = region.names[t.index];
    return `<button type="button" class="district-label" data-featured-district="${Boolean(region.filter)}" data-district="${id}" style="${style}" aria-pressed="${state.district === id}">${name}</button>`;
  }).join("");
  syncDistrictLayer();

  const activePinId = state.story ?? state.selected;
  byId("pin-layer").innerHTML = points.map(point => {
    const theme = themes[point.theme];
    const num = csvNumber(point);
    const pinLabel = `${num}. ${pointStory(point)[0]} · ${regions[point.district].names[t.index]} · ${theme.names[t.index]}`;
    const enabled = matches(point, state);
    const featured = point.id === 13;
    const isSelected = enabled && point.id === activePinId;
    const caption = pointStory(point)[0];
    const guide = featured || point.id === 2 || point.id === 10;
    const waterways = guide ? communityForStory.get(point.id).basins.map(key =>
      basinNames[key][t.index].replace(/流域$| basin$| 유역$/, "")).join(t.index === 1 || t.index === 2 ? ", " : "、") : "";
    return `<button type="button" class="map-pin${enabled ? "" : " is-muted"}${featured ? " demo-pin" : ""}${isSelected ? " is-selected" : ""}" data-pin="${point.id}" data-category="${point.theme}"
      style="${positionStyle(point)};${themeStyle(theme)}" aria-label="${waterways ? pinLabel + " · " + waterways : pinLabel}" title="${pinLabel}"
      ${enabled ? "" : 'disabled aria-hidden="true"'} ${isSelected ? 'aria-current="true"' : ""}>
      <span aria-hidden="true"><b>${featured ? "★" : num}</b></span><em aria-hidden="true">${caption}${guide ? `<small>${waterways}</small>` : ""}</em></button>`;
  }).join("");

  byId("phase-list").innerHTML = t.phases.map(([title, phaseLabel], index) => (
    `<li><span class="phase-icon" aria-hidden="true">${phaseSymbols[index]}</span><span><b>${title}</b><small>${phaseLabel}</small></span></li>`
  )).join("");
}

function renderList(results) {
  const items = results.map(point => {
    const theme = themes[point.theme];
    const [name, headline] = pointStory(point);
    const num = csvNumber(point);
    const statusBadge = point.id === 13 ? "" : `<span class="status-pill status-pill--building">${t.statusBuilding}</span>`;
    const snippet = aiSearchOverride && aiSearchOverride.query === state.query && aiSearchOverride.snippets?.[point.id]
      ? `<span class="ai-match-snippet">${escapeHtml(aiSearchOverride.snippets[point.id])}</span>` : "";
    return `<li><a class="story-card" data-story="${point.id}" href="${stateUrl({ ...state, selected: point.id, story: point.id })}" style="${themeStyle(theme)}">
        ${cardPhotoHtml(point.id)}
        <span class="story-number" aria-hidden="true">${num}</span>
        <span>
          <strong class="story-name">${name}</strong>
          <span class="story-subtitle">${headline}</span>
          <span class="story-meta">${[regions[point.district].names[t.index], !point.profileOnly && theme.names[t.index]].filter(Boolean).join(" · ")}</span>
          ${statusBadge}
          ${snippet}
        </span>
        <span class="story-arrow" aria-hidden="true">↗</span>
      </a></li>`;
  }).join("");
  const content = results.length
    ? `<ul class="story-list">${items}</ul>`
    : `<div class="empty-state"><p>${t.empty}</p><button type="button" data-reset class="text-button">${t.reset}</button></div>`;
  storyPanel.innerHTML = `<div class="panel-header">
      <h2 id="story-heading" tabindex="-1">${t.stories}</h2>
      <p class="result-count">${t.count(results.length)}</p>
    </div>
    ${content}`;
}

function previewExcerpt(paragraphs) {
  if (!paragraphs || !paragraphs.length) return profileOnlyNote[t.index];
  const [first] = splitFirstSentence(paragraphs[0]);
  const limit = t.index === 1 ? 190 : 120;
  return first.length > limit ? `${first.slice(0, limit).trim()}…` : first;
}

function renderPreview(point) {
  const heading = `<h2 id="preview-heading">${t.preview}</h2>`;
  if (!point) {
    storyPreview.innerHTML = `${heading}<p class="empty-state">${t.empty}</p>`;
    return;
  }
  const [name, title, lead, paragraphs, actions] = pointStory(point);
  const theme = themes[point.theme];
  const row = communityForStory.get(point.id);
  const num = csvNumber(point);
  const district = regions[point.district].names[t.index];
  const sep = t.index === 0 || t.index === 3 ? "、" : ", ";
  const basinsText = row ? row.basins.map(key => basinNames[key][t.index]).join(sep) : "";
  const typeText = typeof communityTypeFor === "function" ? communityTypeFor(point.id, t.index) : "";
  const statusBadge = point.id === 13 ? "" : `<span class="status-pill status-pill--building">${t.statusBuilding}</span>`;
  const photos = row ? communityGallery(row, 4) : [];
  const photoGalleryHtml = photos.length
    ? `<ul class="preview-gallery">${photos.map(photo => `<li><a href="${photo.src}" target="_blank" rel="noopener noreferrer"><img src="${photo.thumb}" alt="${storyPhotoAlt(photo, name, t.index)}" loading="lazy" decoding="async"></a></li>`).join("")}</ul>`
    : `<p class="preview-no-photos">${t.previewNoPhotos}</p>`;
  const gamesHtml = point.id === 13 && typeof changxingGameEntries === "function"
    ? `<section class="preview-section preview-games-wrap" aria-label="${t.previewGames}">
        <h4 class="preview-subhead">${t.previewGames}</h4>
        <div class="preview-games">${changxingGameEntries(t.index)}</div>
      </section>` : "";

  storyPreview.innerHTML = `${heading}
    <div class="preview-content" style="${themeStyle(theme)}">
      <div class="preview-meta">
        <span class="story-number" aria-hidden="true">${num}</span>
        <p class="story-meta">${[district, basinsText].filter(Boolean).join(" · ")}</p>
        ${statusBadge}
      </div>
      <section class="preview-section preview-intro" aria-label="${t.previewIntro}">
        <h3 id="preview-title" tabindex="-1">${name}</h3>
        ${typeText ? `<p class="preview-type">${typeText}${!point.profileOnly ? ` · ${theme.names[t.index]}` : ""}</p>` : ""}
        <p class="preview-lead">${lead}</p>
      </section>
      <section class="preview-section preview-photos" aria-label="${t.previewPhotos}">
        <h4 class="preview-subhead">${t.previewPhotos}</h4>
        ${photoGalleryHtml}
      </section>
      <section class="preview-section preview-story" aria-label="${t.previewStory}">
        <h4 class="preview-subhead">${t.previewStory}</h4>
        <p class="preview-story-title"><strong>${title}</strong></p>
        <p class="preview-story-excerpt">${previewExcerpt(paragraphs)}</p>
        ${actions.length ? `<ul class="preview-actions">${actions.map(action => `<li>${action}</li>`).join("")}</ul>` : ""}
      </section>
      ${gamesHtml}
      <a class="preview-link" data-story="${point.id}" href="${stateUrl({ ...state, selected: point.id, story: point.id })}">${t.enterCommunity} <span aria-hidden="true">→</span></a>
    </div>`;
}

function renderStory(point, results) {
  const [name, , , , actions] = pointStory(point);
  const theme = themes[point.theme];
  const next = results[(results.indexOf(point) + 1) % results.length];
  const nextLabel = next && pointStory(next)[0];
  const sourceNote = point.id === 13 ? changxingEditorial[t.index] : point.id >= communityPageBase ? communityPageSource(point.id, t.index) : supplementalStoryIds.includes(point.id) ? t.supplementNote : t.draftSource;
  const sources = storyReferences[point.id] ?? [];

  storyPanel.innerHTML = `<article class="story-detail story-page" style="${themeStyle(theme)}">
      <a class="back-link" data-back href="${stateUrl({ ...state, story: null })}"><span aria-hidden="true">← </span>${t.back}</a>
      ${storyPageHtml(point, t.index)}
      ${point.id === 13 ? (typeof changxingExtrasHtml === "function" ? changxingExtrasHtml(t.index) : "") : communityExtrasHtml(point.id, t.index, actions)}
      <section class="related"><h3>${label("related")}</h3><div class="basin-links">${basinLinks(communityForStory.get(point.id))}</div></section>
      <p class="story-source">${sourceNote}</p>
      ${sources.map(([url, names]) => `<p class="story-source"><a href="${url}" target="_blank" rel="noopener noreferrer" lang="${t.locale}">${names[t.index]} ↗</a></p>`).join("")}
      ${next && next.id !== point.id ? `<a class="next-story" data-story="${next.id}" href="${stateUrl({ ...state, selected: next.id, story: next.id })}">${t.next} · ${nextLabel} <span aria-hidden="true">→</span></a>` : ""}
    </article>`;
}

function drawStoryCanvases() {
  for (const canvas of document.querySelectorAll("canvas[data-artwork]")) {
    if (!canvas.clientWidth) continue;
    const point = points.find(item => item.id === Number(canvas.dataset.artwork));
    drawStoryArtwork(canvas, point);
  }
}

function render() {
  t = translations[state.lang];
  document.documentElement.lang = t.locale;
  document.title = t.title;
  byId("skip-link").textContent = t.skip;
  byId("brand-title").textContent = t.brand;
  byId("page-title").textContent = t.title;
  byId("intro-text").textContent = t.intro;
  byId("map-title").textContent = t.map;
  byId("story-jump").textContent = `${t.browseStories} ↓`;
  byId("scale-note").textContent = t.scale;
  byId("phase-title").textContent = t.phaseTitle;
  byId("project-note").textContent = t.project;
  renderSiteContact(t.index);
  let filtered = points.filter(point => matches(point, state));
  if (aiSearchOverride && aiSearchOverride.query === state.query) {
    const order = new Map(aiSearchOverride.ids.map((id, i) => [id, i]));
    filtered.sort((a, b) => (order.get(a.id) ?? 999) - (order.get(b.id) ?? 999));
  } else if (state.query && typeof window.rankSearchPoints === "function") {
    filtered = window.rankSearchPoints(filtered, state.query);
  } else {
    filtered.sort((a, b) => (a.id === 13 ? -1 : b.id === 13 ? 1 : Boolean(a.profileOnly) - Boolean(b.profileOnly) || csvNumber(a) - csvNumber(b)));
  }
  const opened = filtered.find(point => point.id === state.story);
  const selected = filtered.find(point => point.id === state.selected);
  const applied = [
    state.district && regions[state.district].names[t.index],
    state.basin && basinNames[state.basin][t.index],
    selected && pointStory(selected)[0],
    state.theme && themes[state.theme].names[t.index],
  ].filter(Boolean);
  byId("filter-toggle").textContent = [["篩選", "Filters", "필터", "絞り込み"][t.index], ...applied].join(" · ");
  closeSearchSuggestions();
  searchInput.value = state.query;
  searchInput.placeholder = label("searchHint");
  searchClear.hidden = !state.query;
  searchClear.setAttribute("aria-label", t.searchClear);
  searchOptions.setAttribute("aria-label", t.searchSuggestions);
  byId("search-label").textContent = t.searchLabel;
  byId("search-submit").textContent = t.search;
  byId("search-empty").textContent = t.searchEmpty;
  byId("languages").setAttribute("aria-label", t.languages);
  for (const button of byId("languages").querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === state.lang));
  }

  renderControls(filtered);
  for (const [id, key] of [["access-mode", "access"], ["easy-mode", "easy"], ["dark-mode", "dark"], ["contrast-mode", "contrast"]]) {
    const button = byId(id);
    button.textContent = label(key);
    button.setAttribute("aria-pressed", String(document.documentElement.dataset[key] === "true"));
  }
  byId("quick-search").innerHTML = `<span>${label("quick")}</span>
    <button type="button" data-featured>${stories[13][t.index][0]}</button>
    <button type="button" data-basin="xinjie">${basinNames.xinjie[t.index]}</button>
    <button type="button" data-basin="laojie">${basinNames.laojie[t.index]}</button>`;
  renderMap();
  document.documentElement.dataset.view = opened ? "detail" : "home";
  byId("filter-status").textContent = filtered.length ? t.count(filtered.length) : t.empty;
  renderPreview(opened ?? selected ?? filtered.find(point => point.id === 13) ?? filtered[0]);
  if (opened) renderStory(opened, filtered);
  else renderList(filtered);
  const showDirectory = Boolean(state.district || state.basin || state.query);
  byId("directory").hidden = !showDirectory;
  if (showDirectory) {
    renderDirectory();
    byId("directory-details").open = true;
  } else {
    byId("directory-list").replaceChildren();
  }
  document.title = opened ? `${pointStory(opened)[0]} · ${pointStory(opened)[1]} | ${t.title}` : t.title;
  document.querySelector('meta[name="description"]').content = opened ? pointStory(opened)[2] : t.intro + " " + label("searchHint");
  drawStoryCanvases();
  document.dispatchEvent(new Event("map-rendered"));
}

function scrollPinIntoView(pointId) {
  const pin = byId("pin-layer").querySelector(`[data-pin="${pointId}"]`);
  const scroller = byId("map-scroll");
  if (!pin || !scroller || scroller.scrollWidth <= scroller.clientWidth) return;
  const targetLeft = pin.offsetLeft - scroller.clientWidth / 2;
  scroller.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
}

function focusStoryPanel() {
  storyPanel.scrollIntoView({ block: "start" });
  byId("story-heading")?.focus({ preventScroll: true });
}

function openStory(id) {
  navigate({ story: id, selected: id });
  focusStoryPanel();
}

function clearFilters() {
  clearAiSearchResults();
  navigate({ theme: "", district: "", basin: "", query: "", selected: null, story: null });
}

searchInput.addEventListener("focus", showSearchSuggestions);
searchInput.addEventListener("click", () => {
  if (searchPopup.hidden) showSearchSuggestions();
});
searchInput.addEventListener("input", event => {
  if (!event.isComposing) showSearchSuggestions();
});
searchInput.addEventListener("compositionend", showSearchSuggestions);
searchInput.addEventListener("keydown", event => {
  if (event.isComposing || event.keyCode === 229) return;
  if (event.key === "Enter" && activeSuggestion >= 0) {
    event.preventDefault();
    applySearch(searchSuggestions[activeSuggestion].updates);
    return;
  }
  if (event.key === "Escape" && !searchPopup.hidden) {
    event.preventDefault();
    closeSearchSuggestions();
  }
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  if (searchPopup.hidden) showSearchSuggestions();
  const count = searchSuggestions.length;
  if (!count) return;
  event.preventDefault();
  const next = event.key === "ArrowDown" ? activeSuggestion + 1 : (activeSuggestion > 0 ? activeSuggestion - 1 : count - 1);
  setActiveSuggestion(next % count);
});
searchForm.addEventListener("submit", event => {
  event.preventDefault();
  const query = searchInput.value.trim();
  if (query || state.query) {
    applySearch({ query, theme: state.theme, district: state.district, basin: state.basin });
  }
});
searchClear.addEventListener("click", () => {
  navigate({ query: "" });
  searchInput.value = "";
  searchInput.focus();
  showSearchSuggestions();
});
searchOptions.addEventListener("mousedown", event => event.preventDefault());
searchOptions.addEventListener("click", event => {
  const option = event.target.closest("[data-suggestion]");
  if (option) applySearch(searchSuggestions[Number(option.dataset.suggestion)].updates);
});
searchForm.addEventListener("focusout", event => {
  if (!searchForm.contains(event.relatedTarget)) closeSearchSuggestions();
});
document.addEventListener("pointerdown", event => {
  if (!searchForm.contains(event.target)) closeSearchSuggestions();
});

byId("languages").addEventListener("click", event => {
  const button = event.target.closest("[data-lang]");
  if (!button) return;
  navigate({ lang: button.dataset.lang });
});
themeFilters.addEventListener("click", event => {
  const button = event.target.closest("[data-theme]");
  if (!button) return;
  const theme = button.dataset.theme;
  navigate({ theme });
  themeFilters.querySelector(`[data-theme="${theme}"]`).focus({ preventScroll: true });
});
districtFilter.addEventListener("change", () => navigate({ district: districtFilter.value, story: null }));
byId("filter-toggle").addEventListener("click", event => {
  const toggle = event.currentTarget;
  toggle.setAttribute("aria-expanded", String(toggle.getAttribute("aria-expanded") !== "true"));
});
byId("basin-filter").addEventListener("change", event => navigate({ basin: event.target.value, story: null }));
if (communityFilter) {
  communityFilter.addEventListener("change", () => {
    const value = communityFilter.value ? Number(communityFilter.value) : null;
    navigate({ selected: value, story: null });
    if (value) scrollPinIntoView(value);
  });
}
document.addEventListener("click", event => {
  const link = event.target.closest("[data-basin]");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigate({ theme: "", district: "", query: "", selected: null, story: null, basin: link.dataset.basin });
  viewDirectory();
});
byId("quick-search").addEventListener("click", event => {
  if (event.target.closest("[data-featured]")) applySearch({ story: 13, selected: 13 });
});
function syncDistrictLayer() {
  // On narrow screens district names crowd the pins; they are only tappable while the pins are hidden.
  byId("district-layer").inert = mobile.matches && !byId("pin-layer").hidden;
}
mobile.addEventListener("change", syncDistrictLayer);
function showDistrictNames(show) {
  byId("district-display").setAttribute("aria-pressed", String(show));
  byId("pin-layer").hidden = show;
  syncDistrictLayer();
}
byId("district-display").addEventListener("click", () => showDistrictNames(!byId("pin-layer").hidden));
byId("district-layer").addEventListener("click", event => {
  const button = event.target.closest("[data-district]");
  if (!button) return;
  const id = button.dataset.district;
  navigate({ district: state.district === id ? "" : id, story: null });
  showDistrictNames(false);
  byId("district-display").focus({ preventScroll: true });
});
byId("pin-layer").addEventListener("click", event => {
  const button = event.target.closest("[data-pin]");
  if (!button || button.disabled) return;
  navigate({ selected: Number(button.dataset.pin), story: null });
  if (mobile.matches) storyPreview.scrollIntoView({ block: "nearest", behavior: "smooth" });
  byId("preview-title")?.focus({ preventScroll: true });
});
byId("reset-map").addEventListener("click", () => {
  clearFilters();
  const firstFilter = themeFilters.querySelector('[data-theme=""]');
  (firstFilter.offsetWidth ? firstFilter : byId("filter-toggle")).focus({ preventScroll: true });
});
byId("story-jump").addEventListener("click", event => {
  event.preventDefault();
  navigate({ story: null });
  focusStoryPanel();
});

function handleStoryLink(event) {
  if (event.target.closest("[data-reset]")) {
    clearFilters();
    focusStoryPanel();
    return;
  }
  const link = event.target.closest("a[data-story], a[data-back]");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (link.hasAttribute("data-back")) {
    const id = state.story;
    navigate({ story: null });
    storyPanel.querySelector(`[data-story="${id}"]`)?.focus();
    return;
  }
  openStory(Number(link.dataset.story));
}
storyPanel.addEventListener("click", handleStoryLink);
storyPreview.addEventListener("click", handleStoryLink);
byId("directory").addEventListener("click", handleStoryLink);
byId("ai-search-note")?.addEventListener("click", handleStoryLink);

byId("home-link").addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  clearFilters();
  window.scrollTo(0, 0);
});
byId("skip-link").addEventListener("click", event => {
  event.preventDefault();
  byId("main").setAttribute("tabindex", "-1");
  byId("main").focus();
});
window.addEventListener("popstate", () => {
  state = locationState();
  render();
});

window.addEventListener("resize", drawStoryCanvases);
for (const key of ["access", "easy", "dark", "contrast"]) {
  const pref = `flood-map-${key}`;
  let value = key === "dark" && matchMedia("(prefers-color-scheme: dark)").matches;
  try {
    const saved = localStorage.getItem(pref);
    if (saved !== null) value = saved === "true";
  } catch { /* Storage may be unavailable when opened as a local file. */ }
  document.documentElement.dataset[key] = String(value);
  window.addEventListener("pageshow", event => {
    if (!event.persisted) return;
    try {
      const saved = localStorage.getItem(pref);
      if (saved !== null) document.documentElement.dataset[key] = saved;
    } catch { /* Keep the current page preference. */ }
    render();
  });
  byId(`${key}-mode`).addEventListener("click", () => {
    const next = String(document.documentElement.dataset[key] !== "true");
    document.documentElement.dataset[key] = next;
    try { localStorage.setItem(pref, next); } catch { /* Keep the choice for this page. */ }
    render();
  });
}
byId("access-mode").addEventListener("click", () => {
  // Accessibility mode bundles large text and high contrast; turning it off releases both.
  const on = document.documentElement.dataset.access;
  for (const key of ["easy", "contrast"]) {
    document.documentElement.dataset[key] = on;
    try { localStorage.setItem(`flood-map-${key}`, on); } catch { /* Keep the choice for this page. */ }
  }
  render();
});
render();
document.addEventListener("DOMContentLoaded", () => {
  if (state.story || state.query) render();
});
