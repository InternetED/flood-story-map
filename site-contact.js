"use strict";

// Cleared intentionally: institutional credits live in #about-us to avoid duplication.
const siteContact = {
  organizer: "",
  partner: "",
  outreach: "",
};

const contactLabels = {
  organizer: ["指導／主辦機關", "Organizer", "주관 기관", "主催機関"],
  partner: ["執行／協力單位", "Implementation partner", "수행·협력 기관", "実施・協力機関"],
  outreach: ["推廣與聯絡窗口", "Outreach & contact", "교육·문의 안내", "お問い合わせ窓口"],
};

function renderSiteContact(index) {
  const list = document.getElementById("site-contact");
  if (!list) return;
  const idx = typeof index === "number" ? index : 0;
  list.replaceChildren();
  for (const [field, values] of Object.entries(siteContact)) {
    const value = Array.isArray(values) ? (values[idx] || values[0]) : String(values || "");
    if (!value.trim()) continue;
    const term = document.createElement("dt");
    term.textContent = contactLabels[field][idx] || contactLabels[field][0];
    const description = document.createElement("dd");
    if (field === "organizer") {
      const link = document.createElement("a");
      link.href = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.aboutUs?.orgs?.[0]?.url) || "https://wrb.tycg.gov.tw/";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = value;
      description.append(link);
    } else if (field === "partner") {
      const link = document.createElement("a");
      link.href = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.aboutUs?.orgs?.[1]?.url) || "https://www.facebook.com/p/%E5%8F%B0%E7%81%A3%E6%95%B4%E5%90%88%E9%98%B2%E7%81%BD%E5%B7%A5%E7%A8%8B%E6%8A%80%E8%A1%93%E9%A1%A7%E5%95%8F%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-100067187506870/";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = value;
      description.append(link);
    } else {
      description.textContent = value;
    }
    list.append(term, description);
  }
  list.hidden = !list.childElementCount;
}
