"use strict";

// The tour opens from its launch button and highlights one section at a time.
const tourCopy = [
  {
    open: "新手導覽",
    openLabel: "開啟 5 步驟互動網站導覽",
    title: "桃水鄰距離網站導覽",
    close: "關閉導覽",
    skip: "略過",
    back: "上一步",
    next: "下一步",
    done: "完成",
    stepLabel: (n, total) => `第 ${n} 步，共 ${total} 步`,
    steps: [
      [
        "01 找我的社區",
        "點選行政區與社區，快速進入住家防汛資訊與在地社區故事。",
        "#my-community-finder",
      ],
      [
        "桃園自主防災島",
        "點選島上的社區標記認識 41 處自主防災社區，也可依行政區、10 個流域或防災主題篩選。",
        "#map-section",
      ],
      [
        "AI 智慧搜尋社區故事",
        "輸入社區名、關鍵字或生活防汛提問，快速找出相關社區故事與實戰經驗。",
        "#map-search",
      ],
      [
        "防災互動遊戲與趣味測驗",
        "免登入直接體驗長興里 11 座水門防汛遊戲（可自調速度），還能做 30 秒趣味測驗找推薦社區。",
        "#interactive-hub",
      ],
      [
        "高齡大字、深色與四國語言",
        "一鍵切換無障礙模式、高齡友善大字、深色模式、高對比，以及中、英、韓、日四國語言。",
        "#reading-tools",
      ],
    ],
  },
  {
    open: "Tour",
    openLabel: "Open 5-step interactive site tour",
    title: "Taoyuan Flood Neighbors tour",
    close: "Close tour",
    skip: "Skip",
    back: "Back",
    next: "Next",
    done: "Done",
    stepLabel: (n, total) => `Step ${n} of ${total}`,
    steps: [
      [
        "01 Find My Community",
        "Pick your district and neighborhood to jump straight to local flood-preparedness info and stories.",
        "#my-community-finder",
      ],
      [
        "Taoyuan Flood-Resilient Island",
        "Tap community pins across the island to explore all 41 communities, or filter by district, one of 10 river basins, or preparedness theme.",
        "#map-section",
      ],
      [
        "AI Smart Story Search",
        "Type a neighborhood name, keyword, or everyday flood question to find matching community stories fast.",
        "#map-search",
      ],
      [
        "Interactive Games & Fun Quiz",
        "Play the Changxing 11-water-gate game with adjustable speed, or take the 30-second quiz to discover stories tailored to you.",
        "#interactive-hub",
      ],
      [
        "Large Text, Dark Mode & 4 Languages",
        "Switch accessibility mode, senior-friendly large text, dark mode, high contrast, and ZH/EN/KO/JA anytime.",
        "#reading-tools",
      ],
    ],
  },
  {
    open: "둘러보기",
    openLabel: "5단계 사이트 안내 열기",
    title: "타오위안 이웃 방재 사이트 안내",
    close: "안내 닫기",
    skip: "건너뛰기",
    back: "이전",
    next: "다음",
    done: "완료",
    stepLabel: (n, total) => `${total}단계 중 ${n}단계`,
    steps: [
      [
        "01 내 마을 찾기",
        "행정구와 마을을 선택해 우리 동네의 수해 대비 정보와 현장 이야기로 바로 이동해 보세요.",
        "#my-community-finder",
      ],
      [
        "타오위안 자율방재섬",
        "지도의 마을 핀을 눌러 41개 자율방재 마을을 살펴보고, 행정구, 10개 유역 또는 방재 주제로 필터링해 보세요.",
        "#map-section",
      ],
      [
        "AI 스마트 마을 이야기 검색",
        "마을 이름이나 키워드, 생활 속 방재 질문을 입력해 관련 마을 이야기와 경험을 빠르게 찾아보세요.",
        "#map-search",
      ],
      [
        "방재 인터랙티브 게임과 재미있는 테스트",
        "속도 조절이 가능한 창싱리 11개 수문 게임을 바로 체험하고, 30초 테스트로 나에게 맞는 마을을 찾아보세요.",
        "#interactive-hub",
      ],
      [
        "큰 글씨, 다크 모드, 4개 언어",
        "접근성 모드, 큰 글씨 보기, 다크 모드, 고대비와 중·영·한·일 4개 언어를 원클릭으로 전환할 수 있습니다.",
        "#reading-tools",
      ],
    ],
  },
  {
    open: "ガイド",
    openLabel: "5ステップのサイト案内を開く",
    title: "桃園みず隣距離サイト案内",
    close: "案内を閉じる",
    skip: "スキップ",
    back: "戻る",
    next: "次へ",
    done: "完了",
    stepLabel: (n, total) => `${total}ステップ中 ${n}`,
    steps: [
      [
        "01 わたしの地区を探す",
        "行政区と地区を選ぶだけで、お住まいの地域の防災情報やストーリーへすぐアクセスできます。",
        "#my-community-finder",
      ],
      [
        "桃園自主防災島",
        "島マップのピンをタップして41地区を巡り、行政区、10の流域または防災テーマで絞り込めます。",
        "#map-section",
      ],
      [
        "AI スマート地区ストーリー検索",
        "地区名やキーワード、暮らしの防災に関する質問を入力して、関連ストーリーをすぐに見つけられます。",
        "#map-search",
      ],
      [
        "防災ミニゲームと楽しいクイズ",
        "速度調整ができる長興里の11水門ゲームをそのまま体験でき、30秒クイズでおすすめの地区も見つかります。",
        "#interactive-hub",
      ],
      [
        "見やすい大文字・ダークモード・4言語",
        "アクセシビリティ、大きな文字、ダークモード、ハイコントラスト、そして中・英・韓・日の4言語をワンクリックで切り替えられます。",
        "#reading-tools",
      ],
    ],
  },
];

