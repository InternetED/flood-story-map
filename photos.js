"use strict";

// Source: shared Drive folder "3. 各社區照片". Keys are the CSV item numbers (communityRows).
// Each entry is [path under photos/, Drive sub-folder label]. N.webp is the full image, N-t.webp the thumbnail.
// Item 1 (大林里) has no photo folder in the Drive yet.
const communityPhotos = {
  2: [["2/1.webp","南崁溪與水門"],["2/2.webp","志工巡查"],["2/3.webp","醫院合作"],["2/4.webp","防汛演練"],["2/5.webp","醫院合作"]],
  3: [["3/1.webp","志工巡查"],["3/2.webp","蕭愛圓里長"],["3/3.webp","訪談現場"],["3/4.webp","訪談現場"]],
  4: [["4/1.webp","國小走讀"],["4/2.webp","老街溪"],["4/3.webp","防汛演練"],["4/4.webp","國小走讀"],["4/5.webp","老街溪"]],
  5: [["5/1.webp","說明會"],["5/2.webp","教育訓練"],["5/3.webp","避難地圖說明"],["5/4.webp","防汛應變"],["5/5.webp","防汛演練"]],
  6: [["6/1.webp","地下道"],["6/2.webp","防汛應變"],["6/3.webp","防汛演練"],["6/4.webp","防汛應變"],["6/5.webp","防汛演練"]],
  7: [["7/1.webp","水環境巡守隊"],["7/2.webp","水環境巡守隊"]],
  8: [["8/1.webp","志工巡查"],["8/2.webp","現場"],["8/3.webp","防汛演練"],["8/4.webp","志工巡查"],["8/5.webp","現場"]],
  9: [["9/1.webp","南崁溪河岸步道"],["9/2.webp","防汛演練"],["9/3.webp","南崁溪河岸步道"],["9/4.webp","防汛演練"]],
  10: [["10/1.webp","後巷排水溝"],["10/2.webp","志工清溝"],["10/3.webp","防汛演練"],["10/4.webp","防汛演練"]],
  11: [["11/1.webp","南崁溪"],["11/2.webp","淹水情形"],["11/3.webp","志工清溝"],["11/4.webp","防汛演練"],["11/5.webp","志工清溝"]],
  12: [["12/1.webp","企業合作"],["12/2.webp","長照機構合作"],["12/3.webp","防汛演練"],["12/4.webp","長照機構合作"],["12/5.webp","防汛演練"]],
  13: [["13/1.webp","志工清溝"],["13/2.webp","修車廠集結"],["13/3.webp","防汛演練"],["13/4.webp","防汛演練"]],
  14: [["14/1.webp","志工清溝"],["14/2.webp","訪談現場"],["14/3.webp","訪談現場"]],
  15: [["15/1.webp","志工巡查"],["15/2.webp","黃寶貞里長"],["15/3.webp","防汛演練"],["15/4.webp","志工巡查"],["15/5.webp","防汛演練"]],
  16: [["16/1.webp","中成公園"],["16/2.webp","淹水情形"],["16/3.webp","中成公園"],["16/4.webp","淹水情形"]],
  17: [["17/1.webp","淹水情形"],["17/2.webp","志工工作"],["17/3.webp","防汛演練"],["17/4.webp","防汛演練"]],
  18: [["18/1.webp","志工巡查"]],
  19: [["19/1.webp","王國棟里長"],["19/2.webp","馬祖會館與市民活動中心"],["19/3.webp","防汛演練"],["19/4.webp","王國棟里長"],["19/5.webp","馬祖會館與市民活動中心"]],
  20: [["20/1.webp","李秀雯里長"],["20/2.webp","防汛演練"],["20/3.webp","防汛演練"],["20/4.webp","防汛演練"],["20/5.webp","防汛演練"]],
  21: [["21/1.webp","巡查清理與志工合照"],["21/2.webp","江朝雄里長"],["21/3.webp","巡查清理與志工合照"]],
  22: [["22/1.webp","巡查清理與志工合照"],["22/2.webp","加苳溪與社區景觀"],["22/3.webp","巡查清理與志工合照"],["22/4.webp","巡查清理與志工合照"]],
  23: [["23/1.webp","水環境巡守隊"],["23/2.webp","水環境巡守隊"],["23/3.webp","簡玉芳里長"],["23/4.webp","商家支援"]],
  24: [["24/1.webp","2019年橡皮艇救援"],["24/2.webp","李東標里長"]],
  25: [["25/1.webp","企業合作"],["25/2.webp","無人機"],["25/3.webp","淹水情形"],["25/4.webp","淹水情形"],["25/5.webp","防汛演練"]],
  26: [["26/1.webp","志工巡查"],["26/2.webp","陳耀金里長"],["26/3.webp","志工巡查"]],
  27: [["27/1.webp","防洪擋板"],["27/2.webp","戴金清志工"],["27/3.webp","訪談現場"],["27/4.webp","訪談現場"]],
  28: [["28/1.webp","巡查清理與志工合照"],["28/2.webp","許志煒里長"],["28/3.webp","防汛演練"],["28/4.webp","防汛演練"],["28/5.webp","防汛演練"]],
  29: [["29/1.webp","吳導君里長"],["29/2.webp","淹水情形"],["29/3.webp","志工清溝"]],
  30: [["30/1.webp","教育訓練"],["30/2.webp","防災活動"],["30/3.webp","防汛應變"],["30/4.webp","教育訓練"],["30/5.webp","防災活動"]],
  31: [["31/1.webp","志工清溝"],["31/2.webp","淹水情形"],["31/3.webp","防汛演練"],["31/4.webp","志工清溝"],["31/5.webp","防汛演練"]],
  32: [["32/1.webp","防汛演練"],["32/2.webp","防汛演練"],["32/3.webp","防汛演練"],["32/4.webp","防汛演練"],["32/5.webp","防汛演練"]],
  33: [["33/1.webp","志工巡查"],["33/2.webp","防汛演練"],["33/3.webp","志工巡查"],["33/4.webp","防汛演練"],["33/5.webp","防汛演練"]],
  34: [["34/1.webp","企業合作"],["34/2.webp","平東路"],["34/3.webp","防汛演練"],["34/4.webp","防汛演練"],["34/5.webp","防汛演練"]],
  35: [["35/1.webp","防洪擋板"],["35/2.webp","企業合作"],["35/3.webp","淹水情形"],["35/4.webp","志工清溝"],["35/5.webp","防汛演練"]],
  36: [["36/1.webp","防災地圖工作坊"],["36/2.webp","社區現場"],["36/3.webp","防汛演練"],["36/4.webp","防災地圖工作坊"],["36/5.webp","防汛演練"]],
  37: [["37/1.webp","社區產品"],["37/2.webp","志工巡查"],["37/3.webp","農場與蓮花池"],["37/4.webp","防汛演練"],["37/5.webp","社區產品"]],
  38: [["38/1.webp","淹水情形"],["38/2.webp","防汛演練"],["38/3.webp","淹水情形"],["38/4.webp","防汛演練"]],
  39: [["39/1.webp","志工清溝"],["39/2.webp","社區現場"],["39/3.webp","防汛演練"],["39/4.webp","志工清溝"],["39/5.webp","防汛演練"]],
  40: [["40/1.webp","廟與水燈窟"],["40/2.webp","志工巡查"],["40/3.webp","防汛演練"],["40/4.webp","防汛演練"],["40/5.webp","防汛演練"]],
  41: [["41/5.webp","呂理粲里長"],["41/2.webp","水門"],["41/3.webp","西溪路"],["41/1.webp","志工巡查"],["41/4.webp","長興路四段60巷"]],
};

