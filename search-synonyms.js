"use strict";

// Everyday wording, 4-language synonyms, natural-language query parsing, and full-corpus text indexing.
// Each synonym group lists near-equivalent concepts across zh-TW, en, ko, and ja; longer phrases are matched first.
const searchSynonymGroups = [
  // Specific multi-word story concepts first
  ["十一座水門", "十一個水門", "11座水門", "11 座水門", "11個水門", "水門11", "水門 11", "eleven floodgates", "11 floodgates", "eleven gates", "11 gates", "11개 수문", "수문 11", "열한 개 수문", "수문이 열한 개", "十一か所の水門", "水門は十一か所", "水門11か所", "11基の水門"],
  ["水環境巡守隊", "巡守隊", "守望相助隊", "waterway patrol", "patrol team", "river patrol", "수환경 순찰대", "순찰대", "水環境巡守隊", "巡回隊"],
  ["電動腳踏車", "電動自行車", "電動單車", "腳踏車", "單車", "electric bicycle", "e-bike", "ebike", "bicycle", "전기 자전거", "자전거", "電動アシスト自転車", "電動自転車", "自転車"],
  ["義美食品", "義美", "i-mei foods", "i-mei", "imei", "이메이식품", "이메이"],
  ["新住民班", "新住民", "移工", "外籍移工", "new-resident team", "new resident", "new residents", "migrant worker", "migrant workers", "새 이주민반", "새 이주민", "이주노동자", "新住民班", "新住民", "外国人労働者"],
  ["防洪擋板", "擋水板", "止水板", "防水閘門", "擋板", "flood barrier", "flood barriers", "flood board", "water barrier", "차수판", "방수 차단판", "止水板", "防水板"],
  ["抽水機", "抽水站", "抽水馬達", "移動式抽水機", "抽水", "抽完水", "抽走的水", "水泵", "幫浦", "water pump", "pump", "pumps", "pumped", "pumping", "배수펌프", "양수기", "펌프", "排水ポンプ", "ポンプ"],
  ["無人機", "空拍機", "空拍", "航拍", "無人載具", "drone", "drones", "uav", "aerial survey", "aerial view", "aerial patrol", "aerial", "드론", "항공촬영", "무인기", "ドローン", "空撮"],
  ["橡皮艇", "充氣船", "救生艇", "氣墊船", "救災船", "rubber boat", "inflatable boat", "rescue boat", "boat", "boats", "고무보트", "구조보트", "보트", "ゴムボート", "救命ボート", "ボート"],
  ["鍋蓋", "平底鍋蓋", "pot lid", "냄비 뚜껑", "鍋のふた"],
  ["鏟子", "鐵鏟", "shovel", "삽", "シャベル"],
  ["敲打鐵門", "敲鐵門", "敲門", "敲打", "bang", "banged", "banging", "knock", "knocked", "knocking", "shutters", "iron door", "두드리", "철문을 두드리", "叩く", "叩き", "シャッター"],
  ["地下室移車", "把車開上來", "開車上來", "趕快移車", "移車", "move their cars", "move cars", "drive their cars", "차량 이동", "차를 올리", "車の移動", "車を上げる"],
  ["qr code", "qrcode", "qr碼", "二維碼", "二維條碼", "qr코드", "qrコード"],
  ["line群組", "line 群組", "line group", "line", "라인", "ライン"],
  ["雨量筒", "雨量計", "rain gauge", "rain gauges", "우량계"],
  ["水情監視器", "水位尺", "水位計", "水尺", "監視器", "水位", "水情", "監測", "觀測", "water level", "water gauge", "gauge", "sensor", "monitor", "monitoring", "cctv", "수위표", "수위", "관측", "감시", "水位標", "監視"],
  ["企業防災", "企業合作", "企業支援", "企業", "工廠", "廠商", "公司", "商家", "麵包店", "修車廠", "corporate", "company", "companies", "factory", "business", "businesses", "bakery", "기업", "공장", "업체", "상점", "企業", "工場", "商店"],
  ["長照機構", "敏盛醫院", "醫院", "醫療", "長照", "hospital", "medical", "long-term care", "병원", "요양", "의료", "病院", "医療", "介護"],
  ["土地公廟", "土地公", "福德祠", "福德宮", "伯公", "廟宇", "廟", "fude temple", "temple", "shrine", "사당", "사원", "神社", "寺"],
  ["滯洪池", "大竹埤塘", "生態土堤", "蓄水池", "埤塘", "池塘", "滯洪", "蓄水", "retention pond", "detention basin", "detention", "earthen banks", "store rainwater", "store water", "pond", "ponds", "연못", "저류지", "ため池", "貯水池", "調整池"],
  ["水閘門", "水門", "水閘", "閘門", "floodgate", "floodgates", "sluice gate", "sluice", "irrigation gate", "irrigation gates", "water gate", "canal gate", "수문"],
  ["淹水", "積淹水", "積水", "水災", "水患", "大水", "洪水", "進水", "倒灌", "溢流", "waterlogging", "inundation", "submerged", "backflow", "overflow", "flooding", "flooded", "floods", "flood", "침수", "홍수", "역류", "범람", "水害", "浸水", "冠水", "逆流"],
  ["排水溝", "排水路", "排水工程", "排水改善", "排水口", "排水孔", "水溝", "溝渠", "水圳", "水路", "側溝", "箱涵", "涵洞", "排水", "box culvert", "culvert", "drainage", "drains", "drain", "ditch", "gutter", "canal", "배수로", "배수", "암거", "도랑", "側溝", "暗渠"],
  ["清河道", "清溝", "清淤", "疏浚", "掏溝", "清理", "清除", "清掉", "clearing drains", "desilting", "dredging", "clearing", "cleaning", "clear", "clean", "준설", "청소", "치우", "浚渫", "清掃", "泥の除去", "取り除く"],
  ["短時強降雨", "強降雨", "颱風", "風災", "豪雨", "大雨", "暴雨", "納莉", "丹娜絲", "heavy rain", "rainstorm", "downpour", "typhoon", "storm", "nari", "danas", "태풍", "폭우", "호우", "나리", "다나스", "台風", "豪雨", "大雨"],
  ["行動不便", "保全對象", "保全戶", "長者", "長輩", "老人", "高齡", "獨居", "阿嬤", "弱勢", "older people", "limited mobility", "elderly", "seniors", "vulnerable", "어르신", "노인", "취약 가구", "보호 가구", "高齢者", "お年寄り", "要配慮"],
  ["防汛隊員", "防災士", "防汛隊", "防災隊", "志工", "義工", "志願者", "flood crew", "volunteers", "volunteer", "crew", "자원봉사자", "방재 대원", "ボランティア", "防災隊員"],
  ["里長", "鄰長", "village chief", "neighborhood leader", "chief", "이장", "이웃 대표"],
  ["巡水門", "巡查", "巡邏", "巡守", "巡視", "巡河", "patrolling", "patrols", "patrol", "inspections", "inspection", "inspect", "순찰", "점검", "巡回", "見回り"],
  ["疏散", "撤離", "避難", "evacuation", "evacuate", "대피"],
  ["活動中心", "避難所", "收容所", "收容", "安置", "activity center", "shelter", "대피소", "활동센터", "活動センター"],
  ["學校", "學生", "國小", "國中", "校園", "走讀", "elementary", "schools", "school", "students", "학교", "학생", "초등학교", "学校", "学生", "小学校"],
  ["演練", "演習", "訓練", "工作坊", "drills", "drill", "training", "exercise", "workshop", "훈련", "교육", "訓練", "研修"],
  ["防災", "防汛", "disaster prevention", "flood prevention", "preparedness", "방재", "수해 방재", "水防"],
  ["通報", "回報", "警報", "警戒", "預警", "通知", "alerts", "alert", "warning", "advisory", "reporting", "report", "경보", "경계", "신고", "통보", "警報", "警戒", "通報", "報告"],
  ["溪", "河", "河川", "河道", "水系", "waterway", "river", "creek", "stream", "하천", "강", "川"],
  ["沙包", "砂包", "sandbags", "sandbag", "모래주머니", "土のう", "土嚢"],
  ["關懷", "照顧", "探訪", "訪視", "陪伴", "check on", "welfare", "care", "돌봄", "見守り"],
  ["生態", "環境", "休耕", "農地", "蓮花", "environment", "ecology", "habitat", "farmland", "생태", "환경", "농지", "生態系", "農地"],
  ["住戶", "居民", "鄰居", "第二代", "傳承", "second-generation", "residents", "resident", "neighbors", "neighbor", "succession", "주민", "이웃", "세대 교체", "住民", "近所", "継承"],
  ["國軍", "軍方", "military", "army", "군", "軍"],
  ["大型機具", "砂石場", "機具", "machinery", "equipment", "장비", "機材"],
  ["地下室", "地下道", "basement", "underpass", "지하실", "지하도"],
  ["客運", "飯店", "hotel", "bus", "호텔", "버스", "ホテル", "バス"],
  ["釣魚", "圓木桌", "fishing", "wooden table", "낚시", "釣り"],
].map(group => [...new Set(group.map(term => term.normalize("NFKC").toLowerCase()))]);

