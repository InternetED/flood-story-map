"use strict";

const portalCopy = [
  {
    intro: "「桃水鄰距離」，讓我們一起玩出防災力！桃園水患自主防災社區串聯居民、青年、新住民與智慧科技，將守護家園化為日常。透過真實故事、紀實照片與趣味小遊戲，拉近鄰里彼此照應的情感，邀你輕鬆成為科技城市神隊友！",
    find: "探索自主防災島",
    display: "顯示設定",
    navLabel: "首頁導覽",
    locationLabel: "目前位置",
    home: "首頁",
    views: (n, d) => `自 ${d} 起累計瀏覽 ${n} 次`,
  },
  {
    intro: "Play to build resilience with Taoyuan Flood Neighbors! Across Taoyuan, flood-resilient communities connect residents, youth, new residents, and smart technology to make protecting home part of everyday life. Through real stories, documentary photos, and interactive games, grow closer to your neighbors and become a smart-city teammate!",
    find: "Explore island map",
    display: "Display",
    navLabel: "Home navigation",
    locationLabel: "Current location",
    home: "Home",
    views: (n, d) => `${n} page views since ${d}`,
  },
  {
    intro: "‘타오위안 이웃 방재’와 함께 즐겁게 방재력을 키워 보세요! 타오위안 수해 자율방재 마을은 주민, 청년, 새 이주민과 스마트 기술을 이어 집을 지키는 일을 일상으로 만들고 있습니다. 실제 이야기와 현장 사진, 재미있는 미니게임으로 이웃과 가까워지며 스마트 도시의 든든한 동료가 되어 보세요!",
    find: "자율방재섬 둘러보기",
    display: "화면 설정",
    navLabel: "홈 탐색",
    locationLabel: "현재 위치",
    home: "홈",
    views: (n, d) => `${d}부터 누적 조회수 ${n}회`,
  },
  {
    intro: "「桃園みず隣距離」で、遊びながら防災力を育みましょう！桃園の水害自主防災地区は、住民・若者・新住民とスマートテクノロジーをつなぎ、ふるさとを守る取り組みを日常にしています。実話ストーリーや記録写真、楽しいミニゲームを通じてご近所同士のつながりを深め、スマートシティの心強い仲間になりませんか！",
    find: "自主防災島を探索",
    display: "表示設定",
    navLabel: "ホームの案内",
    locationLabel: "現在の位置",
    home: "ホーム",
    views: (n, d) => `${d}からの累計閲覧数 ${n}回`,
  },
];

let viewSummary = null;
let lastPage;
let requestNumber = 0;

function portalReduceMotion() {
  return (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches)
    || document.documentElement.dataset.access === "true";
}

function renderAboutUs(idx) {
  const host = byId("about-us");
  if (!host || typeof SITE_CONFIG === "undefined" || !SITE_CONFIG.aboutUs) return;
  const cfg = SITE_CONFIG.aboutUs;
  const heading = cfg.heading[idx] || cfg.heading[0];
  const lead = cfg.lead[idx] || cfg.lead[0];
  const compliance = cfg.compliance[idx] || cfg.compliance[0];
  const cards = cfg.orgs.map((org, orgIndex) => {
    const isPrimary = org.id === "wrb" || orgIndex === 0;
    const tierClass = isPrimary ? "about-org-primary" : "about-org-secondary";
    const aliasClass = org.id === "exec" ? " about-org-tsdr" : "";
    const role = org.role[idx] || org.role[0];
    const name = org.name[idx] || org.name[0];
    const desc = org.desc[idx] || org.desc[0];
    const linkLabel = org.linkLabel[idx] || org.linkLabel[0];
    const logoHtml = org.logo
      ? `<img class="about-org-logo" width="243" height="57" src="${escapeHtml(safeContentUrl(org.logo))}" alt="${escapeHtml(name)}" loading="lazy" decoding="async">`
      : "";
    return `<article class="about-org-card about-org-${escapeHtml(org.id)}${escapeHtml(aliasClass)} ${escapeHtml(tierClass)}">
      ${logoHtml}
      <p class="about-org-role">${escapeHtml(role)}</p>
      <h3>${escapeHtml(name)}</h3>
      <p class="about-org-desc">${escapeHtml(desc)}</p>
      <a class="about-org-link" href="${escapeHtml(safeContentUrl(org.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(linkLabel)} <span aria-hidden="true">↗</span></a>
    </article>`;
  }).join("");

  host.innerHTML = `<div class="about-us-head">
      <h2 id="about-us-title">${escapeHtml(heading)}</h2>
      <p class="about-us-lead">${escapeHtml(lead)}</p>
    </div>
    <div class="about-us-grid">${cards}</div>
    <p class="about-compliance">${escapeHtml(compliance)}</p>`;
}