const photoLabelTranslations = {
  "2019年橡皮艇救援": ["2019年橡皮艇救援", "2019 inflatable boat rescue", "2019년 고무보트 구조", "2019年ゴムボート救助"],
  "中成公園": ["中成公園", "Zhongcheng Park", "중청 공원", "中成公園"],
  "企業合作": ["企業合作", "Corporate partnership", "기업 협력", "企業との連携"],
  "修車廠集結": ["修車廠集結", "Rallying at the auto repair shop", "정비소 집결", "自動車整備工場での集合"],
  "加苳溪與社區景觀": ["茄苳溪與社區景觀", "Jiadong Creek and neighborhood view", "자둥시와 마을 풍경", "茄苳渓と地域の風景"],
  "南崁溪": ["南崁溪", "Nankan River", "난칸시", "南崁渓"],
  "南崁溪河岸步道": ["南崁溪河岸步道", "Nankan Riverbank trail", "난칸시 강변 산책로", "南崁渓の川岸遊歩道"],
  "南崁溪與水門": ["南崁溪與水門", "Nankan River and water gate", "난칸시와 수문", "南崁渓と水門"],
  "呂理粲里長": ["呂理粲里長", "Chief Lu Li-can", "뤼리찬 이장", "呂理粲里長"],
  "吳導君里長": ["吳導君里長", "Village Chief Wu Daojun", "우다오쥔 이장", "呉導君里長"],
  "商家支援": ["商家支援", "Local business support", "지역 상가 지원", "地元商店の支援"],
  "國小走讀": ["國小走讀", "Elementary school walking tour", "초등학교 마을 탐방", "小学校のまち歩き"],
  "地下道": ["地下道", "Underpass", "지하도", "地下道"],
  "巡查清理與志工合照": ["巡查清理與志工合照", "Patrol cleanup and volunteer group photo", "순찰·청소 및 봉사자 단체 사진", "巡回清掃とボランティア集合写真"],
  "平東路": ["平東路", "Pingdong Road", "핑둥로", "平東路"],
  "廟與水燈窟": ["廟與水燈窟", "Temple and water lantern pond", "사당과 수등 연못", "廟と水燈池"],
  "後巷排水溝": ["後巷排水溝", "Back-alley drainage ditch", "뒷골목 배수로", "裏路地の排水溝"],
  "志工巡查": ["志工巡查", "Volunteer patrol", "봉사자 순찰", "ボランティアの巡回"],
  "志工工作": ["志工工作", "Volunteer work", "봉사자 활동", "ボランティア活動"],
  "志工清溝": ["志工清溝", "Volunteers clearing drains", "봉사자 배수로 청소", "ボランティアの側溝清掃"],
  "戴金清志工": ["戴金清志工", "Volunteer Dai Jinqing", "다이진칭 자원봉사자", "戴金清ボランティア"],
  "教育訓練": ["教育訓練", "Training session", "교육 훈련", "防災研修・訓練"],
  "李東標里長": ["李東標里長", "Village Chief Li Dongbiao", "리둥뱌오 이장", "李東標里長"],
  "李秀雯里長": ["李秀雯里長", "Village Chief Li Xiuwen", "리슈원 이장", "李秀雯里長"],
  "水環境巡守隊": ["水環境巡守隊", "Water environment patrol team", "수환경 순찰대", "水環境パトロール隊"],
  "水門": ["水門", "Water gate", "수문", "水門"],
  "江朝雄里長": ["江朝雄里長", "Village Chief Jiang Chaoxiong", "장차오슝 이장", "江朝雄里長"],
  "淹水情形": ["淹水情形", "Flooding scene", "침수 상황", "浸水の状況"],
  "無人機": ["無人機", "Drone monitoring", "드론 관측", "ドローンによる監視"],
  "王國棟里長": ["王國棟里長", "Village Chief Wang Guodong", "왕궈둥 이장", "王國棟里長"],
  "現場": ["現場", "On-site view", "현장 모습", "現場の様子"],
  "社區現場": ["社區現場", "Community site", "마을 현장", "地域の現場"],
  "社區產品": ["社區產品", "Community products", "마을 특산품", "地域の特産品"],
  "簡玉芳里長": ["簡玉芳里長", "Village Chief Jian Yufang", "젠위팡 이장", "簡玉芳里長"],
  "老街溪": ["老街溪", "Laojie Creek", "라오제시", "老街渓"],
  "蕭愛圓里長": ["蕭愛圓里長", "Village Chief Xiao Aiyuan", "샤오아이위안 이장", "蕭愛圓里長"],
  "西溪路": ["西溪路", "Xixi Road", "시시로", "西渓路"],
  "訪談現場": ["訪談現場", "Interview session", "인터뷰 현장", "インタビューの様子"],
  "許志煒里長": ["許志煒里長", "Village Chief Xu Zhiwei", "쉬즈웨이 이장", "許志煒里長"],
  "說明會": ["說明會", "Community briefing", "설명회", "説明会"],
  "農場與蓮花池": ["農場與蓮花池", "Farm and lotus pond", "농장과 연꽃 연못", "農場と蓮池"],
  "避難地圖說明": ["避難地圖說明", "Evacuation map briefing", "대피 지도 설명", "避難マップの説明"],
  "醫院合作": ["醫院合作", "Hospital partnership", "병원 협력", "病院との連携"],
  "長照機構合作": ["長照機構合作", "Long-term care facility partnership", "장기요양기관 협력", "介護施設との連携"],
  "長興路四段60巷": ["長興路四段60巷", "Lane 60, Sec. 4, Changxing Road", "창싱로 4단 60항", "長興路四段60巷"],
  "防汛應變": ["防汛應變", "Flood response", "수해 대응", "水防対応"],
  "防汛演練": ["防汛演練", "Flood-response drill", "수해 대비 훈련", "水防訓練"],
  "防洪擋板": ["防洪擋板", "Flood barrier panels", "방수 차단판", "止水板"],
  "防災地圖工作坊": ["防災地圖工作坊", "Disaster-map workshop", "방재 지도 워크숍", "防災マップワークショップ"],
  "防災活動": ["防災活動", "Disaster-preparedness event", "방재 활동", "防災イベント"],
  "陳耀金里長": ["陳耀金里長", "Village Chief Chen Yaojin", "천야오진 이장", "陳耀金里長"],
  "馬祖會館與市民活動中心": ["馬祖會館與市民活動中心", "Matsu Hall and Civic Activity Center", "마주회관 및 시민활동센터", "馬祖会館と市民活動センター"],
  "黃寶貞里長": ["黃寶貞里長", "Village Chief Huang Baozhen", "황바오전 이장", "黃寶貞里長"],
};
if (typeof window !== "undefined") {
  window.communityPhotos = communityPhotos;
  window.photoLabelTranslations = photoLabelTranslations;
}

