"use strict";

// Whole-island weather switch and the 30-second flood guardian quiz (mounted in Section 4 #interactive-hub).
// Relies on globals from app.js/stories.js: byId, t, state, points, stories, regions, themes, stateUrl, navigate, focusStoryPanel.
const youthCopy = [
  {
    calm: "晴天", storm: "暴雨", weather: "切換全島天氣",
    close: "關閉測驗",
    kicker: "30 秒趣味小測驗", title: "你是哪一種防災守護者？", lead: "回答 3 個生活情境問題，幫你配對最感興趣的社區故事。不需登入，也不會記錄個人答案。",
    explainTitle: "測驗目的與推薦說明",
    explainBody: "本測驗屬於趣味主題探索工具，並非評量個人或社區的防災能力。系統會依據你選擇的 3 個日常關注與情境偏好，對應相近的防災面向（例如監測通報、巡查清理、關懷收容等），再推薦具有該特色的桃園自主防災社區供你優先閱讀。",
    reasonTitle: "為什麼推薦這幾處社區給你？",
    reasonBody: (choices, themeName) => `你剛剛選擇了「${choices.join("」、「")}」，這些回應最貼近「${themeName}」主題，因此優先精選以此面向為核心特色的桃園社區故事給你參考。`,
    step: (n, total) => `第 ${n} 題，共 ${total} 題`, next: "下一題", finish: "看結果", restart: "重新測驗", all: "看這類型的所有社區",
    share: "分享我的守護者結果", copied: "已複製測驗結果，快貼給親友一起測測看！",
    shareText: (name, text, url) => `我在「桃水鄰距離」測出是「${name}」！${text} 一起探索桃園自主防災島的 41 處社區：${url}`,
    pickHead: "推薦你先讀這幾處社區：",
    questions: [
      ["雨下得很大，你最先會做什麼？", { alerts: "查看雨量與水位通報", patrol: "出門看看家附近的水溝", care: "打電話關心長輩和鄰居", drills: "想想避難路線和集合地點" }],
      ["朋友會怎麼形容你？", { drainage: "遇到問題就動手解決", ecology: "愛在河邊走走、愛護環境", care: "很會照顧人", alerts: "消息最靈通" }],
      ["社區防災你最想當？", { patrol: "巡邏隊員，走遍每個角落", drills: "防災講師，教大家怎麼做", drainage: "清溝工程師，把水路打通", ecology: "水岸志工，守護河川環境" }]
    ],
    personas: {
      alerts: ["警報哨兵", "你先掌握資訊，再通知大家。"], patrol: ["水路偵探", "你相信親眼看過才安心，愛沿著水路找線索。"],
      drills: ["演練教官", "你擅長把防災變成大家都學得會的事。"], care: ["鄰里守護者", "你最在意身邊的人是否安全。"],
      ecology: ["水岸守護員", "你知道水好，社區才會好。"], drainage: ["疏通達人", "你喜歡把阻塞的地方一個個打通。"]
    }
  },
  {
    calm: "Sunny", storm: "Storm", weather: "Switch island weather",
    close: "Close quiz",
    kicker: "30-second fun quiz", title: "Which kind of flood guardian are you?", lead: "Answer 3 quick everyday questions to discover community stories that match your interests. No login required and answers are never stored.",
    explainTitle: "About This Quiz & How Recommendations Work",
    explainBody: "This quiz is a lighthearted topic explorer—NOT a test or rating of personal or community disaster capability. Your 3 answers simply match your everyday interests to a related preparedness theme (such as alerts, patrols, or neighbor care) and suggest Taoyuan communities with stories in that area.",
    reasonTitle: "Why were these communities recommended for you?",
    reasonBody: (choices, themeName) => `Based on your picks (“${choices.join("”, “")}”), your answers align most closely with the “${themeName}” theme, so we highlighted Taoyuan communities whose stories feature this strength.`,
    step: (n, total) => `Question ${n} of ${total}`, next: "Next", finish: "See my result", restart: "Take it again", all: "See all communities of this type",
    share: "Copy result card", copied: "Result copied! Share it with friends and neighbors.",
    shareText: (name, text, url) => `I'm a "${name}" on Taoyuan Flood Neighbors! ${text} Explore 41 flood-resilient communities: ${url}`,
    pickHead: "Start with these communities:",
    questions: [
      ["Heavy rain is pouring. What do you do first?", { alerts: "Check rainfall and water-level alerts", patrol: "Go and look at the drains near home", care: "Call elders and neighbors to check on them", drills: "Think through the evacuation route and meeting point" }],
      ["How would friends describe you?", { drainage: "Someone who rolls up their sleeves to fix problems", ecology: "Loves walking by the river and caring for nature", care: "Great at looking after people", alerts: "Always the first to know" }],
      ["In community flood prevention, you would love to be…", { patrol: "A patrol member who covers every corner", drills: "A trainer who teaches everyone what to do", drainage: "A drain engineer who clears the waterways", ecology: "A waterfront volunteer protecting the river" }]
    ],
    personas: {
      alerts: ["Alert Sentinel", "You get the facts first, then tell everyone."], patrol: ["Waterway Detective", "You feel safe only after seeing it yourself, and follow the water for clues."],
      drills: ["Drill Coach", "You turn flood preparedness into something anyone can learn."], care: ["Neighbor Guardian", "You care most about the people around you being safe."],
      ecology: ["Waterfront Keeper", "You know healthy water makes a healthy community."], drainage: ["Clog Buster", "You love opening up blocked spots, one by one."]
    }
  },
  {
    calm: "맑음", storm: "폭우", weather: "섬 날씨 전환",
    close: "테스트 닫기",
    kicker: "30초 재미 테스트", title: "나는 어떤 방재 지킴이일까?", lead: "일상 속 3가지 질문에 답하고 내 관심사에 맞는 마을 이야기를 찾아보세요. 로그인이 필요 없으며 답변은 저장되지 않습니다.",
    explainTitle: "테스트 목적 및 추천 방식 안내",
    explainBody: "이 테스트는 개인이나 마을의 방재 능력을 평가하는 시험이 아니라, 흥미로운 주제를 가볍게 탐색하는 안내 도구입니다. 선택한 3가지 일상 성향과 가장 가까운 방재 주제(감시·신고, 순찰·청소, 돌봄 등)를 연결해 관련 타오위안 마을 이야기를 추천합니다.",
    reasonTitle: "왜 이 마을들을 추천했나요?",
    reasonBody: (choices, themeName) => `선택하신 ‘${choices.join("’, ‘")}’ 응답이 ‘${themeName}’ 주제와 가장 잘 연결되어, 이 분야의 생생한 경험을 가진 타오위안 마을들을 먼저 골라 드렸습니다.`,
    step: (n, total) => `${total}문항 중 ${n}번`, next: "다음", finish: "결과 보기", restart: "다시 하기", all: "이 유형의 마을 모두 보기",
    share: "결과 카드 복사", copied: "테스트 결과를 복사했습니다! 이웃과 함께 공유해 보세요.",
    shareText: (name, text, url) => `타오위안 이웃 방재에서 나는 '${name}' 유형! ${text} 41개 방재 마을 이야기 보기: ${url}`,
    pickHead: "먼저 이 마을들을 읽어 보세요:",
    questions: [
      ["비가 아주 많이 올 때 가장 먼저 하는 일은?", { alerts: "강우량과 수위 알림 확인", patrol: "집 근처 배수로 살펴보기", care: "어르신과 이웃에게 전화하기", drills: "대피 경로와 집결지 떠올리기" }],
      ["친구들은 나를 어떻게 말할까요?", { drainage: "문제가 생기면 직접 나서서 해결한다", ecology: "강변 산책과 환경 보호를 좋아한다", care: "사람을 잘 챙긴다", alerts: "소식이 가장 빠르다" }],
      ["마을 방재에서 맡고 싶은 역할은?", { patrol: "구석구석 다니는 순찰대원", drills: "방법을 알려 주는 방재 강사", drainage: "물길을 뚫는 배수로 기술자", ecology: "하천을 지키는 수변 자원봉사자" }]
    ],
    personas: {
      alerts: ["경보 파수꾼", "먼저 정보를 파악하고 모두에게 알립니다."], patrol: ["물길 탐정", "직접 눈으로 봐야 안심하고, 물길을 따라 단서를 찾습니다."],
      drills: ["훈련 코치", "방재를 누구나 배울 수 있는 일로 만듭니다."], care: ["이웃 지킴이", "곁에 있는 사람들의 안전을 가장 먼저 생각합니다."],
      ecology: ["수변 지킴이", "물이 좋아야 마을도 좋다는 것을 압니다."], drainage: ["물길 뚫는 사람", "막힌 곳을 하나씩 뚫는 일을 좋아합니다."]
    }
  },
  {
    calm: "晴れ", storm: "豪雨", weather: "島全体の天気を切り替える",
    close: "クイズを閉じる",
    kicker: "30秒ミニクイズ", title: "あなたはどんな防災の守り手？", lead: "日常の3つの質問に答えて、関心に合う地域の物語を見つけましょう。ログイン不要で、回答は保存されません。",
    explainTitle: "クイズの目的とおすすめのしくみ",
    explainBody: "このクイズは個人や地域の防災能力を評価するものではなく、関心のあるテーマを楽しく見つけるための案内ツールです。選んだ3つの回答から身近な防災テーマ（監視・通報、巡回・清掃、見守りなど）を結びつけ、特色ある桃園の地区をおすすめします。",
    reasonTitle: "なぜこの地区をおすすめしたの？",
    reasonBody: (choices, themeName) => `あなたが選んだ「${choices.join("」「")}」は「${themeName}」のテーマと特につながりが深いため、その取り組みに強みを持つ桃園の地区を優先してご紹介しています。`,
    step: (n, total) => `${total}問中 ${n}問目`, next: "次へ", finish: "結果を見る", restart: "もう一度", all: "このタイプの地域をすべて見る",
    share: "結果カードをコピー", copied: "診断結果をコピーしました！ご家族やご近所にも共有してみてください。",
    shareText: (name, text, url) => `「桃園みず隣距離」で私は「${name}」タイプでした！${text} 桃園の41防災地区を見る：${url}`,
    pickHead: "まずはこちらの地域から:",
    questions: [
      ["大雨が降ってきました。最初にすることは？", { alerts: "雨量と水位の情報を確認する", patrol: "家の近くの側溝を見に行く", care: "お年寄りや近所に電話する", drills: "避難経路と集合場所を考える" }],
      ["友達はあなたをどう言う？", { drainage: "困りごとは自分で動いて解決する人", ecology: "川辺の散歩と自然が好きな人", care: "人の世話が上手な人", alerts: "情報がいちばん早い人" }],
      ["地域の防災でやりたい役割は？", { patrol: "隅々まで回る巡回隊員", drills: "やり方を教える防災講師", drainage: "水路を通す排水の技術者", ecology: "川を守る水辺のボランティア" }]
    ],
    personas: {
      alerts: ["警報の見張り役", "まず情報をつかみ、みんなに知らせます。"], patrol: ["水路の探偵", "自分の目で確かめて安心し、水路をたどって手がかりを探します。"],
      drills: ["訓練コーチ", "防災を誰でも身につけられるものにします。"], care: ["ご近所の守り手", "身近な人の安全をいちばん大切にします。"],
      ecology: ["水辺の守り人", "水が良ければ地域も良くなると知っています。"], drainage: ["詰まり解消の達人", "詰まった所を一つずつ通すのが得意です。"]
    }
  }
];
const personaIcons = { alerts: "📡", patrol: "🔦", drills: "📣", care: "🤝", ecology: "🌿", drainage: "🛠️" };
let personaAnswers = [];
let pendingPersonaChoice = "";
let personaDone = false;
let personaFocus = "";