(function initTour() {
  const root = document.documentElement;
  let index = 0;
  let panel = null;
  let target = null;
  let opener = null;

  const launch = document.createElement("button");
  launch.type = "button";
  launch.id = "tour-launch";
  launch.className = "tour-launch";
  document.body.append(launch);

  const getCopy = () => tourCopy[(typeof t !== "undefined" && t && t.index) || 0] || tourCopy[0];
  const reduceMotion = () =>
    (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches)
    || root.dataset.access === "true";

  function syncLaunch() {
    const copy = getCopy();
    launch.textContent = copy.open;
    launch.setAttribute("aria-label", copy.openLabel);
    launch.hidden = root.dataset.view === "detail" || Boolean(panel);
  }

  function clearTarget() {
    if (target) target.classList.remove("tour-target");
    target = null;
  }

  function resolveTarget(selector) {
    const el = document.querySelector(selector);
    if (!el || el.hidden) return null;
    if (selector === "#reading-tools" && typeof getComputedStyle === "function") {
      try {
        const style = getComputedStyle(el);
        if (style && style.display === "none") {
          return document.getElementById("display-menu-toggle")
            || document.querySelector(".site-header .header-inner");
        }
      } catch {}
    }
    return el;
  }

  function handleDocKeydown(event) {
    if (event.key === "Escape" && panel) {
      event.preventDefault();
      close(true);
    }
  }

  function close(restoreFocus = true) {
    clearTarget();
    if (panel) {
      panel.remove();
      panel = null;
    }
    document.removeEventListener("keydown", handleDocKeydown);
    syncLaunch();
    if (restoreFocus && opener && document.contains(opener)) {
      opener.focus({ preventScroll: true });
    }
    opener = null;
  }

  function show(focusAndScroll = true) {
    const copy = getCopy();
    const total = copy.steps.length;
    if (index < 0) index = 0;
    if (index >= total) index = total - 1;
    const [heading, body, selector] = copy.steps[index];

    clearTarget();
    target = resolveTarget(selector);
    if (target) {
      target.classList.add("tour-target");
      if (focusAndScroll && typeof target.scrollIntoView === "function") {
        target.scrollIntoView({
          block: selector === "#reading-tools" ? "nearest" : "start",
          behavior: reduceMotion() ? "auto" : "smooth",
        });
      }
    }

    if (!panel) {
      panel = document.createElement("aside");
      panel.id = "tour-panel";
      panel.className = "tour-panel";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-labelledby", "tour-heading");
      panel.addEventListener("click", event => {
        const dot = event.target.closest("[data-tour-step]");
        if (dot) {
          index = Number(dot.dataset.tourStep);
          show(true);
          return;
        }
        const action = event.target.closest("[data-tour]")?.dataset.tour;
        if (action === "skip" || action === "done" || action === "close") close(true);
        if (action === "next" && index + 1 < getCopy().steps.length) {
          index += 1;
          show(true);
        }
        if (action === "back" && index > 0) {
          index -= 1;
          show(true);
        }
      });
      document.body.append(panel);
      document.addEventListener("keydown", handleDocKeydown);
    }

    const dots = copy.steps.map((_, i) =>
      `<button type="button" class="tour-dot" data-tour-step="${i}" ${i === index ? 'aria-current="step"' : ""} aria-label="${escapeHtml(copy.stepLabel(i + 1, total))}"></button>`
    ).join("");

    panel.setAttribute("aria-label", copy.title);
    panel.innerHTML = `<div class="tour-top">
        <span class="tour-step" aria-hidden="true">${index + 1} / ${total}</span>
        <span class="sr-only">${escapeHtml(copy.stepLabel(index + 1, total))}</span>
        <div class="tour-dots" role="group" aria-label="${escapeHtml(copy.stepLabel(index + 1, total))}">${dots}</div>
        <button type="button" class="tour-close" data-tour="close" aria-label="${escapeHtml(copy.close)}">×</button>
      </div>
      <h2 id="tour-heading" tabindex="-1">${escapeHtml(heading)}</h2>
      <p class="tour-body">${escapeHtml(body)}</p>
      <div class="tour-actions">
        <button type="button" class="tour-skip" data-tour="skip">${escapeHtml(copy.skip)}</button>
        <span class="tour-nav">
          ${index > 0 ? `<button type="button" class="tour-back" data-tour="back">${escapeHtml(copy.back)}</button>` : ""}
          ${index + 1 < total
            ? `<button type="button" class="tour-next primary" data-tour="next">${escapeHtml(copy.next)}</button>`
            : `<button type="button" class="tour-next primary" data-tour="done">${escapeHtml(copy.done)}</button>`}
        </span>
      </div>`;

    syncLaunch();
    if (focusAndScroll) {
      panel.querySelector("#tour-heading")?.focus({ preventScroll: true });
    }
  }

  function start(trigger) {
    if (panel) return;
    opener = trigger || document.activeElement;
    index = 0;
    show(true);
  }

  launch.addEventListener("click", () => start(launch));

  document.addEventListener("map-rendered", () => {
    if (root.dataset.view === "detail" && panel) {
      close(false);
      return;
    }
    syncLaunch();
    if (panel) show(false);
  });

  syncLaunch();
})();
