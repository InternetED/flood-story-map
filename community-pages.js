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
    population: "人口與戶數", volunteers: "志工總人數", pending: "社區調查更新中（資料待補）", year: (y, roc) => `${y} 年（民國 ${roc} 年）`, count: (p, h) => `${p} 人／${h} 戶` },
  { profile: "Community profile", features: "Highlights", people: "People of the community", chief: "Village chief", district: "District", type: "Community type", basin: "Basin and waterways", founded: "Disaster-prevention community founded",
    population: "Population and households", volunteers: "Total volunteers", pending: "Community survey in progress (to be added)", year: (y, roc) => `${y} (ROC year ${roc})`, count: (p, h) => `${p} people / ${h} households` },
  { profile: "마을 기본 정보", features: "주요 성과", people: "마을 사람들", chief: "이장", district: "행정구", type: "마을 유형", basin: "유역·수계", founded: "자율방재 마을 설립",
    population: "인구·가구 수", volunteers: "전체 자원봉사자 수", pending: "마을 조사 업데이트 중 (추후 보완)", year: (y, roc) => `${y}년(민국 ${roc}년)`, count: (p, h) => `${p}명 / ${h}가구` },
  { profile: "地区の基本情報", features: "主な成果", people: "地区の人びと", chief: "里長", district: "行政区", type: "地区のタイプ", basin: "流域・水系", founded: "自主防災地区の設立",
    population: "人口・世帯数", volunteers: "ボランティアの総数", pending: "地域調査を更新中（追記予定）", year: (y, roc) => `${y}年（民国${roc}年）`, count: (p, h) => `${p}人／${h}世帯` },
];
// Community type of the original map stories (CSV 型態); the newer pages carry their own in community-pages-data.js.
const legacyCommunityTypes = { 7: "都會型", 14: "住宅與工業區混合型", 17: "郊區型", 18: "郊區型", 20: "郊區型", 21: "郊區型", 24: "郊區型",
  25: "郊區型", 26: "郊區型", 37: "農業與工業區型", 38: "農業與工業區型", 40: "農業與工業區型" };
const communityPageNote = [
  "整理自桃園水患自主防災社區成果紀錄，並持續與在地志工夥伴一同校訂更新。",
  "Compiled from Taoyuan's community flood-preparedness records and updated alongside local community partners.",
  "타오위안 수해 자율방재 마을 성과 기록을 바탕으로 정리했으며 지역 자원봉사자들과 함께 계속 업데이트하고 있습니다.",
  "桃園市の水害自主防災地区の活動記録をもとに整理し、地域の皆さまとともに随時更新しています。",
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
  "網站建置中‧先帶你搶先看社區基本介紹、防汛照片與在地特色，更多精彩故事陸續上架中。",
  "Website Under Construction · Enjoy an early look at this community’s profile, flood-readiness photos, and local highlights while more stories are on the way.",
  "웹사이트 구축 중 · 먼저 마을 기본 소개와 방재 사진, 지역 특징을 만나 보세요. 더 많은 이야기가 차례로 올라올 예정입니다.",
  "ウェブサイト構築中・地区の基本紹介や防災写真、地域の特色を先行公開しています。さらなる物語も順次お届けします。",
];
// Official city/WRA founding years for the original stories. Sources are listed in 社區資料待補名冊.md.
const legacyFoundedYears = { 1: 2012, 2: 2020, 3: 2015, 4: 2021, 5: 2022, 6: 2015, 7: 2013, 8: 2023, 9: 2021, 10: 2013, 11: 2025, 12: 2012, 13: 2018 };
function communityFoundedYear(storyId) {
  return communityPageByStory.get(storyId)?.profile.founded ?? legacyFoundedYears[storyId];
}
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
  const { type = legacyCommunityTypes[row.id], population } = page?.profile ?? {};
  const founded = communityFoundedYear(storyId);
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
  ].filter(Boolean).map(([name, value, pending]) => `<dt>${escapeHtml(name)}</dt><dd${pending ? ` class="pending"` : ""}>${escapeHtml(value)}</dd>`).join("");
  const items = page ? page.features[["zh", "en", "ko", "ja"][index]] : fallbackFeatures;
  const features = items.map(item => `<li>${escapeHtml(item)}</li>`).join("");
  return `<section class="cx-section" aria-labelledby="cp-profile"><h3 id="cp-profile">${escapeHtml(copy.profile)}</h3><dl class="cx-facts">${rows}</dl></section>
    ${features ? `<section class="cx-section" aria-labelledby="cp-features"><h3 id="cp-features">${escapeHtml(copy.features)}</h3><ul class="cx-results">${features}</ul></section>` : ""}`;
}
