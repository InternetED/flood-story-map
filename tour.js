"use strict";

// First-visit guided tour. Non-modal dialog at the bottom of the screen; the current target is outlined.
// The reopen button stays available, and the tour is remembered in localStorage (flood-map-tour).
const tourCopy = [
  {
    open: "新手導覽", title: "網站導覽", skip: "略過", next: "下一步", back: "上一步", done: "開始探索",
    step: (n, total) => `第 ${n} 步，共 ${total} 步`,
    steps: [
      ["歡迎來到桃園防災社區地圖", "這裡有 41 處水患自主防災社區的故事。右上角可以切換晴天或暴雨，看看首頁的心情。", ".masthead"],
      ["圖釘就是社區", "點一個圖釘就能讀到那個社區的防災故事；顏色代表防災主題。手機上可以左右滑動地圖。", "#map-scroll"],
      ["用搜尋快速找到社區", "輸入社區名、行政區或主題，也可以按「找我的社區」用行政區和流域篩選。", ".search-tools"],
      ["不知道從哪裡開始？", "做個 30 秒小測驗，看看你是哪一種防災守護者，並拿到推薦閱讀的社區。", "#persona"],
      ["讓畫面更好讀", "字太小、對比不夠或想換語言，都可以在這裡切換：無障礙模式、高齡友善版、深色模式、高對比，以及中、英、韓、日四種語言。", ".site-header .header-inner"]
    ]
  },
  {
    open: "Tour", title: "Site tour", skip: "Skip", next: "Next", back: "Back", done: "Start exploring",
    step: (n, total) => `Step ${n} of ${total}`,
    steps: [
      ["Welcome to the Taoyuan flood resilience map", "Stories from 41 flood-resilient communities live here. Use the top-right switch to flip the home page between sunny and stormy.", ".masthead"],
      ["Each pin is a community", "Select a pin to read that community's story. Colors show the flood-prevention theme. On a phone, swipe the map sideways.", "#map-scroll"],
      ["Search to find a community", "Type a community, district or theme, or press “Find my community” to filter by district and river basin.", ".search-tools"],
      ["Not sure where to start?", "Take the 30-second quiz to see which kind of flood guardian you are and get stories to read first.", "#persona"],
      ["Make it easier to read", "If text is small, contrast is low or you prefer another language, switch here: accessibility mode, senior-friendly view, dark mode, high contrast, and Chinese, English, Korean or Japanese.", ".site-header .header-inner"]
    ]
  },
  {
    open: "둘러보기", title: "사이트 안내", skip: "건너뛰기", next: "다음", back: "이전", done: "탐색 시작",
    step: (n, total) => `${total}단계 중 ${n}단계`,
    steps: [
      ["타오위안 방재 마을 지도에 오신 것을 환영합니다", "수해 자율방재 마을 41곳의 이야기가 있습니다. 오른쪽 위 스위치로 홈 화면을 맑음과 폭우로 바꿔 보세요.", ".masthead"],
      ["핀 하나가 마을 하나", "핀을 선택하면 그 마을의 방재 이야기를 읽을 수 있습니다. 색은 방재 주제를 뜻합니다. 휴대폰에서는 지도를 좌우로 밀어 보세요.", "#map-scroll"],
      ["검색으로 마을 찾기", "마을, 행정구, 주제를 입력하거나 ‘우리 지역 찾기’로 행정구와 유역별로 걸러 보세요.", ".search-tools"],
      ["어디서 시작할지 모르겠다면?", "30초 테스트로 나는 어떤 방재 지킴이인지 알아보고 먼저 읽을 마을을 추천받으세요.", "#persona"],
      ["더 읽기 쉽게", "글씨가 작거나 대비가 부족하거나 다른 언어가 필요하면 여기서 바꿀 수 있습니다: 접근성 모드, 큰 글씨 간편 보기, 다크 모드, 고대비, 중·영·한·일 4개 언어.", ".site-header .header-inner"]
    ]
  },
  {
    open: "ガイド", title: "サイトの案内", skip: "スキップ", next: "次へ", back: "戻る", done: "はじめる",
    step: (n, total) => `${total}ステップ中 ${n}`,
    steps: [
      ["桃園防災マップへようこそ", "水害に備える自主防災の地区41か所の物語があります。右上のスイッチでホームを晴れと豪雨に切り替えられます。", ".masthead"],
      ["ピンが一つの地区です", "ピンを選ぶとその地区の防災の物語が読めます。色は防災のテーマです。スマートフォンでは地図を横にスワイプできます。", "#map-scroll"],
      ["検索で地区を探す", "地区名、行政区、テーマを入力するか、「地域を探す」で行政区や流域から絞り込めます。", ".search-tools"],
      ["どこから読めばいい？", "30秒クイズで防災の守り手タイプを知り、おすすめの地区から読み始めましょう。", "#persona"],
      ["読みやすくする", "文字が小さい、コントラストが足りない、別の言語がいいときはここで切り替えます：アクセシビリティモード、見やすい大きな表示、ダークモード、ハイコントラスト、中・英・韓・日の4言語。", ".site-header .header-inner"]
    ]
  }
];

