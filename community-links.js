"use strict";

// Central extensible site configuration (Item 7 & Item 12):
// Update brand copy, YouTube playlist, About Us links, or WRB GROUP_SN mappings in one place.
const SITE_CONFIG = {
  brand: {
    title: [
      "桃水鄰距離 ｜一起玩出防災力",
      "Taoyuan Flood Neighbors | Play to Build Resilience",
      "타오위안 이웃 방재 | 함께 키우는 방재력",
      "桃園みず隣距離｜遊んで育む防災力",
    ],
    pageTitle: [
      "桃水鄰距離 ｜一起玩出防災力 · 桃園 41 處水患自主防災社區",
      "Taoyuan Flood Neighbors | Play to Build Resilience · 41 Communities",
      "타오위안 이웃 방재 | 함께 키우는 방재력 · 41개 수해 자율방재 마을",
      "桃園みず隣距離｜遊んで育む防災力・41の水害自主防災地区",
    ],
    intro: [
      "「桃水鄰距離」，讓我們一起玩出防災力！桃園水患自主防災社區串聯居民、青年、新住民與智慧科技，將守護家園化為日常。透過真實故事、紀實照片與趣味小遊戲，拉近鄰里彼此照應的情感，邀你輕鬆成為科技城市神隊友！",
      "Play to build resilience with Taoyuan Flood Neighbors! Across Taoyuan, flood-resilient communities connect residents, youth, new residents, and smart technology to make protecting home part of everyday life. Through real stories, documentary photos, and interactive games, grow closer to your neighbors and become a smart-city teammate!",
      "‘타오위안 이웃 방재’와 함께 즐겁게 방재력을 키워 보세요! 타오위안 수해 자율방재 마을은 주민, 청년, 새 이주민과 스마트 기술을 이어 집을 지키는 일을 일상으로 만들고 있습니다. 실제 이야기와 현장 사진, 재미있는 미니게임으로 이웃과 가까워지며 스마트 도시의 든든한 동료가 되어 보세요!",
      "「桃園みず隣距離」で、遊びながら防災力を育みましょう！桃園の水害自主防災地区は、住民・若者・新住民とスマートテクノロジーをつなぎ、ふるさとを守る取り組みを日常にしています。実話ストーリーや記録写真、楽しいミニゲームを通じてご近所同士のつながりを深め、スマートシティの心強い仲間になりませんか！",
    ],
    mapTitle: [
      "桃園自主防災島",
      "Taoyuan Flood-Resilient Island",
      "타오위안 자율방재섬",
      "桃園自主防災島",
    ],
  },

  videoPlaylist: {
    id: "PLPitpcsuIAqU",
    url: "https://www.youtube.com/playlist?list=PLPitpcsuIAqU",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PLPitpcsuIAqU&loop=1&mute=1&rel=0",
    kicker: [
      "歷年成果影音精選",
      "Community Video Archive",
      "역대 성과 영상 모음",
      "歴代成果ムービー",
    ],
    title: [
      "桃園市水患自主防災社區歷年成果",
      "Taoyuan Flood-Resilient Communities in Action",
      "타오위안 수해 자율방재 마을 역대 성과 영상",
      "桃園市水害自主防災地区・歴代成果動画",
    ],
    note: [
      "台整防救災公益資訊平台收錄 75 支在地紀實與演練影片，可直接在頁內播放或前往 YouTube 瀏覽完整清單。",
      "75 documentary and flood-drill videos from Taoyuan communities. Play right here or open the full playlist on YouTube.",
      "타오위안 방재 마을의 현장 기록과 훈련 영상 75편을 담았습니다. 이 화면에서 바로 보거나 YouTube에서 전체 재생목록을 열어 보세요.",
      "桃園の防災地区による記録・訓練動画75本を収録。このまま再生することも、YouTubeで全リストを開くこともできます。",
    ],
    openPlaylist: [
      "開啟 YouTube 播放清單",
      "Open YouTube playlist",
      "YouTube 재생목록 열기",
      "YouTube再生リストを開く",
    ],
  },

  aboutUs: {
    heading: ["關於我們", "About Us", "소개", "私たちについて"],
    lead: [
      "本站由桃園市政府水務局與專業防災團隊共同推動建置，串聯全市 41 處水患自主防災社區，讓防災知識與鄰里故事更貼近日常生活。",
      "Developed with the Department of Water Resources, Taoyuan City Government and disaster-prevention specialists to connect all 41 flood-resilient communities with residents, families, and schools.",
      "본 사이트는 타오위안시 정부 수무국과 전문 방재 협력 기관이 함께 구축하여 시내 41개 수해 자율방재 마을의 이야기와 방재 지식을 시민 일상과 연결합니다.",
      "本サイトは桃園市政府水務局と防災専門チームの協働により構築され、市内41か所の水害自主防災地区の物語と防災の知恵を暮らしにつなげます。",
    ],
    orgs: [
      {
        id: "wrb",
        logo: "taoyuan-water-resources-logo.png",
        role: ["指導／主辦單位", "Organizer & Sponsor", "주관·지도 기관", "主催・指導機関"],
        name: [
          "桃園市政府水務局",
          "Department of Water Resources, Taoyuan City Government",
          "타오위안시 정부 수무국",
          "桃園市政府水務局",
        ],
        desc: [
          "推動桃園市河川治理、智慧水情監測、排水防洪與水患自主防災社區培力，攜手市民打造韌性水岸城市。",
          "Leads Taoyuan's river management, smart water monitoring, flood mitigation, and community flood-resilience programs across all districts.",
          "타오위안시 하천 정비, 스마트 수위 관측, 침수 예방 및 수해 자율방재 마을 육성을 추진하며 안전한 수변 도시를 만들어 갑니다.",
          "桃園市の河川整備、スマート水況監視、治水対策および水害自主防災地区の育成を推進し、災害に強い水辺のまちづくりを進めています。",
        ],
        url: "https://wrb.tycg.gov.tw/",
        linkLabel: [
          "前往桃園市政府水務局官網",
          "Visit Taoyuan Water Resources Website",
          "타오위안시 수무국 공식 홈페이지",
          "桃園市政府水務局 公式サイトへ",
        ],
      },
      {
        id: "exec",
        logo: "",
        role: ["執行／協力單位", "Implementation Partner", "수행·협력 기관", "実施・協力機関"],
        name: [
          "台灣整合防災工程技術顧問有限公司",
          "Taiwan Integrated Disaster Prevention Engineering Consulting Co., Ltd.",
          "타이완 통합방재 엔지니어링 컨설팅 주식회사",
          "台湾統合防災工程技術顧問有限公司",
        ],
        desc: [
          "長期深耕社區訪談、防汛演練輔導、智慧防災系統整合與防災教育推廣，協助桃園各社區累積在地韌性與數位紀實。",
          "Partners with Taoyuan neighborhoods on community interviews, flood drills, smart flood-monitoring integration, and public disaster-preparedness education.",
          "마을 인터뷰, 수해 대비 훈련 지원, 스마트 방재 시스템 연계 및 방재 교육 확산에 힘쓰며 타오위안 지역사회의 대응 역량을 함께 키우고 있습니다.",
          "地域への聞き取り、水防訓練の伴走支援、スマート防災システム連携や防災教育の普及を通じて、桃園各地の防災力向上を支えています。",
        ],
        url: "https://www.facebook.com/p/%E5%8F%B0%E7%81%A3%E6%95%B4%E5%90%88%E9%98%B2%E7%81%BD%E5%B7%A5%E7%A8%8B%E6%8A%80%E8%A1%93%E9%A1%A7%E5%95%8F%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-100067187506870/",
        linkLabel: [
          "前往台灣整合防災 Facebook 專頁",
          "Visit Implementation Partner on Facebook",
          "협력 기관 Facebook 페이지 바로가기",
          "協力機関のFacebookページへ",
        ],
      },
    ],
    compliance: [
      "網站資訊與更新說明：本網站內容整理自桃園市水患自主防災社區訪談、歷年演練紀錄及公開水情資料，並持續配合各社區成果更新。歡迎桃園各級學校師生、親子家庭與社區單位推廣運用，如需洽詢或提供資料更新建議，請透過桃園市政府水務局官方管道聯繫。",
      "Site Info & Updates: Content is compiled from Taoyuan flood-resilient community interviews, drill records, and public water-resources data, updated continuously as neighborhoods add new stories. Schools, families, and community groups are welcome to use this resource; for inquiries or updates, please contact the Department of Water Resources, Taoyuan City Government.",
      "사이트 안내 및 업데이트: 본 사이트는 타오위안 수해 자율방재 마을 인터뷰, 훈련 기록 및 공개 수자원 자료를 바탕으로 정리되며 각 마을 성과에 따라 지속적으로 업데이트됩니다. 학교·가족·지역 단체의 교육 및 홍보 활용을 환영하며, 문의나 수정 제안은 타오위안시 정부 수무국 공식 채널로 연락해 주세요.",
      "サイト情報・更新について：本サイトは桃園市水害自主防災地区への聞き取り、訓練記録および公開水況資料をもとに整理しており、各地区の取り組みに合わせて随時更新しています。学校・ご家庭・地域団体での活用を歓迎します。お問い合わせは桃園市政府水務局の公式窓口までご連絡ください。",
    ],
  },

  wrbSystem: {
    baseUrl: "https://www.wrbtycg.tw/tysafe/WebPage/AC_GROUP/COMMUNITY_PAGE/",
    defaultView: "社區專頁",
    categories: {
      ALARM: ["警戒看板", "Alert Board", "경계 현황판", "警戒ボード"],
      WATERLEVEL: ["水位站", "Water Level", "수위 관측", "水位計"],
      RAIN: ["雨量站", "Rainfall", "강우량 관측", "雨量計"],
      WATERFLOOD: ["路面淹水站", "Road Flooding", "도로 침수 감시", "路面冠水計"],
      CON_CON1: ["整備情形", "Preparedness Status", "정비 현황", "整備状況"],
    },
    defaultCategoryByTheme: {
      alerts: "ALARM",
      drainage: "WATERFLOOD",
      patrol: "WATERLEVEL",
      drills: "CON_CON1",
      care: "CON_CON1",
      ecology: "RAIN",
      profile: "CON_CON1",
    },
    // Verified WRB GROUP_SN keyed by CSV # (communityRows id 1..41).
    // Nullable slots (#4, #5, #12, #30, #32, #36) gracefully fall back to the WRB Community Page portal
    // and can be filled in with 1 line as soon as WRB publishes their GROUP_SN.
    groupSnByCsv: {
      1: 285,  // 桃園區大林里
      2: 227,  // 桃園市春日愛鄉展望協會
      3: 542,  // 桃園區龍岡里
      4: null, // 桃園市平鎮區水頭伯公福德祠發展協會
      5: null, // 平鎮區義民里
      6: 151,  // 桃園市中壢區石頭社區發展協會
      7: 512,  // 桃園市中壢區興平里福德關懷促進協會
      8: 418,  // 桃園市蘆竹區南興社區發展協會
      9: 555,  // 蘆竹區南榮里
      10: 526, // 楊梅區永平里
      11: 220, // 桃園區汴洲里
      12: null, // 桃園市關刀埤社區營造協會
      13: 101, // 桃園市永福愛鄉土成長發展協會
      14: 510, // 中壢區仁美里
      15: 540, // 中壢區永福里
      16: 541, // 桃園區中成里
      17: 539, // 八德區瑞德里
      18: 43,  // 八德區瑞豐里
      19: 511, // 八德區瑞發里
      20: 536, // 八德區瑞泰里
      21: 521, // 八德區大安里
      22: 520, // 八德區白鷺里
      23: 543, // 八德區興仁里
      24: 554, // 八德區大發里
      25: 208, // 平鎮區東安里
      26: 108, // 中壢區幸福里
      27: 157, // 中壢區健行里
      28: 126, // 中壢區普忠里
      29: 501, // 中壢區仁德里
      30: null, // 大園區埔心里
      31: 528, // 龍潭區中正里
      32: null, // 龜山區樂善里
      33: 204, // 桃園市平鎮區東社社區發展協會
      34: 206, // 平鎮區建安里
      35: 382, // 桃園市上華自主防災協會
      36: null, // 龍潭區九龍里
      37: 463, // 觀音區樹林里
      38: 545, // 觀音區廣興里
      39: 66,  // 大園區溪海里
      40: 500, // 桃園市大園區內海社區發展協會
      41: 436, // 蘆竹區長興里
    },
    buttonLabel: [
      "水情整備",
      "Water Preparedness",
      "수해 대비 현황",
      "水情整備",
    ],
    ariaLabel: [
      (name, hasDirect) => hasDirect ? `開啟 ${name} 的桃園水情整備專頁（另開新視窗）` : `開啟桃園水情整備社區專頁查詢 ${name}（另開新視窗）`,
      (name, hasDirect) => hasDirect ? `Open Water Preparedness portal for ${name} (new tab)` : `Open Taoyuan Water Preparedness directory for ${name} (new tab)`,
      (name, hasDirect) => hasDirect ? `${name} 수해 대비 현황 페이지 열기 (새 창)` : `${name} 관련 타오위안 수해 대비 현황 포털 열기 (새 창)`,
      (name, hasDirect) => hasDirect ? `${name}の水情整備ページを開く（新しいタブ）` : `${name}の桃園水情整備ポータルを開く（新しいタブ）`,
    ],
  },
};

