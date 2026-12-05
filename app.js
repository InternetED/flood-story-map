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
const extraSearchCache = new Map();
let aiSearchOverride = null;
const VISITED_STORAGE_KEY = "flood_map_visited_v1";
let swipeHintDismissed = false;
let mapFitMode = false;
const mapToolsViewport = matchMedia("(max-width: 900px)");
const fitActive = () => mapFitMode && mapToolsViewport.matches;
let finderSelectedDistrict = "";
let showAllStories = false;
let activeVideoId = "";

// Active Taoyuan districts with flood-resilient communities (10 active districts).
const FINDER_DISTRICTS = [
  { id: "taoyuan", names: ["桃園區", "Taoyuan", "타오위안구", "桃園区"] },
  { id: "zhongli", names: ["中壢區", "Zhongli", "중리구", "中壢区"] },
  { id: "bade", names: ["八德區", "Bade", "바더구", "八徳区"] },
  { id: "pingzhen", names: ["平鎮區", "Pingzhen", "핑전구", "平鎮区"] },
  { id: "guishan", names: ["龜山區", "Guishan", "구이산구", "亀山区"] },
  { id: "luzhu", names: ["蘆竹區", "Luzhu", "루주구", "蘆竹区"] },
  { id: "dayuan", names: ["大園區", "Dayuan", "다위안구", "大園区"] },
  { id: "longtan", names: ["龍潭區", "Longtan", "룽탄구", "龍潭区"] },
  { id: "yangmei", names: ["楊梅區", "Yangmei", "양메이구", "楊梅区"] },
  { id: "guanyin", names: ["觀音區", "Guanyin", "관인구", "観音区"] },
];

const finderCopy = [
  {
    heading: "找我的社區",
    sub: "點選居住行政區，快速直達家園防汛故事與水情整備",
    jumpsLabel: "快速前往",
    jumps: {
      wrb: "水情整備",
      games: "防汛遊戲",
      video: "歷年影音",
    },
    districtsLabel: "選擇行政區",
    step2: (districtName, n) => `${districtName}‧${n} 處自主防災社區`,
    collapse: "收合",
  },
  {
    heading: "Find My Community",
    sub: "Pick your district to jump straight to local flood stories and water preparedness",
    jumpsLabel: "Quick jumps",
    jumps: {
      wrb: "Water Preparedness",
      games: "Flood Games",
      video: "Videos",
    },
    districtsLabel: "Choose a district",
    step2: (districtName, n) => `${districtName} · ${n} ${n === 1 ? "community" : "communities"}`,
    collapse: "Close",
  },
  {
    heading: "내 마을 찾기",
    sub: "거주 행정구를 선택해 우리 동네 방재 이야기와 수해 대비 현황으로 바로 이동하세요",
    jumpsLabel: "바로가기",
    jumps: {
      wrb: "수해 대비",
      games: "방재 게임",
      video: "성과 영상",
    },
    districtsLabel: "행정구 선택",
    step2: (districtName, n) => `${districtName} · ${n}개 방재 마을`,
    collapse: "접기",
  },
  {
    heading: "わたしの地区を探す",
    sub: "お住まいの行政区を選ぶと、地域の防災ストーリーや水情整備へすぐ移動できます",
    jumpsLabel: "クイック移動",
    jumps: {
      wrb: "水情整備",
      games: "防災ゲーム",
      video: "成果動画",
    },
    districtsLabel: "行政区を選択",
    step2: (districtName, n) => `${districtName}・${n}地区`,
    collapse: "閉じる",
  },
];

const mapMobileCopy = [
  {
    tip: "手機建議轉橫向瀏覽，或切換「全覽適配」一次看整座島",
    fitOn: "放大滑動",
    fitOff: "全覽適配",
  },
  {
    tip: "Rotate sideways for a wider view, or tap “Fit Whole Island”",
    fitOn: "Zoom & Pan",
    fitOff: "Fit Whole Island",
  },
  {
    tip: "가로 화면으로 보거나 ‘전체 화면 맞춤’으로 섬 전체를 한눈에 보세요",
    fitOn: "확대해서 이동",
    fitOff: "전체 화면 맞춤",
  },
  {
    tip: "横向き表示、または「島全体を表示」で全体を一目で見られます",
    fitOn: "拡大して移動",
    fitOff: "島全体を表示",
  },
];

const hubCopy = [
  {
    kicker: "玩出防災力",
    title: "防災互動遊戲與趣味測驗",
    lead: "不用登入就能直接體驗長興里 11 座水門防汛挑戰，或透過 30 秒趣味測驗探索符合你興趣的社區故事。",
    gamesKicker: "長興里防汛實境體驗",
    gamesTitle: "一起守護 11 座水門，體驗防汛志工的一天",
    gamesLead: "透過水門即時應變與情境問答，感受居民在豪雨來臨前的默契分工。水門遊戲內建 4 段速度切換，長輩與小朋友都能輕鬆上手！",
    gamesNote: "可選擇「防汛隊員」或「一般市民」視角，支援高齡慢速模式與鍵盤操作。",
    gamesSiteLink: "前往長興里示範社區頁",
  },
  {
    kicker: "PLAY TO BUILD RESILIENCE",
    title: "Interactive Flood Games & Fun Quiz",
    lead: "Jump straight into the Changxing 11-water-gate challenge with no login, or take our 30-second quiz to discover communities that match your interests.",
    gamesKicker: "CHANGXING FLOOD CHALLENGE",
    gamesTitle: "Protect 11 Water Gates & Experience a Volunteer’s Day",
    gamesLead: "Practice responding to heavy rain through real-time water gate controls and scenario questions. Includes 4 adjustable speed levels for both seniors and kids!",
    gamesNote: "Play as a flood crew member or everyday resident — keyboard friendly with slow-speed options.",
    gamesSiteLink: "Open Changxing Village demo page",
  },
  {
    kicker: "놀이로 키우는 방재력",
    title: "방재 체험 게임 및 재미 테스트",
    lead: "로그인 없이 창싱리 11개 수문 방재 게임에 도전하거나, 30초 재미 테스트로 관심사에 맞는 마을 이야기를 찾아보세요.",
    gamesKicker: "창싱리 방재 실전 체험",
    gamesTitle: "수문 11곳을 지키며 방재 대원의 하루 체험하기",
    gamesLead: "폭우 상황에 맞춘 수문 조작과 시나리오 퀴즈로 이웃들의 협업 과정을 경험해 보세요. 4단계 속도 조절로 어르신과 어린이도 편하게 즐길 수 있습니다!",
    gamesNote: "방재 대원 또는 일반 시민 역할을 선택할 수 있으며 느린 속도 모드와 키보드 조작을 지원합니다.",
    gamesSiteLink: "창싱리 시범 마을 페이지 보기",
  },
  {
    kicker: "遊んで育む防災力",
    title: "防災チャレンジゲーム＆ミニクイズ",
    lead: "ログイン不要で長興里の11水門ゲームに挑戦したり、30秒ミニクイズで関心に合った地域の物語を見つけたりできます。",
    gamesKicker: "長興里・水防チャレンジ",
    gamesTitle: "11基の水門を守り、防災ボランティアの一日を体験",
    gamesLead: "豪雨時の水門操作とシナリオクイズで地域の連携を楽しく体験。4段階の速度調整に対応し、ご高齢の方もお子さまも無理なく遊べます！",
    gamesNote: "「防災隊員」または「一般市民」の視点を選べ、ゆっくりモードやキーボード操作にも対応しています。",
    gamesSiteLink: "長興里モデル地区ページを見る",
  },
];

function reduceMotionPref() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches
    || document.documentElement.dataset.access === "true";
}