(function initYouth() {
  const root = document.documentElement;
  const masthead = document.querySelector(".masthead");

  if (masthead) {
    const drops = document.createElement("div");
    drops.className = "hero-drops";
    drops.setAttribute("aria-hidden", "true");
    drops.innerHTML = "<i></i><i></i><i></i><i></i>";
    masthead.prepend(drops);

    const weather = document.createElement("div");
    weather.className = "weather-switch";
    weather.setAttribute("role", "group");
    weather.innerHTML = '<button type="button" data-weather="calm"></button><button type="button" data-weather="storm"></button>';
    masthead.prepend(weather);

    const normalizeWeather = value => (value === "storm" ? "storm" : "calm");
    const applyWeather = value => {
      const mode = normalizeWeather(value);
      root.dataset.weather = mode;
      masthead.dataset.weather = mode;
    };
    const setWeather = value => {
      const mode = normalizeWeather(value);
      applyWeather(mode);
      try { localStorage.setItem("flood-map-weather", mode); } catch {}
      paintWeather();
    };
    window._paintYouthWeather = function paintWeather() {
      const copy = youthCopy[t.index] || youthCopy[0];
      weather.setAttribute("aria-label", copy.weather);
      weather.querySelectorAll("button").forEach(button => {
        button.replaceChildren(decorativeIcon(button.dataset.weather === "calm" ? "☀" : "⛈"), " ", copy[button.dataset.weather]);
        button.setAttribute("aria-pressed", String(root.dataset.weather === button.dataset.weather));
      });
    };
    function paintWeather() {
      window._paintYouthWeather();
    }
    weather.onclick = event => {
      const button = event.target.closest("button");
      if (button) setWeather(button.dataset.weather);
    };
    let saved = "calm";
    try { saved = normalizeWeather(localStorage.getItem("flood-map-weather")); } catch {}
    applyWeather(saved);
  }

  // Mount #persona inline inside Section 4 (#hub-quiz-card) so it sits after stories & never competes with the hero.
  const quizSlot = byId("hub-quiz-card");
  const section = document.createElement("section");
  section.className = "persona";
  section.id = "persona";
  section.setAttribute("aria-labelledby", "persona-title");

  let dialog = null;
  let closeBtn = null;
  let dialogOpener = null;
  let suppressReturnFocus = false;
  let toastTimer = null;

  if (quizSlot) {
    quizSlot.replaceChildren(section);
  } else {
    dialog = document.createElement("dialog");
    dialog.id = "persona-dialog";
    dialog.className = "persona-dialog";
    dialog.setAttribute("aria-labelledby", "persona-title");
    const shell = document.createElement("div");
    shell.className = "persona-dialog-shell";
    closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.id = "persona-close";
    closeBtn.className = "persona-close dialog-close";
    closeBtn.textContent = "×";
    shell.append(closeBtn, section);
    dialog.append(shell);
    document.body.append(dialog);
  }

  function closePersonaDialog(skipFocus = false) {
    if (!dialog) return;
    suppressReturnFocus = skipFocus;
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      if (!skipFocus && dialogOpener && document.contains(dialogOpener)) dialogOpener.focus();
    }
  }
  if (dialog) {
    dialog.addEventListener("close", () => {
      if (!suppressReturnFocus && dialogOpener && document.contains(dialogOpener)) dialogOpener.focus();
      suppressReturnFocus = false;
    });
    dialog.addEventListener("click", event => {
      if (event.target === dialog) closePersonaDialog();
    });
    closeBtn?.addEventListener("click", () => closePersonaDialog());
  }

  const personaLaunch = byId("persona-launch");
  if (personaLaunch) {
    personaLaunch.addEventListener("click", () => {
      if (quizSlot) {
        const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches || root.dataset.access === "true";
        (byId("interactive-hub") || section).scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
        section.querySelector("#persona-title")?.focus({ preventScroll: true });
      } else if (dialog) {
        dialogOpener = personaLaunch;
        renderPersona();
        if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
        else dialog.setAttribute("open", "");
      }
    });
  }

  function pickCommunities(theme) {
    const pool = points.filter(point => point.theme === theme && !point.profileOnly);
    const start = pool.length ? (personaAnswers.join("").length * 7 + theme.length) % pool.length : 0;
    return [0, 1, 2].map(i => pool[(start + i) % pool.length]).filter((point, i, all) => point && all.indexOf(point) === i);
  }
  function winner() {
    const score = {};
    personaAnswers.forEach(theme => { score[theme] = (score[theme] || 0) + 1; });
    return personaAnswers.reduce((best, theme) => score[theme] > score[best] ? theme : best, personaAnswers[0]);
  }
  function selectedChoiceLabels(copy) {
    return personaAnswers.map((theme, qIndex) => {
      const options = copy.questions[qIndex]?.[1] || {};
      return options[theme] || themes[theme]?.names[t.index] || theme;
    });
  }
  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch { /* Fall through to execCommand fallback. */ }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
    ta.remove();
    return ok;
  }
  function renderPersona() {
    const copy = youthCopy[t.index] || youthCopy[0];
    if (closeBtn) closeBtn.setAttribute("aria-label", copy.close);
    const step = personaAnswers.length;
    const total = copy.questions.length;
    const explainBox = `<aside class="persona-explain" id="persona-explain">
      <strong>${escapeHtml(copy.explainTitle)}</strong>
      <p>${escapeHtml(copy.explainBody)}</p>
    </aside>`;
    let body;
    if (personaDone) {
      const theme = winner();
      const [name, text] = copy.personas[theme];
      const themeName = themes[theme].names[t.index];
      const allLabel = t.index === 0 || t.index === 3 ? `${copy.all}（${themeName}）` : `${copy.all} (${themeName})`;
      const choiceLabels = selectedChoiceLabels(copy);
      const picks = pickCommunities(theme).map(point => {
        const story = stories[point.id][t.index];
        return `<li><a href="${escapeHtml(stateUrl({ ...state, story: point.id }))}" data-persona-pick="${escapeHtml(point.id)}">${escapeHtml(story[0])}<span>${escapeHtml(regions[point.district].names[t.index])}${localeSeparator(t.index)}${escapeHtml(story[1])}</span></a></li>`;
      }).join("");
      body = `<div class="persona-result" role="status">
        <p class="persona-emoji" aria-hidden="true">${escapeHtml(personaIcons[theme])}</p>
        <h3 id="persona-result-title" tabindex="-1">${escapeHtml(name)}</h3>
        <p>${escapeHtml(text)}</p>
        <div class="persona-reason">
          <strong>${escapeHtml(copy.reasonTitle)}</strong>
          <p>${escapeHtml(copy.reasonBody(choiceLabels, themeName))}</p>
        </div>
        <p><strong>${escapeHtml(copy.pickHead)}</strong></p>
        <ul class="persona-picks">${picks}</ul>
        <div class="persona-actions">
          <a class="persona-cta" href="${escapeHtml(stateUrl({ ...state, theme, story: null }))}" data-persona-theme="${escapeHtml(theme)}">${escapeHtml(allLabel)}</a>
          <button type="button" class="share-result-btn" data-persona-share>${escapeHtml(copy.share)}</button>
          <button type="button" data-persona-restart>${escapeHtml(copy.restart)}</button>
        </div>
        <p class="share-toast" role="status" aria-live="polite" hidden></p>
      </div>`;
    } else {
      const [question, options] = copy.questions[step];
      body = `<ol class="persona-steps" aria-hidden="true">${copy.questions.map((_, i) => `<li${i <= step ? " data-done" : ""}></li>`).join("")}</ol>
        <form id="persona-form">
          <fieldset><legend id="persona-q" tabindex="-1"><span class="sr-only">${escapeHtml(copy.step(step + 1, total))}. </span>${escapeHtml(question)}</legend>
            <div class="persona-options">${Object.entries(options).map(([theme, label], i) => `<label><input type="radio" name="persona" value="${escapeHtml(theme)}"${i === 0 ? " required" : ""}${pendingPersonaChoice === theme ? " checked" : ""}> ${escapeHtml(label)}</label>`).join("")}</div>
          </fieldset>
          <div class="persona-actions"><button type="submit" class="primary" id="persona-next"${pendingPersonaChoice ? "" : " disabled"}>${escapeHtml(step + 1 === total ? copy.finish : copy.next)}</button></div>
        </form>`;
    }
    section.innerHTML = `<div class="persona-card">
      <p class="persona-kicker">${escapeHtml(copy.kicker)}</p>
      <h3 id="persona-title" tabindex="-1">${escapeHtml(copy.title)}</h3>
      ${personaDone ? "" : `<p class="persona-lead">${escapeHtml(copy.lead)}</p>`}
      ${body}
      ${explainBox}
    </div>`;
    if (personaFocus) {
      const target = section.querySelector(personaFocus);
      personaFocus = "";
      if (target) target.focus({ preventScroll: true });
    }
  }
  section.addEventListener("change", event => {
    if (event.target.name === "persona") {
      pendingPersonaChoice = event.target.value;
      byId("persona-next").disabled = false;
    }
  });
  section.addEventListener("submit", event => {
    event.preventDefault();
    const choice = section.querySelector('input[name="persona"]:checked');
    if (!choice) return;
    personaAnswers.push(choice.value);
    pendingPersonaChoice = "";
    personaDone = personaAnswers.length === youthCopy[t.index].questions.length;
    personaFocus = personaDone ? "#persona-result-title" : "#persona-q";
    renderPersona();
  });
  section.addEventListener("click", async event => {
    if (event.target.closest("[data-persona-restart]")) {
      personaAnswers = [];
      pendingPersonaChoice = "";
      personaDone = false;
      personaFocus = "#persona-q";
      renderPersona();
      return;
    }
    if (event.target.closest("[data-persona-share]")) {
      const copy = youthCopy[t.index] || youthCopy[0];
      const theme = winner();
      const [name, text] = copy.personas[theme];
      const shareUrl = new URL(stateUrl({ ...state, theme, story: null }), location.href).href;
      await copyText(copy.shareText(name, text, shareUrl));
      const toast = section.querySelector(".share-toast");
      if (toast) {
        toast.textContent = copy.copied;
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toast.hidden = true; }, 3500);
      }
      return;
    }
    const pick = event.target.closest("a[data-persona-pick]");
    if (pick && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      const id = Number(pick.dataset.personaPick);
      closePersonaDialog(true);
      navigate({ story: id, selected: id });
      if (typeof focusStoryPanel === "function") focusStoryPanel();
      return;
    }
    const themeLink = event.target.closest("a[data-persona-theme]");
    if (themeLink && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      const theme = themeLink.dataset.personaTheme;
      closePersonaDialog(true);
      navigate({ theme, district: "", basin: "", query: "", selected: null, story: null });
      const mapTarget = byId("map-section") || document.querySelector(".map-card");
      if (mapTarget) mapTarget.scrollIntoView({ block: "start" });
      byId("map-scroll")?.focus({ preventScroll: true });
    }
  });

  const mapScroll = byId("map-scroll");
  const scrollHint = ["可左右捲動", "scrollable sideways", "좌우로 스크롤", "横にスクロールできます"];
  const labelMap = () => {
    if (mapScroll && byId("map-title")) {
      mapScroll.setAttribute("aria-label", `${byId("map-title").textContent} (${scrollHint[t.index]})`);
    }
  };
  if (mapScroll) {
    mapScroll.scrollLeft = (mapScroll.scrollWidth - mapScroll.clientWidth) * 0.55;
    labelMap();
  }
  const mapArt = byId("map-art");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const syncMapArt = () => {
    if (!mapArt) return;
    const calm = root.dataset.access === "true" || root.dataset.easy === "true" || reduced.matches;
    const src = calm ? "map-illustrated-still.svg?v=5" : "map-illustrated.svg?v=5";
    if (mapArt.getAttribute("src") !== src) mapArt.setAttribute("src", src);
  };
  new MutationObserver(syncMapArt).observe(root, { attributes: true, attributeFilter: ["data-access", "data-easy"] });
  reduced.addEventListener("change", syncMapArt);
  syncMapArt();
  document.addEventListener("map-rendered", () => {
    if (typeof window._paintYouthWeather === "function") window._paintYouthWeather();
    labelMap();
    if (!section.contains(document.activeElement)) renderPersona();
  });
  if (typeof window._paintYouthWeather === "function") window._paintYouthWeather();
  renderPersona();
})();
