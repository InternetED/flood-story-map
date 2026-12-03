"use strict";

// One page template for every community: hero with key numbers and a quote, the people, story cards, a closing note.
const storyPageCopy = [
  { people: "守護社區的人", stories: name => `${name}的故事`, more: "展開更多", less: "收合內容", talk: "防災隨談", games: "互動小遊戲", moreFacts: "社區資料",
    since: roc => `民國 ${roc} 年成立自主防災社區`, avatar: "插畫角色代表在地防汛志工身影 · 正式版將依本人同意換上真人照片", chiefPhotoNote: "在地實景紀實照片", noQuote: "社區訪談語錄收錄中", morePhotos: "更多照片", see: "看故事", game: "玩小遊戲",
    underConstruction: "網站建置中", constructionNote: "網站建置中 · 先帶你搶先看社區介紹、防汛照片與小故事",
    cheerBtn: "幫社區志工打氣", cheerThanks: n => `已送出打氣！感謝志工守護家園（累計 ${n} 次打氣）` },
  { people: "The people who protect it", stories: name => `The story of ${name}`, more: "Show more", less: "Show less", talk: "Notes on prevention", games: "Interactive game", moreFacts: "Community details",
    since: (_, year) => `Flood-preparedness community since ${year}`, avatar: "Illustrated portrait honoring local flood volunteers · real photos will follow with consent", chiefPhotoNote: "Local documentary photo", noQuote: "Community quotes coming soon", morePhotos: "More photos", see: "Read the story", game: "Play the game",
    underConstruction: "Website Under Construction", constructionNote: "Website Under Construction · Enjoy an early look at this community’s overview, flood-readiness photos, and local stories.",
    cheerBtn: "Cheer for community volunteers", cheerThanks: n => `Cheer sent! Thank you to the volunteers protecting home (${n} ${n === 1 ? "cheer" : "cheers"})` },
  { people: "마을을 지키는 사람들", stories: name => `${name} 이야기`, more: "더 보기", less: "접기", talk: "방재 한마디", games: "인터랙티브 게임", moreFacts: "마을 정보",
    since: (_, year) => `${year}년 자율방재 마을 설립`, avatar: "지역 방재 자원봉사자를 담은 일러스트 · 정식판은 본인 동의 후 사진으로 함께합니다", chiefPhotoNote: "지역 현장 실사 사진", noQuote: "마을 인터뷰 이야기를 준비하고 있습니다", morePhotos: "사진 더 보기", see: "이야기 보기", game: "게임 하기",
    underConstruction: "웹사이트 구축 중", constructionNote: "웹사이트 구축 중 · 먼저 마을 소개와 방재 사진, 이웃들의 작은 이야기를 만나 보세요.",
    cheerBtn: "마을 자원봉사자 응원하기", cheerThanks: n => `응원을 보냈어요! 마을을 지키는 자원봉사자분들 감사합니다 (응원 ${n}회)` },
  { people: "地区を守る人びと", stories: name => `${name}の物語`, more: "もっと見る", less: "閉じる", talk: "防災ひとこと", games: "インタラクティブゲーム", moreFacts: "地区の情報",
    since: (_, year) => `${year}年に自主防災地区を設立`, avatar: "地域の防災ボランティアを表すイラスト・正式版はご本人の同意を得て写真でお届けします", chiefPhotoNote: "現地の記録写真", noQuote: "地域のインタビューを収集中です", morePhotos: "写真をもっと見る", see: "物語を見る", game: "ゲームで遊ぶ",
    underConstruction: "ウェブサイト構築中", constructionNote: "ウェブサイト構築中 · まずは地区紹介や防災写真、地域の小さな物語を先行公開でお楽しみください。",
    cheerBtn: "地域のボランティアを応援する", cheerThanks: n => `応援を届けました！地域を守るボランティアの皆さまありがとうございます（応援 ${n}回）` },
];

const CHEER_STORAGE_KEY = "flood_map_cheers_v1";

function readCommunityCheers() {
  try {
    const raw = JSON.parse(localStorage.getItem(CHEER_STORAGE_KEY) || "{}");
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  } catch {
    return {};
  }
}

function communityCheerCount(storyId) {
  const count = Number(readCommunityCheers()[String(storyId)] || 0);
  return Number.isFinite(count) && count > 0 ? Math.floor(count) : 0;
}

