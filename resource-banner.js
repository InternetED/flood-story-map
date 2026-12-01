"use strict";

// Public resource links. A listing here does not imply project sponsorship.
const resourceUnits = [{
  href: "https://wrb.tycg.gov.tw/",
  logo: "taoyuan-water-resources-logo.png",
  names: ["桃園市政府水務局", "Department of Water Resources, Taoyuan", "타오위안시 정부 수무국", "桃園市政府水務局"],
}];

const renderResourceBanner = (() => {
  const section = document.querySelector(".resources");
  const link = document.getElementById("resource-link");
  const logo = document.getElementById("resource-logo");
  const controls = document.getElementById("resource-controls");
  const prev = document.getElementById("resource-prev");
  const next = document.getElementById("resource-next");
  const play = document.getElementById("resource-play");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const labels = {
    heading: ["防災資源", "Disaster preparedness resources", "재난 대비 자료", "防災関連情報"],
    visit: ["前往官網", "Visit website", "공식 사이트", "公式サイトへ"],
    prev: ["上一張", "Previous", "이전", "前へ"], next: ["下一張", "Next", "다음", "次へ"],
    pause: ["暫停", "Pause", "일시 정지", "一時停止"], play: ["播放", "Play", "재생", "再生"],
  };
  let current = 0, language = 0, timer, paused = false, manualMode;

  function schedule() {
    clearTimeout(timer);
    if (resourceUnits.length > 1 && !paused && !document.hidden &&
        !section.matches(":hover, :focus-within")) timer = setTimeout(() => move(1), 7000);
  }
  function show() {
    const unit = resourceUnits[current];
    link.href = unit.href;
    logo.src = unit.logo;
    document.getElementById("resource-name").textContent = unit.names[language];
    play.textContent = labels[paused ? "play" : "pause"][language];
    schedule();
  }
  function move(step) {
    current = (current + step + resourceUnits.length) % resourceUnits.length;
    show();
    if (!motion.matches) link.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 320 });
  }
  function render(index) {
    language = index;
    const manual = motion.matches || document.documentElement.dataset.easy === "true";
    if (manual !== manualMode) paused = manual;
    manualMode = manual;
    controls.hidden = resourceUnits.length < 2;
    document.getElementById("resource-heading").textContent = labels.heading[index];
    document.getElementById("resource-action").textContent = labels.visit[index];
    prev.setAttribute("aria-label", labels.prev[index]);
    next.setAttribute("aria-label", labels.next[index]);
    show();
  }
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  play.onclick = () => { paused = !paused; show(); };
  for (const event of ["pointerenter", "pointerleave", "focusin", "focusout"]) {
    section.addEventListener(event, () => queueMicrotask(schedule));
  }
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", () => render(language));
  let start, swiped = false;
  link.addEventListener("touchstart", event => {
    start = event.touches[0];
    swiped = false;
  }, { passive: true });
  link.addEventListener("touchend", event => {
    if (!start || resourceUnits.length < 2) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      swiped = true;
      move(dx < 0 ? 1 : -1);
    }
    start = null;
  }, { passive: true });
  link.addEventListener("click", event => {
    if (swiped) { event.preventDefault(); swiped = false; }
  });
  return render;
})();
