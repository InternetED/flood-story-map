"use strict";

// Weather switch (hero mood) and the "which flood guardian are you" quiz.
// Relies on globals from app.js/stories.js: t, state, points, stories, regions, themes, stateUrl, navigate.
const youthCopy = [
  {
    sunny: "☀ 晴天", storm: "⛈ 暴雨", weather: "切換首頁天氣",
    kicker: "30 秒小測驗", title: "你是哪一種防災守護者？", lead: "回答 3 個問題，找到適合你的社區故事。不需登入，也不會記錄答案。",
    step: (n, total) => `第 ${n} 題，共 ${total} 題`, next: "下一題", finish: "看結果", restart: "重新測驗", all: "看這類型的所有社區",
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
    sunny: "☀ Sunny", storm: "⛈ Storm", weather: "Switch the home page weather",
    kicker: "30-second quiz", title: "Which kind of flood guardian are you?", lead: "Answer 3 questions and find community stories that suit you. No sign-in, and your answers are not saved.",
    step: (n, total) => `Question ${n} of ${total}`, next: "Next", finish: "See my result", restart: "Take it again", all: "See all communities of this type",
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
    sunny: "☀ 맑음", storm: "⛈ 폭우", weather: "홈 화면 날씨 전환",
    kicker: "30초 테스트", title: "나는 어떤 방재 지킴이일까?", lead: "3가지 질문에 답하고 나에게 맞는 마을 이야기를 찾아보세요. 로그인이 필요 없으며 답변은 저장되지 않습니다.",
    step: (n, total) => `${total}문항 중 ${n}번`, next: "다음", finish: "결과 보기", restart: "다시 하기", all: "이 유형의 마을 모두 보기",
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
    sunny: "☀ 晴れ", storm: "⛈ 豪雨", weather: "ホームの天気を切り替える",
    kicker: "30秒クイズ", title: "あなたはどんな防災の守り手？", lead: "3つの質問に答えて、自分に合う地域の物語を見つけましょう。ログイン不要で、回答は保存されません。",
    step: (n, total) => `${total}問中 ${n}問目`, next: "次へ", finish: "結果を見る", restart: "もう一度", all: "このタイプの地域をすべて見る",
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
const personaThemes = ["alerts", "patrol", "drills", "care", "ecology", "drainage"];
let personaAnswers = [];
let personaDone = false;
let personaFocus = "";

(function initYouth() {
  const root = document.documentElement;
  const masthead = document.querySelector(".masthead");
  const filterToggle = byId("filter-toggle");

  const drops = document.createElement("div");
  drops.className = "hero-drops";
  drops.setAttribute("aria-hidden", "true");
  drops.innerHTML = "<i></i><i></i><i></i><i></i>";
  masthead.prepend(drops);

  const weather = document.createElement("div");
  weather.className = "weather-switch";
  weather.setAttribute("role", "group");
  weather.innerHTML = '<button type="button" data-weather="sunny"></button><button type="button" data-weather="storm"></button>';
  masthead.prepend(weather);
  const setWeather = value => {
    root.dataset.weather = value;
    try { localStorage.setItem("flood-map-weather", value); } catch {}
    paintWeather();
  };
  function paintWeather() {
    const copy = youthCopy[t.index];
    weather.setAttribute("aria-label", copy.weather);
    weather.querySelectorAll("button").forEach(button => {
      button.textContent = copy[button.dataset.weather];
      button.setAttribute("aria-pressed", String(root.dataset.weather === button.dataset.weather));
    });
  }
  weather.onclick = event => {
    const button = event.target.closest("button");
    if (button) setWeather(button.dataset.weather);
  };
  let saved = "sunny";
  try { saved = localStorage.getItem("flood-map-weather") === "storm" ? "storm" : "sunny"; } catch {}
  root.dataset.weather = saved;

  const section = document.createElement("section");
  section.className = "persona";
  section.id = "persona";
  section.setAttribute("aria-labelledby", "persona-title");
  filterToggle.before(section);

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
  function renderPersona() {
    const copy = youthCopy[t.index];
    const step = personaAnswers.length;
    const total = copy.questions.length;
    let body;
    if (personaDone) {
      const theme = winner();
      const [name, text] = copy.personas[theme];
      const picks = pickCommunities(theme).map(point => {
        const story = stories[point.id][t.index];
        return `<li><a href="${stateUrl({ ...state, story: point.id })}" data-persona-pick="${point.id}">${story[0]}<span>${regions[point.district].names[t.index]} · ${story[1]}</span></a></li>`;
      }).join("");
      body = `<div class="persona-result" role="status">
        <p class="persona-emoji" aria-hidden="true">${personaIcons[theme]}</p>
        <h3 id="persona-result-title" tabindex="-1">${name}</h3>
        <p>${text}</p>
        <p><strong>${copy.pickHead}</strong></p>
        <ul class="persona-picks">${picks}</ul>
        <div class="persona-actions">
          <a class="persona-cta" href="${stateUrl({ ...state, theme, story: null })}" data-persona-theme="${theme}">${copy.all}（${themes[theme].names[t.index]}）</a>
          <button type="button" data-persona-restart>${copy.restart}</button>
        </div></div>`;
    } else {
      const [question, options] = copy.questions[step];
      body = `<ol class="persona-steps" aria-hidden="true">${copy.questions.map((_, i) => `<li${i <= step ? " data-done" : ""}></li>`).join("")}</ol>
        <form id="persona-form">
          <fieldset><legend id="persona-q" tabindex="-1"><span class="sr-only">${copy.step(step + 1, total)}. </span>${question}</legend>
            <div class="persona-options">${Object.entries(options).map(([theme, label], i) => `<label><input type="radio" name="persona" value="${theme}"${i === 0 ? " required" : ""}> ${label}</label>`).join("")}</div>
          </fieldset>
          <div class="persona-actions"><button type="submit" class="primary" id="persona-next" disabled>${step + 1 === total ? copy.finish : copy.next}</button></div>
        </form>`;
    }
    section.innerHTML = `<div class="persona-card">
      <p class="persona-kicker">${copy.kicker}</p>
      <h2 id="persona-title">${copy.title}</h2>
      ${personaDone ? "" : `<p class="persona-lead">${copy.lead}</p>`}
      ${body}</div>`;
    if (personaFocus) {
      const target = section.querySelector(personaFocus);
      personaFocus = "";
      if (target) target.focus({ preventScroll: false });
    }
  }
  section.addEventListener("change", event => {
    if (event.target.name === "persona") byId("persona-next").disabled = false;
  });
  section.addEventListener("submit", event => {
    event.preventDefault();
    const choice = section.querySelector('input[name="persona"]:checked');
    if (!choice) return;
    personaAnswers.push(choice.value);
    personaDone = personaAnswers.length === youthCopy[t.index].questions.length;
    personaFocus = personaDone ? "#persona-result-title" : "#persona-q";
    renderPersona();
  });
  section.addEventListener("click", event => {
    if (event.target.closest("[data-persona-restart]")) {
      personaAnswers = [];
      personaDone = false;
      personaFocus = "#persona-q";
      renderPersona();
    }
  });
  const mapScroll = byId("map-scroll");
  const scrollHint = ["可左右捲動", "scrollable sideways", "좌우로 스크롤", "横にスクロールできます"];
  const labelMap = () => mapScroll.setAttribute("aria-label", `${byId("map-title").textContent} (${scrollHint[t.index]})`);
  mapScroll.scrollLeft = (mapScroll.scrollWidth - mapScroll.clientWidth) * .55;
  labelMap();
  const mapArt = byId("map-art");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const syncMapArt = () => {
    const calm = root.dataset.access === "true" || root.dataset.easy === "true" || reduced.matches;
    const src = calm ? "map-illustrated-still.svg?v=5" : "map-illustrated.svg?v=5";
    if (mapArt.getAttribute("src") !== src) mapArt.setAttribute("src", src);
  };
  new MutationObserver(syncMapArt).observe(root, { attributes: true, attributeFilter: ["data-access", "data-easy"] });
  reduced.addEventListener("change", syncMapArt);
  syncMapArt();
  document.addEventListener("map-rendered", () => { paintWeather(); labelMap(); if (!section.contains(document.activeElement)) renderPersona(); });
  paintWeather();
  renderPersona();
})();