function readVisitedIds() {
  try {
    const raw = JSON.parse(localStorage.getItem(VISITED_STORAGE_KEY) || "[]");
    if (!Array.isArray(raw)) return new Set();
    const validIds = new Set(points.map(point => point.id));
    return new Set(raw.map(Number).filter(id => validIds.has(id)));
  } catch {
    return new Set();
  }
}

const visitedIds = readVisitedIds();

function markCommunityVisited(id) {
  const numId = Number(id);
  if (!numId || !points.some(point => point.id === numId) || visitedIds.has(numId)) return;
  visitedIds.add(numId);
  try {
    localStorage.setItem(VISITED_STORAGE_KEY, JSON.stringify([...visitedIds]));
  } catch { /* Storage may be unavailable on local file preview. */ }
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function decorativeIcon(text) {
  const icon = document.createElement("span");
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = text;
  return icon;
}

function safeContentUrl(value) {
  const url = String(value ?? "").trim();
  if (!url || /[\u0000-\u001f\u007f\\]/.test(url) || url.startsWith("//")) return "";
  if (/^[a-z][\w+.-]*:/i.test(url)) {
    try { return ["https:", "http:"].includes(new URL(url).protocol) ? url : ""; }
    catch { return ""; }
  }
  return url;
}

function waterStatusButtonHtml(storyId, langIndex) {
  if (typeof window.communityWaterStatusLink !== "function") return "";
  const ws = window.communityWaterStatusLink(storyId, langIndex);
  if (!ws) return "";
  return `<a class="water-status-btn" href="${escapeHtml(safeContentUrl(ws.url))}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(ws.ariaLabel)}"><span aria-hidden="true">💧</span> ${escapeHtml(ws.label)} <span aria-hidden="true">↗</span></a>`;
}

function searchTextFor(id) {
  if (fullSearchReady && extraSearchCache.has(id)) return extraSearchCache.get(id);
  const point = points.find(item => item.id === id);
  const base = stories[id].map((story, index) => normalizeSearch([
    regions[point.district].names[index], themes[point.theme].names[index],
    communitySearchText(communityForStory.get(id)), ...story.flat()
  ].join(" ")));
  if (typeof window.getExtraSearchText !== "function") return base;
  const readyToCache = fullSearchReady && typeof changxingFullStory !== "undefined";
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
  const pathId = /(?:^|\/)story-(\d+)\.html$/.exec(location.pathname)?.[1];
  const usePath = location.protocol !== "file:" || !location.hash;
  const requestedId = params.get("story") ?? (usePath ? pathId : null);
  const storyPoint = points.find(item => item.id === Number(requestedId));
  if (params.has("story") && !storyPoint) {
    history.replaceState(history.state, "", stateUrl(filters));
  }
  const selectedPoint = points.find(item => item.id === Number(params.get("selected")));
  const story = storyPoint && ((filters.query && !fullSearchReady) || matches(storyPoint, filters)) ? storyPoint.id : null;
  const selected = selectedPoint && matches(selectedPoint, filters) ? selectedPoint.id : story;
  return { ...filters, selected, story };
}

let state = locationState();
let t = translations[state.lang];
if (state.story) markCommunityVisited(state.story);
else if (state.selected) markCommunityVisited(state.selected);
if (state.district) finderSelectedDistrict = state.district;

function stateUrl(next) {
  const params = new URLSearchParams();
  if (next.lang !== "zh") params.set("lang", next.lang);
  if (next.theme) params.set("theme", next.theme);
  if (next.district) params.set("district", next.district);
  if (next.basin) params.set("basin", next.basin);
  if (next.query) params.set("q", next.query);
  if (next.selected && next.selected !== next.story) params.set("selected", next.selected);
  if (location.protocol === "file:") {
    if (next.story) params.set("story", next.story);
    return `#${params.toString() || "home"}`;
  }
  const page = next.story ? `story-${next.story}.html` : "./";
  return params.size ? page + "#" + params : page;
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
  if (updates.district !== undefined) finderSelectedDistrict = next.district;
  if (updates.story) next.selected = updates.story;
  const opened = points.find(point => point.id === next.story);
  if (opened && !matches(opened, next)) next.story = null;
  const picked = points.find(point => point.id === next.selected);
  if (picked && !matches(picked, next)) next.selected = null;
  if (next.story) markCommunityVisited(next.story);
  else if (next.selected) markCommunityVisited(next.selected);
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
    detail: `${regions[point.district].names[t.index]}${localeSeparator(t.index)}${pointStory(point)[1]}`,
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

const contentRetryText = ["資料尚未載入，請再試一次。", "Content could not load. Please try again.", "자료를 불러오지 못했습니다. 다시 시도해 주세요.", "データを読み込めませんでした。もう一度お試しください。"];
async function applySearch(updates) {
  if (updates.query && !fullSearchReady) {
    const input = searchInput.value, previousState = state;
    try { await ensureContent("search"); }
    catch { byId("search-status").textContent = contentRetryText[t.index]; return; }
    if (input !== searchInput.value || previousState !== state) return;
  }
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
  finderSelectedDistrict = next.district;
  history.pushState(null, "", stateUrl(next));
  state = next;
  searchInput.value = state.query;
  searchClear.hidden = !state.query;
  render();
  const note = byId("ai-search-note");
  if (note?.hidden && payload.summary) {
    note.textContent = payload.summary;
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

function localizedText(value, idx) {
  if (Array.isArray(value)) return value[idx] || value[0] || "";
  return value ? String(value) : "";
}

function renderFinder() {
  const finder = byId("my-community-finder");
  if (!finder) return;
  const idx = t.index;
  const copy = finderCopy[idx] || finderCopy[0];
  const headingEl = byId("finder-heading");
  const subEl = byId("finder-sub");
  if (headingEl) headingEl.textContent = copy.heading;
  if (subEl) subEl.textContent = copy.sub;

  const jumpsNav = byId("finder-jumps");
  if (jumpsNav) {
    jumpsNav.setAttribute("aria-label", copy.jumpsLabel);
    for (const pill of jumpsNav.querySelectorAll(".finder-jump-pill[data-finder-jump]")) {
      const kind = pill.dataset.finderJump;
      const labelEl = pill.querySelector(".finder-jump-label");
      if (labelEl && copy.jumps[kind]) labelEl.textContent = copy.jumps[kind];
      if (kind === "wrb" && typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.wrbSystem) {
        const wrb = SITE_CONFIG.wrbSystem;
        const params = new URLSearchParams();
        params.set("v", wrb.defaultView);
        pill.href = safeContentUrl(`${wrb.baseUrl}?${params.toString()}`);
      }
    }
  }

  const activeDistrict = finderSelectedDistrict;
  const counts = new Map();
  for (const point of points) {
    counts.set(point.district, (counts.get(point.district) || 0) + 1);
  }
  const districtGrid = byId("finder-district-grid");
  if (districtGrid) {
    districtGrid.setAttribute("aria-label", copy.districtsLabel);
    const activeDistricts = FINDER_DISTRICTS.filter(dist => (counts.get(dist.id) || 0) > 0);
    districtGrid.innerHTML = activeDistricts.map(dist => {
      const count = counts.get(dist.id) || 0;
      const name = (regions[dist.id]?.names[idx]) || dist.names[idx] || dist.names[0];
      const isSelected = activeDistrict === dist.id;
      return `<button type="button" class="finder-dist-pill" data-finder-district="${escapeHtml(dist.id)}" aria-pressed="${isSelected}">
        <span>${escapeHtml(name)}</span>
        <span class="finder-dist-count">${count}</span>
      </button>`;
    }).join("");
  }

  const step2 = byId("finder-step2");
  const communityGrid = byId("finder-community-grid");
  const collapseBtn = byId("finder-collapse");
  if (collapseBtn) collapseBtn.textContent = copy.collapse;
  if (step2 && communityGrid) {
    const matching = activeDistrict
      ? points.filter(point => point.district === activeDistrict)
        .sort((a, b) => (a.id === 13 ? -1 : b.id === 13 ? 1 : csvNumber(a) - csvNumber(b)))
      : [];
    if (matching.length) {
      const distName = regions[activeDistrict]?.names[idx] || activeDistrict;
      const step2Title = byId("finder-step2-title");
      if (step2Title) step2Title.textContent = copy.step2(distName, matching.length);
      const currentId = state.story ?? state.selected;
      communityGrid.innerHTML = matching.map(point => {
        const [name] = pointStory(point);
        const num = csvNumber(point);
        const theme = themes[point.theme];
        const isSelected = currentId === point.id;
        return `<button type="button" class="finder-comm-chip${isSelected ? " is-selected" : ""}${point.id === 13 ? " is-featured" : ""}" data-finder-story="${escapeHtml(point.id)}" style="${escapeHtml(themeStyle(theme))}">
          <span class="finder-comm-num" aria-hidden="true">${escapeHtml(point.id === 13 ? "★" : num)}</span>
          <span class="finder-comm-name">${escapeHtml(name)}</span>
        </button>`;
      }).join("");
      step2.hidden = false;
    } else {
      const step2Title = byId("finder-step2-title");
      if (step2Title) step2Title.textContent = "";
      communityGrid.replaceChildren();
      step2.hidden = true;
    }
  }
}

const inlineVideo = ["http:", "https:"].includes(location.protocol);
const youtubeWatchLabels = ["在 YouTube 播放", "Play on YouTube", "YouTube에서 재생", "YouTube で再生"];

function videoWatchUrl(videoId) {
  return "https://www.youtube.com/watch?v=" + encodeURIComponent(videoId);
}

function buildVideoEmbedUrl(videoId, playlistId, autoplay) {
  const params = new URLSearchParams();
  if (playlistId) params.set("list", playlistId);
  if (autoplay) params.set("autoplay", "1");
  params.set("rel", "0");
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
}

function syncVideoNowPlaying(item, idx) {
  const vp = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG.videoPlaylist : null;
  const nowBadge = byId("video-now-badge");
  const nowTitle = byId("video-now-title");
  const nowTag = byId("video-now-tag");
  const description = byId("video-description");
  description.hidden = !item?.sceneDescription;
  if (!description.hidden) {
    byId("video-description-label").textContent = ["影片畫面摘要與字幕", "Scene description and captions", "주요 장면과 자막", "主な場面と字幕"][idx];
    byId("video-description-text").textContent = localizedText(item.sceneDescription, idx);
    const unknown = ["查核時 YouTube 播放器未列出可選字幕。", "YouTube listed no selectable captions when checked.", "확인 당시 YouTube 플레이어에 선택 가능한 자막이 없었습니다.", "確認時、YouTube プレーヤーに選択式の字幕はありませんでした。"];
    let status = unknown[idx];
    if (item.autoCaption) {
      const languages = { en: ["英語", "English", "영어", "英語"], ja: ["日語", "Japanese", "일본어", "日本語"], ko: ["韓語", "Korean", "한국어", "韓国語"], ru: ["俄語", "Russian", "러시아어", "ロシア語"] };
      const language = languages[item.autoCaption][idx];
      status = [language+"自動字幕可在 YouTube 播放器的字幕選單開啟，內容未經校訂。", "The YouTube captions menu offers automatic captions in "+language+". Their accuracy has not been reviewed.", "YouTube 자막 메뉴에서 "+language+" 자동 자막을 켤 수 있습니다. 자막은 별도로 검수하지 않았습니다.", "YouTube の字幕メニューから"+language+"の自動字幕を選択できます。内容は未校正です。"][idx];
    }
    byId("video-caption-status").textContent = status;
  }
  if (nowBadge && vp?.nowPlaying) {
    nowBadge.textContent = byId("video-cover").hidden ? localizedText(vp.nowPlaying, idx) : ["所選影片", "Selected video", "선택한 영상", "選択中の動画"][idx];
  }
  const titleText = item ? localizedText(item.title, idx) : localizedText(vp?.title, idx);
  const cover = byId("video-cover");
  const playLabel = inlineVideo ? ["播放影片", "Play video", "영상 재생", "動画を再生"][idx] : youtubeWatchLabels[idx];
  cover.setAttribute("aria-label", playLabel + " · " + titleText);
  byId("video-cover-label").textContent = playLabel;
  if (item) {
    if (!inlineVideo) cover.href = videoWatchUrl(item.id);
    byId("video-cover-img").src = "video-posters/" + encodeURIComponent(item.id) + ".jpg";
  }
  const tagText = item ? localizedText(item.tag, idx) : "";
  if (nowTitle) nowTitle.textContent = titleText;
  if (nowTag) {
    nowTag.textContent = tagText;
    nowTag.hidden = !tagText;
  }
  return titleText;
}

function selectPlaylistVideo(videoId, { autoplay = true } = {}) {
  if (typeof SITE_CONFIG === "undefined" || !SITE_CONFIG.videoPlaylist) return;
  const vp = SITE_CONFIG.videoPlaylist;
  const items = Array.isArray(vp.items) ? vp.items : [];
  const item = items.find(entry => entry.id === videoId);
  if (!item) return;
  activeVideoId = item.id;
  const idx = t.index;
  byId("video-cover").hidden = inlineVideo;
  const titleText = syncVideoNowPlaying(item, idx);
  const iframe = byId("video-player");
  if (iframe && inlineVideo) {
    iframe.title = titleText || localizedText(vp.title, idx);
    iframe.hidden = false;
    iframe.src = buildVideoEmbedUrl(item.id, vp.id, autoplay);
  }
  const listEl = byId("video-playlist-list");
  if (listEl) {
    const buttons = listEl.querySelectorAll(".video-playlist-item[data-video-id]");
    buttons.forEach((btn, i) => {
      const isPlaying = btn.dataset.videoId === activeVideoId;
      btn.classList.toggle("is-playing", isPlaying);
      if (isPlaying) btn.setAttribute("aria-current", "true");
      else btn.removeAttribute("aria-current");
      const idxBadge = btn.querySelector(".video-item-idx");
      if (idxBadge) idxBadge.textContent = isPlaying ? "▶" : String(i + 1);
    });
  }
}

function renderVideoCard() {
  if (typeof SITE_CONFIG === "undefined" || !SITE_CONFIG.videoPlaylist) return;
  const vp = SITE_CONFIG.videoPlaylist;
  const idx = t.index;
  const items = Array.isArray(vp.items) ? vp.items : [];
  const kicker = byId("video-kicker");
  const title = byId("video-card-title");
  const link = byId("video-playlist-link");
  const note = byId("video-card-note");
  const playlistHeading = byId("video-playlist-heading");
  const playlistCount = byId("video-playlist-count");
  const playlistList = byId("video-playlist-list");
  const iframe = byId("video-player");

  if (kicker) kicker.textContent = localizedText(vp.kicker, idx);
  if (title) title.textContent = localizedText(vp.title, idx);
  if (link) {
    link.href = safeContentUrl(vp.url);
    link.replaceChildren(localizedText(vp.openPlaylist, idx) + " ", decorativeIcon("↗"));
  }
  if (note) note.textContent = localizedText(vp.note, idx);
  if (playlistHeading) playlistHeading.textContent = localizedText(vp.playlistHeading, idx);
  if (playlistCount) {
    const countFn = vp.itemCount?.[idx] || vp.itemCount?.[0];
    playlistCount.textContent = items.length && typeof countFn === "function" ? countFn(items.length) : "";
    playlistCount.hidden = !items.length;
  }

  if (items.length && (!activeVideoId || !items.some(entry => entry.id === activeVideoId))) {
    activeVideoId = items[0].id;
  }
  const current = items.find(entry => entry.id === activeVideoId) || items[0] || null;
  const currentTitle = syncVideoNowPlaying(current, idx);

  if (iframe) iframe.title = currentTitle || localizedText(vp.title, idx);

  if (playlistList) {
    playlistList.innerHTML = items.map((item, i) => {
      const isPlaying = current && item.id === current.id;
      const itemTitle = localizedText(item.title, idx);
      const itemTag = localizedText(item.tag, idx);
      const tag = inlineVideo ? "button" : "a";
      const action = inlineVideo ? 'type="button"' : `href="${videoWatchUrl(item.id)}" target="_blank" rel="noopener noreferrer"`;
      return `<li>
        <${tag} ${action} class="video-playlist-item${isPlaying ? " is-playing" : ""}" data-video-id="${escapeHtml(item.id)}"${isPlaying ? ' aria-current="true"' : ""}>
          <span class="video-item-idx" aria-hidden="true">${escapeHtml(isPlaying ? "▶" : i + 1)}</span>
          <span class="video-item-thumb"><img src="video-posters/${encodeURIComponent(item.id)}.jpg" alt="" loading="lazy" decoding="async" width="160" height="90"></span>
          <span class="video-item-meta">
            <strong class="video-item-title">${escapeHtml(itemTitle)}</strong>
            ${itemTag ? `<span class="video-item-tag">${escapeHtml(itemTag)}</span>` : ""}
          </span>
        </${tag}>
      </li>`;
    }).join("");
  }
}

function renderInteractiveHub() {
  const idx = t.index;
  const copy = hubCopy[idx] || hubCopy[0];
  const kicker = byId("hub-kicker");
  const title = byId("hub-title");
  const lead = byId("hub-lead");
  if (kicker) kicker.textContent = copy.kicker;
  if (title) title.textContent = copy.title;
  if (lead) lead.textContent = copy.lead;
  const gamesCard = byId("hub-games-card");
  if (gamesCard) {
    const entries = typeof changxingGameEntries === "function" ? changxingGameEntries(idx) : "";
    gamesCard.innerHTML = `<p class="hub-card-kicker">${escapeHtml(copy.gamesKicker)}</p>
      <h3>${escapeHtml(copy.gamesTitle)}</h3>
      <p class="hub-card-lead">${escapeHtml(copy.gamesLead)}</p>
      <div class="hub-game-buttons">${entries}</div>
      <p class="hub-card-note">${escapeHtml(copy.gamesNote)}</p>
      <a class="hub-demo-link" data-story="13" href="${escapeHtml(stateUrl({ ...state, selected: 13, story: 13 }))}">${escapeHtml(copy.gamesSiteLink)} <span aria-hidden="true">→</span></a>`;
  }
}

function renderControls(scopedPoints) {
  themeFilters.innerHTML = themeIds.map(id => {
    const theme = themes[id];
    return `<button type="button" class="theme-button" data-theme="${escapeHtml(id)}" aria-pressed="${escapeHtml(state.theme === id)}"${theme ? ` style="${escapeHtml(themeStyle(theme))}"` : ""}>
      ${theme ? `<span class="theme-dot" aria-hidden="true"></span>${escapeHtml(theme.names[t.index])}` : escapeHtml(t.allThemes)}
    </button>`;
  }).join("");

  const options = filterDistrictIds.map(id => `<option value="${escapeHtml(id)}">${escapeHtml(regions[id].names[t.index])}</option>`);
  districtFilter.innerHTML = `<option value="">${escapeHtml(t.allDistricts)}</option>${options.join("")}`;
  districtFilter.value = state.district;
  byId("basin-label").textContent = label("basin");
  byId("basin-filter").innerHTML = `<option value="">${escapeHtml(label("allBasins"))}</option>`
    + Object.entries(basinNames).map(([id, names]) => `<option value="${escapeHtml(id)}">${escapeHtml(names[t.index])}</option>`).join("");
  byId("basin-filter").value = state.basin;
  byId("district-label").textContent = t.district;

  if (communityFilter) {
    const byCsv = [...scopedPoints].sort((a, b) => csvNumber(a) - csvNumber(b));
    byId("community-label").textContent = t.community;
    communityFilter.innerHTML = `<option value="">${escapeHtml(t.allCommunities(byCsv.length))}</option>`
      + byCsv.map(point => {
        const num = csvNumber(point);
        const name = pointStory(point)[0];
        const dist = regions[point.district].names[t.index];
        return `<option value="${escapeHtml(point.id)}">${num}. ${escapeHtml(name)}${localeSeparator(t.index)}${escapeHtml(dist)}${point.id === 13 ? " ★" : ""}</option>`;
      }).join("");
    const activeId = state.selected ?? state.story;
    communityFilter.value = activeId && byCsv.some(point => point.id === activeId) ? String(activeId) : "";
  }

  themeFilters.setAttribute("aria-label", t.themes);
  byId("reset-map").hidden = !state.theme && !state.district && !state.query && !state.basin && !state.selected;
  byId("reset-map").textContent = t.reset;
}

function renderPassportPill() {
  const mapTop = document.querySelector(".map-top");
  if (!mapTop) return;
  let pill = byId("passport-pill");
  if (!pill) {
    pill = document.createElement("span");
    pill.id = "passport-pill";
    pill.className = "passport-pill";
    pill.setAttribute("role", "status");
    pill.setAttribute("aria-live", "polite");
    const mapTitle = byId("map-title");
    if (mapTitle && mapTitle.parentElement === mapTop) mapTitle.insertAdjacentElement("afterend", pill);
    else mapTop.prepend(pill);
  }
  const visitedCount = points.reduce((sum, point) => sum + (visitedIds.has(point.id) ? 1 : 0), 0);
  pill.dataset.visitedCount = String(visitedCount);
  pill.dataset.totalCount = String(points.length);
  pill.title = t.passportTitle;
  pill.innerHTML = `<span class="passport-icon" aria-hidden="true">🧭</span><span class="passport-text">${escapeHtml(t.passport(visitedCount, points.length))}</span>`;
}

function renderSwipeHint() {
  const scroller = byId("map-scroll");
  if (!scroller) return;
  const host = document.querySelector(".map-stage") || scroller.parentElement;
  if (!host) return;
  let hint = byId("map-swipe-hint");
  if (!hint) {
    hint = document.createElement("div");
    hint.id = "map-swipe-hint";
    hint.className = "map-swipe-hint";
    hint.setAttribute("aria-hidden", "true");
    if (scroller.parentElement === host) host.insertBefore(hint, scroller);
    else host.prepend(hint);
  }
  hint.textContent = t.swipeHint;
  const hideHint = swipeHintDismissed || mapFitMode;
  hint.classList.toggle("is-dismissed", hideHint);
  hint.hidden = hideHint;
}

function syncMobileMapTools() {
  const copy = mapMobileCopy[t.index] || mapMobileCopy[0];
  const tip = byId("map-mobile-tip");
  const toggle = byId("map-fit-toggle");
  const scroller = byId("map-scroll");
  if (tip) tip.replaceChildren(decorativeIcon("📱"), " ", fitActive() ? [
    "點選地圖上的行政區，再從下方清單選擇社區。",
    "Choose a district on the map, then a community from the list below.",
    "지도에서 행정구를 고른 후 아래 목록에서 마을을 선택하세요.",
    "地図上で行政区を選び、下の一覧から地域を選んでください。"
  ][t.index] : copy.tip);
  byId("district-display").hidden = fitActive();
  if (toggle) {
    toggle.textContent = mapFitMode ? copy.fitOn : copy.fitOff;
    toggle.setAttribute("aria-pressed", String(mapFitMode));
  }
  if (scroller) scroller.classList.toggle("is-fit", mapFitMode);
}

function renderMap() {
  byId("district-display").textContent = ["行政區名", "District names", "행정구 이름", "行政区名"][t.index];
  renderPassportPill();
  syncMobileMapTools();
  renderSwipeHint();
  const overview = fitActive();
  const fitFilters = { ...state, district: "" };
  const available = overview ? points.filter(point => matches(point, fitFilters)) : [];
  byId("district-layer").innerHTML = Object.entries(regions).map(([id, region]) => {
    const style = positionStyle(region);
    const name = region.names[t.index];
    if (overview) {
      const count = available.filter(point => point.district === id).length;
      const total = t.count(count);
      return `<button type="button" class="map-district-group" data-district="${escapeHtml(id)}" style="${escapeHtml(style)}"
        aria-label="${escapeHtml(name)}${localeSeparator(t.index)}${total}" aria-controls="map-fit-communities" aria-expanded="${escapeHtml(state.district === id)}" ${count ? "" : "disabled"}>
        <span>${escapeHtml(name)}</span><b aria-hidden="true">${count}</b></button>`;
    }
    return `<button type="button" class="district-label" data-featured-district="${Boolean(region.filter)}" data-district="${escapeHtml(id)}" style="${escapeHtml(style)}" aria-pressed="${escapeHtml(state.district === id)}">${escapeHtml(name)}</button>`;
  }).join("");
  syncDistrictLayer();
  const fitList = byId("map-fit-communities");
  fitList.hidden = !overview || !state.district;
  fitList.innerHTML = fitList.hidden ? "" : available.filter(point => point.district === state.district)
    .map(point => `<button type="button" class="finder-comm-chip" data-fit-story="${escapeHtml(point.id)}">${escapeHtml(pointStory(point)[0])}</button>`).join("");

  const activePinId = state.story ?? state.selected;
  byId("pin-layer").innerHTML = points.map(point => {
    const theme = themes[point.theme];
    const num = csvNumber(point);
    const isVisited = visitedIds.has(point.id);
    const pinLabel = `${num}. ${pointStory(point)[0]}${localeSeparator(t.index)}${regions[point.district].names[t.index]}${localeSeparator(t.index)}${theme.names[t.index]}`;
    const enabled = matches(point, state);
    const featured = point.id === 13;
    const isSelected = enabled && point.id === activePinId;
    const caption = pointStory(point)[0];
    const guide = featured || point.id === 2 || point.id === 10;
    const waterways = guide ? communityForStory.get(point.id).basins.map(key =>
      basinNames[key][t.index].replace(/流域$| basin$| 유역$/, "")).join(t.index === 1 || t.index === 2 ? ", " : "、") : "";
    const ariaParts = [pinLabel, waterways, isVisited ? t.visitedLabel : ""].filter(Boolean).join(localeSeparator(t.index));
    return `<button type="button" class="map-pin${enabled ? "" : " is-muted"}${featured ? " demo-pin" : ""}${isSelected ? " is-selected" : ""}${isVisited ? " is-visited" : ""}" data-pin="${escapeHtml(point.id)}" data-category="${escapeHtml(point.theme)}"
      style="${escapeHtml(positionStyle(point))};${escapeHtml(themeStyle(theme))}" aria-label="${escapeHtml(ariaParts)}" title="${escapeHtml(pinLabel)}"
      ${enabled ? "" : 'disabled aria-hidden="true"'} ${isSelected ? 'aria-current="true"' : ""}>
      <span aria-hidden="true"><b>${escapeHtml(featured ? "★" : num)}</b></span><em aria-hidden="true">${escapeHtml(caption)}${guide ? `<small>${escapeHtml(waterways)}</small>` : ""}</em></button>`;
  }).join("");

  byId("phase-list").innerHTML = t.phases.map(([title, phaseLabel], index) => (
    `<li><span class="phase-icon" aria-hidden="true">${escapeHtml(phaseSymbols[index])}</span><span><b>${escapeHtml(title)}</b><small>${escapeHtml(phaseLabel)}</small></span></li>`
  )).join("");
}

function renderList(results) {
  const compact = mobile.matches && !state.theme && !state.district && !state.basin && !state.query && results.length > 8;
  const visible = compact && !showAllStories ? results.slice(0, 8) : results;
  const items = visible.map(point => {
    const theme = themes[point.theme];
    const [name, headline] = pointStory(point);
    const num = csvNumber(point);
    const statusBadge = point.id === 13 ? "" : `<span class="status-pill status-pill--building">${escapeHtml(t.statusBuilding)}</span>`;
    const snippet = aiSearchOverride && aiSearchOverride.query === state.query && aiSearchOverride.snippets?.[point.id]
      ? `<span class="ai-match-snippet">${escapeHtml(aiSearchOverride.snippets[point.id])}</span>` : "";
    const wsBtn = waterStatusButtonHtml(point.id, t.index);
    return `<li class="story-item" style="${escapeHtml(themeStyle(theme))}">
      <a class="story-card" data-story="${escapeHtml(point.id)}" href="${escapeHtml(stateUrl({ ...state, selected: point.id, story: point.id }))}" style="${escapeHtml(themeStyle(theme))}">
        ${cardPhotoHtml(point.id)}
        <span class="story-number" aria-hidden="true">${num}</span>
        <span>
          <strong class="story-name">${escapeHtml(name)}</strong>
          <span class="story-subtitle">${escapeHtml(headline)}</span>
          <span class="story-meta">${escapeHtml([regions[point.district].names[t.index], !point.profileOnly && theme.names[t.index]].filter(Boolean).join(localeSeparator(t.index)))}</span>
          ${statusBadge}
          ${snippet}
        </span>
        <span class="story-arrow" aria-hidden="true">↗</span>
      </a>
      ${wsBtn ? `<div class="story-card-actions">${wsBtn}</div>` : ""}
    </li>`;
  }).join("");
  const content = results.length
    ? `<ul class="story-list">${items}</ul>`
    : `<div class="empty-state"><p>${escapeHtml(t.empty)}</p><button type="button" data-reset class="text-button">${escapeHtml(t.reset)}</button></div>`;
  storyPanel.innerHTML = `<div class="panel-header">
      <h2 id="story-heading" tabindex="-1">${escapeHtml(t.stories)}</h2>
      <p class="result-count">${escapeHtml(t.count(results.length))}</p>
    </div>
    ${content}`;
  if (compact) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "text-button story-list-toggle";
    toggle.dataset.toggleStories = "";
    toggle.setAttribute("aria-expanded", String(showAllStories));
    toggle.setAttribute("aria-controls", "community-story-list");
    storyPanel.querySelector(".story-list").id = "community-story-list";
    toggle.textContent = showAllStories
      ? ["收合社區清單", "Show fewer communities", "마을 목록 접기", "地域一覧を閉じる"][t.index]
      : [`展開全部 ${results.length} 處社區`, `Show all ${results.length} communities`, `마을 ${results.length}곳 전체 보기`, `全${results.length}地域を表示`][t.index];
    storyPanel.append(toggle);
  }
}

function previewExcerpt(paragraphs) {
  if (!paragraphs || !paragraphs.length) return profileOnlyNote[t.index];
  const [first] = splitFirstSentence(paragraphs[0]);
  const limit = t.index === 1 ? 190 : 120;
  return first.length > limit ? `${first.slice(0, limit).trim()}…` : first;
}

function renderPreview(point) {
  const heading = `<h2 id="preview-heading">${escapeHtml(t.preview)}</h2>`;
  if (!point) {
    storyPreview.innerHTML = `${heading}<p class="empty-state">${escapeHtml(t.empty)}</p>`;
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
  const statusBadge = point.id === 13 ? "" : `<span class="status-pill status-pill--building">${escapeHtml(t.statusBuilding)}</span>`;
  const photos = row ? communityGallery(row, 4) : [];
  const photoGalleryHtml = photos.length
    ? `<ul class="preview-gallery">${photos.map(photo => `<li><a href="${escapeHtml(safeContentUrl(photo.src))}" target="_blank" rel="noopener noreferrer"><img src="${escapeHtml(safeContentUrl(photo.thumb))}" alt="${escapeHtml(storyPhotoAlt(photo, name, t.index))}" loading="lazy" decoding="async"></a></li>`).join("")}</ul>`
    : `<p class="preview-no-photos">${escapeHtml(t.previewNoPhotos)}</p>`;
  const gamesHtml = point.id === 13 && typeof changxingGameEntries === "function"
    ? `<section class="preview-section preview-games-wrap" aria-label="${escapeHtml(t.previewGames)}">
        <h4 class="preview-subhead">${escapeHtml(t.previewGames)}</h4>
        <div class="preview-games">${changxingGameEntries(t.index)}</div>
      </section>` : "";
  const wsBtn = waterStatusButtonHtml(point.id, t.index);

  storyPreview.innerHTML = `${heading}
    <div class="preview-content" style="${escapeHtml(themeStyle(theme))}">
      <div class="preview-meta">
        <span class="story-number" aria-hidden="true">${num}</span>
        <p class="story-meta">${escapeHtml([district, basinsText].filter(Boolean).join(localeSeparator(t.index)))}</p>
        ${statusBadge}
      </div>
      <section class="preview-section preview-intro" aria-label="${escapeHtml(t.previewIntro)}">
        <h3 id="preview-title" tabindex="-1">${escapeHtml(name)}</h3>
        ${typeText ? `<p class="preview-type">${escapeHtml(typeText)}${escapeHtml(!point.profileOnly ? ` · ${theme.names[t.index]}` : "")}</p>` : ""}
        <p class="preview-lead">${escapeHtml(lead)}</p>
      </section>
      <section class="preview-section preview-photos" aria-label="${escapeHtml(t.previewPhotos)}">
        <h4 class="preview-subhead">${escapeHtml(t.previewPhotos)}</h4>
        ${photoGalleryHtml}
      </section>
      <section class="preview-section preview-story" aria-label="${escapeHtml(t.previewStory)}">
        <h4 class="preview-subhead">${escapeHtml(t.previewStory)}</h4>
        <p class="preview-story-title"><strong>${escapeHtml(title)}</strong></p>
        <p class="preview-story-excerpt">${escapeHtml(previewExcerpt(paragraphs))}</p>
        ${actions.length ? `<ul class="preview-actions">${actions.map(action => `<li>${escapeHtml(action)}</li>`).join("")}</ul>` : ""}
      </section>
      ${gamesHtml}
      <div class="preview-cta-row">
        <a class="preview-link" data-story="${escapeHtml(point.id)}" href="${escapeHtml(stateUrl({ ...state, selected: point.id, story: point.id }))}">${escapeHtml(t.enterCommunity)} <span aria-hidden="true">→</span></a>
        ${wsBtn}
      </div>
    </div>`;
}

function renderStory(point, results) {
  ensureStyle("story");
  const [, , , , actions] = pointStory(point);
  const theme = themes[point.theme];
  const next = results[(results.indexOf(point) + 1) % results.length];
  const nextLabel = next && pointStory(next)[0];
  const sourceNote = point.id === 13 ? changxingEditorial[t.index] : point.id >= communityPageBase ? communityPageSource(point.id, t.index) : supplementalStoryIds.includes(point.id) ? t.supplementNote : t.draftSource;
  const sources = storyReferences[point.id] ?? [];

  storyPanel.innerHTML = `<article class="story-detail story-page" style="${escapeHtml(themeStyle(theme))}">
      <nav class="story-nav" aria-label="${escapeHtml(t.storyNavLabel)}">
        <a class="back-to-map" data-back-map href="${escapeHtml(stateUrl({ ...state, story: null }))}"><span aria-hidden="true">← </span>${escapeHtml(t.backToMap)}</a>
        <a class="back-link" data-back href="${escapeHtml(stateUrl({ ...state, story: null }))}"><span aria-hidden="true">← </span>${escapeHtml(t.back)}</a>
      </nav>
      ${storyPageHtml(point, t.index)}
      ${point.id === 13 ? (typeof changxingExtrasHtml === "function" ? changxingExtrasHtml(t.index) : "") : communityExtrasHtml(point.id, t.index, actions)}
      <section class="related"><h3>${escapeHtml(label("related"))}</h3><div class="basin-links">${basinLinks(communityForStory.get(point.id))}</div></section>
      <p class="story-source">${escapeHtml(sourceNote)}</p>
      ${sources.map(([url, names]) => `<p class="story-source"><a href="${escapeHtml(safeContentUrl(url))}" target="_blank" rel="noopener noreferrer" lang="${escapeHtml(t.locale)}">${escapeHtml(names[t.index])} <span aria-hidden="true">↗</span></a></p>`).join("")}
      <div class="story-footer-nav">
        <a class="back-to-map" data-back-map href="${escapeHtml(stateUrl({ ...state, story: null }))}"><span aria-hidden="true">← </span>${escapeHtml(t.backToMap)}</a>
        ${next && next.id !== point.id ? `<a class="next-story" data-story="${escapeHtml(next.id)}" href="${escapeHtml(stateUrl({ ...state, selected: next.id, story: next.id }))}">${escapeHtml(t.next)}${localeSeparator(t.index)}${escapeHtml(nextLabel)} <span aria-hidden="true">→</span></a>` : ""}
      </div>
    </article>`;
}

function render() {
  t = translations[state.lang];
  const idx = t.index;
  const brandTitle = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.brand?.title?.[idx]) || t.brand;
  const fullTitle = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.brand?.pageTitle?.[idx]) || t.title;
  const brandIntro = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.brand?.intro?.[idx]) || t.intro;
  const mapHeading = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.brand?.mapTitle?.[idx]) || t.map;

  document.documentElement.lang = t.locale;
  document.title = fullTitle;
  byId("skip-link").textContent = t.skip;
  byId("brand-title").textContent = brandTitle;
  byId("page-title").textContent = brandTitle;
  byId("intro-text").textContent = brandIntro;
  byId("map-title").textContent = mapHeading;
  byId("story-jump").replaceChildren(t.browseStories + " ", decorativeIcon("↓"));
  byId("scale-note").textContent = t.scale;
  byId("phase-title").textContent = t.phaseTitle;
  byId("project-note").textContent = t.project;
  const policy = byId("policy-links");
  const policyCopy = [
    ["網站政策", "隱私權保護政策", "網站安全政策", "政府網站資料開放宣告"],
    ["Website policies", "Privacy policy", "Website security policy", "Government website open data declaration"],
    ["웹사이트 정책", "개인정보 보호정책", "웹사이트 보안정책", "정부 웹사이트 자료 개방 선언"],
    ["サイトポリシー", "プライバシーポリシー", "サイトセキュリティポリシー", "政府ウェブサイトのデータ開放宣言"],
  ][idx];
  policy.setAttribute("aria-label", policyCopy[0]);
  [...policy.children].forEach((link, i) => { link.textContent = policyCopy[i + 1]; });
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
    state.district && regions[state.district].names[idx],
    state.basin && basinNames[state.basin][idx],
    selected && pointStory(selected)[0],
    state.theme && themes[state.theme].names[idx],
  ].filter(Boolean);
  byId("filter-toggle").textContent = [["篩選", "Filters", "필터", "絞り込み"][idx], ...applied].join(localeSeparator(t.index));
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
  byId("quick-search").innerHTML = `<span>${escapeHtml(label("quick"))}</span>
    <button type="button" data-featured>${escapeHtml(stories[13][idx][0])}</button>
    <button type="button" data-basin="xinjie">${escapeHtml(basinNames.xinjie[idx])}</button>
    <button type="button" data-basin="laojie">${escapeHtml(basinNames.laojie[idx])}</button>`;
  renderFinder();
  renderMap();
  renderVideoCard();
  renderInteractiveHub();
  document.documentElement.dataset.view = opened ? "detail" : "home";
  byId("filter-status").textContent = filtered.length ? t.count(filtered.length) : t.empty;
  renderPreview(opened ?? selected ?? filtered.find(point => point.id === 13) ?? filtered[0]);
  if (opened && !loadedStories.has(opened.id)) {
    ensureStyle("story");
    const [name, title, lead] = pointStory(opened);
    storyPanel.innerHTML = `<article class="story-page" aria-busy="true"><h2 id="story-heading" tabindex="-1">${escapeHtml(name)}</h2><p>${escapeHtml(title)}</p><p>${escapeHtml(lead)}</p></article>`;
    const current = state;
    ensureContent(opened.id).then(() => {
      if (state !== current) return;
      const focusHeading = document.activeElement === byId("story-heading");
      renderStory(opened, filtered);
      if (focusHeading) byId("story-heading")?.focus({ preventScroll: true });
    }).catch(() => {
      if (state === current && storyPanel.firstElementChild?.hasAttribute("aria-busy")) {
        storyPanel.firstElementChild.removeAttribute("aria-busy");
        const retry = document.createElement("button");
        retry.textContent = contentRetryText[t.index];
        retry.onclick = render;
        storyPanel.firstElementChild.append(retry);
      }
    });
  } else if (opened) renderStory(opened, filtered);
  else renderList(filtered);
  const showDirectory = Boolean(state.district || state.basin || state.query);
  byId("directory-heading").textContent = label("directory");
  byId("directory").hidden = !showDirectory;
  if (showDirectory) {
    renderDirectory();
    byId("directory-details").open = true;
  } else {
    byId("directory-details").open = false;
    byId("directory-count").textContent = "";
    byId("directory-empty").textContent = label("noCommunity");
    byId("directory-list").replaceChildren();
  }
  document.title = opened ? `${pointStory(opened)[0]}${localeSeparator(t.index)}${pointStory(opened)[1]} | ${brandTitle}` : fullTitle;
  document.querySelector('meta[name="description"]').content = opened ? pointStory(opened)[2] : brandIntro + " " + label("searchHint");
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    const base = new URL("./", canonical.href);
    const url = new URL(opened ? `story-${opened.id}.html` : "./", base).href;
    canonical.href = url;
    const csv = opened && communityForStory.get(opened.id)?.id;
    const image = new URL(csv && communityPhotos[csv]?.length ? "share/community-" + csv + ".jpg" : "share/map.jpg", base).href;
    for (const [property, value] of Object.entries({
      "og:title": document.title, "og:description": document.querySelector('meta[name="description"]').content,
      "og:url": url, "og:image": image, "og:type": opened ? "article" : "website",
      "og:locale": ["zh_TW", "en_US", "ko_KR", "ja_JP"][t.index],
    })) document.querySelector(`meta[property="${property}"]`).content = value;
    for (const key of ["title", "description", "image"]) {
      document.querySelector(`meta[name="twitter:${key}"]`).content = document.querySelector(`meta[property="og:${key}"]`).content;
    }
  }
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
  finderSelectedDistrict = "";
  navigate({ theme: "", district: "", basin: "", query: "", selected: null, story: null });
}