// Extra words that should reach a filter chip in the search suggestions.
const themeAliases = {
  alerts: ["預警", "警報", "水情", "監視器", "雨量筒", "alert", "warning", "monitoring", "경보", "수위", "警報"],
  drills: ["演習", "練習", "訓練", "無人機", "drill", "training", "drone", "훈련", "訓練"],
  patrol: ["巡邏", "巡守", "清溝", "清淤", "充氣船", "patrol", "cleaning", "순찰", "巡回"],
  ecology: ["環境", "生態", "空拍", "休耕", "ecology", "environment", "aerial", "생태", "環境"],
  care: ["照顧", "長輩", "收容", "水門", "qr code", "shelter", "elderly", "돌봄", "見守り"],
  drainage: ["水溝", "排水", "箱涵", "drain", "culvert", "배수", "排水"],
};
const districtAliases = {
  dayuan: ["機場", "airport", "공항", "空港"],
  luzhu: ["南崁", "機場", "airport"],
  zhongli: ["後站", "中原大學", "中壢火車站"],
  taoyuan: ["桃園火車站", "市區"],
  guanyin: ["蓮花"],
  daxi: ["老街", "石門水庫"],
  longtan: ["大池", "龍潭大池"],
  guishan: ["長庚"],
};

const searchStopwords = [
  // Chinese natural-language question & filler words
  "哪一個社區", "哪個社區", "哪些社區", "哪邊有", "哪裡有", "哪裡可以", "哪裡", "哪個", "哪一個", "哪邊", "哪些", "哪位",
  "社區裡", "社區故事", "防汛故事", "防災故事", "社區", "請問", "告訴我", "我想找", "想找", "幫我找", "幫我查",
  "搜尋", "查詢", "介紹", "什麼", "甚麼", "為什麼", "怎麼做", "怎麼", "如何", "誰是", "是誰", "有沒有", "有關", "關於",
  "提醒", "幫忙", "協助", "進行", "使用", "拿著", "地方", "地區", "故事", "一個", "一下", "可以",
  "誰", "有", "的", "了", "在", "拿", "用", "騎", "與", "和", "跟", "及", "會", "是", "嗎", "呢", "吧", "啊", "呀", "喔", "哦",
  "最", "很", "都", "要", "想", "找", "去", "來", "把", "被", "給", "讓", "對", "從", "到", "著", "過", "也", "就", "還", "再", "又", "才", "更", "里",
  // English question & filler words
  "which", "what", "where", "who", "whom", "whose", "when", "why", "how",
  "is", "are", "was", "were", "be", "been", "being", "do", "does", "did",
  "has", "have", "had", "can", "could", "would", "should", "will", "shall", "may", "might",
  "the", "a", "an", "of", "in", "on", "at", "to", "for", "from", "with", "by", "about", "into", "through", "during", "before", "after",
  "and", "that", "this", "these", "those", "there", "here",
  "community", "communities", "village", "villages", "neighborhood", "neighborhoods", "story", "stories", "place", "places",
  "tell", "me", "find", "search", "show", "please", "any", "some", "used", "use", "uses", "using", "remind", "reminded", "reminding", "i",
  // Korean question & filler words
  "어디인가요", "무엇인가요", "알려주세요", "알려줘", "찾아주세요", "찾아줘", "사용하는", "어떻게",
  "어느", "어떤", "어디", "무엇", "뭐", "누가", "누구", "왜", "마을", "지역", "이야기", "검색", "소개",
  "있는", "있나요", "있습니까", "하는", "하나요", "에서", "으로", "에게", "을", "를", "이", "가", "은", "는", "의", "와", "과", "도",
  // Japanese question & filler words
  "使っている", "ありますか", "いますか", "しますか", "教えて", "探して", "コミュニティ",
  "どの", "どこ", "なに", "何", "だれ", "誰", "どう", "なぜ", "どんな", "地域", "地区", "物語", "事例", "検索", "紹介",
  "ある", "いる", "する", "です", "ます", "から", "まで", "の", "は", "が", "を", "に", "で", "と", "か",
];

