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
const VISITED_STORAGE_KEY = "flood_map_visited_v1";
let swipeHintDismissed = false;
let mapFitMode = false;
let finderSelectedDistrict = "";

// All 13 Taoyuan districts for the senior-friendly Section 1 finder (mirrors image17).
const FINDER_DISTRICTS = [
  { id: "taoyuan", names: ["桃園區", "Taoyuan", "타오위안구", "桃園区"] },
  { id: "zhongli", names: ["中壢區", "Zhongli", "중리구", "中壢区"] },
  { id: "bade", names: ["八德區", "Bade", "바더구", "八徳区"] },
  { id: "pingzhen", names: ["平鎮區", "Pingzhen", "핑전구", "平鎮区"] },
  { id: "guishan", names: ["龜山區", "Guishan", "구이산구", "亀山区"] },
  { id: "luzhu", names: ["蘆竹區", "Luzhu", "루주구", "蘆竹区"] },
  { id: "dayuan", names: ["大園區", "Dayuan", "다위안구", "大園区"] },
  { id: "daxi", names: ["大溪區", "Daxi", "다시구", "大渓区"] },
  { id: "longtan", names: ["龍潭區", "Longtan", "룽탄구", "龍潭区"] },
  { id: "yangmei", names: ["楊梅區", "Yangmei", "양메이구", "楊梅区"] },
  { id: "xinwu", names: ["新屋區", "Xinwu", "신우구", "新屋区"] },
  { id: "guanyin", names: ["觀音區", "Guanyin", "관인구", "観音区"] },
  { id: "fuxing", names: ["復興區", "Fuxing", "푸싱구", "復興区"] },
];

const finderCopy = [
  {
    heading: "您今天想了解什麼？",
    sub: "從自己的社區開始，認識生活周遭的防災大小事",
    easyBtn: "Aa 大字閱讀",
    primaryTitle: "找我的社區",
    primaryDesc: "看看我住的地方有哪些防災故事",
    quick: {
      rain: ["下大雨怎麼辦？", "水情整備與警戒資訊"],
      map: ["我的防災地圖", "探索桃園自主防災島"],
      stories: ["咱們社區的故事", "看看居民們的防災成果"],
      games: ["防災小挑戰", "一起動動腦、學防災"],
    },
    step1: "您住在哪一區？",
    step2: districtName => `選擇您的社區（${districtName}）`,
    countUnit: n => `${n} 處`,
    noDistrictCommunity: "目前尚無登錄社區",
    openStoryHint: "點此進入社區",
  },
  {
    heading: "What would you like to explore today?",
    sub: "Start with your own neighborhood to learn everyday flood preparedness",
    easyBtn: "Aa Large Text",
    primaryTitle: "Find My Community",
    primaryDesc: "See local flood-resilience stories where you live",
    quick: {
      rain: ["Heavy Rain Guide", "Alerts & Water Preparedness"],
      map: ["My Flood Map", "Explore Taoyuan Island Map"],
      stories: ["Community Stories", "See how neighbors stay ready"],
      games: ["Flood Challenge", "Play games & fun quiz"],
    },
    step1: "Which district do you live in?",
    step2: districtName => `Choose your community in ${districtName}`,
    countUnit: n => `${n}`,
    noDistrictCommunity: "No listed community yet",
    openStoryHint: "Open community",
  },
  {
    heading: "오늘 어떤 내용을 살펴볼까요?",
    sub: "내가 사는 동네부터 시작해 생활 속 방재 이야기를 알아보세요",
    easyBtn: "Aa 큰 글씨 읽기",
    primaryTitle: "내 마을 찾기",
    primaryDesc: "우리 동네의 방재 이야기를 바로 확인하세요",
    quick: {
      rain: ["폭우가 오면 어떻게 할까요?", "수해 대비 및 경보 정보"],
      map: ["우리 동네 방재 지도", "타오위안 자율방재섬 보기"],
      stories: ["우리 마을 이야기", "이웃들의 방재 성과 보기"],
      games: ["방재 미니 챌린지", "게임과 테스트로 배우기"],
    },
    step1: "어느 행정구에 살고 계신가요?",
    step2: districtName => `${districtName} 마을을 선택하세요`,
    countUnit: n => `${n}곳`,
    noDistrictCommunity: "등록된 마을 없음",
    openStoryHint: "마을 보기",
  },
  {
    heading: "今日は何を知りたいですか？",
    sub: "自分の地区から、暮らしのそばの防災ストーリーを見てみましょう",
    easyBtn: "Aa 大きな文字",
    primaryTitle: "わたしの地区を探す",
    primaryDesc: "住んでいる地域の防災ストーリーを見てみよう",
    quick: {
      rain: ["大雨のときはどうする？", "水情整備と警戒情報"],
      map: ["わたしの防災マップ", "桃園自主防災島を見る"],
      stories: ["地域の防災ストーリー", "住民の取り組みを見る"],
      games: ["防災ミニチャレンジ", "ゲームとクイズで学ぶ"],
    },
    step1: "どの行政区にお住まいですか？",
    step2: districtName => `地区を選んでください（${districtName}）`,
    countUnit: n => `${n}地区`,
    noDistrictCommunity: "登録地区なし",
    openStoryHint: "地区ページへ",
  },
];

