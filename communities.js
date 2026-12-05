"use strict";

const basinNames = {
  nankan: ["南崁溪流域", "Nankan River basin", "난칸시 유역", "南崁渓流域"],
  laojie: ["老街溪流域", "Laojie Creek basin", "라오제시 유역", "老街渓流域"],
  xinjie: ["新街溪流域", "Xinjie Creek basin", "신제시 유역", "新街渓流域"],
  shezi: ["社子溪流域", "Shezi Creek basin", "서쯔시 유역", "社子渓流域"],
  canals: ["桃園大圳與石門大圳支流", "Taoyuan and Shimen canal branches", "타오위안·스먼 대수로 지류", "桃園大圳・石門大圳の支流"],
  dahan: ["大漢溪流域", "Dahan River basin", "다한시 유역", "大漢渓流域"],
  puxin: ["埔心溪流域", "Puxin Creek basin", "푸신시 유역", "埔心渓流域"],
  tamsui: ["淡水河流域", "Tamsui River basin", "단수이강 유역", "淡水河流域"],
  daku: ["大堀溪流域", "Daku Creek basin", "다쿠시 유역", "大堀渓流域"],
  fulin: ["富林溪流域", "Fulin Creek basin", "푸린시 유역", "富林渓流域"],
};

// Keyed by the CSV's stable item number. Associations keep their official source names.
const storyByCommunity = { 7: 9, 14: 4, 17: 7, 18: 1, 20: 12, 21: 5, 24: 11,
  25: 6, 26: 3, 37: 10, 38: 8, 40: 2, 41: 13 };
for (const page of communityPages) storyByCommunity[page.csv] = communityPageBase + page.csv;
// Taoyuan City's 114-year assessment lists the full name of record 35 (s=1722996).
const communities = communityRows.map(([id, districtName, sourceName, waterway]) => ({
  id, name: id === 35 ? "桃園市上華自主防災協會" : sourceName, waterway, story: storyByCommunity[id],
  district: Object.keys(regions).find(key => regions[key].names[0] === districtName),
  basins: Object.keys(basinNames).filter(key => waterway.includes(basinNames[key][0])),
}));
const communityForStory = new Map(communities.filter(row => row.story).map(row => [row.story, row]));


const readingLabels = {
  easy: ["高齡友善版", "Easy reading", "큰 글씨 간편 보기", "やさしい表示"],
  dark: ["深色模式", "Dark mode", "다크 모드", "ダークモード"],
  more: ["展開故事全文", "Show more", "이야기 전문 보기", "全文を表示"],
  less: ["收合故事全文", "Show less", "접기", "閉じる"],
  contrast: ["高對比", "High contrast", "고대비", "ハイコントラスト"],
  access: ["無障礙模式", "Accessibility mode", "접근성 모드", "アクセシビリティモード"],
  read: ["朗讀故事", "Read story aloud", "이야기 듣기", "物語を読み上げる"],
  stopRead: ["停止朗讀", "Stop reading", "읽기 중지", "読み上げを停止"],
  pauseRead: ["暫停朗讀", "Pause reading", "읽기 일시 정지", "読み上げを一時停止"],
  resumeRead: ["繼續朗讀", "Resume reading", "계속 읽기", "読み上げを再開"],
  slowRead: ["慢速朗讀", "Read slowly", "천천히 읽기", "ゆっくり読み上げる"],
  newTab: ["另開新視窗", "Opens in a new tab", "새 창에서 열림", "新しいタブで開きます"],
  noVoice: ["此瀏覽器沒有支援語音朗讀。", "This browser does not support speech.", "이 브라우저는 음성 읽기를 지원하지 않습니다.", "このブラウザは読み上げに対応していません。"],
  basin: ["流域", "River basin", "유역", "流域"],
  allBasins: ["全部流域", "All basins", "전체 유역", "すべての流域"],
  related: ["查看同流域社區", "Explore communities in this basin", "같은 유역의 마을 보기", "同じ流域の地域を見る"],
  directory: ["社區與鄰近流域", "Communities and waterways", "마을과 인근 수계", "地域と近隣の水系"],
  directoryCount: ["筆社區資料", "community records", "개 마을 자료", "件の地域情報"],
  noCommunity: ["目前條件查無社區資料。", "No communities match these filters.", "조건에 맞는 마을이 없습니다.", "条件に合う地域はありません。"],
  quick: ["常用搜尋", "Quick searches", "추천 검색", "よく使う検索"],
  searchHint: ["找社區、行政區、流域或主題", "Find a community, district, basin or theme", "마을·행정구·유역·주제 검색", "地域名・行政区・流域・テーマで検索"],
  ai: ["用裝置上的 AI 找關鍵字", "Find a keyword with on-device AI", "기기 AI로 검색어 찾기", "端末のAIで検索語を探す"],
  thinking: ["正在尋找相關關鍵字…", "Finding a relevant keyword…", "관련 검색어를 찾는 중…", "関連する検索語を探しています…"],
  aiEmpty: ["請輸入想找的內容。", "Enter what you want to find.", "찾을 내용을 입력하세요.", "探したい内容を入力してください。"],
  aiFallback: ["已用原文搜尋。", "Searched for your original text.", "입력한 내용으로 검색했습니다.", "入力した文で検索しました。"],
  aiFound: ["搜尋關鍵字", "Search keyword", "검색어", "検索語"],
  statusBuilding: ["網站建置中", "Website Under Construction", "웹사이트 구축 중", "ウェブサイト構築中"],
};