// Section 1: Compact Archipelago-native Community Finder event wiring
const finderEl = byId("my-community-finder");
if (finderEl) {
  finderEl.addEventListener("click", event => {
    const jumpBtn = event.target.closest("button.finder-jump-pill[data-finder-jump]");
    if (jumpBtn) {
      const kind = jumpBtn.dataset.finderJump;
      const behavior = reduceMotionPref() ? "auto" : "smooth";
      if (kind === "games") {
        const hub = byId("interactive-hub");
        if (hub) hub.scrollIntoView({ behavior, block: "start" });
        const hubTitle = byId("hub-title");
        if (hubTitle) {
          if (!hubTitle.hasAttribute("tabindex")) hubTitle.setAttribute("tabindex", "-1");
          hubTitle.focus({ preventScroll: true });
        }
      } else if (kind === "video") {
        const videoCard = byId("community-video-card");
        if (videoCard) videoCard.scrollIntoView({ behavior, block: "start" });
        byId("video-card-title")?.focus({ preventScroll: true });
      }
      return;
    }
    if (event.target.closest("#finder-collapse")) {
      const previousDistrict = finderSelectedDistrict;
      finderSelectedDistrict = "";
      renderFinder();
      finderEl.querySelector(`[data-finder-district="${previousDistrict}"]`)?.focus();
      return;
    }
    const distBtn = event.target.closest(".finder-dist-pill[data-finder-district]");
    if (distBtn && !distBtn.disabled) {
      const distId = distBtn.dataset.finderDistrict;
      finderSelectedDistrict = finderSelectedDistrict === distId ? "" : distId;
      if (state.district === finderSelectedDistrict) renderFinder();
      navigate({ district: finderSelectedDistrict, story: null, selected: null });
      return;
    }
    const commBtn = event.target.closest(".finder-comm-chip[data-finder-story]");
    if (commBtn) {
      const id = Number(commBtn.dataset.finderStory);
      const point = points.find(item => item.id === id);
      if (!point) return;
      navigate({
        story: id, selected: id,
        theme: state.theme === point.theme ? state.theme : "",
        basin: communityForStory.get(id).basins.includes(state.basin) ? state.basin : "",
        query: matches(point, { query: state.query }) ? state.query : "",
      });
      focusStoryPanel();
    }
  });
}