const mapMobileCopy = [
  {
    tip: "📱 手機建議轉橫向瀏覽，或切換「全覽適配」一次看整座島",
    fitOn: "放大滑動",
    fitOff: "全覽適配",
  },
  {
    tip: "📱 Rotate sideways for a wider view, or tap “Fit Whole Island”",
    fitOn: "Zoom & Pan",
    fitOff: "Fit Whole Island",
  },
  {
    tip: "📱 가로 화면으로 보거나 ‘전체 화면 맞춤’으로 섬 전체를 한눈에 보세요",
    fitOn: "확대해서 이동",
    fitOff: "전체 화면 맞춤",
  },
  {
    tip: "📱 横向き表示、または「島全体を表示」で全体を一目で見られます",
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
    gamesSiteLink: "前往長興里示範社區頁 →",
  },
  {
    kicker: "PLAY TO BUILD RESILIENCE",
    title: "Interactive Flood Games & Fun Quiz",
    lead: "Jump straight into the Changxing 11-water-gate challenge with no login, or take our 30-second quiz to discover communities that match your interests.",
    gamesKicker: "CHANGXING FLOOD CHALLENGE",
    gamesTitle: "Protect 11 Water Gates & Experience a Volunteer’s Day",
    gamesLead: "Practice responding to heavy rain through real-time water gate controls and scenario questions. Includes 4 adjustable speed levels for both seniors and kids!",
    gamesNote: "Play as a flood crew member or everyday resident — keyboard friendly with slow-speed options.",
    gamesSiteLink: "Open Changxing Village demo page →",
  },
  {
    kicker: "놀이로 키우는 방재력",
    title: "방재 체험 게임 및 재미 테스트",
    lead: "로그인 없이 창싱리 11개 수문 방재 게임에 도전하거나, 30초 재미 테스트로 관심사에 맞는 마을 이야기를 찾아보세요.",
    gamesKicker: "창싱리 방재 실전 체험",
    gamesTitle: "수문 11곳을 지키며 방재 대원의 하루 체험하기",
    gamesLead: "폭우 상황에 맞춘 수문 조작과 시나리오 퀴즈로 이웃들의 협업 과정을 경험해 보세요. 4단계 속도 조절로 어르신과 어린이도 편하게 즐길 수 있습니다!",
    gamesNote: "방재 대원 또는 일반 시민 역할을 선택할 수 있으며 느린 속도 모드와 키보드 조작을 지원합니다.",
    gamesSiteLink: "창싱리 시범 마을 페이지 보기 →",
  },
  {
    kicker: "遊んで育む防災力",
    title: "防災チャレンジゲーム＆ミニクイズ",
    lead: "ログイン不要で長興里の11水門ゲームに挑戦したり、30秒ミニクイズで関心に合った地域の物語を見つけたりできます。",
    gamesKicker: "長興里・水防チャレンジ",
    gamesTitle: "11基の水門を守り、防災ボランティアの一日を体験",
    gamesLead: "豪雨時の水門操作とシナリオクイズで地域の連携を楽しく体験。4段階の速度調整に対応し、ご高齢の方もお子さまも無理なく遊べます！",
    gamesNote: "「防災隊員」または「一般市民」の視点を選べ、ゆっくりモードやキーボード操作にも対応しています。",
    gamesSiteLink: "長興里モデル地区ページを見る →",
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

function waterStatusButtonHtml(storyId, langIndex) {
  if (typeof window.communityWaterStatusLink !== "function") return "";
  const ws = window.communityWaterStatusLink(storyId, langIndex);
  if (!ws) return "";
  return `<a class="water-status-btn" href="${ws.url}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(ws.ariaLabel)}"><span aria-hidden="true">💧</span> ${escapeHtml(ws.label)} <span aria-hidden="true">↗</span></a>`;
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

function renderFinder() {
  const finder = byId("my-community-finder");
  if (!finder) return;
  const idx = t.index;
  const copy = finderCopy[idx] || finderCopy[0];
  byId("finder-heading").textContent = copy.heading;
  byId("finder-sub").textContent = copy.sub;
  const easyBtn = byId("finder-easy-toggle");
  if (easyBtn) {
    easyBtn.textContent = copy.easyBtn;
    easyBtn.setAttribute("aria-pressed", String(document.documentElement.dataset.easy === "true"));
  }
  byId("finder-primary-title").textContent = copy.primaryTitle;
  byId("finder-primary-desc").textContent = copy.primaryDesc;
  const quickGrid = byId("finder-quick-grid");
  if (quickGrid) {
    for (const card of quickGrid.querySelectorAll(".finder-quick-card[data-kind]")) {
      const pair = copy.quick[card.dataset.kind];
      if (!pair) continue;
      const strong = card.querySelector("strong");
      const small = card.querySelector("small");
      if (strong) strong.textContent = pair[0];
      if (small) small.textContent = pair[1];
    }
  }
  byId("finder-step1-title").textContent = copy.step1;

  const activeDistrict = state.district || finderSelectedDistrict;
  const counts = new Map();
  for (const point of points) {
    counts.set(point.district, (counts.get(point.district) || 0) + 1);
  }
  const districtGrid = byId("finder-district-grid");
  if (districtGrid) {
    districtGrid.innerHTML = FINDER_DISTRICTS.map(dist => {
      const count = counts.get(dist.id) || 0;
      const name = (regions[dist.id]?.names[idx]) || dist.names[idx] || dist.names[0];
      const isSelected = activeDistrict === dist.id && count > 0;
      return `<button type="button" class="finder-district-btn${count === 0 ? " is-empty" : ""}" data-finder-district="${dist.id}" aria-pressed="${isSelected}"${count === 0 ? ` disabled title="${escapeHtml(copy.noDistrictCommunity)}"` : ""}>
        <strong>${name}</strong>
        <small>${count > 0 ? copy.countUnit(count) : copy.noDistrictCommunity}</small>
      </button>`;
    }).join("");
  }

  const step2 = byId("finder-step2");
  const communityGrid = byId("finder-community-grid");
  if (step2 && communityGrid) {
    const matching = activeDistrict
      ? points.filter(point => point.district === activeDistrict)
        .sort((a, b) => (a.id === 13 ? -1 : b.id === 13 ? 1 : csvNumber(a) - csvNumber(b)))
      : [];
    if (matching.length) {
      const distName = regions[activeDistrict]?.names[idx] || activeDistrict;
      byId("finder-step2-title").textContent = copy.step2(distName);
      communityGrid.innerHTML = matching.map(point => {
        const [name, headline] = pointStory(point);
        const num = csvNumber(point);
        const theme = themes[point.theme];
        return `<button type="button" class="finder-community-btn" data-finder-story="${point.id}" style="${themeStyle(theme)}">
          <span class="finder-community-num" aria-hidden="true">${point.id === 13 ? "★" : num}</span>
          <span class="finder-community-text"><strong>${name}</strong><small>${headline}</small></span>
          <span class="finder-community-go" aria-hidden="true">→</span>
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

function renderVideoCard() {
  if (typeof SITE_CONFIG === "undefined" || !SITE_CONFIG.videoPlaylist) return;
  const vp = SITE_CONFIG.videoPlaylist;
  const idx = t.index;
  const kicker = byId("video-kicker");
  const title = byId("video-card-title");
  const link = byId("video-playlist-link");
  const note = byId("video-card-note");
  const iframe = byId("community-video-iframe");
  if (kicker) kicker.textContent = vp.kicker[idx] || vp.kicker[0];
  if (title) title.textContent = vp.title[idx] || vp.title[0];
  if (link) {
    link.href = vp.url;
    link.textContent = `${vp.openPlaylist[idx] || vp.openPlaylist[0]} ↗`;
  }
  if (note) note.textContent = vp.note[idx] || vp.note[0];
  if (iframe) {
    iframe.title = vp.title[idx] || vp.title[0];
    if (!iframe.getAttribute("src")) {
      iframe.src = vp.embedUrl;
    }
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
    gamesCard.innerHTML = `<p class="hub-card-kicker">${copy.gamesKicker}</p>
      <h3>${copy.gamesTitle}</h3>
      <p class="hub-card-lead">${copy.gamesLead}</p>
      <div class="hub-game-buttons">${entries}</div>
      <p class="hub-card-note">${copy.gamesNote}</p>
      <a class="hub-demo-link" data-story="13" href="${stateUrl({ ...state, selected: 13, story: 13 })}">${copy.gamesSiteLink}</a>`;
  }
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
  pill.innerHTML = `<span class="passport-icon" aria-hidden="true">🧭</span><span class="passport-text">${t.passport(visitedCount, points.length)}</span>`;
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
  if (tip) tip.textContent = copy.tip;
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
    const isVisited = visitedIds.has(point.id);
    const pinLabel = `${num}. ${pointStory(point)[0]} · ${regions[point.district].names[t.index]} · ${theme.names[t.index]}`;
    const enabled = matches(point, state);
    const featured = point.id === 13;
    const isSelected = enabled && point.id === activePinId;
    const caption = pointStory(point)[0];
    const guide = featured || point.id === 2 || point.id === 10;
    const waterways = guide ? communityForStory.get(point.id).basins.map(key =>
      basinNames[key][t.index].replace(/流域$| basin$| 유역$/, "")).join(t.index === 1 || t.index === 2 ? ", " : "、") : "";
    const ariaParts = [pinLabel, waterways, isVisited ? t.visitedLabel : ""].filter(Boolean).join(" · ");
    return `<button type="button" class="map-pin${enabled ? "" : " is-muted"}${featured ? " demo-pin" : ""}${isSelected ? " is-selected" : ""}${isVisited ? " is-visited" : ""}" data-pin="${point.id}" data-category="${point.theme}"
      style="${positionStyle(point)};${themeStyle(theme)}" aria-label="${ariaParts}" title="${pinLabel}"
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
    const wsBtn = waterStatusButtonHtml(point.id, t.index);
    return `<li class="story-item" style="${themeStyle(theme)}">
      <a class="story-card" data-story="${point.id}" href="${stateUrl({ ...state, selected: point.id, story: point.id })}" style="${themeStyle(theme)}">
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
      </a>
      ${wsBtn ? `<div class="story-card-actions">${wsBtn}</div>` : ""}
    </li>`;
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
  const wsBtn = waterStatusButtonHtml(point.id, t.index);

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
      <div class="preview-cta-row">
        <a class="preview-link" data-story="${point.id}" href="${stateUrl({ ...state, selected: point.id, story: point.id })}">${t.enterCommunity} <span aria-hidden="true">→</span></a>
        ${wsBtn}
      </div>
    </div>`;
}

function renderStory(point, results) {
  const [, , , , actions] = pointStory(point);
  const theme = themes[point.theme];
  const next = results[(results.indexOf(point) + 1) % results.length];
  const nextLabel = next && pointStory(next)[0];
  const sourceNote = point.id === 13 ? changxingEditorial[t.index] : point.id >= communityPageBase ? communityPageSource(point.id, t.index) : supplementalStoryIds.includes(point.id) ? t.supplementNote : t.draftSource;
  const sources = storyReferences[point.id] ?? [];

  storyPanel.innerHTML = `<article class="story-detail story-page" style="${themeStyle(theme)}">
      <nav class="story-nav" aria-label="${t.storyNavLabel}">
        <a class="back-to-map" data-back-map href="${stateUrl({ ...state, story: null })}"><span aria-hidden="true">← </span>${t.backToMap}</a>
        <a class="back-link" data-back href="${stateUrl({ ...state, story: null })}"><span aria-hidden="true">← </span>${t.back}</a>
      </nav>
      ${storyPageHtml(point, t.index)}
      ${point.id === 13 ? (typeof changxingExtrasHtml === "function" ? changxingExtrasHtml(t.index) : "") : communityExtrasHtml(point.id, t.index, actions)}
      <section class="related"><h3>${label("related")}</h3><div class="basin-links">${basinLinks(communityForStory.get(point.id))}</div></section>
      <p class="story-source">${sourceNote}</p>
      ${sources.map(([url, names]) => `<p class="story-source"><a href="${url}" target="_blank" rel="noopener noreferrer" lang="${t.locale}">${names[t.index]} ↗</a></p>`).join("")}
      <div class="story-footer-nav">
        <a class="back-to-map" data-back-map href="${stateUrl({ ...state, story: null })}"><span aria-hidden="true">← </span>${t.backToMap}</a>
        ${next && next.id !== point.id ? `<a class="next-story" data-story="${next.id}" href="${stateUrl({ ...state, selected: next.id, story: next.id })}">${t.next} · ${nextLabel} <span aria-hidden="true">→</span></a>` : ""}
      </div>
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
  byId("story-jump").textContent = `${t.browseStories} ↓`;
  byId("scale-note").textContent = t.scale;
  byId("phase-title").textContent = t.phaseTitle;
  byId("project-note").textContent = t.project;
  renderSiteContact(idx);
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
  byId("filter-toggle").textContent = [["篩選", "Filters", "필터", "絞り込み"][idx], ...applied].join(" · ");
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
    <button type="button" data-featured>${stories[13][idx][0]}</button>
    <button type="button" data-basin="xinjie">${basinNames.xinjie[idx]}</button>
    <button type="button" data-basin="laojie">${basinNames.laojie[idx]}</button>`;
  renderFinder();
  renderMap();
  renderVideoCard();
  renderInteractiveHub();
  document.documentElement.dataset.view = opened ? "detail" : "home";
  byId("filter-status").textContent = filtered.length ? t.count(filtered.length) : t.empty;
  renderPreview(opened ?? selected ?? filtered.find(point => point.id === 13) ?? filtered[0]);
  if (opened) renderStory(opened, filtered);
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
  document.title = opened ? `${pointStory(opened)[0]} · ${pointStory(opened)[1]} | ${brandTitle}` : fullTitle;
  document.querySelector('meta[name="description"]').content = opened ? pointStory(opened)[2] : brandIntro + " " + label("searchHint");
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
  finderSelectedDistrict = "";
  navigate({ theme: "", district: "", basin: "", query: "", selected: null, story: null });
}

// Section 1: Senior-Friendly Community Finder event wiring
const finderEl = byId("my-community-finder");
if (finderEl) {
  finderEl.addEventListener("click", event => {
    if (event.target.closest("#finder-easy-toggle")) {
      const next = String(document.documentElement.dataset.easy !== "true");
      document.documentElement.dataset.easy = next;
      try { localStorage.setItem("flood-map-easy", next); } catch { /* Keep for this page. */ }
      render();
      return;
    }
    const openPickerBtn = event.target.closest("#finder-open-picker");
    if (openPickerBtn) {
      const picker = byId("finder-picker");
      if (picker) {
        const wasHidden = picker.hidden;
        picker.hidden = false;
        openPickerBtn.setAttribute("aria-expanded", "true");
        picker.scrollIntoView({ behavior: reduceMotionPref() ? "auto" : "smooth", block: "nearest" });
        const firstDist = picker.querySelector(".finder-district-btn:not(:disabled)");
        if (wasHidden && firstDist) firstDist.focus({ preventScroll: true });
      }
      return;
    }
    const quickCard = event.target.closest(".finder-quick-card[data-kind]");
    if (quickCard) {
      const kind = quickCard.dataset.kind;
      const behavior = reduceMotionPref() ? "auto" : "smooth";
      if (kind === "rain") {
        navigate({ theme: "alerts", district: "", basin: "", query: "", selected: null, story: null });
        focusStoryPanel();
      } else if (kind === "map") {
        const mapTarget = byId("map-section");
        if (mapTarget) mapTarget.scrollIntoView({ behavior, block: "start" });
        byId("map-scroll")?.focus({ preventScroll: true });
      } else if (kind === "stories") {
        navigate({ story: null });
        focusStoryPanel();
      } else if (kind === "games") {
        const hub = byId("interactive-hub");
        if (hub) hub.scrollIntoView({ behavior, block: "start" });
        byId("hub-title")?.focus?.({ preventScroll: true });
      }
      return;
    }
    const distBtn = event.target.closest(".finder-district-btn[data-finder-district]");
    if (distBtn && !distBtn.disabled) {
      const distId = distBtn.dataset.finderDistrict;
      finderSelectedDistrict = state.district === distId ? "" : distId;
      navigate({ district: finderSelectedDistrict, story: null, selected: null });
      if (finderSelectedDistrict) {
        const step2 = byId("finder-step2");
        if (step2 && !step2.hidden) {
          step2.scrollIntoView({ behavior: reduceMotionPref() ? "auto" : "smooth", block: "nearest" });
        }
      }
      return;
    }
    const commBtn = event.target.closest(".finder-community-btn[data-finder-story]");
    if (commBtn) {
      openStory(Number(commBtn.dataset.finderStory));
    }
  });
}

// Item 9: Mobile map Fit-to-Screen toggle
const mapFitToggle = byId("map-fit-toggle");
if (mapFitToggle) {
  mapFitToggle.addEventListener("click", () => {
    mapFitMode = !mapFitMode;
    syncMobileMapTools();
    renderSwipeHint();
  });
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