function incrementCommunityCheer(storyId) {
  const map = readCommunityCheers();
  const key = String(storyId);
  const next = (Number.isFinite(Number(map[key])) && Number(map[key]) > 0 ? Math.floor(Number(map[key])) : 0) + 1;
  map[key] = next;
  try { localStorage.setItem(CHEER_STORAGE_KEY, JSON.stringify(map)); } catch { /* Storage may be unavailable on local file preview. */ }
  return next;
}

function storyPhotoAlt(photo, name, index) {
  if (typeof photoAlt === "function") return photoAlt(photo, name, index);
  const sep = index === 0 || index === 3 ? "：" : ": ";
  const caption = typeof photoLabel === "function" ? photoLabel(photo.label, index) : photo.label;
  return caption ? `${name}${sep}${caption}` : name;
}

function storyPagePeople(point, index) {
  if (point.id === 13) {
    if (typeof changxingCopy === "undefined") return [];
    return changxingCopy[index].persons.map(([name, role, line], i) => ({ name, role, line, zhName: changxingCopy[0].persons[i][0], zhRole: changxingCopy[0].persons[i][1] }));
  }
  return (communityPeople[point.id]?.people ?? []).map(person => ({ name: person.name[index], role: person.role[index], line: person.line[index], zhName: person.name[0], zhRole: person.role[0] }));
}

function splitFirstSentence(text) {
  const match = /^(?:.+?[。！？]|.+?[.!?](?=\s))\s*/u.exec(text);
  return match && match[0].trim().length < text.length - 1 ? [match[0].trim(), text.slice(match[0].length).trim()] : [text, ""];
}

function isChiefPerson(person, chiefPhoto) {
  if (!chiefPhoto || !person) return false;
  const zhName = String(person.zhName || "");
  const zhRole = String(person.zhRole || "");
  const chiefName = String(chiefPhoto.name || "");
  return (chiefName && (zhName.includes(chiefName) || chiefName.includes(zhName))) || /里長/u.test(zhRole);
}