// Section 2.5: Interactive YouTube Video Playlist event wiring
if (inlineVideo) {
  const coverLink = byId("video-cover");
  const playButton = document.createElement("button");
  playButton.type = "button";
  playButton.className = coverLink.className;
  playButton.id = coverLink.id;
  playButton.append(...coverLink.childNodes);
  coverLink.replaceWith(playButton);
  playButton.addEventListener("click", () => {
    selectPlaylistVideo(activeVideoId);
    byId("video-player").focus();
  });
}
const videoPlaylistList = byId("video-playlist-list");
if (videoPlaylistList) {
  videoPlaylistList.addEventListener("click", event => {
    const itemBtn = event.target.closest(".video-playlist-item[data-video-id]");
    if (!itemBtn) return;
    selectPlaylistVideo(itemBtn.dataset.videoId, { autoplay: true });
  });
}

// Item 9: Mobile map Fit-to-Screen toggle
const mapFitToggle = byId("map-fit-toggle");
if (mapFitToggle) {
  mapFitToggle.addEventListener("click", () => {
    mapFitMode = !mapFitMode;
    renderMap();
  });
}

function refreshSearchChoices() {
  showSearchSuggestions();
  if (searchInput.value.trim() && !fullSearchReady) ensureContent("search").then(() => {
    if (document.activeElement === searchInput && !searchPopup.hidden) showSearchSuggestions();
  }).catch(() => { byId("search-status").textContent = contentRetryText[t.index]; });
}
searchInput.addEventListener("focus", refreshSearchChoices);
searchInput.addEventListener("click", () => {
  if (searchPopup.hidden) showSearchSuggestions();
});
searchInput.addEventListener("input", event => {
  if (event.isComposing) return;
  if (!searchInput.value.trim() && state.query) navigate({ query: "", selected: null, story: null });
  refreshSearchChoices();
});
searchInput.addEventListener("compositionend", refreshSearchChoices);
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
  byId("district-layer").inert = !fitActive() && mobile.matches && !byId("pin-layer").hidden;
}
mobile.addEventListener("change", render);
mapToolsViewport.addEventListener("change", renderMap);
byId("map-fit-communities").addEventListener("click", event => {
  const button = event.target.closest("[data-fit-story]");
  if (button) openStory(Number(button.dataset.fitStory));
});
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
  if (fitActive()) {
    const next = byId("map-fit-communities").querySelector("button") ||
      byId("district-layer").querySelector(`[data-district="${id}"]`);
    next?.focus();
    return;
  }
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
  if (event.target.closest("[data-toggle-stories]")) {
    showAllStories = !showAllStories;
    render();
    (showAllStories ? storyPanel.querySelector(".story-item:nth-child(9) a") : storyPanel.querySelector("[data-toggle-stories]"))?.focus();
    return;
  }
  // Item 16: smooth scroll to #sp-stories without mutating location.hash (fixes return-to-home bug).
  const jumpStoriesBtn = event.target.closest("[data-jump-stories]");
  if (jumpStoriesBtn) {
    event.preventDefault();
    const targetSection = byId("sp-stories");
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: reduceMotionPref() ? "auto" : "smooth", block: "start" });
      const titleEl = byId("sp-stories-title");
      if (titleEl) {
        if (!titleEl.hasAttribute("tabindex")) titleEl.setAttribute("tabindex", "-1");
        titleEl.focus({ preventScroll: true });
      }
    }
    return;
  }
  const cheerBtn = event.target.closest(".sp-cheer-btn[data-cheer-id]");
  if (cheerBtn) {
    const storyId = Number(cheerBtn.dataset.cheerId);
    const nextCount = typeof incrementCommunityCheer === "function" ? incrementCommunityCheer(storyId) : 1;
    const copy = typeof storyPageCopy !== "undefined" ? storyPageCopy[t.index] : null;
    cheerBtn.classList.add("is-cheered");
    cheerBtn.setAttribute("aria-pressed", "true");
    const countEl = cheerBtn.querySelector(".sp-cheer-count");
    if (countEl) {
      countEl.textContent = String(nextCount);
      countEl.hidden = false;
    }
    const feedback = cheerBtn.closest(".sp-cheer-bar")?.querySelector(".sp-cheer-feedback");
    if (feedback && copy) {
      feedback.textContent = copy.cheerThanks(nextCount);
      feedback.hidden = false;
    }
    return;
  }
  if (event.target.closest("[data-reset]")) {
    clearFilters();
    focusStoryPanel();
    return;
  }
  const link = event.target.closest("a[data-story], a[data-back], a[data-back-map]");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (link.hasAttribute("data-back-map")) {
    navigate({ story: null });
    const mapTarget = byId("map-section") || document.querySelector(".map-card") || byId("map-scroll");
    mapTarget?.scrollIntoView({ behavior: reduceMotionPref() ? "auto" : "smooth", block: "start" });
    const mapTitle = byId("map-title");
    if (mapTitle) {
      if (!mapTitle.hasAttribute("tabindex")) mapTitle.setAttribute("tabindex", "-1");
      mapTitle.focus({ preventScroll: true });
    }
    return;
  }
  if (link.hasAttribute("data-back")) {
    const id = state.story;
    navigate({ story: null });
    storyPanel.querySelector(`[data-story="${id}"]`)?.focus();
    return;
  }
  openStory(Number(link.dataset.story));
}
storyPanel.addEventListener("click", handleStoryLink);
let printDetails = [];
window.addEventListener("beforeprint", () => {
  for (const details of storyPanel.querySelectorAll(".story-detail details:not([open])")) {
    details.open = true;
    printDetails.push(details);
  }
});
window.addEventListener("afterprint", () => {
  for (const details of printDetails) details.open = false;
  printDetails = [];
});
storyPreview.addEventListener("click", handleStoryLink);
byId("directory").addEventListener("click", handleStoryLink);
byId("ai-search-note")?.addEventListener("click", handleStoryLink);
byId("interactive-hub")?.addEventListener("click", handleStoryLink);