function photoLangIndex(langIndex) {
  if (typeof langIndex === "number") return langIndex;
  return typeof t !== "undefined" && t && typeof t.index === "number" ? t.index : 0;
}

function localizedPhotoLabel(zhLabel, langIndex) {
  const idx = photoLangIndex(langIndex);
  const forms = photoLabelTranslations[zhLabel];
  return forms ? (forms[idx] || forms[0]) : zhLabel;
}

function photoLabel(labelOrPhoto, langIndex) {
  const idx = photoLangIndex(langIndex);
  if (labelOrPhoto && typeof labelOrPhoto === "object") {
    if (Array.isArray(labelOrPhoto.labels)) return labelOrPhoto.labels[idx] || labelOrPhoto.labels[0];
    return localizedPhotoLabel(labelOrPhoto.labelZh || labelOrPhoto.label || "", idx);
  }
  return localizedPhotoLabel(String(labelOrPhoto || ""), idx);
}

function photoAlt(photo, name, langIndex) {
  const idx = photoLangIndex(langIndex);
  const lbl = photoLabel(photo, idx);
  const sep = idx === 0 || idx === 3 ? "：" : ": ";
  return name ? `${name}${sep}${lbl}` : lbl;
}

function localizedCommunityName(row, langIndex) {
  const idx = photoLangIndex(langIndex);
  if (row && row.story && typeof stories !== "undefined" && stories[row.story]?.[idx]?.[0]) {
    return stories[row.story][idx][0];
  }
  return row ? row.name : "";
}

