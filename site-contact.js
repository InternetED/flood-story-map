"use strict";

const siteContact = { developer: "", contact: "", email: "", phone: "" };
const contactLabels = {
  developer: ["網站開發者", "Website developer", "웹사이트 개발자", "サイト開発者"],
  contact: ["聯絡窗口", "Contact", "문의처", "お問い合わせ先"],
  email: ["聯絡方式", "Contact email", "연락 이메일", "連絡先メールアドレス"],
  phone: ["聯絡電話", "Phone", "전화", "電話"],
};

function renderSiteContact(index) {
  const list = document.getElementById("site-contact");
  list.replaceChildren();
  for (const [field, value] of Object.entries(siteContact)) {
    if (!value.trim()) continue;
    const term = document.createElement("dt");
    term.textContent = contactLabels[field][index];
    const description = document.createElement("dd");
    if (field === "email") {
      const email = document.createElement("a");
      email.href = "mailto:" + value.trim();
      email.textContent = value;
      description.append(email);
    } else {
      description.textContent = value;
    }
    list.append(term, description);
  }
  list.hidden = !list.childElementCount;
}