const label = key => readingLabels[key][t.index];

function communitySearchText(row) {
  return [row.name, row.waterway, ...regions[row.district].names,
    ...row.basins.flatMap(key => basinNames[key]),
    ...(row.story ? stories[row.story].map(story => story[0]) : [])].join(" ");
}

function basinLinks(row) {
  return row.basins.map(key => {
    const href = stateUrl({ lang: state.lang, basin: key });
    return `<a class="basin-link" data-basin="${escapeHtml(key)}" href="${escapeHtml(safeContentUrl(href))}" aria-label="${escapeHtml(basinNames[key][t.index])}${localeSeparator(t.index)}${escapeHtml(label("related"))}">${escapeHtml(basinNames[key][t.index])}</a>`;
  }).join("");
}

function renderDirectory() {
  byId("directory-heading").textContent = label("directory");
  const rows = communities.filter(row => {
    if (state.district && row.district !== state.district) return false;
    if (state.basin && !row.basins.includes(state.basin)) return false;
    if (row.story) return matches(points.find(point => point.id === row.story), state);
    return !state.theme && normalizeSearch(state.query).split(/\s+/)
      .every(term => normalizeSearch(communitySearchText(row)).includes(term));
  });
  byId("directory-count").textContent = `${rows.length} ${label("directoryCount")}`;
  byId("directory-empty").textContent = label("noCommunity");
  byId("directory-empty").hidden = rows.length > 0;
  byId("directory-list").innerHTML = rows.map(row => {
    const name = row.story ? stories[row.story][t.index][0] : row.name;
    const statusBadge = row.story === 13 ? "" : `<span class="status-pill status-pill--building">${escapeHtml(label("statusBuilding"))}</span>`;
    const nameHtml = row.story
      ? `<a data-story="${escapeHtml(row.story)}" href="${escapeHtml(stateUrl({ ...state, selected: row.story, story: row.story }))}">${escapeHtml(row.id)}. ${escapeHtml(name)}</a>`
      : `<span lang="zh-Hant">${escapeHtml(row.id)}. ${escapeHtml(name)}</span>`;
    const sourceName = t.index === 0 && row.story && !row.name.endsWith(stories[row.story][0][0])
      ? `<small lang="zh-Hant">${escapeHtml(row.name)}</small>` : "";
    const tributary = t.index === 0 && row.waterway.includes("(") ? `<small lang="zh-Hant">${escapeHtml(row.waterway)}</small>` : "";
    return `<li data-community="${escapeHtml(row.id)}"><span class="district-name">${escapeHtml(regions[row.district].names[t.index])}</span><strong>${nameHtml}</strong>${statusBadge}
      ${sourceName}${tributary}${directoryPhotosHtml(row)}<div class="basin-links">${basinLinks(row)}</div></li>`;
  }).join("");
}

function viewDirectory() {
  byId("directory-details").open = true;
  byId("directory").scrollIntoView({ block: "start" });
  byId("directory-heading").focus({ preventScroll: true });
}