function renderViews() {
  const el = byId("public-views");
  if (!el) return;
  const copy = portalCopy[t.index] || portalCopy[0];
  if (viewSummary && Number.isSafeInteger(viewSummary.total) && viewSummary.since) {
    el.textContent = copy.views(viewSummary.total.toLocaleString(t.locale), viewSummary.since);
    el.hidden = false;
  } else {
    el.textContent = "";
    el.hidden = true;
  }
}

async function recordPage(page) {
  const sequence = ++requestNumber;
  if (!["http:", "https:"].includes(location.protocol)) {
    viewSummary = null;
    renderViews();
    return;
  }
  try {
    const response = await fetch("api/views/" + page, { method: "POST" });
    if (!response.ok) throw new Error();
    const contentType = response.headers.get("content-type") || "";
    if (contentType && !contentType.includes("json")) throw new Error();
    const data = await response.json();
    if (sequence === requestNumber && data && Number.isSafeInteger(data.total) && data.since) {
      viewSummary = data;
    } else if (sequence === requestNumber) {
      viewSummary = null;
    }
  } catch {
    if (sequence === requestNumber) viewSummary = null;
  }
  renderViews();
}

const displayMenuToggle = byId("display-menu-toggle");
const readingToolsEl = byId("reading-tools") || document.querySelector(".reading-tools");
const siteHeaderEl = document.querySelector(".site-header");

function setDisplayMenuOpen(open) {
  if (!displayMenuToggle || !readingToolsEl) return;
  const isOpen = Boolean(open);
  displayMenuToggle.setAttribute("aria-expanded", String(isOpen));
  readingToolsEl.classList.toggle("is-open", isOpen);
  readingToolsEl.dataset.open = String(isOpen);
  readingToolsEl.dataset.displayOpen = String(isOpen);
  if (siteHeaderEl) siteHeaderEl.dataset.displayOpen = String(isOpen);
}

if (displayMenuToggle && readingToolsEl) {
  setDisplayMenuOpen(false);
  displayMenuToggle.addEventListener("click", () => {
    const next = displayMenuToggle.getAttribute("aria-expanded") !== "true";
    setDisplayMenuOpen(next);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && displayMenuToggle.getAttribute("aria-expanded") === "true") {
      setDisplayMenuOpen(false);
      displayMenuToggle.focus();
    }
  });
  mobile.addEventListener("change", () => {
    if (!mobile.matches) setDisplayMenuOpen(false);
  });
}

function updatePortal() {
  const idx = t.index;
  const copy = portalCopy[idx] || portalCopy[0];
  const introEl = byId("intro-text");
  if (introEl) {
    introEl.textContent = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.brand?.intro?.[idx]) || copy.intro;
  }
  const buttons = [
    ["portal-find", copy.find],
    ["display-menu-toggle", copy.display],
  ];
  for (const [id, text] of buttons) {
    const el = byId(id);
    if (el) el.textContent = text;
  }
  const nav = byId("portal-actions") || byId("portal-find")?.parentElement;
  if (nav) nav.setAttribute("aria-label", copy.navLabel);
  const locationNav = byId("location-nav");
  if (locationNav) locationNav.setAttribute("aria-label", copy.locationLabel);
  const trailHome = byId("trail-home");
  if (trailHome) trailHome.textContent = copy.home;
  const story = state.story && points.find(point => point.id === state.story);
  const selected = !story && state.selected && points.find(point => point.id === state.selected);
  const trailCurrent = byId("trail-current");
  if (trailCurrent) {
    const crumbs = (story
      ? [regions[story.district].names[idx], stories[story.id][idx][0]]
      : [
        state.theme && themes[state.theme].names[idx],
        state.district && regions[state.district].names[idx],
        state.basin && basinNames[state.basin][idx],
        selected ? stories[selected.id][idx][0] : t.stories,
      ]).filter(Boolean);
    trailCurrent.replaceChildren();
    crumbs.forEach((crumb, i) => {
      if (i) trailCurrent.append(" ", decorativeIcon("›"), " ");
      trailCurrent.append(crumb);
    });
  }
  renderAboutUs(idx);
  renderViews();
  const page = state.story || "home";
  if (lastPage !== page) {
    lastPage = page;
    recordPage(page);
  }
}

const trailHomeBtn = byId("trail-home");
if (trailHomeBtn) {
  trailHomeBtn.onclick = event => {
    event.preventDefault();
    clearFilters();
    byId("home-link")?.focus();
  };
}

const portalFindBtn = byId("portal-find");
if (portalFindBtn) {
  portalFindBtn.onclick = () => {
    clearFilters();
    const mapTarget = byId("map-section") || document.querySelector(".map-card");
    if (mapTarget) {
      mapTarget.scrollIntoView({ behavior: portalReduceMotion() ? "auto" : "smooth", block: "start" });
    }
    const scroller = byId("map-scroll");
    if (scroller) scroller.focus({ preventScroll: true });
  };
}

document.addEventListener("map-rendered", updatePortal);
updatePortal();
