"use strict";

// Full-corpus AI & local NLP story search across all 41 communities in zh / en / ko / ja.
// Works in all browsers via local full-corpus NLP + synonyms, and enhances ranking when Chrome window.LanguageModel is available.
const aiCopy = [
  {
    buttonLocal: "AI 搜尋社區故事",
    buttonModel: "AI 搜尋社區故事（裝置模型）",
    thinking: "正在分析社區故事內容…",
    empty: "請輸入關鍵字或一句話問題。",
    foundStatus: (count, concepts) => concepts ? `找到 ${count} 處社區‧${concepts}` : `找到 ${count} 處社區`,
    summaryLead: (count, concepts) => concepts
      ? `在社區故事文字中找到 ${count} 處相關社區（符合概念：${concepts}）`
      : `在社區故事文字中找到 ${count} 處相關社區`,
    modelTag: "‧已結合裝置 AI 語意排序",
    fallback: query => `故事全文中未找到「${query}」的直接符合項目，已改用一般搜尋。`,
    photoPrefix: "照片紀錄：",
    openLabel: "查看故事",
  },
  {
    buttonLocal: "AI story search",
    buttonModel: "AI story search (on-device)",
    thinking: "Searching community story texts…",
    empty: "Enter keywords or a question to search stories.",
    foundStatus: (count, concepts) => concepts ? `${count} matched · ${concepts}` : `${count} matched`,
    summaryLead: (count, concepts) => concepts
      ? `Found ${count} matching ${count === 1 ? "community" : "communities"} in story texts (matched: ${concepts})`
      : `Found ${count} matching ${count === 1 ? "community" : "communities"} in story texts`,
    modelTag: " · refined with on-device AI",
    fallback: query => `No direct story-text match for “${query}”; switched to standard search.`,
    photoPrefix: "Photo record: ",
    openLabel: "Open story",
  },
  {
    buttonLocal: "AI 이야기 검색",
    buttonModel: "AI 이야기 검색 (기기 모델)",
    thinking: "마을 이야기 본문을 분석하는 중…",
    empty: "검색어나 질문을 입력해 주세요.",
    foundStatus: (count, concepts) => concepts ? `${count}곳 일치 · ${concepts}` : `${count}곳 일치`,
    summaryLead: (count, concepts) => concepts
      ? `마을 이야기 본문에서 ${count}곳을 찾았습니다 (일치 개념: ${concepts})`
      : `마을 이야기 본문에서 ${count}곳을 찾았습니다`,
    modelTag: " · 기기 AI 의미 정렬 적용",
    fallback: query => `이야기 본문에서 “${query}”와 직접 일치하는 마을을 찾지 못해 일반 검색을 적용했습니다.`,
    photoPrefix: "사진 기록: ",
    openLabel: "이야기 보기",
  },
  {
    buttonLocal: "AI物語検索",
    buttonModel: "AI物語検索（端末モデル）",
    thinking: "地域の物語本文を分析しています…",
    empty: "キーワードや質問を入力してください。",
    foundStatus: (count, concepts) => concepts ? `${count}件一致・${concepts}` : `${count}件一致`,
    summaryLead: (count, concepts) => concepts
      ? `地域の物語本文から ${count} 件見つかりました（一致概念：${concepts}）`
      : `地域の物語本文から ${count} 件見つかりました`,
    modelTag: "・端末AIで関連度順を最適化",
    fallback: query => `物語本文で「${query}」に直接一致する地域が見つからなかったため、通常検索に切り替えました。`,
    photoPrefix: "写真記録：",
    openLabel: "物語を見る",
  },
];

const modelLanguages = ["zh", "en", "ko", "ja"];
const assistant = typeof byId === "function" ? byId("ai-submit") : null;
const assistStatus = typeof byId === "function" ? byId("ai-status") : null;
let revision = 0;
let modelReady = false;
let lastLang;
let activeAiQuery = "";
let activeAiUsedModel = false;
let activeAiResult = null;
const normalizedSegCache = new Map();

function aiEscapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[ch]));
}

function getLangIndex() {
  return typeof t !== "undefined" && typeof t.index === "number" ? t.index : 0;
}

function getAiNoteElement() {
  let note = typeof byId === "function" ? byId("ai-search-note") : null;
  if (!note && typeof document !== "undefined") {
    const container = byId("ai-search")?.parentElement;
    if (container) {
      note = document.createElement("p");
      note.id = "ai-search-note";
      note.className = "ai-search-note";
      note.setAttribute("role", "status");
      note.hidden = true;
      container.appendChild(note);
    }
  }
  return note;
}