function storyPageHtml(point, index) {
  const [name, title, lead, paragraphs] = pointStory(point);
  const copy = storyPageCopy[index];
  const row = communityForStory.get(point.id);
  const page = communityPageByStory.get(point.id);
  const hero = communityHero[point.id] ?? {};
  const theme = themes[point.theme];
  const founded = point.id === 13 ? 2018 : page?.profile.founded;
  const eyebrow = [regions[point.district].names[index], founded ? copy.since(founded - 1911, founded) : !point.profileOnly && theme.names[index]].filter(Boolean).join(" · ");
  const people = storyPagePeople(point, index);
  const stats = (hero.stats ?? []).map(stat => `<li><strong>${Array.isArray(stat.value) ? stat.value[index] : stat.value}<small>${stat.unit[index]}</small></strong><span>${stat.label[index]}</span></li>`).join("");
  const speaker = hero.quote && (people.find(person => person.zhName === hero.quote.by) ?? people[0]);
  const star = speaker ?? people[0] ?? { zhName: name, zhRole: "志工", name, role: "" };
  const photos = row ? communityGallery(row) : [];
  const chiefPhoto = typeof window.chiefPhotoFor === "function" ? window.chiefPhotoFor(point.id, index) : null;
  const waterStatus = typeof window.communityWaterStatusLink === "function" ? window.communityWaterStatusLink(point.id, index) : null;

  const constructionBanner = point.id === 13 ? "" : `<aside class="sp-construction-banner" role="status">
      <strong class="sp-construction-title">${copy.underConstruction}</strong>
      <p class="sp-construction-note">${copy.constructionNote}</p>
    </aside>`;
  const cards = paragraphs.map((paragraph, i) => {
    const [first, rest] = splitFirstSentence(paragraph);
    const photo = photos[i];
    const heading = hero.headings?.[i]?.[index];
    return `<li class="sp-card">${photo ? `<img src="${photo.src}" alt="${storyPhotoAlt(photo, name, index)}" loading="lazy" decoding="async">` : ""}
      <div class="sp-card-body">${heading ? `<h4>${heading}</h4>` : ""}<p>${first}</p>
      ${rest ? `<details><summary><span class="label-more">${copy.more}</span><span class="label-less">${copy.less}</span></summary><p>${rest}</p></details>` : ""}</div></li>`;
  }).join("");
  const extraPhotos = photos.slice(paragraphs.length);
  const gallery = extraPhotos.length
    ? `<section class="sp-section" aria-label="${copy.morePhotos}"><ul class="photo-strip">${extraPhotos.map(photo => `<li><a href="${photo.src}" target="_blank" rel="noopener noreferrer"><img src="${photo.thumb}" alt="${storyPhotoAlt(photo, name, index)}" loading="lazy" decoding="async"></a></li>`).join("")}</ul></section>` : "";
  const peopleHtml = people.length
    ? `<section class="sp-section" aria-labelledby="sp-people"><h3 id="sp-people">${copy.people}</h3><ul class="sp-people">${people.map(person => {
        const media = isChiefPerson(person, chiefPhoto)
          ? `<figure class="sp-chief-photo sp-chief-photo--person"><img src="${chiefPhoto.src}" alt="${escapeHtml(chiefPhoto.label)}" loading="lazy" decoding="async"><figcaption class="sr-only">${escapeHtml(chiefPhoto.label)}</figcaption></figure>`
          : chibiSvg(person.zhName, person.zhRole, 84);
        return `<li>${media}<strong>${person.name}</strong><small>${person.role}</small><p>${person.line}</p></li>`;
      }).join("")}</ul></section>` : "";
  const talk = hero.talk ? `<div class="sp-talk"><h3>${copy.talk}：${hero.talk.title[index]}</h3><p>${hero.talk.text[index]}</p></div>` : "";
  const games = point.id === 13 ? `<section class="sp-section" aria-labelledby="sp-games"><h3 id="sp-games">${copy.games}</h3>${changxingGameEntries(index)}</section>` : "";
  const fullStory = point.id === 13 && typeof changxingFullStoryHtml === "function" ? changxingFullStoryHtml(index) : "";
  const cheerCount = communityCheerCount(point.id);
  const isCheered = cheerCount > 0;
  const cheerBar = `<div class="sp-cheer-bar">
      <button type="button" class="sp-cheer-btn${isCheered ? " is-cheered" : ""}" data-cheer-id="${point.id}" aria-pressed="${isCheered}">
        <span class="sp-cheer-icon" aria-hidden="true">👏</span>
        <span class="sp-cheer-label">${copy.cheerBtn}</span>
        <span class="sp-cheer-count"${isCheered ? "" : " hidden"}>${isCheered ? cheerCount : ""}</span>
      </button>
      <p class="sp-cheer-feedback" role="status" aria-live="polite"${isCheered ? "" : " hidden"}>${isCheered ? copy.cheerThanks(cheerCount) : ""}</p>
    </div>`;

  const waterStatusBtn = waterStatus
    ? `<a class="water-status-btn" href="${waterStatus.url}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(waterStatus.ariaLabel)}"><span aria-hidden="true">💧</span> ${escapeHtml(waterStatus.label)} <span aria-hidden="true">↗</span></a>`
    : "";

  const heroCardHtml = chiefPhoto
    ? `<div class="sp-hero-card">
        ${speaker ? `<blockquote class="sp-bubble"><p>${hero.quote.text[index]}</p></blockquote>` : ""}
        <figure class="sp-chief-photo"><img src="${chiefPhoto.src}" alt="${escapeHtml(chiefPhoto.label)}" decoding="async"><figcaption>${escapeHtml(chiefPhoto.label)}<small>${copy.chiefPhotoNote}</small></figcaption></figure>
      </div>`
    : `<figure class="sp-hero-card">
        ${speaker ? `<blockquote class="sp-bubble"><p>${hero.quote.text[index]}</p></blockquote>` : ""}
        ${chibiSvg(star.zhName, star.zhRole, 190)}
        <figcaption>${star.name}${star.role ? ` · ${star.role}` : ""}<small>${copy.avatar}</small></figcaption>
      </figure>`;

  return `${constructionBanner}
    <section class="sp-hero" style="--sp-theme:${theme.color}">
      <div class="sp-hero-text">
        <p class="sp-eyebrow">${eyebrow}</p>
        <h2 id="story-heading" tabindex="-1">${name}</h2>
        <p class="sp-title">${title}</p>
        <p class="sp-lead">${lead}</p>
        ${stats ? `<ul class="sp-stats">${stats}</ul>` : ""}
        <div class="sp-actions">${typeof readAloudHtml === "function" ? readAloudHtml() : ""}${cards ? `<button type="button" class="sp-jump" data-jump-stories>${copy.see} ↓</button>` : ""}${waterStatusBtn}</div>
        ${cheerBar}
      </div>
      ${heroCardHtml}
    </section>
    ${peopleHtml}
    ${games}
    ${cards ? `<section class="sp-section" aria-labelledby="sp-stories-title" id="sp-stories"><h3 id="sp-stories-title">${copy.stories(name)}</h3><ul class="sp-cards">${cards}</ul></section>` : ""}
    ${gallery}
    ${fullStory}
    ${talk}`;
}