// Convenience lookup by storyId (built dynamically once communityForStory / storyByCommunity exist).
SITE_CONFIG.wrbSystem.groupSnByCommunity = {};
if (typeof storyByCommunity !== "undefined" && storyByCommunity) {
  for (const [csvKey, storyId] of Object.entries(storyByCommunity)) {
    SITE_CONFIG.wrbSystem.groupSnByCommunity[storyId] = SITE_CONFIG.wrbSystem.groupSnByCsv[Number(csvKey)] ?? null;
  }
}

function communityWaterStatusLink(storyId, langIndex) {
  const idx = typeof langIndex === "number"
    ? langIndex
    : (typeof t !== "undefined" && t && typeof t.index === "number" ? t.index : 0);
  const wrb = SITE_CONFIG.wrbSystem;
  const numId = Number(storyId);
  const row = typeof communityForStory !== "undefined" && communityForStory ? communityForStory.get(numId) : null;
  const point = typeof points !== "undefined" && Array.isArray(points) ? points.find(p => p.id === numId) : null;
  const csvId = row ? row.id : (numId === 13 ? 41 : null);
  const groupSn = csvId !== null
    ? (wrb.groupSnByCsv[csvId] ?? null)
    : (wrb.groupSnByCommunity[numId] ?? null);
  const category = (point && wrb.defaultCategoryByTheme[point.theme]) || "CON_CON1";
  const categoryLabel = (wrb.categories[category] && wrb.categories[category][idx]) || wrb.categories.CON_CON1[idx];
  const params = new URLSearchParams();
  params.set("v", wrb.defaultView);
  if (groupSn !== null && groupSn !== undefined) {
    params.set("GROUP_SN", String(groupSn));
  }
  const url = `${wrb.baseUrl}?${params.toString()}`;
  const label = wrb.buttonLabel[idx] || wrb.buttonLabel[0];
  let communityName = row ? row.name : "";
  if (typeof stories !== "undefined" && stories[numId]?.[idx]?.[0]) {
    communityName = stories[numId][idx][0];
  }
  const ariaFn = wrb.ariaLabel[idx] || wrb.ariaLabel[0];
  return {
    url,
    label,
    ariaLabel: ariaFn(communityName || label, groupSn !== null),
    category,
    categoryLabel,
    groupSn,
    isDirect: groupSn !== null,
  };
}

if (typeof window !== "undefined") {
  window.SITE_CONFIG = SITE_CONFIG;
  window.communityWaterStatusLink = communityWaterStatusLink;
}