function getNormalizedSegments(pointId) {
  const ready = fullSearchReady && typeof changxingFullStory !== "undefined"
    && typeof communityHero !== "undefined"
    && typeof communityPeople !== "undefined";
  if (ready && normalizedSegCache.has(pointId)) return normalizedSegCache.get(pointId);
  const raw = typeof window.getCommunityCorpusSegments === "function"
    ? window.getCommunityCorpusSegments(pointId) : [];
  const list = raw.map(seg => ({
    ...seg,
    norm: normalizeQueryText(seg.text),
  }));
  if (ready) normalizedSegCache.set(pointId, list);
  return list;
}

function extractQuestionScope(query) {
  let remaining = normalizeQueryText(query);
  const filters = {};
  const scopeGroups = [
    ["district", typeof regions !== "undefined" ? Object.entries(regions).map(([id, region]) => [id, region.names]) : []],
    ["basin", typeof basinNames !== "undefined" ? Object.entries(basinNames) : []],
  ];
  for (const [field, options] of scopeGroups) {
    const found = [];
    for (const [id, names] of options) {
      const aliases = names.flatMap(name => {
        const full = normalizeQueryText(name);
        const short = full.replace(/(?:流域| basin| 유역|區|区|구)$/u, "").trim();
        return [...new Set([full, short])].filter(a => a.length >= 2);
      }).sort((a, b) => b.length - a.length);
      const word = aliases.find(alias => termMatchesText(remaining, alias));
      if (word) found.push({ id, word });
    }
    if (found.length !== 1) continue;
    // Avoid stripping a district/basin word if it appears as part of a community name like 大園/中正/桃園 inside a compound phrase
    // Only strip when it's a full district/basin name or leaves another concept, OR when it is the whole query.
    const candidateRem = remaining.split(found[0].word).join(" ").trim();
    const isFullLabel = options.find(([id]) => id === found[0].id)?.[1]
      ?.some(n => normalizeQueryText(n) === found[0].word);
    const hasRemainingConcepts = parseSearchBranches(candidateRem).length > 0;
    const onlyStopwordsLeft = !hasRemainingConcepts && candidateRem.length <= 12;
    if (isFullLabel || onlyStopwordsLeft) {
      filters[field] = found[0].id;
      remaining = candidateRem;
    }
  }
  return { filters, remaining };
}

function sourceDisplayPriority(source) {
  const order = {
    fullStory: 16,
    story: 14,
    people: 12,
    quote: 11,
    lead: 10,
    highlight: 9,
    talk: 9,
    headline: 8,
    photo: 7,
    action: 6,
    quiz: 5,
    profile: 4,
    stat: 3,
    name: 2,
    meta: 1,
  };
  return order[source] || 0;
}

function trimSnippetAround(text, terms, langIndex) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  const maxLen = langIndex === 1 ? 128 : 74;
  const lower = clean.normalize("NFKC").toLowerCase();
  let bestPos = -1;
  let bestLen = 0;
  for (const term of terms) {
    if (!term) continue;
    const pos = lower.indexOf(term);
    if (pos !== -1 && (bestPos === -1 || pos < bestPos)) {
      bestPos = pos;
      bestLen = term.length;
    }
  }
  if (clean.length <= maxLen) return clean;
  if (bestPos === -1) {
    let slice = clean.slice(0, maxLen).trim();
    if (langIndex === 1 || langIndex === 2) slice = slice.replace(/\s+\S*$/, "");
    return `${slice}…`;
  }
  const leadWindow = langIndex === 1 ? 36 : 18;
  let start = Math.max(0, bestPos - leadWindow);
  if (start > 0) {
    const boundary = clean.slice(Math.max(0, start - 10), bestPos).search(/[。！？.!?]\s*/);
    if (boundary !== -1) {
      start = Math.max(0, start - 10) + boundary + 1;
    } else if (langIndex === 1 || langIndex === 2) {
      const spaceIdx = clean.indexOf(" ", start);
      if (spaceIdx !== -1 && spaceIdx < bestPos) start = spaceIdx + 1;
    }
  }
  let end = Math.min(clean.length, start + maxLen);
  if (end < bestPos + bestLen + 10) end = Math.min(clean.length, bestPos + bestLen + 24);
  if (end < clean.length && (langIndex === 1 || langIndex === 2)) {
    const lastSpace = clean.lastIndexOf(" ", end);
    if (lastSpace > bestPos + bestLen) end = lastSpace;
  }
  const prefix = start > 0 ? "…" : "";
  const suffix = end < clean.length ? "…" : "";
  return `${prefix}${clean.slice(start, end).trim()}${suffix}`;
}

