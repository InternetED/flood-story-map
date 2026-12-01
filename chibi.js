"use strict";

// Small "Q-version" avatars for the people of a community. They are illustrations chosen by role and name,
// not likenesses; real photos replace them once the people agree to be shown.
function chibiSvg(seed, role = "", size = 120) {
  let h = 7;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const pick = (list, shift) => list[(h >>> shift) % list.length];
  const skin = pick(["#ffdcc2", "#f6c8a3", "#ebb88e"], 0);
  const hair = pick(["#2b2230", "#3b2a24", "#59392a", "#24313f"], 3);
  const style = pick(["short", "side", "bun", "bob"], 6);
  const kind = /前里長|前任里長/.test(role) ? "former" : /里長/.test(role) ? "chief" : /指揮官/.test(role) ? "cmd" : /志工|班長|隊員|守護員|負責人/.test(role) ? "vol"
    : /理事長|主任|書記|幹部/.test(role) ? "staff" : /鄰長/.test(role) ? "leader" : "res";
  const shirt = { chief: "#2f6f8f", former: "#7a8a96", cmd: "#1f4e79", vol: "#3a6ea5", staff: "#8a5fb0", leader: "#4aa37a" }[kind]
    || pick(["#e2704f", "#4aa3a0", "#d4a23a", "#7a6bc4"], 9);
  const hairPath = {
    short: "M24 54Q22 16 60 16Q98 16 96 54Q84 36 60 36Q36 36 24 54Z",
    side: "M22 56Q20 14 62 15Q100 16 98 56Q92 34 70 33Q44 34 36 46Q30 52 22 56Z",
    bun: "M24 54Q22 16 60 16Q98 16 96 54Q84 36 60 36Q36 36 24 54Z",
    bob: "M20 72Q14 14 60 14Q106 14 100 72L92 72Q92 40 60 38Q28 40 28 72Z",
  }[style];
  const bun = style === "bun" ? `<circle cx="60" cy="14" r="12" fill="${hair}"/>` : "";
  const vest = kind === "vol" ? `<path d="M32 90Q46 84 60 90Q74 84 88 90L88 126H32Z" fill="#f28c28"/><path d="M44 90V126M76 90V126" stroke="#fff3c4" stroke-width="5"/>` : "";
  const sash = kind === "chief" || kind === "former" ? `<path d="M36 84L52 84L88 124L72 124Z" fill="${kind === "chief" ? "#d63a3a" : "#9aa5ae"}"/><path d="M46 84L60 84L88 118L80 124Z" fill="#fff" opacity=".35"/>` : "";
  const tie = kind === "staff" || kind === "cmd" ? `<path d="M55 84L65 84L60 100Z" fill="#fff"/><path d="M58 90L62 90L63 104L60 108L57 104Z" fill="#d63a3a"/>` : "";
  const headgear = kind === "vol" ? `<path d="M24 48Q26 10 62 10Q98 12 96 48Q60 38 24 48Z" fill="#2a5d9f"/><path d="M66 44Q100 36 108 50Q88 52 66 50Z" fill="#1f4a80"/>`
    : kind === "cmd" ? `<path d="M22 50Q22 8 60 8Q98 8 98 50Z" fill="#f2c230"/><path d="M52 8H68V50H52Z" fill="#fff" opacity=".4"/>`
    : kind === "leader" ? `<ellipse cx="60" cy="38" rx="50" ry="9" fill="#e9c779"/><path d="M34 38Q34 8 60 8Q86 8 86 38Z" fill="#f2d68f"/>` : "";
  const hairShown = kind === "cmd" || kind === "leader" ? "" : `<path d="${hairPath}" fill="${hair}"/>${bun}`;
  return `<svg class="chibi" viewBox="0 0 120 150" width="${size}" height="${Math.round(size * 1.25)}" aria-hidden="true" focusable="false">
    <ellipse cx="60" cy="143" rx="30" ry="5" fill="#000" opacity=".12"/>
    <rect x="43" y="118" width="13" height="22" rx="6" fill="#3a3a4a"/><rect x="64" y="118" width="13" height="22" rx="6" fill="#3a3a4a"/>
    <rect x="30" y="82" width="60" height="46" rx="18" fill="${shirt}"/>${vest}${sash}${tie}
    <ellipse cx="26" cy="104" rx="8" ry="15" fill="${shirt}"/><ellipse cx="94" cy="104" rx="8" ry="15" fill="${shirt}"/>
    <circle cx="24" cy="118" r="7" fill="${skin}"/><circle cx="96" cy="118" r="7" fill="${skin}"/>
    <circle cx="24" cy="62" r="7" fill="${skin}"/><circle cx="96" cy="62" r="7" fill="${skin}"/>
    <circle cx="60" cy="58" r="37" fill="${skin}"/>
    ${hairShown}${headgear}
    <ellipse cx="46" cy="62" rx="3.6" ry="4.8" fill="#2b2230"/><ellipse cx="74" cy="62" rx="3.6" ry="4.8" fill="#2b2230"/>
    <circle cx="47.2" cy="60.4" r="1.2" fill="#fff"/><circle cx="75.2" cy="60.4" r="1.2" fill="#fff"/>
    <circle cx="37" cy="73" r="6" fill="#f4a6a6" opacity=".6"/><circle cx="83" cy="73" r="6" fill="#f4a6a6" opacity=".6"/>
    <path d="M52 75Q60 83 68 75" fill="none" stroke="#2b2230" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`;
}
