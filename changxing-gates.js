"use strict";
(() => {
if (window.top === window && new URLSearchParams(location.search).has("view")) {
  location.replace("index.html#story=13");
  return;
}
const { React, jsx, createRoot } = GateReact;

const crewLooks = [
  {hair:"#2b2b33",shirt:"#0f5e7a",skin:"#f6d2b8",accessory:"sash",hairStyle:"short"},
  {hair:"#e8e6e1",shirt:"#2f9e6e",skin:"#f3cdb0",accessory:"bike",hairStyle:"cap"},
  {hair:"#3a2a22",shirt:"#e0782f",skin:"#f7d6bf",accessory:"lid",hairStyle:"bun"},
  {hair:"#2b2b33",shirt:"#5b6b8c",skin:"#f3cdb0",hairStyle:"short"},
  {hair:"#1e1a18",shirt:"#7c5cd6",skin:"#e9bf9c",hairStyle:"bun"},
  {hair:"#4a3427",shirt:"#cf3f74",skin:"#f7d6bf",hairStyle:"cap"},
];
const gates = [
  {x:12,y:30,area:"北側農田"},
  {x:24,y:18,area:"北側農田"},
  {x:38,y:26,area:"活動中心旁"},
  {x:52,y:16,area:"溪畔"},
  {x:66,y:24,area:"溪畔"},
  {x:82,y:20,area:"東側巷弄"},
  {x:18,y:62,area:"西溪路巷弄"},
  {x:34,y:74,area:"住宅區"},
  {x:50,y:58,area:"住宅區"},
  {x:68,y:70,area:"長興路一帶"},
  {x:86,y:56,area:"東側巷弄"},
];
const maxCrew = 6;
const roundLength = 40;
const step = 0.2;
const workDuration = 1.1;
const headquarters = { x: 42, y: 36 };
const rainScale = 0.65;
const travelSpeeds = [36, 52, 34, 38, 36, 40];
const distance = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * 0.6);
const destination = index => ({ x: gates[index].x + 3.6, y: gates[index].y + 9 });
function seededRandom(seed) {
  return () => {
    seed = seed * 16807 % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const skipLabels = { zh: "跳至遊戲主內容", en: "Skip to the game", ko: "게임 본문으로 건너뛰기", ja: "ゲーム本文へスキップ" };
const mapOrigin = /^https?:$/.test(location.protocol) ? location.origin : null;

function sendToMap(message) {
  if (mapOrigin && window.parent !== window) window.parent.postMessage(message, mapOrigin);
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mapOrigin && window.parent !== window) {
    event.preventDefault();
    sendToMap({ type: "flood-map-close" });
  }
});

document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  document.getElementById("game-main").focus();
});

function handleRadioKey(event) {
  const deltas = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  if (!(event.key in deltas) && event.key !== "Home" && event.key !== "End") return;
  const choices = Array.from(event.currentTarget.querySelectorAll('[role="radio"]'));
  const index = choices.indexOf(event.target);
  if (index < 0) return;
  event.preventDefault();
  let next;
  if (event.key === "Home") next = 0;
  else if (event.key === "End") next = choices.length - 1;
  else next = (index + deltas[event.key] + choices.length) % choices.length;
  choices[next].focus();
  choices[next].click();
}

function useReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = React.useState(() => matchMedia(query).matches);
  React.useEffect(() => {
    const media = matchMedia(query);
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

const preferences = document.documentElement.dataset;
preferences.view = "game";
const isEmbeddedGame = window.top !== window || new URLSearchParams(location.hash.replace(/^#/, "")).get("embed") === "1";
if (isEmbeddedGame) preferences.embedded = "true";

function readMode(key, fallback) {
  try {
    const saved = localStorage.getItem("flood-map-" + key);
    return saved === null ? fallback : saved === "true";
  } catch { return fallback; }
}

const GATE_LANGS = { zh: "zh-Hant-TW", en: "en", ko: "ko", ja: "ja" };

function normalizeGateLang(raw) {
  const value = String(raw || "").toLowerCase();
  if (value.startsWith("en")) return "en";
  if (value.startsWith("ko")) return "ko";
  if (value.startsWith("ja")) return "ja";
  return "zh";
}

function parseBoolParam(params, keys) {
  for (const key of keys) {
    if (!params.has(key)) continue;
    const v = params.get(key);
    if (v === "" || v === "1" || v === "true") return true;
    if (v === "0" || v === "false") return false;
  }
  return null;
}

const GATE_SPEEDS = [0.4, 0.7, 1, 1.5];

function normalizeGateSpeed(raw, slowFallback = false) {
  if (raw !== null && raw !== undefined && raw !== "") {
    const num = Number(raw);
    if (Number.isFinite(num) && num > 0) {
      return GATE_SPEEDS.reduce((best, s) => (Math.abs(s - num) < Math.abs(best - num) ? s : best), 1);
    }
  }
  return slowFallback ? 0.4 : 1;
}

function readUrlPrefs() {
  const hashParams = new URLSearchParams(location.hash.replace(/^#/, ""));
  const searchParams = new URLSearchParams(location.search);
  const pickBool = (keys, fallback) => {
    const fromHash = parseBoolParam(hashParams, keys);
    if (fromHash !== null) return fromHash;
    const fromSearch = parseBoolParam(searchParams, keys);
    if (fromSearch !== null) return fromSearch;
    return fallback;
  };
  const langRaw = hashParams.get("lang") || searchParams.get("lang") || "zh";
  const slowPref = pickBool(["slow"], readMode("access", false));
  const speedRaw = hashParams.get("speed") ?? searchParams.get("speed");
  const speed = normalizeGateSpeed(speedRaw, slowPref);
  return {
    lang: normalizeGateLang(langRaw),
    easy: pickBool(["easy", "large"], readMode("easy", false)),
    dark: pickBool(["dark"], readMode("dark", matchMedia("(prefers-color-scheme: dark)").matches)),
    contrast: pickBool(["contrast"], readMode("contrast", false)),
    speed,
    slow: speed < 1,
  };
}

const GATE_I18N = {
  zh: {
    pageTitle: "長興里｜守住 11 座水門",
    kicker: "互動小遊戲‧示範",
    title: "守住 11 座水門",
    leaveStory: "返回故事",
    leaveGame: "結束本局",
    sash: "里長",
    hq: "活動中心",
    floodTag: "積水",
    crewLabel: "志工狀態",
    hudCrew: n => ["志工 ", n, " 人"],
    hudTime: s => ["剩餘 ", s, " 秒"],
    hudSaved: d => ["守住 ", d, "／11"],
    slowBadge: "慢速 0.4×",
    speedLabel: "速度",
    speedOpts: ["0.4× 慢速（樂齡／親子）", "0.7× 輕鬆", "1× 標準", "1.5× 挑戰"],
    speedShort: ["0.4× 慢速", "0.7× 輕鬆", "1× 標準", "1.5× 挑戰"],
    speedBadge: sp => sp === 0.4 ? "慢速 0.4×" : sp === 0.7 ? "輕鬆 0.7×" : sp === 1.5 ? "挑戰 1.5×" : `${sp}×`,
    padAria: "快速派員水門面板",
    padHint: "點水門派員",
    padFree: (free, total) => `待命 ${free}/${total}`,
    padGoing: "趕往",
    padWork: "處理",
    padWarn: "警戒",
    padShortAreas: ["北農田", "北農田", "活動中心", "溪畔北", "溪畔東", "東巷弄", "西溪路", "住宅西", "住宅中", "長興路", "東巷南"],
    intro: "豪雨要來了。點水門，派人跑過去開門、清垃圾，別讓水位滿出來。水門越遠，跑越久。",
    pickAria: "派出幾位志工",
    pickLabel: "派出幾位志工？",
    pickUnit: "人",
    pickHint: n => n === 1 ? "以前：只有里長一個人（很難）" : n === 2 ? "有挑戰：里長＋王炎宗" : n === 3 ? "剛剛好：三位社區隊員" : "輕鬆：企業、新住民、第二代居民也加入",
    startBtn: n => `開始：派出 ${n} 位志工`,
    replayBtn: n => `再玩一次：${n} 位志工`,
    scoreLine: (n, d) => [`${n} 位志工‧守住 `, d, "／11 座水門"],
    areas: ["北側農田", "北側農田", "活動中心旁", "溪畔", "溪畔", "東側巷弄", "西溪路巷弄", "住宅區", "住宅區", "長興路一帶", "東側巷弄"],
    people: [
      { name: "呂理粲", role: "里長" },
      { name: "王炎宗", role: "志工‧77 歲", bikeRole: "志工‧77 歲‧騎電動腳踏車" },
      { name: "黃鳳枝", role: "行政書記" },
      { name: "企業志工", role: "協助整理河岸" },
      { name: "新住民志工", role: "整理住家排水" },
      { name: "第二代居民", role: "接棒守護社區" },
    ],
    gateAria: (num, area, level, status) => `第 ${num} 座水門，${area}，水位 ${level}%${status === "flood" ? "，已積水" : status === "work" ? "，志工處理中" : status === "coming" ? "，志工趕來中" : ""}`,
    statusWalk: num => `趕往第 ${num} 座`,
    statusWork: num => `處理第 ${num} 座`,
    statusAtGate: num => `在第 ${num} 座待命`,
    statusHq: "在活動中心待命",
    msgStartOne: "只有里長一個人。點水門，他就會從活動中心跑過去！",
    msgStartMany: p => `${p} 個人分工。點水門，最近的空閒志工會跑過去！`,
    msgArrive: (name, num) => `${name}趕到第 ${num} 座水門，開門、清垃圾！`,
    msgFlood: (num, area) => `第 ${num} 座水門（${area}）來不及，積水了！`,
    msgAlready: num => `第 ${num} 座已經有人在處理了。`,
    msgBusyOne: "里長還在路上……一個人顧不了 11 座水門。",
    msgBusyMany: "大家都在忙，等一下有人空出來！",
    msgDispatch: (name, byBike, num, area, sec) => `${name}${byBike ? "騎電動腳踏車" : "跑步"}趕往第 ${num} 座水門（${area}），約 ${sec} 秒。`,
    summaryOne: trips => `里長一個人跑了 ${trips} 趟，「跑到這裡，那邊已經淹了」。這就是長興里成立自主防災社區前的日常。再多派幾位志工試試看！`,
    summaryPerfect: (count, trips) => `${count} 個人跑了 ${trips} 趟，全部水門都守住了。分工，讓防災從一個人的工作變成一群人的責任。`,
    summaryGood: (count, trips) => `${count} 個人跑了 ${trips} 趟，大部分水門都守住了。派離水門最近的人、先處理水位高的，就有機會全部守住。`,
    summaryTry: (count, trips, canAdd) => `${count} 個人跑了 ${trips} 趟。豪雨越來越大，${canAdd ? "多派一位志工，" : ""}先處理水位高的水門！`,
    navAria: "閱讀設定與地圖",
    easyBtn: "高齡友善版",
    darkBtn: "深色模式",
    backMap: "← 回地圖",
  },
  en: {
    pageTitle: "Changxing Village | Protect 11 Water Gates",
    kicker: "Interactive Game · Demo",
    title: "Protect 11 Water Gates",
    leaveStory: "Back to story",
    leaveGame: "End round",
    sash: "Chief",
    hq: "Activity Center",
    floodTag: "Flooded",
    crewLabel: "Volunteer status",
    hudCrew: n => ["Crew ", n, ""],
    hudTime: s => ["", s, "s left"],
    hudSaved: d => ["Saved ", d, "/11"],
    slowBadge: "Slow 0.4×",
    speedLabel: "Speed",
    speedOpts: ["0.4× Slow (Senior/Family)", "0.7× Relaxed", "1× Standard", "1.5× Challenge"],
    speedShort: ["0.4× Slow", "0.7× Easy", "1× Std", "1.5× Fast"],
    speedBadge: sp => sp === 0.4 ? "Slow 0.4×" : sp === 0.7 ? "Relaxed 0.7×" : sp === 1.5 ? "Challenge 1.5×" : `${sp}×`,
    padAria: "Quick-dispatch water gate pad",
    padHint: "Tap to send",
    padFree: (free, total) => `Ready ${free}/${total}`,
    padGoing: "Going",
    padWork: "Work",
    padWarn: "High",
    padShortAreas: ["N. Farm", "N. Farm", "Center", "Creek N", "Creek E", "E. Lane", "Xixi Rd", "Homes W", "Homes", "Changxing", "E. South"],
    intro: "Heavy rain is coming. Tap a water gate to send a volunteer to open it and clear debris before water overflows. Farther gates take longer to reach.",
    pickAria: "How many volunteers to deploy",
    pickLabel: "How many volunteers to deploy?",
    pickUnit: "crew",
    pickHint: n => n === 1 ? "Before: only the village chief alone (very hard)" : n === 2 ? "Challenging: Chief Lu + Wang Yanzong" : n === 3 ? "Balanced: three community team members" : "Teamwork: local companies, new residents & next-gen join in",
    startBtn: n => `Start: Deploy ${n} ${n === 1 ? "Volunteer" : "Volunteers"}`,
    replayBtn: n => `Play again: ${n} ${n === 1 ? "Volunteer" : "Volunteers"}`,
    scoreLine: (n, d) => [`${n} ${n === 1 ? "Volunteer" : "Volunteers"} · Saved `, d, "/11 Water Gates"],
    areas: ["North farmland", "North farmland", "By Activity Center", "Creekside", "Creekside", "East lanes", "Xixi Rd. lanes", "Residential area", "Residential area", "Changxing Rd. area", "East lanes"],
    people: [
      { name: "Lu Lican", role: "Village Chief" },
      { name: "Wang Yanzong", role: "Volunteer, 77", bikeRole: "Volunteer, 77 · e-bike" },
      { name: "Huang Fengzhi", role: "Admin Clerk" },
      { name: "Corporate Vol.", role: "Riverbank cleanup" },
      { name: "New-Res. Vol.", role: "Drainage upkeep" },
      { name: "Next-Gen Res.", role: "Carrying on the mission" },
    ],
    gateAria: (num, area, level, status) => `Gate #${num}, ${area}, water level ${level}%${status === "flood" ? ", flooded" : status === "work" ? ", crew working" : status === "coming" ? ", crew on the way" : ""}`,
    statusWalk: num => `Heading to Gate #${num}`,
    statusWork: num => `Clearing Gate #${num}`,
    statusAtGate: num => `Standby at Gate #${num}`,
    statusHq: "Standby at Activity Center",
    msgStartOne: "Only the village chief is on duty. Tap a water gate to send him running from the Activity Center!",
    msgStartMany: p => `${p} volunteers sharing the load. Tap a water gate and the nearest available volunteer will head over!`,
    msgArrive: (name, num) => `${name} reached Gate #${num} — opening the gate and clearing debris!`,
    msgFlood: (num, area) => `Too late at Gate #${num} (${area}) — flooding has begun!`,
    msgAlready: num => `Someone is already handling Gate #${num}.`,
    msgBusyOne: "The chief is still on the way… one person cannot cover 11 gates alone.",
    msgBusyMany: "Everyone is busy — wait a moment for a volunteer to finish!",
    msgDispatch: (name, byBike, num, area, sec) => `${name} is heading ${byBike ? "by e-bike" : "on foot"} to Gate #${num} (${area}), ETA ${sec}s.`,
    summaryOne: trips => `The chief made ${trips} trips alone — "by the time I ran here, the other side had already flooded." That was daily life before Changxing Village formed its community team. Try deploying more volunteers!`,
    summaryPerfect: (count, trips) => `${count} volunteers made ${trips} trips and saved all 11 water gates! Sharing the work turns flood defense from one person's burden into a whole community's strength.`,
    summaryGood: (count, trips) => `${count} volunteers made ${trips} trips and saved most water gates. Prioritize the highest water levels and nearest gates to protect all 11!`,
    summaryTry: (count, trips, canAdd) => `${count} volunteers made ${trips} trips. The downpour is intensifying — ${canAdd ? "deploy more volunteers and " : ""}tackle the highest water-level gates first!`,
    navAria: "Reading settings and map",
    easyBtn: "Easy reading",
    darkBtn: "Dark mode",
    backMap: "← Back to map",
  },
  ko: {
    pageTitle: "창싱리 | 수문 11곳 지키기",
    kicker: "인터랙티브 게임 · 시범",
    title: "수문 11곳 지키기",
    leaveStory: "이야기로 돌아가기",
    leaveGame: "이번 판 종료",
    sash: "이장",
    hq: "활동센터",
    floodTag: "침수",
    crewLabel: "대원 상태",
    hudCrew: n => ["대원 ", n, "명"],
    hudTime: s => ["남은 시간 ", s, "초"],
    hudSaved: d => ["방어 ", d, "/11"],
    slowBadge: "느림 0.4×",
    speedLabel: "속도",
    speedOpts: ["0.4× 느림 (어르신·가족)", "0.7× 여유", "1× 보통", "1.5× 도전"],
    speedShort: ["0.4× 느림", "0.7× 여유", "1× 보통", "1.5× 도전"],
    speedBadge: sp => sp === 0.4 ? "느림 0.4×" : sp === 0.7 ? "여유 0.7×" : sp === 1.5 ? "도전 1.5×" : `${sp}×`,
    padAria: "수문 빠른 배치 패드",
    padHint: "눌러서 배치",
    padFree: (free, total) => `대기 ${free}/${total}`,
    padGoing: "이동",
    padWork: "작업",
    padWarn: "위험",
    padShortAreas: ["북농지", "북농지", "센터옆", "하천북", "하천동", "동골목", "시시로", "주택서", "주택가", "창싱로", "동남쪽"],
    intro: "폭우가 다가옵니다. 수문을 눌러 대원을 보내 문을 열고 쓰레기를 치워 물이 넘치지 않게 하세요. 먼 수문일수록 이동 시간이 오래 걸립니다.",
    pickAria: "배치할 대원 수",
    pickLabel: "대원을 몇 명 배치할까요?",
    pickUnit: "명",
    pickHint: n => n === 1 ? "예전: 이장 혼자서 감당 (매우 어려움)" : n === 2 ? "도전: 이장 + 왕옌쭝" : n === 3 ? "적당함: 마을 대원 세 명" : "여유로움: 기업·새 이주민·다음 세대도 함께 참여",
    startBtn: n => `시작: 대원 ${n}명 배치`,
    replayBtn: n => `다시 하기: 대원 ${n}명`,
    scoreLine: (n, d) => [`대원 ${n}명 · 수문 `, d, "/11곳 방어"],
    areas: ["북쪽 농지", "북쪽 농지", "활동센터 옆", "하천변", "하천변", "동쪽 골목", "시시로 골목", "주택가", "주택가", "창싱로 일대", "동쪽 골목"],
    people: [
      { name: "뤼리찬", role: "이장" },
      { name: "왕옌쭝", role: "자원봉사자·77세", bikeRole: "자원봉사자·77세 · 전기 자전거" },
      { name: "황펑즈", role: "행정서기" },
      { name: "기업 봉사자", role: "하천변 정비 지원" },
      { name: "새 이주민", role: "배수로 정비" },
      { name: "2세대 주민", role: "마을 지키기 계승" },
    ],
    gateAria: (num, area, level, status) => `제${num}수문, ${area}, 수위 ${level}%${status === "flood" ? ", 침수됨" : status === "work" ? ", 대원 작업 중" : status === "coming" ? ", 대원 이동 중" : ""}`,
    statusWalk: num => `제${num}수문으로 이동 중`,
    statusWork: num => `제${num}수문 작업 중`,
    statusAtGate: num => `제${num}수문에서 대기 중`,
    statusHq: "활동센터에서 대기 중",
    msgStartOne: "이장 혼자뿐입니다. 수문을 누르면 활동센터에서 달려갑니다!",
    msgStartMany: p => `${p}명이 역할을 나눕니다. 수문을 누르면 가장 가까운 대기 대원이 달려갑니다!`,
    msgArrive: (name, num) => `${name} 대원이 제${num}수문에 도착해 수문을 열고 쓰레기를 치웁니다!`,
    msgFlood: (num, area) => `제${num}수문(${area})에 늦어 침수가 발생했습니다!`,
    msgAlready: num => `제${num}수문은 이미 다른 대원이 처리 중입니다.`,
    msgBusyOne: "이장이 아직 이동 중입니다… 혼자서는 수문 11곳을 감당할 수 없습니다.",
    msgBusyMany: "모두 작업 중입니다. 잠시 후 빈 대원이 생깁니다!",
    msgDispatch: (name, byBike, num, area, sec) => `${name} 대원이 ${byBike ? "전기 자전거를 타고" : "달려서"} 제${num}수문(${area})으로 이동 중입니다(약 ${sec}초).`,
    summaryOne: trips => `이장 혼자 ${trips}번을 뛰었지만 “여기로 뛰어가면 저쪽이 이미 잠겼다”는 현실 그대로였습니다. 자율방재 조직이 생기기 전 창싱리의 일상이었죠. 대원을 더 배치해 도전해 보세요!`,
    summaryPerfect: (count, trips) => `${count}명이 ${trips}번 출동해 수문 11곳을 모두 지켜 냈습니다! 역할 분담이 방재를 한 사람의 부담에서 마을 모두의 힘으로 바꿉니다.`,
    summaryGood: (count, trips) => `${count}명이 ${trips}번 출동해 대부분의 수문을 지켜 냈습니다. 수위가 높은 수문부터 우선 대응하면 11곳 모두 지킬 수 있습니다.`,
    summaryTry: (count, trips, canAdd) => `${count}명이 ${trips}번 출동했습니다. 폭우가 점점 거세집니다. ${canAdd ? "대원을 더 배치하고 " : ""}수위가 높은 수문부터 먼저 처리하세요!`,
    navAria: "읽기 설정 및 지도",
    easyBtn: "큰 글씨 보기",
    darkBtn: "다크 모드",
    backMap: "← 지도로 돌아가기",
  },
  ja: {
    pageTitle: "長興里｜11基の水門を守ろう",
    kicker: "インタラクティブゲーム・デモ",
    title: "11基の水門を守ろう",
    leaveStory: "物語に戻る",
    leaveGame: "ゲームを終了",
    sash: "里長",
    hq: "活動センター",
    floodTag: "浸水",
    crewLabel: "隊員の状況",
    hudCrew: n => ["隊員 ", n, "人"],
    hudTime: s => ["残り ", s, "秒"],
    hudSaved: d => ["防衛 ", d, "／11"],
    slowBadge: "低速 0.4×",
    speedLabel: "速度",
    speedOpts: ["0.4× ゆっくり（シニア・親子）", "0.7× ゆったり", "1× 標準", "1.5× チャレンジ"],
    speedShort: ["0.4× 遅め", "0.7× 緩め", "1× 標準", "1.5× 高速"],
    speedBadge: sp => sp === 0.4 ? "ゆっくり 0.4×" : sp === 0.7 ? "ゆったり 0.7×" : sp === 1.5 ? "チャレンジ 1.5×" : `${sp}×`,
    padAria: "水門クイック派遣パッド",
    padHint: "押して派遣",
    padFree: (free, total) => `待機 ${free}/${total}`,
    padGoing: "移動",
    padWork: "作業",
    padWarn: "警戒",
    padShortAreas: ["北農地", "北農地", "センター", "川沿北", "川沿東", "東路地", "西渓路", "住宅西", "住宅街", "長興路", "東南側"],
    intro: "豪雨が近づいています。水門を押して隊員を派遣し、開門とごみ除去で溢水を防ぎましょう。遠い水門ほど移動に時間がかかります。",
    pickAria: "派遣する隊員の人数",
    pickLabel: "ボランティアを何人派遣しますか？",
    pickUnit: "人",
    pickHint: n => n === 1 ? "以前：里長ひとりだけ（とても難しい）" : n === 2 ? "挑戦：里長＋王炎宗" : n === 3 ? "ちょうどよい：地区の隊員3人" : "安心：企業・新住民・次世代の住民も参加",
    startBtn: n => `スタート：隊員${n}人を派遣`,
    replayBtn: n => `もう一度遊ぶ：隊員${n}人`,
    scoreLine: (n, d) => [`隊員${n}人・水門 `, d, "／11基を防衛"],
    areas: ["北側の農地", "北側の農地", "活動センター横", "川沿い", "川沿い", "東側の路地", "西渓路の路地", "住宅街", "住宅街", "長興路一帯", "東側の路地"],
    people: [
      { name: "呂理粲", role: "里長" },
      { name: "王炎宗", role: "ボランティア・77歳", bikeRole: "ボランティア・77歳・電動自転車" },
      { name: "黄鳳枝", role: "行政書記" },
      { name: "企業隊員", role: "河川敷の整備支援" },
      { name: "新住民隊員", role: "自宅周辺の排水整備" },
      { name: "次世代住民", role: "地域の防災を継承" },
    ],
    gateAria: (num, area, level, status) => `第${num}水門、${area}、水位${level}%${status === "flood" ? "、浸水" : status === "work" ? "、隊員対応中" : status === "coming" ? "、隊員移動中" : ""}`,
    statusWalk: num => `第${num}水門へ移動中`,
    statusWork: num => `第${num}水門を対応中`,
    statusAtGate: num => `第${num}水門で待機中`,
    statusHq: "活動センターで待機中",
    msgStartOne: "里長ひとりだけです。水門を押すと活動センターから駆けつけます！",
    msgStartMany: p => `${p}人で分担します。水門を押すと一番近い待機中の隊員が駆けつけます！`,
    msgArrive: (name, num) => `${name}が第${num}水門に到着、開門してごみを取り除いています！`,
    msgFlood: (num, area) => `第${num}水門（${area}）が間に合わず浸水しました！`,
    msgAlready: num => `第${num}水門はすでに対応中です。`,
    msgBusyOne: "里長はまだ移動中……ひとりでは11基の水門を守りきれません。",
    msgBusyMany: "全員対応中です。手が空くまで少し待ってください！",
    msgDispatch: (name, byBike, num, area, sec) => `${name}が${byBike ? "電動自転車で" : "走って"}第${num}水門（${area}）へ向かっています（約${sec}秒）。`,
    summaryOne: trips => `里長ひとりで${trips}回駆け回りましたが、「こちらに走るとあちらがもう浸水している」状態でした。これが自主防災地区ができる前の日常です。もっと多くの隊員を派遣してみましょう！`,
    summaryPerfect: (count, trips) => `${count}人で${trips}回出動し、11基すべての水門を守り切りました！役割分担によって、防災はひとりの負担から地域全体の力に変わります。`,
    summaryGood: (count, trips) => `${count}人で${trips}回出動し、ほとんどの水門を守りました。水位が高い水門から優先して対応すれば、全11基を守り切れます。`,
    summaryTry: (count, trips, canAdd) => `${count}人で${trips}回出動しました。豪雨が強まっています。${canAdd ? "隊員を増やして、" : ""}水位の高い水門から優先して対応しましょう！`,
    navAria: "表示設定と地図",
    easyBtn: "やさしい表示",
    darkBtn: "ダークモード",
    backMap: "← 地図に戻る",
  },
};

const gateSettingsListeners = new Set();
let gateSettings = readUrlPrefs();

function applyGateSettings(patch, notifyParent = false) {
  const next = { ...gateSettings, ...patch };
  if ("speed" in patch) {
    next.speed = normalizeGateSpeed(patch.speed, Boolean(next.slow));
    next.slow = next.speed < 1;
  } else if ("slow" in patch) {
    next.slow = Boolean(patch.slow);
    next.speed = next.slow ? 0.4 : 1;
  } else {
    next.speed = normalizeGateSpeed(next.speed, Boolean(next.slow));
    next.slow = next.speed < 1;
  }
  const lang = normalizeGateLang(next.lang);
  next.lang = lang;
  gateSettings = next;
  document.documentElement.lang = GATE_LANGS[lang];
  document.title = GATE_I18N[lang].pageTitle;
  document.querySelector(".skip").textContent = skipLabels[lang];
  preferences.easy = String(Boolean(gateSettings.easy));
  preferences.dark = String(Boolean(gateSettings.dark));
  preferences.contrast = String(Boolean(gateSettings.contrast));
  for (const fn of gateSettingsListeners) fn(gateSettings);
  if (notifyParent) sendToMap({ type: "flood-map-sync", speed: gateSettings.speed, slow: gateSettings.slow });
}

applyGateSettings(gateSettings);

window.addEventListener("hashchange", () => {
  applyGateSettings(readUrlPrefs());
});

window.addEventListener("message", event => {
  if (!mapOrigin || window.parent === window || event.source !== window.parent || event.origin !== mapOrigin) return;
  const data = event.data;
  if (!data || data.type !== "flood-map-sync") return;
  const patch = {};
  if (typeof data.lang === "string") patch.lang = normalizeGateLang(data.lang);
  if (typeof data.dark === "boolean") patch.dark = data.dark;
  if (typeof data.contrast === "boolean") patch.contrast = data.contrast;
  if (typeof data.easy === "boolean") patch.easy = data.easy;
  if (typeof data.large === "boolean" && typeof data.easy !== "boolean") patch.easy = data.large;
  if (typeof data.speed === "number") {
    patch.speed = normalizeGateSpeed(data.speed);
  } else if (typeof data.slow === "boolean") {
    patch.slow = data.slow;
  }
  applyGateSettings(patch);
});

function useGateSettings() {
  const [cfg, setCfg] = React.useState(gateSettings);
  React.useEffect(() => {
    const onChange = next => setCfg(next);
    gateSettingsListeners.add(onChange);
    return () => { gateSettingsListeners.delete(onChange); };
  }, []);
  return cfg;
}

function GateChibi({ look, label, className, mood = "smile", sash = "里長" }) {
  const { hair: s, shirt: i, skin: a, accessory: o = "none", hairStyle: c = "short" } = look;
  return jsx.jsxs("svg", {
    className, viewBox: "0 0 120 150", role: label ? "img" : void 0,
    "aria-label": label, "aria-hidden": label ? void 0 : !0,
    children: [
      o === "bike" && jsx.jsxs("g", {
        stroke: "#14303c", strokeWidth: "3", fill: "none", children: [
          jsx.jsx("circle", { cx: "24", cy: "128", r: "15", fill: "#fff" }),
          jsx.jsx("circle", { cx: "96", cy: "128", r: "15", fill: "#fff" }),
          jsx.jsx("path", { d: "M24 128 L48 104 L80 104 L96 128 M48 104 L58 128 L80 104 M80 104 L84 92" }),
          jsx.jsx("rect", { x: "52", y: "108", width: "20", height: "9", rx: "3", fill: "#2f9e6e", stroke: "none" }),
        ],
      }),
      jsx.jsx("path", { d: "M38 100 Q60 86 82 100 L86 128 Q60 136 34 128 Z", fill: i }),
      jsx.jsx("rect", { x: "44", y: "124", width: "12", height: "18", rx: "5", fill: "#2b3442" }),
      jsx.jsx("rect", { x: "64", y: "124", width: "12", height: "18", rx: "5", fill: "#2b3442" }),
      o === "lid" ? jsx.jsxs("g", {
        children: [
          jsx.jsx("path", { d: "M38 104 Q24 96 20 82", stroke: i, strokeWidth: "10", strokeLinecap: "round", fill: "none" }),
          jsx.jsx("circle", { cx: "18", cy: "76", r: "13", fill: "#b9c2c9", stroke: "#7b8790", strokeWidth: "2" }),
          jsx.jsx("circle", { cx: "18", cy: "76", r: "3", fill: "#7b8790" }),
          jsx.jsx("path", { d: "M82 104 Q98 96 100 80", stroke: i, strokeWidth: "10", strokeLinecap: "round", fill: "none" }),
          jsx.jsx("path", { d: "M100 82 L108 62", stroke: "#8a6a4a", strokeWidth: "4", strokeLinecap: "round" }),
          jsx.jsx("rect", { x: "102", y: "52", width: "12", height: "12", rx: "2", fill: "#b9c2c9", transform: "rotate(20 108 58)" }),
          mood === "busy" && jsx.jsx("path", { d: "M4 66 l-6 -4 M6 58 l-7 0 M30 62 l6 -5", stroke: "#e0782f", strokeWidth: "2.5", strokeLinecap: "round" }),
        ],
      }) : o === "bike" ? jsx.jsxs("g", {
        children: [
          jsx.jsx("path", { d: "M40 104 Q50 104 58 96", stroke: i, strokeWidth: "10", strokeLinecap: "round", fill: "none" }),
          jsx.jsx("path", { d: "M80 104 Q84 98 84 92", stroke: i, strokeWidth: "10", strokeLinecap: "round", fill: "none" }),
        ],
      }) : jsx.jsxs("g", {
        children: [
          jsx.jsx("path", { d: "M38 104 Q28 112 30 122", stroke: i, strokeWidth: "10", strokeLinecap: "round", fill: "none" }),
          jsx.jsx("path", { d: "M82 104 Q96 96 98 82", stroke: i, strokeWidth: "10", strokeLinecap: "round", fill: "none" }),
          jsx.jsx("circle", { cx: "98", cy: "78", r: "6", fill: a }),
        ],
      }),
      o === "sash" && jsx.jsxs("g", {
        children: [
          jsx.jsx("path", { d: "M44 96 L78 126", stroke: "#c8322f", strokeWidth: "9" }),
          jsx.jsx("text", { x: "60", y: "113", fontSize: "7.5", fontWeight: "900", fill: "#fff", textAnchor: "middle", transform: "rotate(41 60 111)", children: sash }),
        ],
      }),
      jsx.jsx("circle", { cx: "60", cy: "58", r: "36", fill: a }),
      c === "short" && jsx.jsx("path", { d: "M24 56 Q24 18 60 18 Q98 18 96 56 Q88 34 60 34 Q38 34 24 56Z", fill: s }),
      c === "bun" && jsx.jsxs("g", {
        fill: s, children: [
          jsx.jsx("circle", { cx: "60", cy: "18", r: "11" }),
          jsx.jsx("path", { d: "M24 60 Q22 20 60 22 Q98 20 96 60 Q90 38 72 34 Q60 44 40 38 Q28 44 24 60Z" }),
        ],
      }),
      c === "cap" && jsx.jsxs("g", {
        children: [
          jsx.jsx("path", { d: "M26 54 Q28 40 34 36 L86 36 Q92 40 94 54 Z", fill: s }),
          jsx.jsx("path", { d: "M24 40 Q26 14 60 14 Q94 14 96 40 Z", fill: "#0f5e7a" }),
          jsx.jsx("path", { d: "M60 40 L106 42 Q104 48 92 48 L60 46 Z", fill: "#0a4559" }),
        ],
      }),
      jsx.jsx("ellipse", { cx: "46", cy: "62", rx: "4", ry: "5", fill: "#1d2430" }),
      jsx.jsx("ellipse", { cx: "74", cy: "62", rx: "4", ry: "5", fill: "#1d2430" }),
      jsx.jsx("circle", { cx: "47.5", cy: "60", r: "1.4", fill: "#fff" }),
      jsx.jsx("circle", { cx: "75.5", cy: "60", r: "1.4", fill: "#fff" }),
      jsx.jsx("ellipse", { cx: "38", cy: "74", rx: "6", ry: "3.5", fill: "#f19c9c", opacity: ".6" }),
      jsx.jsx("ellipse", { cx: "82", cy: "74", rx: "6", ry: "3.5", fill: "#f19c9c", opacity: ".6" }),
      mood === "busy" ? jsx.jsx("ellipse", { cx: "60", cy: "78", rx: "5", ry: "4", fill: "#9b3b3b" }) : jsx.jsx("path", { d: "M52 75 Q60 83 68 75", stroke: "#9b3b3b", strokeWidth: "3", fill: "none", strokeLinecap: "round" }),
      c === "cap" && jsx.jsx("path", { d: "M38 52 Q46 49 52 52 M68 52 Q74 49 82 52", stroke: s, strokeWidth: "3", strokeLinecap: "round", fill: "none" }),
    ],
  });
}

function LocalizedPicker({ value, onChange, copy }) {
  return jsx.jsxs("div", {
    className: "gg-pick", role: "radiogroup", onKeyDown: handleRadioKey, "aria-label": copy.pickAria, children: [
      jsx.jsx("span", { className: "gg-pick-l", children: copy.pickLabel }),
      jsx.jsx("div", {
        className: "gg-pick-btns",
        children: Array.from({ length: maxCrew }, (_, r) => r + 1).map(n => jsx.jsxs("button", {
          type: "button", role: "radio", tabIndex: value === n ? 0 : -1, "aria-checked": value === n, onClick: () => onChange(n),
          children: [n, jsx.jsx("small", { children: copy.pickUnit })],
        }, n)),
      }),
      jsx.jsx("span", { className: "gg-pick-hint", children: copy.pickHint(value) }),
    ],
  });
}

function formatGameMsg(msgObj, copy) {
  if (!msgObj) return "";
  switch (msgObj.type) {
    case "startOne": return copy.msgStartOne;
    case "startMany": return copy.msgStartMany(msgObj.count);
    case "arrive": return copy.msgArrive(copy.people[msgObj.who]?.name || "", msgObj.gate + 1);
    case "flood": return copy.msgFlood(msgObj.gate + 1, copy.areas[msgObj.gate] || "");
    case "already": return copy.msgAlready(msgObj.gate + 1);
    case "busyOne": return copy.msgBusyOne;
    case "busyMany": return copy.msgBusyMany;
    case "dispatch": return copy.msgDispatch(copy.people[msgObj.who]?.name || "", msgObj.who === 1, msgObj.gate + 1, copy.areas[msgObj.gate] || "", msgObj.sec);
    default: return "";
  }
}

function LocalizedGateGame() {
  const cfg = useGateSettings();
  const copy = GATE_I18N[cfg.lang] || GATE_I18N.zh;
  const crewList = copy.people.slice(0, maxCrew).map((person, idx) => ({ ...person, look: crewLooks[idx] }));
  const [n, r] = React.useState(() => ({
    count: 3, phase: "intro", time: roundLength, levels: gates.map(() => 20), flooded: gates.map(() => !1), vols: [], trips: 0, msgObj: null,
  }));
  const s = React.useRef(gates.map(() => 1));
  const reducedMotion = useReducedMotion();
  const activeCrew = crewList.slice(0, n.count);

  const setCount = count => r(y => ({ ...y, count }));

  const startRound = count => {
    const rand = seededRandom(7 + count);
    s.current = gates.map(() => .55 + rand() * .8);
    r({
      count, phase: "play", time: roundLength, trips: 0,
      levels: gates.map(() => 15 + Math.round(rand() * 25)),
      flooded: gates.map(() => !1),
      vols: Array.from({ length: count }, (_, idx) => ({
        x: headquarters.x + (idx - (count - 1) / 2) * 3, y: headquarters.y + 7, gate: null, phase: "idle", t: 0, dur: 0, face: 1,
      })),
      msgObj: count === 1 ? { type: "startOne" } : { type: "startMany", count },
    });
  };

  React.useEffect(() => {
    if (n.phase !== "play") return;
    const interval = window.setInterval(() => {
      r(y => {
        if (y.phase !== "play") return y;
        const nextTime = Math.max(0, +(y.time - step).toFixed(1));
        let nextMsg = y.msgObj;
        const vols = y.vols.map((vol, who) => {
          if (vol.phase === "walk") {
            const left = +(vol.t - step).toFixed(2);
            if (left <= 0) {
              nextMsg = { type: "arrive", who, gate: vol.gate ?? 0 };
              return { ...vol, phase: "work", t: workDuration };
            }
            return { ...vol, t: left };
          }
          if (vol.phase === "work") {
            const left = +(vol.t - step).toFixed(2);
            return left <= 0 ? { ...vol, phase: "idle", t: 0 } : { ...vol, t: left };
          }
          return vol;
        });
        const workingGates = vols.filter(v => v.phase === "work").map(v => v.gate);
        const rainRate = 1 + (roundLength - nextTime) / roundLength * 1.3;
        const flooded = [...y.flooded];
        const levels = y.levels.map((lv, gateIdx) => {
          if (flooded[gateIdx]) return 100;
          if (workingGates.includes(gateIdx)) return Math.max(5, lv - 18);
          const nextLv = Math.min(100, lv + s.current[gateIdx] * rainRate * rainScale);
          if (nextLv >= 100) {
            flooded[gateIdx] = !0;
            nextMsg = { type: "flood", gate: gateIdx };
          }
          return nextLv;
        });
        return { ...y, time: nextTime, vols, levels, flooded, msgObj: nextMsg, phase: nextTime <= 0 ? "done" : "play" };
      });
    }, Math.round(step * 1e3 / (cfg.speed || 1)));
    return () => window.clearInterval(interval);
  }, [n.phase, cfg.speed]);

  const dispatchGate = gateIdx => {
    r(y => {
      if (y.phase !== "play" || y.flooded[gateIdx]) return y;
      if (y.vols.some(v => v.gate === gateIdx && v.phase !== "idle")) {
        return { ...y, msgObj: { type: "already", gate: gateIdx } };
      }
      const target = destination(gateIdx);
      let chosen = -1, bestDist = 1 / 0;
      y.vols.forEach((v, idx) => {
        if (v.phase !== "idle") return;
        const dist = distance(v, target);
        if (dist < bestDist) { bestDist = dist; chosen = idx; }
      });
      if (chosen < 0) {
        return { ...y, msgObj: { type: y.count === 1 ? "busyOne" : "busyMany" } };
      }
      const runner = y.vols[chosen];
      const dur = Math.max(.4, +(bestDist / travelSpeeds[chosen % travelSpeeds.length]).toFixed(2));
      const vols = y.vols.map((v, idx) => idx === chosen ? {
        x: target.x, y: target.y, gate: gateIdx, phase: "walk", t: dur, dur, face: target.x >= runner.x ? 1 : -1,
      } : v);
      return { ...y, vols, trips: y.trips + 1, msgObj: { type: "dispatch", who: chosen, gate: gateIdx, sec: dur.toFixed(1) } };
    });
  };

  const saved = n.flooded.filter(flag => !flag).length;
  const crewStatus = vol => vol.phase === "walk" ? copy.statusWalk((vol.gate ?? 0) + 1)
    : vol.phase === "work" ? copy.statusWork((vol.gate ?? 0) + 1)
    : vol.gate !== null ? copy.statusAtGate(vol.gate + 1)
    : copy.statusHq;
  const summaryText = n.count === 1 ? copy.summaryOne(n.trips)
    : saved === 11 ? copy.summaryPerfect(n.count, n.trips)
    : saved >= 9 ? copy.summaryGood(n.count, n.trips)
    : copy.summaryTry(n.count, n.trips, n.count < maxCrew);

  const hudCrew = copy.hudCrew(n.count);
  const hudTime = copy.hudTime(Math.ceil(n.time));
  const hudSaved = copy.hudSaved(saved);
  const scoreParts = copy.scoreLine(n.count, saved);
  const idleCount = n.vols.filter(v => v.phase === "idle").length;
  const gateStates = gates.map((gatePos, gateIdx) => {
    const level = Math.round(n.levels[gateIdx]);
    const coming = n.vols.some(v => v.gate === gateIdx && v.phase === "walk");
    const working = n.vols.some(v => v.gate === gateIdx && v.phase === "work");
    const status = n.flooded[gateIdx] ? "flood" : working ? "work" : coming ? "coming" : level > 75 ? "warn" : "ok";
    const area = copy.areas[gateIdx] || gatePos.area;
    const shortArea = (copy.padShortAreas && copy.padShortAreas[gateIdx]) || area;
    const aria = copy.gateAria(gateIdx + 1, area, level, status);
    return { gatePos, gateIdx, level, coming, working, status, area, shortArea, aria };
  });

  return jsx.jsxs("div", {
    className: `gg gg-phase-${n.phase}`, children: [
      jsx.jsxs("div", {
        className: "gg-top", children: [
          jsx.jsxs("div", {
            className: "gg-title-wrap",
            children: [
              jsx.jsx("p", { className: "gg-kicker", children: copy.kicker }),
              jsx.jsx("h1", { id: "gg-h", children: copy.title }),
            ],
          }),
          jsx.jsxs("div", {
            className: "gg-speed-bar", role: "radiogroup", onKeyDown: handleRadioKey, "aria-label": copy.speedLabel, children: [
              jsx.jsx("span", { className: "gg-speed-label", children: copy.speedLabel }),
              jsx.jsx("div", {
                className: "gg-speed-pills",
                children: GATE_SPEEDS.map((sp, i) => jsx.jsxs("button", {
                  type: "button", className: "gg-speed-btn", role: "radio",
                  "aria-checked": cfg.speed === sp,
                  tabIndex: cfg.speed === sp ? 0 : -1,
                  "aria-label": copy.speedOpts[i],
                  onClick: () => applyGateSettings({ speed: sp }, true),
                  children: [
                    jsx.jsx("span", { className: "gg-speed-full", children: copy.speedOpts[i] }),
                    jsx.jsx("span", { className: "gg-speed-short", "aria-hidden": "true", children: copy.speedShort[i] }),
                  ],
                }, sp)),
              }),
            ],
          }),
          n.phase === "play" && jsx.jsxs("div", {
            className: "gg-hud", "aria-live": "off", children: [
              jsx.jsxs("span", { children: [hudCrew[0], jsx.jsx("b", { children: hudCrew[1] }), hudCrew[2]] }),
              jsx.jsxs("span", { children: [hudTime[0], jsx.jsx("b", { children: hudTime[1] }), hudTime[2]] }),
              jsx.jsxs("span", { children: [hudSaved[0], jsx.jsx("b", { children: hudSaved[1] }), hudSaved[2]] }),
              cfg.speed !== 1 && jsx.jsx("span", { className: "gg-slow-pill gg-speed-pill", children: copy.speedBadge(cfg.speed) }),
            ],
          }),
        ],
      }),
      jsx.jsxs("div", {
        className: "gg-stage", children: [
          jsx.jsxs("svg", {
            className: "gg-map", viewBox: "0 0 100 86", preserveAspectRatio: "none", "aria-hidden": "true", children: [
              jsx.jsx("rect", { width: "100", height: "86", fill: "#e6efe2" }),
              jsx.jsx("path", { d: "M0 42 C20 38 30 46 50 42 S82 36 100 44", stroke: "#8cc3d6", strokeWidth: "5", fill: "none" }),
              jsx.jsx("path", { d: "M50 0 C48 14 52 28 50 42 C48 58 54 72 52 86", stroke: "#8cc3d6", strokeWidth: "3", fill: "none" }),
              [[8, 50, 18, 14], [30, 52, 14, 12], [60, 50, 16, 16], [78, 64, 16, 12], [6, 4, 20, 12], [62, 4, 16, 10]].map(([p, y, v, N], g) =>
                jsx.jsx("rect", { x: p, y, width: v, height: N, rx: "2", fill: "#f4f1e8", stroke: "#d8d0bd", strokeWidth: ".4" }, g)),
              n.phase !== "intro" && Array.from({ length: Math.round(10 + (roundLength - n.time) * .8) }).map((_, y) =>
                jsx.jsx("line", { x1: y * 37 % 100, y1: y * 23 % 86, x2: y * 37 % 100 - 1.5, y2: y * 23 % 86 + 4, stroke: "#6aa5c0", strokeWidth: ".35", opacity: ".7", className: "gg-rain" }, y)),
            ],
          }),
          jsx.jsxs("div", {
            className: "gg-hq", style: { left: `${headquarters.x}%`, top: `${headquarters.y}%` }, "aria-hidden": "true", children: [
              jsx.jsxs("svg", {
                viewBox: "0 0 40 34", children: [
                  jsx.jsx("path", { d: "M4 16 L20 3 L36 16 Z", fill: "#c8322f" }),
                  jsx.jsx("rect", { x: "8", y: "15", width: "24", height: "17", fill: "#fffaf0", stroke: "#14303c", strokeWidth: "1.5" }),
                  jsx.jsx("rect", { x: "17", y: "21", width: "6", height: "11", fill: "#14303c" }),
                ],
              }),
              jsx.jsx("span", { children: copy.hq }),
            ],
          }),
          gateStates.map(({ gatePos, gateIdx, level, status, aria }) => jsx.jsxs("button", {
            type: "button",
            className: `gg-gate gg-${status}`,
            style: { left: `${gatePos.x}%`, top: `${gatePos.y}%` },
            onClick: () => dispatchGate(gateIdx),
            disabled: n.phase !== "play" || n.flooded[gateIdx],
            "data-flood-label": copy.floodTag,
            "aria-label": aria,
            title: aria,
            children: [
              jsx.jsx("span", { className: "gg-num", children: gateIdx + 1 }),
              jsx.jsx("span", { className: "gg-bar", children: jsx.jsx("i", { style: { height: `${level}%` } }) }),
            ],
          }, gateIdx)),
          n.phase !== "intro" && n.vols.map((vol, who) => {
            const member = crewList[who];
            return member ? jsx.jsxs("div", {
              className: `gg-vol gg-vol-${vol.phase}`,
              style: { left: `${vol.x}%`, top: `${vol.y}%`, transitionDuration: reducedMotion ? "0s" : `${vol.phase === "walk" ? +(vol.dur / (cfg.speed || 1)).toFixed(2) : .2}s` },
              "aria-hidden": "true",
              children: [
                jsx.jsx("div", {
                  className: "gg-vol-body", style: { transform: `scaleX(${vol.face})` },
                  children: jsx.jsx(GateChibi, { look: member.look, mood: vol.phase === "idle" ? "smile" : "busy", sash: copy.sash }),
                }),
                vol.phase === "work" && jsx.jsxs("span", { className: "gg-vol-fx", children: [jsx.jsx("i", {}), jsx.jsx("i", {}), jsx.jsx("i", {})] }),
                jsx.jsx("span", { className: "gg-vol-tag", children: member.name }),
              ],
            }, who) : null;
          }),
          n.phase === "intro" && jsx.jsxs("div", {
            className: "gg-overlay", children: [
              jsx.jsx("p", { children: copy.intro }),
              jsx.jsx(LocalizedPicker, { value: n.count, onChange: setCount, copy }),
              jsx.jsx("div", {
                className: "gg-btns",
                children: jsx.jsx("button", { type: "button", className: "gg-btn gg-main", onClick: () => startRound(n.count), children: copy.startBtn(n.count) }),
              }),
            ],
          }),
          n.phase === "done" && jsx.jsxs("div", {
            className: "gg-overlay", role: "status", children: [
              jsx.jsxs("p", { className: "gg-score", children: [scoreParts[0], jsx.jsx("b", { children: scoreParts[1] }), scoreParts[2]] }),
              jsx.jsx("p", { children: summaryText }),
              jsx.jsx(LocalizedPicker, { value: n.count, onChange: setCount, copy }),
              jsx.jsx("div", {
                className: "gg-btns",
                children: jsx.jsx("button", { type: "button", className: "gg-btn gg-main", onClick: () => startRound(n.count), children: copy.replayBtn(n.count) }),
              }),
            ],
          }),
        ],
      }),
      n.phase === "play" && jsx.jsxs("div", {
        className: "gg-mobile-pad",
        role: "group",
        "aria-label": copy.padAria,
        children: [
          ...gateStates.map(({ gateIdx, level, status, shortArea, aria }) => {
            const stateTag = status === "flood" ? copy.floodTag
              : status === "work" ? copy.padWork
              : status === "coming" ? copy.padGoing
              : status === "warn" ? copy.padWarn
              : `${level}%`;
            return jsx.jsxs("button", {
              type: "button",
              className: `gg-pad-btn gg-pad-${status}`,
              onClick: () => dispatchGate(gateIdx),
              disabled: n.flooded[gateIdx],
              "aria-label": aria,
              children: [
                jsx.jsxs("span", {
                  className: "gg-pad-top",
                  children: [
                    jsx.jsx("b", { className: "gg-pad-num", children: `#${gateIdx + 1}` }),
                    jsx.jsx("span", { className: "gg-pad-state", children: stateTag }),
                  ],
                }),
                jsx.jsx("span", { className: "gg-pad-area", children: shortArea }),
                jsx.jsx("span", {
                  className: "gg-pad-meter",
                  "aria-hidden": "true",
                  children: jsx.jsx("i", { style: { width: `${level}%` } }),
                }),
              ],
            }, gateIdx);
          }),
          jsx.jsxs("div", {
            className: "gg-pad-stat",
            "aria-hidden": "true",
            children: [
              jsx.jsx("b", { children: copy.padFree(idleCount, n.count) }),
              jsx.jsx("span", { children: copy.padHint }),
            ],
          }),
        ],
      }),
      jsx.jsx("div", {
        className: "gg-crew", "aria-label": copy.crewLabel,
        children: activeCrew.map((member, idx) => {
          const vol = n.vols[idx];
          const busy = n.phase === "play" && vol && vol.phase !== "idle";
          return jsx.jsxs("div", {
            className: `gg-p ${busy ? "is-busy" : ""}`, children: [
              jsx.jsx(GateChibi, { look: member.look, className: "gg-face", mood: busy ? "busy" : "smile", sash: copy.sash }),
              jsx.jsxs("span", {
                children: [
                  jsx.jsx("b", { children: member.name }),
                  jsx.jsx("small", { children: n.phase === "play" && vol ? crewStatus(vol) : (member.bikeRole || member.role) }),
                ],
              }),
            ],
          }, idx);
        }),
      }),
      jsx.jsx("p", { className: "gg-msg", "aria-live": "polite", children: formatGameMsg(n.msgObj, copy) }),
    ],
  });
}

createRoot(document.getElementById("game-main")).render(jsx.jsx(LocalizedGateGame, {}));
})();