function highlightSnippetHtml(snippetText, terms) {
  const unique = [...new Set(terms.filter(t => t && t.length >= 2))].sort((a, b) => b.length - a.length);
  if (!unique.length) return aiEscapeHtml(snippetText);
  const pattern = new RegExp(`(${unique.map(escapeRegex).join("|")})`, "giu");
  return snippetText.split(pattern).map((part, idx) =>
    idx % 2 === 1 ? `<mark class="ai-match-mark">${aiEscapeHtml(part)}</mark>` : aiEscapeHtml(part)
  ).join("");
}

function extractMatchSnippet(pointId, literalTerms, allTerms, langIndex) {
  const segs = getNormalizedSegments(pointId);
  const termsOrdered = [...new Set([...literalTerms, ...allTerms])].filter(Boolean);
  let bestSameLang = null;
  let bestSameScore = -1;
  let sameLangHits = [];
  let bestAnyLang = null;
  let bestAnyScore = -1;
  let anyLangHits = [];

  for (const seg of segs) {
    const hits = termsOrdered.filter(term => termMatchesText(seg.norm, term));
    if (!hits.length) continue;
    const literalHits = literalTerms.filter(term => termMatchesText(seg.norm, term));
    // Cap raw hit count bonus so narrative story segments aren't outscored by repetitive quiz strings
    const score = Math.min(literalHits.length, 2) * 30 + Math.min(hits.length, 3) * 10 + sourceDisplayPriority(seg.source) * 5;
    if (seg.lang === langIndex) {
      if (score > bestSameScore) {
        bestSameScore = score;
        bestSameLang = seg;
        sameLangHits = literalHits.length ? literalHits : hits;
      }
    } else if (score + (seg.lang === 0 ? 10 : 0) > bestAnyScore) {
      bestAnyScore = score + (seg.lang === 0 ? 10 : 0);
      bestAnyLang = seg;
      anyLangHits = literalHits.length ? literalHits : hits;
    }
  }

  // Strictly prefer a matching segment in the active UI language (`langIndex`).
  // For EN/KO, never fall back to a raw Chinese segment if no target-language segment matched.
  const chosenSeg = bestSameLang || (langIndex === 0 || langIndex === 3 ? bestAnyLang : null);
  const matchedInSeg = bestSameLang ? sameLangHits : anyLangHits;

  if (!chosenSeg) {
    const fallbackLead = typeof stories !== "undefined" && stories[pointId]?.[langIndex]?.[2];
    const text = fallbackLead ? trimSnippetAround(fallbackLead, termsOrdered, langIndex) : "";
    return { text, html: aiEscapeHtml(text) };
  }

  const copy = aiCopy[langIndex] || aiCopy[0];
  let displayText = chosenSeg.text;
  if (chosenSeg.source === "photo") {
    displayText = `${copy.photoPrefix}${chosenSeg.text}`;
  }
  const snippet = trimSnippetAround(displayText, matchedInSeg, langIndex);
  return {
    text: snippet,
    html: highlightSnippetHtml(snippet, matchedInSeg),
  };
}

