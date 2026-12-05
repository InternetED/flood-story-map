"use strict";

// The build emits a compact catalog, a classic script per story, and a single full-search corpus.
// Classic scripts also work when visitors open the static export directly from disk.
const changxingCopy = [], changxingFullStory = [];
window.changxingFullStory = changxingFullStory;
const loadedStories = new Set();
const pendingContent = new Map();
let fullSearchReady = false;

function installStoryDetails(id, page, hero, people, legacyParagraphs) {
  if (legacyParagraphs) stories[id].forEach((story, index) => { story[3] = legacyParagraphs[index]; });
  if (page) {
    const record = communityPageByStory.get(id);
    Object.assign(record, page);
    stories[id].forEach((story, index) => {
      const lang = ["zh", "en", "ko", "ja"][index];
      story[3] = page.paragraphs[lang];
      story[4] = page.actions[lang];
    });
  }
  if (hero) communityHero[id] = hero;
  if (people) communityPeople[id] = people;
  loadedStories.add(id);
}

function ensureContent(key) {
  if (key === "search" ? fullSearchReady : loadedStories.has(key)) return Promise.resolve();
  if (key !== "search" && pendingContent.has("search")) return pendingContent.get("search");
  if (pendingContent.has(key)) return pendingContent.get(key);
  const url = siteAssets[key];
  const pending = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = url;
    script.onload = () => {
      if (key === "search" ? fullSearchReady : loadedStories.has(key)) resolve();
      else reject(new Error("Incomplete story data"));
    };
    script.onerror = () => reject(new Error("Unable to load story data"));
    document.head.append(script);
  }).finally(() => pendingContent.delete(key));
  pendingContent.set(key, pending);
  return pending;
}

function ensureStyle(key) {
  if (document.querySelector(`link[data-style="${key}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = siteAssets[key];
  link.dataset.style = key;
  link.onerror = () => link.remove();
  if (key === "game") document.head.insertBefore(link, document.querySelector("link[data-style='home']"));
  else document.head.append(link);
}