(function initTour() {
  const root = document.documentElement;
  const storeKey = "flood-map-tour";
  let index = 0;
  let panel = null;
  let target = null;
  let opener = null;

  const launch = document.createElement("button");
  launch.type = "button";
  launch.className = "tour-launch";
  document.body.append(launch);

  const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches || root.dataset.access === "true";
  const remember = () => { try { localStorage.setItem(storeKey, "done"); } catch {} };
  const seen = () => { try { return localStorage.getItem(storeKey) === "done"; } catch { return true; } };

  function clearTarget() {
    if (target) target.classList.remove("tour-target");
    target = null;
  }
  function close(markSeen = true) {
    clearTarget();
    if (panel) panel.remove();
    panel = null;
    if (markSeen) remember();
    if (opener && document.contains(opener)) opener.focus();
    opener = null;
  }
  function show() {
    const copy = tourCopy[t.index];
    const total = copy.steps.length;
    const [heading, text, selector] = copy.steps[index];
    clearTarget();
    target = document.querySelector(selector);
    if (target && !target.hidden) {
      target.classList.add("tour-target");
      target.scrollIntoView({ block: "start", behavior: reduceMotion() ? "auto" : "smooth" });
    }
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "tour-panel";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-labelledby", "tour-heading");
      panel.addEventListener("keydown", event => { if (event.key === "Escape") close(); });
      panel.addEventListener("click", event => {
        const action = event.target.closest("[data-tour]")?.dataset.tour;
        if (action === "skip" || action === "done") close();
        if (action === "next") { index += 1; show(); }
        if (action === "back") { index -= 1; show(); }
      });
      document.body.append(panel);
    }
    panel.setAttribute("aria-label", copy.title);
    panel.innerHTML = `<p class="tour-step">${copy.step(index + 1, total)}</p>
      <h2 id="tour-heading" tabindex="-1">${heading}</h2>
      <p>${text}</p>
      <div class="tour-actions">
        <button type="button" data-tour="skip" class="tour-skip">${copy.skip}</button>
        <span class="tour-nav">
          ${index > 0 ? `<button type="button" data-tour="back">${copy.back}</button>` : ""}
          ${index + 1 < total ? `<button type="button" class="primary" data-tour="next">${copy.next}</button>` : `<button type="button" class="primary" data-tour="done">${copy.done}</button>`}
        </span>
      </div>`;
    panel.querySelector("#tour-heading").focus({ preventScroll: true });
  }
  function start() {
    if (panel) return;
    opener = document.activeElement;
    index = 0;
    show();
  }
  launch.addEventListener("click", start);
  document.addEventListener("map-rendered", () => {
    launch.textContent = tourCopy[t.index].open;
    launch.hidden = root.dataset.view === "detail";
    if (panel) show();
  });
  launch.textContent = tourCopy[t.index].open;
  launch.hidden = root.dataset.view === "detail";
  if (!seen() && !location.hash.includes("story=")) setTimeout(start, 900);
})();