function scoreCommunityForQuery(pointId, query, branches, langIndex) {
  const segs = getNormalizedSegments(pointId);
  if (!segs.length) return null;
  const fullNorm = segs.map(s => s.norm).join(" ");
  const cleanQuery = normalizeQueryText(query);

  let bestTier = 0;
  let totalScore = 0;
  let fullBranchesMatched = 0;
  const matchedTerms = new Set();
  const literalTerms = new Set();
  const matchedConcepts = new Set();

  for (const branch of branches) {
    let matchedCount = 0;
    let branchScore = 0;
    const branchTerms = [];
    const branchLiterals = [];
    const branchConcepts = [];

    for (const concept of branch.concepts) {
      let conceptMatched = false;
      let conceptLiteral = false;
      let bestSegWeight = 0;
      let hitCount = 0;
      const conceptHitTerms = [];

      if (termMatchesText(fullNorm, concept.raw)) {
        conceptLiteral = true;
      }

      for (const seg of segs) {
        const hitTerm = concept.terms.find(term => termMatchesText(seg.norm, term));
        if (!hitTerm) continue;
        conceptMatched = true;
        hitCount++;
        const langBoost = seg.lang === langIndex ? 4 : 0;
        if (seg.weight + langBoost > bestSegWeight) bestSegWeight = seg.weight + langBoost;
        conceptHitTerms.push(hitTerm);
      }

      if (conceptMatched) {
        matchedCount++;
        branchScore += (conceptLiteral ? 45 : 0) + bestSegWeight * 3 + Math.min(hitCount, 4) * 2;
        branchTerms.push(...conceptHitTerms);
        if (conceptLiteral) branchLiterals.push(concept.raw);
        const displayLabel = typeof window.localizeConceptLabel === "function"
          ? window.localizeConceptLabel(concept, langIndex) : concept.label;
        if (displayLabel) branchConcepts.push(displayLabel);
      }
    }

    if (matchedCount === 0) continue;
    const isFull = matchedCount === branch.concepts.length;
    const isPartial = !isFull && branch.concepts.length >= 2 && matchedCount >= Math.ceil(branch.concepts.length * 0.5);
    if (!isFull && !isPartial) continue;

    const tier = isFull ? 2 : 1;
    const score = isFull
      ? 100 * matchedCount + branchScore
      : 35 * (matchedCount / branch.concepts.length) + branchScore * 0.6;

    if (isFull) fullBranchesMatched++;
    if (tier > bestTier) {
      bestTier = tier;
      totalScore = score;
    } else if (tier === bestTier) {
      totalScore = Math.max(totalScore, score);
    }
    branchTerms.forEach(term => matchedTerms.add(term));
    branchLiterals.forEach(term => literalTerms.add(term));
    branchConcepts.forEach(c => matchedConcepts.add(c));
  }

  // Bonus for matching multiple OR-branches (e.g. community has BOTH concepts)
  if (fullBranchesMatched > 1) totalScore += 25 * (fullBranchesMatched - 1);

  // Verbatim phrase match bonus
  if (cleanQuery.length >= 2 && termMatchesText(fullNorm, cleanQuery)) {
    if (bestTier < 2) bestTier = 2;
    totalScore += 65;
    literalTerms.add(cleanQuery);
    matchedTerms.add(cleanQuery);
  }

  if (bestTier === 0) return null;
  return {
    id: pointId,
    tier: bestTier,
    score: totalScore,
    matchedTerms: [...matchedTerms],
    literalTerms: [...literalTerms],
    matchedConcepts: [...matchedConcepts],
  };
}

function searchStoriesLocal(query, langIndex = getLangIndex()) {
  const { filters, remaining } = extractQuestionScope(query);
  const scopedPoints = (typeof points !== "undefined" ? points : []).filter(point => {
    if (filters.district && point.district !== filters.district) return false;
    if (filters.basin && typeof communityForStory !== "undefined") {
      const row = communityForStory.get(point.id);
      if (!row || !row.basins.includes(filters.basin)) return false;
    }
    return true;
  });

  const branches = parseSearchBranches(remaining);
  const allConceptLabels = [...new Set(branches.flatMap(b => b.concepts.map(c =>
    typeof window.localizeConceptLabel === "function" ? window.localizeConceptLabel(c, langIndex) : c.label
  )).filter(Boolean))];

  // If the user only asked for a district or river basin (no extra keywords), return all scoped communities.
  if (!branches.length && (filters.district || filters.basin)) {
    const scopeLabels = [
      filters.district && typeof regions !== "undefined" ? regions[filters.district]?.names[langIndex] : null,
      filters.basin && typeof basinNames !== "undefined" ? basinNames[filters.basin]?.[langIndex] : null,
    ].filter(Boolean);
    const ordered = [...scopedPoints].sort((a, b) => (a.id === 13 ? -1 : b.id === 13 ? 1 : a.id - b.id));
    return {
      filters,
      concepts: scopeLabels,
      matches: ordered.map(point => ({
        id: point.id,
        score: 100,
        snippet: (typeof stories !== "undefined" && stories[point.id]?.[langIndex]?.[2]) || "",
        snippetHtml: aiEscapeHtml((typeof stories !== "undefined" && stories[point.id]?.[langIndex]?.[2]) || ""),
      })),
    };
  }

  if (!branches.length) {
    return { filters, concepts: [], matches: [] };
  }

  const scored = [];
  for (const point of scopedPoints) {
    const res = scoreCommunityForQuery(point.id, remaining, branches, langIndex);
    if (res) scored.push(res);
  }

  const hasExactTier = scored.some(item => item.tier === 2);
  const kept = scored.filter(item => (hasExactTier ? item.tier === 2 : item.tier === 1));
  kept.sort((a, b) => b.score - a.score || (a.id === 13 ? -1 : b.id === 13 ? 1 : a.id - b.id));

  const matchedConcepts = [...new Set(kept.flatMap(item => item.matchedConcepts))];
  const scopeLabels = [
    filters.district && typeof regions !== "undefined" ? regions[filters.district]?.names[langIndex] : null,
    filters.basin && typeof basinNames !== "undefined" ? basinNames[filters.basin]?.[langIndex] : null,
  ].filter(Boolean);

  return {
    filters,
    concepts: [...scopeLabels, ...(matchedConcepts.length ? matchedConcepts : allConceptLabels)],
    matches: kept.map(item => {
      const snip = extractMatchSnippet(item.id, item.literalTerms, item.matchedTerms, langIndex);
      return {
        id: item.id,
        score: item.score,
        matchedConcepts: item.matchedConcepts,
        snippet: snip.text,
        snippetHtml: snip.html,
      };
    }),
  };
}

