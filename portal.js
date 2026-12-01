"use strict";

const portalCopy = [
  ["了解社區如何監測水情與通報，再依行政區或流域尋找社區、閱讀防災故事。", "監測通報", "找我的社區", "體驗長興里水門防汛", "首頁導覽", "累計瀏覽量暫無資料", (n,d) => `自 ${d} 起累計瀏覽 ${n} 次`],
  ["Explore how communities monitor and report floods. Find local stories by district or river basin.", "Monitoring and reporting", "Find my community", "Try the Changxing floodgate game", "Home navigation", "Page views unavailable", (n,d) => `${n} page views since ${d}`],
  ["지역의 수위 관측과 신고 활동을 살펴보고 행정구나 유역으로 방재 이야기를 찾아보세요.", "관측 및 신고", "우리 지역 찾기", "창싱리 수문 체험", "홈 탐색", "누적 조회수 집계 대기 중", (n,d) => `${d}부터 누적 조회수 ${n}회`],
  ["地域の水位監視と通報活動を知り、行政区や流域から防災の取り組みを探せます。", "監視・通報", "地域を探す", "長興里の水門ゲーム", "ホームの案内", "累計閲覧数は現在取得できません", (n,d) => `${d}からの累計閲覧数 ${n}回`]
];
let viewSummary;
let lastPage;
let requestNumber = 0;
function renderViews() {
  const copy = portalCopy[t.index];
  byId("public-views").textContent = viewSummary
    ? copy[6](viewSummary.total.toLocaleString(t.locale), viewSummary.since) : copy[5];
}
async function recordPage(page) {
  const sequence = ++requestNumber;
  if (!["http:", "https:"].includes(location.protocol)) return;
  try {
    const response = await fetch("api/views/" + page, {method: "POST"});
    if (!response.ok) throw new Error();
    const data = await response.json();
    if (sequence === requestNumber && Number.isSafeInteger(data.total) && data.since) viewSummary = data;
  } catch {
    if (sequence === requestNumber) viewSummary = null;
  }
  renderViews();
}
function updatePortal() {
  const copy = portalCopy[t.index];
  byId("intro-text").textContent = copy[0];
  ["portal-alerts", "portal-find", "portal-game"].forEach((id, i) => byId(id).textContent = copy[i + 1]);
  byId("portal-find").parentElement.setAttribute("aria-label", copy[4]);
  byId("trail-home").textContent = ["首頁", "Home", "홈", "ホーム"][t.index];
  const story = state.story && points.find(point => point.id === state.story);
  const selected = !story && state.selected && points.find(point => point.id === state.selected);
  byId("trail-current").textContent = (story
    ? [regions[story.district].names[t.index], stories[story.id][t.index][0]]
    : [
      state.theme && themes[state.theme].names[t.index],
      state.district && regions[state.district].names[t.index],
      state.basin && basinNames[state.basin][t.index],
      selected ? stories[selected.id][t.index][0] : t.stories
    ]).filter(Boolean).join(" › ");
  renderViews();
  const page = state.story || "home";
  if (lastPage !== page) {
    lastPage = page;
    recordPage(page);
  }
}
byId("trail-home").onclick = event => {
  event.preventDefault();
  clearFilters();
  byId("home-link").focus();
};
byId("portal-alerts").onclick = () => {
  navigate({theme: "alerts", district: "", basin: "", query: "", selected: null, story: null});
  focusStoryPanel();
};
byId("portal-find").onclick = () => {
  clearFilters();
  if (mobile.matches) byId("filter-toggle").setAttribute("aria-expanded", "true");
  districtFilter.focus();
};
byId("portal-game").onclick = () => {
  navigate({theme: "", district: "", basin: "", query: "", selected: 13, story: 13});
  focusStoryPanel();
  const trigger = storyPanel.querySelector("[data-changxing-gates]");
  trigger.focus();
  openChangxingGame(trigger);
};
document.addEventListener("map-rendered", updatePortal);
updatePortal();
