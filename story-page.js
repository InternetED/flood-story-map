"use strict";

// One page template for every community: hero with key numbers and a quote, the people, story cards, a closing note.
const storyPageCopy = [
  { people: "守護社區的人", stories: name => `${name}的故事`, more: "點此看更多", talk: "防災隨談", games: "互動小遊戲", moreFacts: "社區資料",
    since: roc => `民國 ${roc} 年成立自主防災社區`, avatar: "Q 版人物示意・正式版依本人照片並經同意後製作", noQuote: "尚未收錄受訪語錄", morePhotos: "更多照片", see: "看故事", game: "玩小遊戲",
    underConstruction: "網站建置中", constructionNote: "本社區專屬網站目前建置中，以下先提供初步整理的社區介紹、相片與防災小故事。" },
  { people: "The people who protect it", stories: name => `The story of ${name}`, more: "Read more", talk: "Notes on prevention", games: "Interactive game", moreFacts: "Community details",
    since: (_, year) => `Flood-preparedness community since ${year}`, avatar: "Q-style illustration · the final version will use photos, with consent", noQuote: "No interview quote yet", morePhotos: "More photos", see: "Read the story", game: "Play the game",
    underConstruction: "Website Under Construction", constructionNote: "This community’s dedicated website is currently under construction. Preliminary overview, photos, and flood-preparedness story are shown below." },
  { people: "마을을 지키는 사람들", stories: name => `${name} 이야기`, more: "더 보기", talk: "방재 한마디", games: "인터랙티브 게임", moreFacts: "마을 정보",
    since: (_, year) => `${year}년 자율방재 마을 설립`, avatar: "Q 캐릭터 일러스트 · 정식판은 본인 동의 후 사진으로 교체합니다", noQuote: "아직 수록된 인터뷰 발언이 없습니다", morePhotos: "사진 더 보기", see: "이야기 보기", game: "게임 하기",
    underConstruction: "웹사이트 구축 중", constructionNote: "이 마을의 전용 웹사이트는 현재 구축 중입니다. 아래에서 먼저 정리된 마을 소개, 사진, 방재 이야기를 확인하실 수 있습니다." },
  { people: "地区を守る人びと", stories: name => `${name}の物語`, more: "もっと見る", talk: "防災ひとこと", games: "インタラクティブゲーム", moreFacts: "地区の情報",
    since: (_, year) => `${year}年に自主防災地区を設立`, avatar: "Qバージョンのイラスト・正式版は本人の同意を得て写真に差し替えます", noQuote: "インタビューの言葉はまだありません", morePhotos: "写真をもっと見る", see: "物語を見る", game: "ゲームで遊ぶ",
    underConstruction: "ウェブサイト構築中", constructionNote: "この地区の専用ウェブサイトは現在構築中です。以下に、先行公開中の地区紹介・写真・防災ストーリーを掲載しています。" },
];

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
      ${rest ? `<details><summary>${copy.more}</summary><p>${rest}</p></details>` : ""}</div></li>`;
  }).join("");
  const extraPhotos = photos.slice(paragraphs.length);
  const gallery = extraPhotos.length
    ? `<section class="sp-section" aria-label="${copy.morePhotos}"><ul class="photo-strip">${extraPhotos.map(photo => `<li><a href="${photo.src}" target="_blank" rel="noopener noreferrer"><img src="${photo.thumb}" alt="${storyPhotoAlt(photo, name, index)}" loading="lazy" decoding="async"></a></li>`).join("")}</ul></section>` : "";
  const peopleHtml = people.length
    ? `<section class="sp-section" aria-labelledby="sp-people"><h3 id="sp-people">${copy.people}</h3><ul class="sp-people">${people.map(person => `<li>${chibiSvg(person.zhName, person.zhRole, 84)}<strong>${person.name}</strong><small>${person.role}</small><p>${person.line}</p></li>`).join("")}</ul></section>` : "";
  const talk = hero.talk ? `<div class="sp-talk"><h3>${copy.talk}：${hero.talk.title[index]}</h3><p>${hero.talk.text[index]}</p></div>` : "";
  const games = point.id === 13 ? `<section class="sp-section" aria-labelledby="sp-games"><h3 id="sp-games">${copy.games}</h3>${changxingGameEntries(index)}</section>` : "";
  const fullStory = point.id === 13 && typeof changxingFullStoryHtml === "function" ? changxingFullStoryHtml(index) : "";

  return `${constructionBanner}
    <section class="sp-hero" style="--sp-theme:${theme.color}">
      <div class="sp-hero-text">
        <p class="sp-eyebrow">${eyebrow}</p>
        <h2 id="story-heading" tabindex="-1">${name}</h2>
        <p class="sp-title">${title}</p>
        <p class="sp-lead">${lead}</p>
        ${stats ? `<ul class="sp-stats">${stats}</ul>` : ""}
        <div class="sp-actions">${typeof readAloudHtml === "function" ? readAloudHtml() : ""}${cards ? `<a class="sp-jump" href="#sp-stories">${copy.see} ↓</a>` : ""}</div>
      </div>
      <figure class="sp-hero-card">
        ${speaker ? `<blockquote class="sp-bubble"><p>${hero.quote.text[index]}</p></blockquote>` : ""}
        ${chibiSvg(star.zhName, star.zhRole, 190)}
        <figcaption>${star.name}${star.role ? ` · ${star.role}` : ""}<small>${copy.avatar}</small></figcaption>
      </figure>
    </section>
    ${peopleHtml}
    ${games}
    ${cards ? `<section class="sp-section" aria-labelledby="sp-stories-title" id="sp-stories"><h3 id="sp-stories-title">${copy.stories(name)}</h3><ul class="sp-cards">${cards}</ul></section>` : ""}
    ${gallery}
    ${fullStory}
    ${talk}`;
}