// Export ranking hook so standard Enter/submit searches in app.js also rank #1 matches first.
window.rankSearchPoints = function rankSearchPoints(filteredPoints, query) {
  if (!Array.isArray(filteredPoints) || filteredPoints.length <= 1 || !query) return filteredPoints;
  const langIndex = getLangIndex();
  const { remaining } = extractQuestionScope(query);
  const branches = parseSearchBranches(remaining || query);
  if (!branches.length) return filteredPoints;
  const scores = new Map();
  for (const point of filteredPoints) {
    const res = scoreCommunityForQuery(point.id, remaining || query, branches, langIndex);
    scores.set(point.id, res ? res.tier * 10000 + res.score : 0);
  }
  return [...filteredPoints].sort((a, b) => {
    const diff = (scores.get(b.id) ?? 0) - (scores.get(a.id) ?? 0);
    if (diff !== 0) return diff;
    return a.id === 13 ? -1 : b.id === 13 ? 1 : a.id - b.id;
  });
};

// Expose programmatic search helper for testing and verification.
window.aiStorySearch = function aiStorySearch(query, langIndex = getLangIndex()) {
  return searchStoriesLocal(query, langIndex);
};

// --- Optional Chrome On-Device window.LanguageModel Enhancement ---
function modelOptions() {
  const input = modelLanguages[getLangIndex()] || "en";
  return {
    expectedInputs: [{ type: "text", languages: [...new Set(["en", input])] }],
    expectedOutputs: [{ type: "text", languages: ["en"] }],
  };
}

async function refineWithLanguageModel(query, localResult, langIndex) {
  if (!modelReady || !window.LanguageModel?.create) return null;
  let session;
  try {
    session = await window.LanguageModel.create(modelOptions());
    const candidates = localResult.matches.length > 0
      ? localResult.matches.slice(0, 8).map(m => ({
        id: m.id,
        name: stories[m.id]?.[langIndex]?.[0] || stories[m.id]?.[0]?.[0] || "",
        snippet: m.snippet.slice(0, 120),
      }))
      : points.filter(p => !p.profileOnly).slice(0, 36).map(p => ({
        id: p.id,
        name: stories[p.id]?.[langIndex]?.[0] || stories[p.id]?.[0]?.[0] || "",
        title: stories[p.id]?.[langIndex]?.[1] || "",
        lead: (stories[p.id]?.[langIndex]?.[2] || "").slice(0, 80),
      }));

    const prompt = "Given the user's question about Taoyuan flood-resilient community stories and the candidate snippets below, "
      + "return ONLY a JSON object like {\"ids\":[13],\"keywords\":[\"floodgate\"]} listing the most relevant candidate IDs in rank order (empty array if none fit).\n"
      + JSON.stringify({ question: query, candidates });

    const raw = await session.prompt(prompt, { signal: AbortSignal.timeout(10000) });
    const cleaned = String(raw || "").replace(/^```(?:json)?\s*|\s*```$/g, "").trim();
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) return null;
    const parsed = JSON.parse(match[0]);
    const validIdSet = new Set(points.map(p => p.id));
    const ids = Array.isArray(parsed.ids)
      ? [...new Set(parsed.ids.map(Number).filter(id => validIdSet.has(id)))]
      : [];
    const keywords = Array.isArray(parsed.keywords)
      ? parsed.keywords.map(k => String(k || "").trim()).filter(Boolean).slice(0, 4)
      : [];
    if (!ids.length) return null;
    return { ids, keywords };
  } catch {
    return null;
  } finally {
    session?.destroy?.();
  }
}