const mapScroller = byId("map-scroll");
if (mapScroller) {
  let userScrolledMap = false;
  let scrollOriginLeft = null;
  const markMapGesture = () => {
    if (!userScrolledMap) scrollOriginLeft = mapScroller.scrollLeft;
    userScrolledMap = true;
  };
  mapScroller.addEventListener("pointerdown", markMapGesture, { passive: true });
  mapScroller.addEventListener("touchstart", markMapGesture, { passive: true });
  mapScroller.addEventListener("wheel", markMapGesture, { passive: true });
  mapScroller.addEventListener("keydown", event => {
    if (["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(event.key)) markMapGesture();
  });
  mapScroller.addEventListener("scroll", () => {
    if (swipeHintDismissed || !userScrolledMap) return;
    if (Math.abs(mapScroller.scrollLeft - (scrollOriginLeft ?? 0)) <= 8) return;
    swipeHintDismissed = true;
    const hint = byId("map-swipe-hint");
    if (hint) {
      hint.classList.add("is-dismissed");
      hint.hidden = true;
    }
  }, { passive: true });
}

byId("home-link").addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  clearFilters();
  window.scrollTo(0, 0);
  byId("page-title").tabIndex = -1;
  byId("page-title").focus({ preventScroll: true });
});
byId("skip-link").addEventListener("click", event => {
  event.preventDefault();
  byId("main").setAttribute("tabindex", "-1");
  byId("main").focus();
});
window.addEventListener("popstate", () => {
  state = locationState();
  finderSelectedDistrict = state.district || "";
  if (state.story) markCommunityVisited(state.story);
  else if (state.selected) markCommunityVisited(state.selected);
  render();
  const heading = byId(state.story ? "story-heading" : "page-title");
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
});