const asciiStopwordSet = new Set(searchStopwords.filter(w => /^[a-z0-9]+$/.test(w)));
const nonAsciiStopwords = searchStopwords.filter(w => !/^[a-z0-9]+$/.test(w)).sort((a, b) => b.length - a.length);
const sortedSynonymEntries = (() => {
  const entries = [];
  for (const group of searchSynonymGroups) {
    for (const member of group) entries.push([member, group]);
  }
  return entries.sort((a, b) => b[0].length - a[0].length);
})();

const searchPunctuationRe = /[？?！!。，,、；;：:「」『』""''（）()【】[\]…·•~～\\]+/g;
const orSplitRe = /(?:\s+(?:or|또는|または|あるいは|もしくは)\s+|或者|或是|還是|或|／|\/)/iu;

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeQueryText(value) {
  return String(value || "").normalize("NFKC").toLowerCase().replace(/[’']/g, "").replace(searchPunctuationRe, " ").trim();
}

function termMatchesText(text, term) {
  if (!term) return false;
  if (/^[a-z0-9 \-]+$/.test(term)) {
    const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(term)}(?=$|[^a-z0-9])`);
    return pattern.test(text);
  }
  return text.includes(term);
}

// Parse a query into OR-branches, where each branch is an array of concept requirements:
// { terms: string[], raw: string, label: string, isSynonym: boolean }.
function parseSearchBranches(query) {
  const cleaned = normalizeQueryText(query);
  if (!cleaned) return [];
  const rawBranches = cleaned.split(orSplitRe).map(part => part.trim()).filter(Boolean);
  const branches = [];
  for (const rawBranch of rawBranches) {
    let rest = rawBranch;
    const concepts = [];
    const seenGroups = new Set();
    for (const [member, group] of sortedSynonymEntries) {
      const ascii = /^[a-z0-9 \-]+$/.test(member);
      const pattern = ascii ? new RegExp(`(^|[^a-z0-9])${escapeRegex(member)}(?=$|[^a-z0-9])`, "g") : null;
      const found = ascii ? pattern.test(rest) : rest.includes(member);
      if (!found) continue;
      rest = ascii ? rest.replace(pattern, "$1 ") : rest.split(member).join(" ");
      if (!seenGroups.has(group)) {
        seenGroups.add(group);
        concepts.push({ terms: group, raw: member, label: member, isSynonym: true });
      }
    }
    for (let token of rest.split(/\s+/)) {
      if (!token) continue;
      if (/^[a-z0-9]+$/.test(token)) {
        if (!asciiStopwordSet.has(token) && token.length >= 2) {
          concepts.push({ terms: [token], raw: token, label: token, isSynonym: false });
        }
        continue;
      }
      // Strip multi-char stopwords first, then single-char fillers only when not destroying a known proper name.
      let stripped = token;
      for (const word of nonAsciiStopwords) {
        if (word.length >= 2) stripped = stripped.split(word).join(" ");
      }
      for (let sub of stripped.split(/\s+/)) {
        if (!sub) continue;
        // Strip leading/trailing single-char function fillers safely without mangling 3-char names like 王炎宗 or 呂理粲
        let prev;
        do {
          prev = sub;
          for (const word of nonAsciiStopwords) {
            if (word.length !== 1) continue;
            if (sub === word) { sub = ""; break; }
            if (sub.startsWith(word)) sub = sub.slice(1);
            if (sub.endsWith(word) && sub.length > 2) sub = sub.slice(0, -1);
          }
        } while (sub && sub !== prev);
        if (sub && sub.length >= 2) {
          concepts.push({ terms: [sub], raw: sub, label: sub, isSynonym: false });
        }
      }
    }
    if (concepts.length) branches.push({ raw: rawBranch, concepts });
  }
  return branches;
}

// Split a normalised query into requirements (first branch for backwards compatibility).
function expandSearchQuery(query) {
  const branches = parseSearchBranches(query);
  if (!branches.length) return [];
  return branches[0].concepts.map(concept => concept.terms);
}

function synonymDisplayLabel(group, langIndex) {
  if (!Array.isArray(group) || !group.length) return "";
  if (langIndex === 0) {
    return group.find(t => /[\u4E00-\u9FFF]/.test(t) && !/[\u3040-\u30FF\uAC00-\uD7AF]/.test(t)) || group[0];
  }
  if (langIndex === 1) {
    return group.find(t => /^[a-z0-9 \-]+$/i.test(t)) || "";
  }
  if (langIndex === 2) {
    return group.find(t => /[\uAC00-\uD7AF]/.test(t)) || group.find(t => /^[a-z0-9 \-]+$/i.test(t)) || "";
  }
  if (langIndex === 3) {
    return group.find(t => /[\u3040-\u30FF]/.test(t))
      || [...group].reverse().find(t => /[\u4E00-\u9FFF]/.test(t) && !/[\uAC00-\uD7AF]/.test(t))
      || group[0];
  }
  return group[0];
}

function localizeConceptLabel(concept, langIndex) {
  if (!concept) return "";
  const raw = String(concept.raw || "").trim();
  const isAscii = /^[a-z0-9 \-\/]+$/i.test(raw);
  const hasHangul = /[\uAC00-\uD7AF]/.test(raw);
  const hasKana = /[\u3040-\u30FF]/.test(raw);
  const hasHan = /[\u4E00-\u9FFF]/.test(raw);
  const matchesTargetScript =
    (langIndex === 0 && hasHan && !hasKana && !hasHangul)
    || (langIndex === 1 && isAscii)
    || (langIndex === 2 && (hasHangul || isAscii))
    || (langIndex === 3 && hasKana);
  if (matchesTargetScript) return raw;
  if (concept.isSynonym && Array.isArray(concept.terms)) {
    return synonymDisplayLabel(concept.terms, langIndex);
  }
  if (langIndex === 1 && !isAscii) return "";
  if (langIndex === 2 && hasHan) return "";
  return raw;
}

window.localizeConceptLabel = localizeConceptLabel;

function synonymMatches(value, query) {
  const branches = parseSearchBranches(query);
  if (!branches.length) return false;
  return branches.some(branch =>
    branch.concepts.every(concept => concept.terms.some(term => termMatchesText(value, term)))
  );
}

// --- Full-Corpus Story-Text Indexing across all 41 communities ---
const extraSearchTextCache = new Map();
const corpusSegmentsCache = new Map();

function pushSegment(list, lang, source, weight, text) {
  if (typeof text !== "string") return;
  const clean = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (clean) list.push({ lang, source, weight, text: clean });
}

function pushLangArray(list, source, weight, arr) {
  if (!Array.isArray(arr)) return;
  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];
    if (typeof val === "string") pushSegment(list, i, source, weight, val);
    else if (Array.isArray(val)) val.forEach(item => pushSegment(list, i, source, weight, item));
  }
}

function allGlobalsReady() {
  return typeof stories !== "undefined"
    && typeof changxingFullStory !== "undefined"
    && typeof communityHero !== "undefined"
    && typeof communityPeople !== "undefined";
}

function getCommunityCorpusSegments(id) {
  const ready = allGlobalsReady();
  if (ready && corpusSegmentsCache.has(id)) return corpusSegmentsCache.get(id);

  const segments = [];
  const numId = Number(id);
  const row = typeof communityForStory !== "undefined" ? communityForStory.get(numId) : undefined;

  // 1. stories[id] — all 4 languages (name, headline, lead, paragraphs, actions)
  if (typeof stories !== "undefined" && Array.isArray(stories[numId])) {
    stories[numId].forEach((entry, lang) => {
      if (!Array.isArray(entry)) return;
      pushSegment(segments, lang, "name", 10, entry[0]);
      pushSegment(segments, lang, "headline", 8, entry[1]);
      pushSegment(segments, lang, "lead", 6, entry[2]);
      if (Array.isArray(entry[3])) entry[3].forEach(p => pushSegment(segments, lang, "story", 5, p));
      if (Array.isArray(entry[4])) entry[4].forEach(a => pushSegment(segments, lang, "action", 5, a));
    });
  }

  // 2. Changxing full demo story, profile, people, results & quiz (id === 13)
  if (numId === 13) {
    if (typeof changxingFullStory !== "undefined" && Array.isArray(changxingFullStory)) {
      if (Array.isArray(changxingFullStory[0])) {
        pushLangArray(segments, "fullStory", 6, changxingFullStory);
      } else {
        changxingFullStory.forEach(p => pushSegment(segments, 0, "fullStory", 6, p));
      }
    }
    if (typeof changxingCopy !== "undefined" && Array.isArray(changxingCopy)) {
      changxingCopy.forEach((copy, lang) => {
        if (!copy) return;
        if (Array.isArray(copy.rows)) {
          const sep = lang === 0 || lang === 3 ? "：" : ": ";
          copy.rows.forEach(([k, v]) => pushSegment(segments, lang, "profile", 4, `${k}${sep}${v}`));
        }
        if (Array.isArray(copy.persons)) {
          copy.persons.forEach(([name, role, bio]) => {
            const formatted = lang === 0 || lang === 3 ? `${name}（${role}）：${bio}` : `${name} (${role}): ${bio}`;
            pushSegment(segments, lang, "people", 7, formatted);
          });
        }
        if (Array.isArray(copy.resultItems)) {
          copy.resultItems.forEach(item => pushSegment(segments, lang, "highlight", 6, item));
        }
      });
    }
    if (typeof changxingStages !== "undefined" && changxingStages && typeof changxingStages === "object") {
      Object.values(changxingStages).forEach(stageItems => {
        if (!Array.isArray(stageItems)) return;
        stageItems.forEach(item => {
          if (!item || !Array.isArray(item.versions)) return;
          item.versions.forEach((ver, lang) => {
            if (!Array.isArray(ver)) return;
            const [question, choices, explanation] = ver;
            const correctChoice = Array.isArray(choices) ? choices[item.correct] : "";
            // Exclude wrong quiz distractors so they don't pollute story search
            pushSegment(segments, lang, "quiz", 5, [question, correctChoice, explanation].filter(Boolean).join(" "));
          });
        });
      });
    }
    if (typeof changxingEditorial !== "undefined" && Array.isArray(changxingEditorial)) {
      pushLangArray(segments, "meta", 2, changxingEditorial);
    }
  }

  // 3. communityHero[id] — stats, quote, headings, talk in all 4 languages
  if (typeof communityHero !== "undefined" && communityHero && communityHero[numId]) {
    const hero = communityHero[numId];
    if (Array.isArray(hero.stats)) {
      hero.stats.forEach(stat => {
        if (!stat) return;
        for (let lang = 0; lang < 4; lang++) {
          const val = Array.isArray(stat.value) ? stat.value[lang] : stat.value;
          const unit = Array.isArray(stat.unit) ? stat.unit[lang] : stat.unit;
          const lbl = Array.isArray(stat.label) ? stat.label[lang] : stat.label;
          pushSegment(segments, lang, "stat", 4, [val, unit, lbl].filter(Boolean).join(" "));
        }
      });
    }
    if (hero.quote) {
      for (let lang = 0; lang < 4; lang++) {
        const by = Array.isArray(hero.quote.by) ? hero.quote.by[lang] : (lang === 0 || lang === 3 ? hero.quote.by : "");
        const text = Array.isArray(hero.quote.text) ? hero.quote.text[lang] : hero.quote.text;
        const sep = lang === 0 || lang === 3 ? "：" : ": ";
        pushSegment(segments, lang, "quote", 7, by && text ? `${by}${sep}${text}` : (text || by));
      }
    }
    if (Array.isArray(hero.headings)) {
      hero.headings.forEach(heading => pushLangArray(segments, "heading", 5, heading));
    }
    if (hero.talk) {
      pushLangArray(segments, "talk", 5, hero.talk.title);
      pushLangArray(segments, "talk", 5, hero.talk.text);
    }
  }

  // 4. communityPeople[id] — chief & people names/roles/bios in all 4 languages
  if (typeof communityPeople !== "undefined" && communityPeople && communityPeople[numId]) {
    const peopleData = communityPeople[numId];
    if (Array.isArray(peopleData.chief)) {
      pushLangArray(segments, "people", 8, peopleData.chief);
    }
    if (Array.isArray(peopleData.people)) {
      peopleData.people.forEach(person => {
        if (!person) return;
        for (let lang = 0; lang < 4; lang++) {
          const name = Array.isArray(person.name) ? person.name[lang] : person.name;
          const role = Array.isArray(person.role) ? person.role[lang] : person.role;
          const line = Array.isArray(person.line) ? person.line[lang] : person.line;
          pushSegment(segments, lang, "people", 7, [name, role, line].filter(Boolean).join(" "));
        }
      });
    }
  }

  // 5. communityPages (id >= 100) — features, profile, paragraphs in all 4 languages
  let page = null;
  if (typeof communityPageByStory !== "undefined" && communityPageByStory && typeof communityPageByStory.get === "function") {
    page = communityPageByStory.get(numId);
  } else if (typeof communityPages !== "undefined" && Array.isArray(communityPages)) {
    const base = typeof communityPageBase !== "undefined" ? communityPageBase : 100;
    page = communityPages.find(p => base + p.csv === numId) || null;
  }
  if (page) {
    const langs = ["zh", "en", "ko", "ja"];
    langs.forEach((code, lang) => {
      if (page.features && Array.isArray(page.features[code])) {
        page.features[code].forEach(f => pushSegment(segments, lang, "highlight", 6, f));
      }
      if (page.profile?.type && typeof communityTypeNames !== "undefined" && communityTypeNames[page.profile.type]) {
        pushSegment(segments, lang, "meta", 3, communityTypeNames[page.profile.type][lang]);
      }
    });
    if (page.profile?.district) pushSegment(segments, 0, "meta", 3, page.profile.district);
    if (page.profile?.type) pushSegment(segments, 0, "meta", 3, page.profile.type);
  }

  // 6. Photo labels (`communityPhotos` keyed by CSV id, plus optional `photoData` guard)
  const photoMap = typeof communityPhotos !== "undefined" ? communityPhotos
    : (typeof photoData !== "undefined" ? photoData : null);
  if (photoMap) {
    const entries = (row && photoMap[row.id]) || photoMap[numId];
    if (Array.isArray(entries)) {
      const seenLabels = new Set();
      entries.forEach(item => {
        const lbl = Array.isArray(item) ? item[1] : (item && item.label);
        if (lbl && !seenLabels.has(lbl)) {
          seenLabels.add(lbl);
          pushSegment(segments, 0, "photo", 6, lbl);
          if (typeof photoLabel === "function") {
            for (let lang = 1; lang < 4; lang++) {
              const loc = photoLabel(lbl, lang);
              if (loc && loc !== lbl) pushSegment(segments, lang, "photo", 6, loc);
            }
          }
        }
      });
    }
  }

  // 7. communityRows / row metadata (official name, district, watershed, legacy community type)
  if (row) {
    pushSegment(segments, 0, "name", 9, row.name);
    pushSegment(segments, 0, "meta", 4, row.waterway);
    if (typeof regions !== "undefined" && regions[row.district]) {
      pushLangArray(segments, "meta", 3, regions[row.district].names);
    }
    if (typeof basinNames !== "undefined" && Array.isArray(row.basins)) {
      row.basins.forEach(key => pushLangArray(segments, "meta", 3, basinNames[key]));
    }
    if (typeof legacyCommunityTypes !== "undefined" && legacyCommunityTypes[row.id] && typeof communityTypeNames !== "undefined") {
      pushLangArray(segments, "meta", 3, communityTypeNames[legacyCommunityTypes[row.id]]);
    }
  } else if (typeof communityRows !== "undefined" && Array.isArray(communityRows)) {
    const csvRow = communityRows.find(r => r[0] === numId);
    if (csvRow) pushSegment(segments, 0, "meta", 3, csvRow.slice(1).join(" "));
  }

  if (ready) corpusSegmentsCache.set(numId, segments);
  return segments;
}

window.getCommunityCorpusSegments = getCommunityCorpusSegments;

window.getExtraSearchText = function getExtraSearchText(id) {
  const numId = Number(id);
  const ready = allGlobalsReady();
  if (ready && extraSearchTextCache.has(numId)) return extraSearchTextCache.get(numId);
  const text = getCommunityCorpusSegments(numId).map(seg => seg.text).join(" ");
  if (ready) extraSearchTextCache.set(numId, text);
  return text;
};