function buildSummaryPayload(query, result, langIndex, usedModel) {
  const copy = aiCopy[langIndex] || aiCopy[0];
  const conceptsText = result.concepts.slice(0, 5).join(langIndex === 1 || langIndex === 2 ? ", " : "、");
  const leadText = copy.summaryLead(result.matches.length, conceptsText) + (usedModel ? copy.modelTag : "");

  const topItemsHtml = result.matches.slice(0, 3).map(item => {
    const point = points.find(p => p.id === item.id);
    const name = stories[item.id]?.[langIndex]?.[0] || stories[item.id]?.[0]?.[0] || "";
    const district = point && regions[point.district] ? regions[point.district].names[langIndex] : "";
    const href = typeof stateUrl === "function" ? stateUrl({ ...state, selected: item.id, story: item.id }) : `#story=${item.id}`;
    return `<a class="ai-match-item" data-story="${escapeHtml(item.id)}" href="${escapeHtml(safeContentUrl(href))}">`
      + `<strong>${aiEscapeHtml(name)}</strong>${district ? ` · ${aiEscapeHtml(district)}` : ""}`
      + (item.snippetHtml ? `<span class="ai-match-snippet">${item.snippetHtml}</span>` : "")
      + `</a>`;
  }).join("");

  const summaryHtml = `<strong>${aiEscapeHtml(leadText)}</strong>${topItemsHtml}`;
  const snippets = {};
  for (const item of result.matches) {
    if (item.snippet) snippets[item.id] = item.snippet;
  }
  return {
    ids: result.matches.map(item => item.id),
    query,
    district: result.filters.district || "",
    basin: result.filters.basin || "",
    theme: "",
    snippets,
    summary: leadText,
    summaryHtml,
    statusText: copy.foundStatus(result.matches.length, conceptsText),
  };
}

function renderAiSummary() {
  const note = getAiNoteElement();
  if (!activeAiResult || !aiSearchOverride || state.query !== activeAiQuery) {
    activeAiQuery = "";
    activeAiResult = null;
    activeAiUsedModel = false;
    assistStatus.textContent = "";
    if (note) { note.hidden = true; note.replaceChildren(); }
    return;
  }
  const visibleIds = new Set(points.filter(point => matches(point, state)).map(point => point.id));
  const result = { ...activeAiResult, matches: activeAiResult.matches.filter(match => visibleIds.has(match.id)) };
  const payload = buildSummaryPayload(activeAiQuery, result, getLangIndex(), activeAiUsedModel);
  assistStatus.textContent = payload.statusText;
  if (note) { note.innerHTML = payload.summaryHtml; note.hidden = false; }
}

async function updateAssistant() {
  if (!assistant || !assistStatus) return;
  revision++;
  const lang = typeof state !== "undefined" ? state.lang : "zh";
  const langIndex = getLangIndex();
  const copy = aiCopy[langIndex] || aiCopy[0];
  modelReady = false;
  assistant.disabled = false;
  assistant.textContent = copy.buttonLocal;
  const aiBox = byId("ai-search");
  if (aiBox) aiBox.hidden = false;

  if (activeAiResult && aiSearchOverride && activeAiQuery === state.query) {
    const localized = searchStoriesLocal(activeAiQuery, langIndex);
    const byPoint = new Map(localized.matches.map(match => [match.id, match]));
    activeAiResult = {
      ...localized,
      matches: aiSearchOverride.ids.map(id => byPoint.get(id) || {
        id, snippet: stories[id]?.[langIndex]?.[2] || "",
        snippetHtml: aiEscapeHtml(stories[id]?.[langIndex]?.[2] || ""),
      }),
    };
    aiSearchOverride.snippets = Object.fromEntries(activeAiResult.matches.map(m => [m.id, m.snippet]));
    for (const card of document.querySelectorAll(".story-card[data-story]")) {
      const snippet = card.querySelector(".ai-match-snippet");
      if (snippet) snippet.textContent = aiSearchOverride.snippets[card.dataset.story] || "";
    }
  }
  renderAiSummary();

  try {
    const ready = await window.LanguageModel?.availability(modelOptions());
    if ((typeof state !== "undefined" && lang !== state.lang) || ready !== "available") return;
    modelReady = true;
    assistant.textContent = copy.buttonModel;
  } catch { /* Local full-corpus NLP search remains active in all browsers. */ }
}