for (const key of ["access", "easy", "dark", "contrast"]) {
  const pref = `flood-map-${key}`;
  let value = key === "dark" && matchMedia("(prefers-color-scheme: dark)").matches;
  try {
    const saved = localStorage.getItem(pref);
    if (saved !== null) value = saved === "true";
  } catch { /* Storage may be unavailable when opened as a local file. */ }
  document.documentElement.dataset[key] = String(value);
  byId(`${key}-mode`).addEventListener("click", () => {
    const next = String(document.documentElement.dataset[key] !== "true");
    const keys = key === "access" ? ["access", "easy", "contrast"] : [key];
    for (const changed of keys) {
      document.documentElement.dataset[changed] = next;
      try { localStorage.setItem(`flood-map-${changed}`, next); } catch {}
    }
    syncAccessPreference();
    render();
  });
}
function syncAccessPreference() {
  const prefs = document.documentElement.dataset;
  const active = String(prefs.easy === "true" && prefs.contrast === "true");
  if (prefs.access === active) return;
  prefs.access = active;
  try { localStorage.setItem("flood-map-access", active); } catch {}
}
syncAccessPreference();
window.addEventListener("pageshow", event => {
  if (!event.persisted) return;
  for (const key of ["easy", "dark", "contrast"]) {
    try {
      const saved = localStorage.getItem(`flood-map-${key}`);
      if (saved !== null) document.documentElement.dataset[key] = saved;
    } catch {}
  }
  syncAccessPreference();
  render();
});
render();
document.addEventListener("DOMContentLoaded", () => {
  if (state.query && !fullSearchReady) {
    const route = location.href;
    ensureContent("search").then(() => {
      if (location.href === route && !aiSearchOverride) { state = locationState(); render(); }
    }).catch(() => { byId("search-status").textContent = contentRetryText[t.index]; });
  } else if (state.story) render();
});
