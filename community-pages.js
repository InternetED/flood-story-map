"use strict";

// Pages for communities beyond the Changxing demo. The data lives in community-pages-data.js
// (communityPages); this file registers each page as a story and renders its profile and features.
const communityPageBase = 100;
const districtKeyByName = Object.fromEntries(Object.entries(regions).map(([key, region]) => [region.names[0], key]));
const communityTypeNames = {
  "都會型": ["都會型", "Urban", "도시형", "都市型"],
  "住宅與工業區混合型": ["住宅與工業區混合型", "Mixed residential and industrial", "주거·공업 혼합형", "住宅・工業混在型"],
  "郊區型": ["郊區型", "Suburban", "교외형", "郊外型"],
  "農村型": ["農村型", "Rural", "농촌형", "農村型"],
  "農業與工業區型": ["農業與工業區型", "Mixed agricultural and industrial", "농업·공업 혼합형", "農業・工業混在型"],
};
const communityPageLabels = [
  { profile: "社區基本資料", features: "特色成果", people: "社區人物", chief: "里長", district: "行政區", type: "社區型態", basin: "流域與水系", founded: "防災社區成立",
    population: "人口與戶數", volunteers: "志工總人數", pending: "資料待補", year: (y, roc) => `${y} 年（民國 ${roc} 年）`, count: (p, h) => `${p} 人／${h} 戶` },
  { profile: "Community profile", features: "Highlights", people: "People of the community", chief: "Village chief", district: "District", type: "Community type", basin: "Basin and waterways", founded: "Disaster-prevention community founded",
    population: "Population and households", volunteers: "Total volunteers", pending: "To be added", year: (y, roc) => `${y} (ROC year ${roc})`, count: (p, h) => `${p} people / ${h} households` },
  { profile: "마을 기본 정보", features: "주요 성과", people: "마을 사람들", chief: "이장", district: "행정구", type: "마을 유형", basin: "유역·수계", founded: "자율방재 마을 설립",
    population: "인구·가구 수", volunteers: "전체 자원봉사자 수", pending: "추후 보완", year: (y, roc) => `${y}년(민국 ${roc}년)`, count: (p, h) => `${p}명 / ${h}가구` },
  { profile: "地区の基本情報", features: "主な成果", people: "地区の人びと", chief: "里長", district: "行政区", type: "地区のタイプ", basin: "流域・水系", founded: "自主防災地区の設立",
    population: "人口・世帯数", volunteers: "ボランティアの総数", pending: "追記予定", year: (y, roc) => `${y}年（民国${roc}年）`, count: (p, h) => `${p}人／${h}世帯` },
];
// Community type of the original map stories (CSV 型態); the newer pages carry their own in community-pages-data.js.
const legacyCommunityTypes = { 7: "都會型", 14: "住宅與工業區混合型", 17: "郊區型", 18: "郊區型", 20: "郊區型", 21: "郊區型", 24: "郊區型",
  25: "郊區型", 26: "郊區型", 37: "農業與工業區型", 38: "農業與工業區型", 40: "農業與工業區型" };
const communityPageNote = [
  "依「115水患自主防災」正文與雲端對照腳本整理。分類為暫定，內容待社區審閱。",
  "Adapted from the 2026 community book draft and the checked bilingual scripts. The category is provisional and the text awaits community review.",
  "‘115 자율 수해방재’ 도서 원고와 대조 완료 대본을 바탕으로 정리했습니다. 분류는 임시이며 내용은 마을의 검토를 기다리고 있습니다.",
  "「115 水害自主防災」の書籍原稿と照合済みの対訳台本をもとに編集しました。分類は仮のもので、内容は地域の確認待ちです。",
];
const communityPageByStory = new Map();

for (const page of communityPages) {
  const id = communityPageBase + page.csv;
  const languages = ["zh", "en", "ko", "ja"];
  points.push({ id, district: districtKeyByName[page.profile.district], theme: page.theme, profileOnly: Boolean(page.profileOnly) });
  stories[id] = languages.map(lang => [page.name[lang], page.title[lang], page.lead[lang], page.paragraphs[lang], page.actions[lang]]);
  communityPageByStory.set(id, page);
}

const profileOnlyBadge = ["網站建置中", "Website Under Construction", "웹사이트 구축 중", "ウェブサイト構築中"];

const profileOnlyNote = [
  "社區網站建置中，目前先行公開基本資料與既有相片，完整故事與特色持續整理中。",
  "This community website is under construction. Basic profile information and available photos are shown while the full story and highlights are being compiled.",
  "이 마을의 웹사이트는 구축 중입니다. 기본 정보와 확보된 사진을 먼저 공개하며 이야기와 특징은 계속 정리 중입니다.",
  "この地区のウェブサイトは現在構築中です。基本情報と公開可能な写真を先行掲載しており、物語と特色は順次整備しています。",
];
function communityTypeFor(storyId, index) {
  if (storyId === 13) return communityTypeNames["農業與工業區型"][index];
  const row = communityForStory.get(storyId);
  const page = communityPageByStory.get(storyId);
  const type = page?.profile?.type ?? (row && legacyCommunityTypes[row.id]);
  return type && communityTypeNames[type] ? communityTypeNames[type][index] : "";
}
function communityPageSource(storyId, index) {
  return communityPageByStory.get(storyId)?.profileOnly ? profileOnlyNote[index] : communityPageNote[index];
}
function communityExtrasHtml(storyId, index, fallbackFeatures = []) {
  const row = communityForStory.get(storyId);
  if (!row) return "";
  const page = communityPageByStory.get(storyId);
  const copy = communityPageLabels[index];
  const { type = legacyCommunityTypes[row.id], founded, population } = page?.profile ?? {};
  const extra = typeof communityPeople === "undefined" ? undefined : communityPeople[storyId];
  const basins = row.basins.map(key => basinNames[key][index]).join(index === 0 || index === 3 ? "、" : ", ");
  const rows = [
    [copy.district, regions[row.district].names[index]],
    extra?.chief ? [copy.chief, extra.chief[index]] : null,
    founded ? [copy.founded, copy.year(founded, founded - 1911)] : null,
    type ? [copy.type, communityTypeNames[type][index]] : null,
    [copy.basin, basins || "—"],
    population ? [copy.population, copy.count(population[0].toLocaleString("en-US"), population[1].toLocaleString("en-US"))] : null,
    [copy.volunteers, copy.pending, true],
  ].filter(Boolean).map(([name, value, pending]) => `<dt>${name}</dt><dd${pending ? ` class="pending"` : ""}>${value}</dd>`).join("");
  const items = page ? page.features[["zh", "en", "ko", "ja"][index]] : fallbackFeatures;
  const features = items.map(item => `<li>${item}</li>`).join("");
  return `<section class="cx-section" aria-labelledby="cp-profile"><h3 id="cp-profile">${copy.profile}</h3><dl class="cx-facts">${rows}</dl></section>
    ${features ? `<section class="cx-section" aria-labelledby="cp-features"><h3 id="cp-features">${copy.features}</h3><ul class="cx-results">${features}</ul></section>` : ""}`;
}