if (assistant && assistStatus && typeof searchInput !== "undefined" && searchInput) {
  assistant.addEventListener("click", async () => {
    const langIndex = getLangIndex();
    const copy = aiCopy[langIndex] || aiCopy[0];
    const query = searchInput.value.trim();
    if (!query) {
      searchInput.focus();
      assistStatus.textContent = copy.empty;
      return;
    }

    const version = ++revision;
    if (!fullSearchReady) {
      try { await ensureContent("search"); }
      catch { assistStatus.textContent = contentRetryText[langIndex]; return; }
      if (version !== revision || query !== searchInput.value.trim()) return;
    }
    const localResult = searchStoriesLocal(query, langIndex);
    let finalResult = localResult;
    let usedModel = false;

    if (modelReady) {
      assistant.disabled = true;
      assistStatus.textContent = copy.thinking;
      const modelOutcome = await refineWithLanguageModel(query, localResult, langIndex);
      if (version !== revision || query !== searchInput.value.trim()) return;
      if (modelOutcome && modelOutcome.ids.length) {
        usedModel = true;
        const localById = new Map(localResult.matches.map(m => [m.id, m]));
        const mergedIds = localResult.matches.length
          ? [
            ...modelOutcome.ids.filter(id => localById.has(id)),
            ...localResult.matches.map(m => m.id).filter(id => !modelOutcome.ids.includes(id)),
          ]
          : modelOutcome.ids;
        const terms = modelOutcome.keywords.map(k => normalizeQueryText(k)).filter(Boolean);
        finalResult = {
          filters: localResult.filters,
          concepts: [...new Set([...localResult.concepts, ...modelOutcome.keywords])],
          matches: mergedIds.map(id => {
            if (localById.has(id)) return localById.get(id);
            const snip = extractMatchSnippet(id, terms, terms, langIndex);
            return { id, score: 50, snippet: snip.text, snippetHtml: snip.html };
          }),
        };
      }
    }

    if (version !== revision || query !== searchInput.value.trim()) return;
    assistant.disabled = false;

    if (finalResult.matches.length) {
      activeAiQuery = query;
      activeAiUsedModel = usedModel;
      activeAiResult = finalResult;
      const payload = buildSummaryPayload(query, finalResult, langIndex, usedModel);
      if (typeof window.applyAiSearchResults === "function") {
        window.applyAiSearchResults(payload);
      } else {
        applySearch({
          district: payload.district,
          basin: payload.basin,
          theme: payload.theme,
          query: payload.query,
        });
        const note = getAiNoteElement();
        if (note) {
          note.innerHTML = payload.summaryHtml;
          note.hidden = false;
        }
      }
      assistStatus.textContent = payload.statusText;
    } else {
      activeAiQuery = "";
      activeAiUsedModel = false;
      activeAiResult = null;
      if (typeof window.clearAiSearchResults === "function") window.clearAiSearchResults();
      applySearch({ query });
      assistStatus.textContent = copy.fallback(query);
    }
  });

  function syncAssistant() {
    if (typeof state === "undefined") return;
    if (lastLang !== state.lang) {
      lastLang = state.lang;
      updateAssistant();
      return;
    }
    revision++;
    assistant.disabled = false;
    renderAiSummary();
  }

  searchInput.addEventListener("input", () => {
    revision++;
    assistant.disabled = false;
    if (!searchInput.value.trim()) {
      activeAiQuery = "";
      activeAiResult = null;
      assistStatus.textContent = "";
      if (typeof window.clearAiSearchResults === "function") window.clearAiSearchResults();
    }
  });
  document.addEventListener("map-rendered", syncAssistant);
  syncAssistant();
}