function photoAltText(row, photo, langIndex) {
  const idx = photoLangIndex(langIndex);
  return photoAlt(photo, localizedCommunityName(row, idx), idx);
}

function photoFor(id, index = 0, langIndex) {
  const entry = communityPhotos[id]?.[index];
  if (!entry) return undefined;
  const labels = photoLabelTranslations[entry[1]] || [entry[1], entry[1], entry[1], entry[1]];
  return {
    src: `photos/${entry[0]}`,
    thumb: `photos/${entry[0].replace(/\.webp$/, "-t.webp")}`,
    label: localizedPhotoLabel(entry[1], langIndex),
    labelZh: entry[1],
    labels,
  };
}

function chiefPhotoFor(storyId, langIndex) {
  let csvId = null;
  if (storyId && typeof storyId === "object" && typeof storyId.id === "number") {
    csvId = storyId.id;
  } else {
    const numericId = Number(storyId);
    if (typeof communityForStory !== "undefined" && communityForStory && typeof communityForStory.get === "function") {
      const row = communityForStory.get(numericId);
      if (row) csvId = row.id;
    }
    if (csvId === null && numericId === 13) csvId = 41;
  }
  if (csvId === null) return undefined;
  const entries = communityPhotos[csvId];
  if (!entries) return undefined;
  const idx = entries.findIndex(([, label]) => /里長$/u.test(label));
  if (idx < 0) return undefined;
  const entry = entries[idx];
  const photo = photoFor(csvId, idx, langIndex);
  return {
    ...photo,
    file: entry[0],
    thumbFile: entry[0].replace(/\.webp$/, "-t.webp"),
    name: entry[1].replace(/里長$/u, ""),
  };
}

if (typeof window !== "undefined") {
  window.chiefPhotoFor = chiefPhotoFor;
}

function communityGallery(row, limit = 5, langIndex) {
  return (communityPhotos[row.id] ?? []).slice(0, limit).map((_, index) => photoFor(row.id, index, langIndex));
}

function cardPhotoHtml(storyId) {
  const row = communityForStory.get(storyId);
  const photo = row && photoFor(row.id);
  return photo ? `<img class="card-photo" src="${photo.thumb}" alt="" loading="lazy" decoding="async" width="480" height="270">` : "";
}

function previewPhotoHtml(storyId) {
  const row = communityForStory.get(storyId);
  const photo = row && photoFor(row.id);
  return photo ? `<figure class="preview-photo"><img src="${photo.thumb}" alt="${photoAltText(row, photo)}" decoding="async"></figure>` : "";
}

function directoryPhotosHtml(row) {
  const photos = communityGallery(row, 3);
  return photos.length
    ? `<ul class="photo-strip">${photos.map(photo => `<li><a href="${photo.src}" target="_blank" rel="noopener noreferrer"><img src="${photo.thumb}" alt="${photoAltText(row, photo)}" loading="lazy" decoding="async"></a></li>`).join("")}</ul>` : "";
}
