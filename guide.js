"use strict";

// Home-page guide, accessibility statement and the Changxing demo-page sections.
// Index order everywhere: 0 中文, 1 English, 2 한국어, 3 日本語.
const guideById = id => document.getElementById(id);
const guideLangIndex = () => (typeof t !== "undefined" && t && typeof t.index === "number" ? t.index : 0);

const guideCopy = [
  {
    title: "這個網站可以做什麼？",
    purposeTitle: "建置目的",
    purpose: "呈現桃園市水患自主防災社區的故事與成果，讓民眾與防汛志工看到社區如何把防災變成日常。",
    featuresTitle: "主要功能",
    features: [
      ["社區地圖與名錄", "依行政區、流域或防災主題找社區。41 處社區都有頁面、都標示在地圖上，其中 36 處有故事。"],
      ["防災故事", "閱讀居民的防災經驗。長興里有基本資料、故事、照片與特色成果。"],
      ["互動遊戲", "長興里「守住十一座水門」與「防災闖關」，可選防汛隊員或一般市民，不需登入。"],
      ["閱讀輔助", "高齡友善版、深色模式、高對比，以及中、英、韓、日四種語言。"],
    ],
    stepsTitle: "怎麼使用",
    steps: ["想看水情通報，按「監測通報」；想找自己的社區，按「找我的社區」。", "點地圖上的點或清單裡的故事卡，進入故事頁。", "讀完按「回社區列表」，或點最上方的「首頁」回到起點。", "字太小或看不清楚，用右上角的「高齡友善版」「深色模式」「高對比」。"],
    directory: "查看 41 處社區名錄",
  },
  {
    title: "What can you do on this site?",
    purposeTitle: "Purpose",
    purpose: "To share the stories and results of Taoyuan's flood-resilient communities, so residents and flood volunteers can see how communities make preparedness part of everyday life.",
    featuresTitle: "Main features",
    features: [
      ["Map and directory", "Find communities by district, river basin or theme. All 41 communities have a page and a place on the map; 36 have a story."],
      ["Community stories", "Read residents' experiences. Changxing has a profile, story, photos and highlights."],
      ["Interactive games", "Play the Changxing floodgate game and flood challenge as a flood crew member or resident. No login needed."],
      ["Reading aids", "Easy reading, dark mode, high contrast, and four languages: Chinese, English, Korean and Japanese."],
    ],
    stepsTitle: "How to use it",
    steps: ["For monitoring and reporting, press “Monitoring and reporting”. To find your community, press “Find my community”.", "Select a point on the map or a story card to open the story page.", "When you finish, press “Back to community list”, or use “Home” at the top.", "If text is small or hard to see, use Easy reading, Dark mode or High contrast at the top right."],
    directory: "View the 41-community directory",
  },
  {
    title: "이 사이트에서 할 수 있는 일",
    purposeTitle: "목적",
    purpose: "타오위안시 수해 자율방재 마을의 이야기와 성과를 소개해, 주민과 방재 자원봉사자가 마을이 방재를 일상으로 만드는 모습을 볼 수 있게 합니다.",
    featuresTitle: "주요 기능",
    features: [
      ["지도와 목록", "행정구, 유역, 주제로 마을을 찾습니다. 41개 마을 모두 페이지가 있고 지도에 표시되며 36곳에 이야기가 있습니다."],
      ["마을 이야기", "주민들의 방재 경험을 읽습니다. 창싱리에는 기본 정보, 이야기, 사진, 성과가 있습니다."],
      ["인터랙티브 게임", "방재 대원 또는 일반 시민을 골라 창싱리 수문 게임과 방재 도전을 즐깁니다. 로그인이 필요 없습니다."],
      ["읽기 도우미", "큰 글씨 보기, 다크 모드, 고대비, 중국어·영어·한국어·일본어 4개 언어를 지원합니다."],
    ],
    stepsTitle: "이용 방법",
    steps: ["수위 관측·신고는 ‘관측 및 신고’, 우리 마을은 ‘우리 지역 찾기’를 누르세요.", "지도의 점이나 이야기 카드를 눌러 이야기 페이지로 들어갑니다.", "다 읽으면 ‘마을 목록으로’를 누르거나 맨 위의 ‘홈’을 누르세요.", "글자가 작거나 잘 안 보이면 오른쪽 위의 큰 글씨·다크 모드·고대비를 사용하세요."],
    directory: "41개 마을 목록 보기",
  },
  {
    title: "このサイトでできること",
    purposeTitle: "目的",
    purpose: "桃園市の水害自主防災地区の物語と成果を紹介し、住民や防災ボランティアが地域の日常の備えを知れるようにします。",
    featuresTitle: "主な機能",
    features: [
      ["地図と一覧", "行政区、流域、テーマで地区を探せます。41地区すべてにページがあり地図に表示され、36地区に物語があります。"],
      ["地域の物語", "住民の防災の経験を読めます。長興里は基本情報、物語、写真、成果をそろえた見本ページです。"],
      ["インタラクティブゲーム", "防災隊員または一般市民を選び、長興里の水門ゲームと防災チャレンジで遊べます。ログイン不要です。"],
      ["読みやすさの支援", "やさしい表示、ダークモード、ハイコントラスト、中国語・英語・韓国語・日本語の4言語に対応しています。"],
    ],
    stepsTitle: "使い方",
    steps: ["水位の監視と通報は「監視・通報」、自分の地区は「地域を探す」を押します。", "地図の点か物語カードを選ぶと物語ページが開きます。", "読み終えたら「地区一覧に戻る」か、最上部の「ホーム」を押します。", "文字が小さい、見えにくいときは、右上のやさしい表示・ダークモード・ハイコントラストを使います。"],
    directory: "41地区の一覧を見る",
  },
];

const a11yCopy = [
  {
    title: "無障礙說明",
    done: "已提供",
    doneItems: [
      "無障礙模式：一鍵開啟放大字體與高對比，給低視能與一般視覺障礙使用者。",
      "視覺：故事頁有「朗讀故事」，用裝置內建語音朗讀標題、導言與全文；資訊不只靠顏色表示，點位有編號、篩選有文字、遊戲答案以 ✓／✗ 加文字說明。",
      "聽覺：本站沒有任何需要聽聲音才能得到的資訊，遊戲沒有音效；所有回饋都是畫面文字，全站不需聽覺即可使用。",
      "高齡友善版：放大字體、加大按鈕，故事先看摘要，需要時再展開全文。",
      "深色模式與高對比模式：可分別或同時開啟，設定會記住。",
      "鍵盤操作：可用 Tab、Enter 操作主要功能，頁首有「跳至主要內容」，焦點有清楚外框。",
      "螢幕閱讀器：頁面使用標題、地標與狀態提示；照片附替代文字，地圖裝飾圖不朗讀，同樣資訊可由清單與名錄取得。",
      "減少動態：系統設定「減少動畫」時，網站不播放動態效果。",
      "響應式版面：桌上型電腦、平板與手機皆可使用。",
      "多語言：中、英、韓、日。",
    ],
    todo: "目前限制",
    todoItems: [
      "本站沒有影片或語音內容。日後若加入，必須附字幕與逐字稿。",
      "尚未提供手語影片，也未提供真人錄音導讀（朗讀使用裝置內建語音，品質依裝置而定）。",
      "「守住十一座水門」是即時遊戲，水門按鈕有名稱與水位朗讀標籤，可用鍵盤操作；開啟「無障礙模式」會自動放慢 2.5 倍，也可在遊戲視窗手動勾選「放慢遊戲速度」。尚未用真實螢幕閱讀器完整走過整局。",
      "網站尚未經正式無障礙標章檢測，也尚未請視障、聽障使用者實際試用。",
    ],
  },
  {
    title: "Accessibility statement",
    done: "Available now",
    doneItems: [
      "Accessibility mode: one switch turns on larger text and high contrast, for low-vision and other visually impaired users.",
      "Vision: story pages have “Read story aloud”, which uses the device's built-in voice for the title, summary and full text. Information never relies on color alone: map points are numbered, filters have text, and quiz answers use ✓/✗ plus text.",
      "Hearing: nothing on this site requires sound. The games have no sound effects and all feedback is on-screen text, so the whole site is usable without hearing.",
      "Easy reading: larger text and buttons, with a short summary first and the full story on request.",
      "Dark mode and high contrast: use either or both; your choice is remembered.",
      "Keyboard use: main functions work with Tab and Enter; a “Skip to main content” link and clear focus outlines are provided.",
      "Screen readers: headings, landmarks and status messages are used; photos have alternative text, the decorative map is not read aloud, and the same information is in the list and directory.",
      "Reduced motion: no animation plays when the system asks for reduced motion.",
      "Responsive layout for desktop, tablet and phone.",
      "Four languages: Chinese, English, Korean and Japanese.",
    ],
    todo: "Current limits",
    todoItems: [
      "The site has no video or audio. If added later, captions and transcripts are required.",
      "Sign-language video and recorded human narration are not provided yet (read-aloud uses the device's built-in voice, so quality depends on the device).",
      "The floodgate game runs in real time. Gate buttons have names and water-level labels and work by keyboard; Accessibility mode slows it 2.5 times automatically, or tick “Slow the game down” in the game window. It has not yet been played end to end with a real screen reader.",
      "The site has not been through a formal accessibility certification or tested by blind or deaf users.",
    ],
  },
  {
    title: "접근성 안내",
    done: "현재 제공",
    doneItems: [
      "접근성 모드: 한 번에 큰 글씨와 고대비를 켜서 저시력 및 시각장애 이용자를 돕습니다.",
      "시각: 이야기 페이지의 ‘이야기 듣기’는 기기 내장 음성으로 제목, 요약, 전문을 읽어 줍니다. 정보는 색에만 의존하지 않습니다. 지도 점에는 번호가 있고 필터에는 글자가 있으며 퀴즈 답은 ✓/✗와 글로 안내합니다.",
      "청각: 이 사이트에는 소리를 들어야만 얻을 수 있는 정보가 없습니다. 게임에 효과음이 없고 모든 피드백이 화면 글자라서 청각 없이도 이용할 수 있습니다.",
      "큰 글씨 보기: 글자와 버튼을 키우고, 이야기는 요약을 먼저 보여 준 뒤 필요할 때 전문을 펼칩니다.",
      "다크 모드와 고대비: 각각 또는 함께 사용할 수 있고 설정이 기억됩니다.",
      "키보드 사용: Tab과 Enter로 주요 기능을 쓸 수 있으며 ‘본문으로 건너뛰기’와 뚜렷한 포커스 표시가 있습니다.",
      "스크린 리더: 제목, 랜드마크, 상태 안내를 사용하고 사진에는 대체 텍스트가 있습니다. 장식용 지도는 읽지 않으며 같은 정보를 목록에서 얻을 수 있습니다.",
      "동작 줄이기: 시스템에서 동작 줄이기를 설정하면 애니메이션이 재생되지 않습니다.",
      "PC, 태블릿, 휴대전화에 맞춘 반응형 화면.",
      "중국어·영어·한국어·일본어 4개 언어.",
    ],
    todo: "현재 한계",
    todoItems: [
      "이 사이트에는 영상이나 음성이 없습니다. 추가할 경우 자막과 대본이 필요합니다.",
      "수어 영상과 사람이 녹음한 음성 안내는 아직 제공하지 않습니다(읽어 주기는 기기 내장 음성을 사용하므로 품질은 기기에 따라 다릅니다).",
      "수문 게임은 실시간 게임입니다. 수문 버튼에는 이름과 수위 라벨이 있어 키보드로 조작할 수 있고, 접근성 모드를 켜면 자동으로 2.5배 느려지며 게임 창에서 ‘게임 속도 늦추기’를 직접 선택할 수도 있습니다. 실제 스크린 리더로 한 판을 끝까지 해 보지는 못했습니다.",
      "정식 접근성 인증을 받지 않았고, 시각·청각 장애 이용자의 사용 시험도 아직 하지 않았습니다.",
    ],
  },
  {
    title: "アクセシビリティについて",
    done: "現在提供しているもの",
    doneItems: [
      "アクセシビリティモード：ワンタッチで大きな文字とハイコントラストをオンにし、弱視や視覚に障害のある方を支援します。",
      "視覚：物語ページの「物語を読み上げる」は、端末内蔵の音声で題名、要約、全文を読み上げます。情報は色だけに頼らず、地図の点には番号があり、絞り込みには文字があり、クイズの答えは ✓/✗ と文章で示します。",
      "聴覚：このサイトには音を聞かないと得られない情報がありません。ゲームに効果音はなく、フィードバックはすべて画面上の文字なので、聴覚がなくても使えます。",
      "やさしい表示：文字とボタンを大きくし、物語は要約を先に表示して、必要なときに全文を開きます。",
      "ダークモードとハイコントラスト：どちらか、または両方を使え、設定は記憶されます。",
      "キーボード操作：主な機能はTabとEnterで使え、「メインコンテンツへ移動」と見やすいフォーカス枠があります。",
      "スクリーンリーダー：見出し、ランドマーク、状態通知を使い、写真には代替テキストがあります。装飾の地図は読み上げず、同じ情報は一覧で得られます。",
      "動きの軽減：システムで動きの軽減が設定されている場合、アニメーションを再生しません。",
      "パソコン、タブレット、スマートフォンに対応するレスポンシブ表示。",
      "中国語・英語・韓国語・日本語の4言語。",
    ],
    todo: "現在の制限",
    todoItems: [
      "このサイトには動画や音声がありません。今後追加する場合は字幕と文字起こしが必要です。",
      "手話動画と人による録音の音声ガイドはまだありません（読み上げは端末内蔵の音声を使うため、品質は端末によります）。",
      "水門ゲームはリアルタイムのゲームです。水門ボタンには名前と水位のラベルがありキーボードで操作でき、アクセシビリティモードをオンにすると自動で2.5倍ゆっくりになり、ゲーム画面で「ゲームの速度を落とす」を選ぶこともできます。実際のスクリーンリーダーで最後まで遊ぶ試験はまだしていません。",
      "正式なアクセシビリティ認証は受けておらず、視覚・聴覚に障害のある方による試用も行っていません。",
    ],
  },
];

const changxingCopy = [
  {
    profile: "社區基本資料",
    rows: [
      ["行政區", "桃園市蘆竹區"],
      ["里長", "呂理粲"],
      ["防災社區成立", "2018 年（民國 107 年）"],
      ["社區型態", "農業與工業區型"],
      ["流域與水系", "南崁溪流域（徐厝排水、大坑溪、南崁溪中下游）"],
      ["水門", "11 座"],
      ["防汛隊員", "32 人（民國 108 年度統計）"],
    ],
    pending: ["人口、面積、志工總人數", "資料待補"],
    people: "社區人物",
    persons: [
      ["呂理粲", "里長", "從一個人奔走，到帶領志工分工守水門。"],
      ["王炎宗", "志工，77 歲", "騎電動腳踏車巡水門，順手清掉垃圾與樹枝。「沒有什麼福利，就是做習慣了。」"],
      ["黃鳳枝", "行政書記", "把受災經驗變成提醒居民的力量。"],
    ],
    results: "特色成果",
    resultItems: [
      "十一座水門自主巡查管理，與水利會密切配合。",
      "引入國軍能量，志工積極參加防災士培訓。",
      "丹娜絲颱風事件動員 30 人。",
      "成立新住民班，鼓勵移工與新住民參與，是全國首創之一。",
      "在地企業支援機具與物資，例如義美食品。",
      "歷年評鑑：111、112 年甲等，113、114 年特優（水務局歷年得獎紀錄）；114 年本府自評第 3 名。",
    ],
    source: "資料來源：113 年成果報告書、114 年期末簡報、115 水患自主防災（正文）、水務局歷年得獎紀錄。里長與人物資料待社區確認。",
    full: "完整故事",
  },
  {
    profile: "Community profile",
    rows: [
      ["District", "Luzhu District, Taoyuan City"],
      ["Village chief", "Lu Lican"],
      ["Disaster-prevention community founded", "2018 (ROC year 107)"],
      ["Community type", "Mixed agricultural and industrial"],
      ["Basin and waterways", "Nankan River basin (Xucuo drain, Dakeng Creek, middle-lower Nankan River)"],
      ["Floodgates", "11"],
      ["Flood crew members", "32 (2019 figure)"],
    ],
    pending: ["Population, area, total volunteers", "To be added"],
    people: "People of Changxing",
    persons: [
      ["Lu Lican", "Village chief", "Went from running around alone to leading volunteers who share the gate duties."],
      ["Wang Yanzong", "Volunteer, age 77", "Checks the gates on an electric bicycle and clears trash and branches on the way. “There are no perks. I'm just used to it.”"],
      ["Huang Fengzhi", "Administrative clerk", "Turned her own flood experience into a way to warn residents."],
    ],
    results: "Highlights",
    resultItems: [
      "Volunteers patrol and operate eleven floodgates, working closely with the irrigation association.",
      "Military support, and volunteers taking disaster-prevention officer training.",
      "30 people mobilized during Typhoon Danas.",
      "A new-resident team encourages migrant workers and new residents to join, described as one of the first in Taiwan.",
      "Local companies support with equipment and supplies, for example I-Mei Foods.",
      "Assessments: Grade A in 2022 and 2023, Excellent in 2024 and 2025 (Water Resources Department award records); third in the city's 2025 self-assessment.",
    ],
    source: "Sources: 2024 results report, 2025 final briefing, 2026 community book draft, Water Resources Department award records. Names and roles await community confirmation.",
    full: "Full story",
  },
  {
    profile: "마을 기본 정보",
    rows: [
      ["행정구", "타오위안시 루주구"],
      ["이장", "뤼리찬"],
      ["자율방재 마을 설립", "2018년(민국 107년)"],
      ["마을 유형", "농업·공업 혼합형"],
      ["유역·수계", "난칸강 유역(쉬추 배수로, 다컹시, 난칸강 중하류)"],
      ["수문", "11곳"],
      ["방재 대원", "32명(2019년 집계)"],
    ],
    pending: ["인구, 면적, 전체 자원봉사자 수", "추후 보완"],
    people: "마을 사람들",
    persons: [
      ["뤼리찬", "이장", "혼자 뛰어다니던 일에서 자원봉사자와 나눠 수문을 지키는 체계로 이끌었습니다."],
      ["왕옌쭝", "자원봉사자, 77세", "전기 자전거로 수문을 순찰하며 쓰레기와 나뭇가지를 치웁니다. “특별한 혜택은 없어요. 습관이 됐죠.”"],
      ["황펑즈", "행정서기", "자신의 침수 경험을 주민에게 알리는 힘으로 바꿨습니다."],
    ],
    results: "주요 성과",
    resultItems: [
      "수문 11곳을 자원봉사자가 직접 순찰·관리하며 수리회와 긴밀히 협력합니다.",
      "군의 지원과 자원봉사자의 방재사 교육 참여.",
      "태풍 다나스 때 30명 동원.",
      "새 이주민반을 만들어 이주노동자와 새 이주민의 참여를 장려했으며 전국 최초 사례 중 하나로 소개됩니다.",
      "지역 기업이 장비와 물자를 지원합니다(예: 이메이식품).",
      "평가: 2022·2023년 갑등, 2024·2025년 특우(수자원국 수상 기록), 2025년 시 자체 평가 3위.",
    ],
    source: "출처: 2024년 성과 보고서, 2025년 최종 발표 자료, 2026년 마을 도서 원고, 수자원국 수상 기록. 이름과 직함은 마을의 확인을 기다리고 있습니다.",
    full: "전체 이야기",
  },
  {
    profile: "地区の基本情報",
    rows: [
      ["行政区", "桃園市蘆竹区"],
      ["里長", "呂理粲"],
      ["自主防災地区の設立", "2018年（民国107年）"],
      ["地区のタイプ", "農業・工業混在型"],
      ["流域・水系", "南崁渓流域（徐厝排水、大坑渓、南崁渓の中下流）"],
      ["水門", "11か所"],
      ["防災隊員", "32人（2019年の集計）"],
    ],
    pending: ["人口、面積、ボランティアの総数", "追記予定"],
    people: "地区の人びと",
    persons: [
      ["呂理粲", "里長", "一人で走り回る状態から、ボランティアと分担して水門を守る体制へ導きました。"],
      ["王炎宗", "ボランティア（77歳）", "電動アシスト自転車で水門を巡回し、ごみや枝を取り除きます。「特典はないよ。習慣になっただけ」"],
      ["黄鳳枝", "書記", "自らの浸水経験を、住民に注意を促す力に変えました。"],
    ],
    results: "主な成果",
    resultItems: [
      "水門11か所をボランティアが巡回・管理し、水利会と緊密に連携しています。",
      "軍の協力と、ボランティアの防災士研修への参加。",
      "台風ダナス時に30人を動員。",
      "新住民班を設けて外国人労働者や新住民の参加を促し、全国初の取り組みの一つとされています。",
      "地元企業が機材と物資を支援（例：義美食品）。",
      "評価：2022・2023年は甲等、2024・2025年は特優（水務局の受賞記録）、2025年の市の自己評価は第3位。",
    ],
    source: "出典：2024年成果報告書、2025年最終報告資料、2026年地域冊子の原稿、水務局の受賞記録。氏名と役職は地域の確認待ちです。",
    full: "物語の全文",
  },
];

const changxingFullStory = [
  [
    "每逢豪雨特報發布，呂理粲里長的手機總會開始響個不停。有人回報西溪路五三九巷的水位，有人巡查長興路四段六〇巷，也有人已經先抵達活動中心旁的水門，準備依照水情開關閘門。這些人不是公務人員，而是長興里自主防災社區的志工。呂理粲說，以前只有自己一個人跑，現在有人分工合作，終於不用再擔心「跑到這裡，那邊已經淹了」。",
    "呂理粲剛擔任里長時，最困擾的就是淹水。過去每逢強降雨，西溪路五三九巷與長興路四段六〇巷積水動輒三、四十公分，甚至灌進住家。長興里的防災課題，還有遍布全里的十一座水門。平時水門配合農田排水，豪雨時則必須依水位即時開關。過去幾乎全由呂理粲一人處理：「十一個水門，我自己一個人控制不了。」民國一〇七年成立自主防災社區後，他帶著志工逐一走過十一座水門，了解控制區域、容易堵塞的位置，以及什麼時候該開、該關，防災才真正從一個人的工作變成團隊分工。",
    "七十七歲的王炎宗就是其中一員。女兒擔心他騎機車危險，買了一台電動腳踏車給他，也成了他的巡查工具。只要豪雨將至，他就先去看水門，順手清掉垃圾與樹枝。有人問他做志工有什麼福利，他笑著說：「沒有什麼福利，就是做習慣了。」",
    "長興里的自主防災成員，許多原本就是環保志工。行政書記黃鳳枝說，大家平時就習慣清掃社區、疏通排水，不是等發布颱風警報才開始做。一次豪雨，厚生社區地下二樓與一樓嚴重進水，黃鳳枝冒雨拿著鍋蓋和鏟子敲打鐵門，大喊住戶趕快移車。也因為真正淹過水，不少居民主動加入。這張防災網後來逐漸擴大：義美食品等企業提供物資，有企業員工協助整理河岸，砂石場能支援大型機具，新住民也從整理住家附近的排水環境開始，逐步加入社區防災。",
    "如今，長興里最大的課題反而是傳承。七十歲以上的志工仍站在第一線，王炎宗已開始問兒子、媳婦：「等我做不動，你們要不要出來幫社區服務？」從第二代居民、新住民到企業員工，長興里正在尋找下一批願意把這份工作接下去的人。",
    "水門是看得見的防洪設施，真正讓它發揮作用的，卻是平時願意多看一眼水位、順手清掉垃圾，豪雨前再多巡一次的人。因為防災不是水淹進家門後才開始。每一次巡水門、清水溝時，就已經替下一場豪雨，多守住一道防線。",
  ],
  [
    "Whenever a heavy rain advisory is issued, Village Chief Lu Lican's phone starts ringing nonstop. Some call in water levels on Lane 539, Xixi Road; others patrol Lane 60, Section 4, Changxing Road; still others have already reached the floodgate beside the activity center, ready to open or close it as conditions change. They are not government officials—they are volunteers of Changxing's community flood-preparedness team. Lu says he used to run around alone, but now that teammates share the work, he no longer fears that “by the time I run over here, the other side has already flooded.”",
    "When Lu Lican first became village chief, flooding was his biggest headache. In past downpours, water on Lane 539, Xixi Road and Lane 60, Section 4, Changxing Road regularly rose 30 to 40 centimeters deep and even poured into homes. Another major challenge is the eleven floodgates scattered across Changxing. Normally they serve farmland drainage, but in heavy rain they must be opened or closed promptly as water levels shift. Lu used to handle almost all of them himself: “Eleven floodgates—I can't control them all on my own.” After founding the community preparedness team in 2018 (ROC year 107), he walked every volunteer through all eleven gates—explaining each gate's drainage zone, clog-prone spots, and when to open or shut it—turning flood defense from a solo burden into genuine teamwork.",
    "Seventy-seven-year-old Wang Yanzong is one of those volunteers. Worried that riding a scooter was unsafe, his daughter bought him an electric bicycle, which soon became his patrol vehicle. Whenever heavy rain approaches, he heads out early to inspect the gates and clear away trash and branches along the way. Asked what perks come with volunteering, he smiles and says, “There are no perks. I'm just used to it.”",
    "Many members of Changxing's flood team started out as environmental volunteers. Administrative clerk Huang Fengzhi notes that everyone already makes a habit of sweeping the neighborhood and keeping drains clear instead of waiting for a typhoon warning. During one downpour, when water surged into the B2 basement and ground floor of Housheng Community, Huang ran out in the rain banging a pot lid and shovel against metal shutters, shouting for residents to move their cars. Having experienced flooding firsthand, many neighbors stepped up to join. That safety net kept growing: companies like I-Mei Foods donate supplies, corporate staff help tidy riverbanks, local gravel yards lend heavy machinery, and new residents begin by keeping drains around their homes clear before joining broader community preparedness.",
    "Today, Changxing's greatest challenge is passing the torch. Volunteers in their seventies are still on the front line, and Wang Yanzong has begun asking his son and daughter-in-law, “When I can't do this anymore, will you step up to serve the community?” From second-generation residents and new residents to local company employees, Changxing is searching for the next group willing to carry this work forward.",
    "Floodgates are visible pieces of flood infrastructure, yet what truly makes them work are the people willing to check water levels once more, pick up stray debris, and make one extra patrol before heavy rain hits. Preparedness does not begin when water crosses your doorstep—every gate inspection and drain cleaning quietly secures another line of defense before the next storm.",
  ],
  [
    "호우 특보가 내려질 때마다 뤼리찬 이장의 휴대전화는 쉴 새 없이 울리기 시작합니다. 누군가는 시시로 539항의 수위를 보고하고, 누군가는 창싱로 4단 60항을 순찰하며, 또 다른 사람은 이미 활동센터 옆 수문에 도착해 수위에 따라 문을 열고 닫을 준비를 합니다. 이들은 공무원이 아니라 창싱리 자율방재 마을의 자원봉사자들입니다. 뤼리찬 이장은 예전에는 혼자 뛰어다녔지만 이제는 역할을 나누어 일하게 되어 “여기로 뛰어가면 저쪽이 이미 잠겼다”는 걱정을 덜게 되었다고 말합니다.",
    "뤼리찬 이장이 처음 취임했을 때 가장 큰 고민은 침수였습니다. 예전에는 폭우가 쏟아질 때마다 시시로 539항과 창싱로 4단 60항에 물이 30~40cm씩 차오르고 집 안까지 들이닥치곤 했습니다. 창싱리의 또 다른 방재 과제는 마을 곳곳에 흩어진 11곳의 수문입니다. 평소에는 농지 배수를 돕지만 폭우 때는 수위에 맞춰 즉시 열고 닫아야 합니다. 과거에는 거의 혼자 떠맡아야 했습니다. “수문 11곳을 나 혼자서는 감당할 수 없습니다.” 2018년(민국 107년) 자율방재 마을을 세운 뒤, 그는 자원봉사자들과 11개 수문을 하나하나 걸으며 담당 구역과 막히기 쉬운 곳, 언제 열고 닫아야 하는지를 함께 익혔고, 방재는 비로소 한 사람의 일에서 팀의 분업으로 바뀌었습니다.",
    "일흔일곱 살의 왕옌쭝 어르신도 그중 한 명입니다. 오토바이가 위험할까 걱정한 딸이 사 준 전기 자전거가 이제는 그의 순찰 도구가 되었습니다. 폭우가 다가오면 그는 먼저 수문을 살피며 쓰레기와 나뭇가지를 치웁니다. 봉사하면 어떤 혜택이 있느냐는 질문에 그는 웃으며 답합니다. “특별한 혜택은 없어요. 습관이 됐죠.”",
    "창싱리 자율방재 대원 가운데 상당수는 원래 환경 봉사자였습니다. 행정서기 황펑즈는 모두가 태풍 경보가 내려진 뒤에야 움직이는 것이 아니라 평소에도 마을을 청소하고 배수로를 정비하는 데 익숙하다고 말합니다. 어느 폭우 때 허우성 단지 지하 2층과 1층에 물이 거세게 차오르자 황펑즈는 빗속에서 냄비 뚜껑과 삽으로 철문을 두드리며 주민들에게 차를 옮기라고 외쳤습니다. 직접 침수를 겪은 뒤 자발적으로 합류한 주민도 적지 않습니다. 이 방재망은 점차 넓어져 이메이식품 등 기업이 물자를 지원하고 기업 직원들이 하천변 정비를 도우며, 골재 업체는 중장비를 지원하고, 새 이주민도 집 주변 배수 환경을 정리하는 일부터 시작해 마을 방재에 함께하고 있습니다.",
    "오늘날 창싱리의 가장 큰 과제는 오히려 세대 교체입니다. 70세 이상 자원봉사자들이 여전히 최전선에 서 있고, 왕옌쭝 어르신도 아들과 며느리에게 묻기 시작했습니다. “내가 더는 못 하게 되면 너희가 나와서 마을을 도울래?” 2세대 주민, 새 이주민, 기업 직원들 가운데에서 창싱리는 이 일을 이어갈 다음 사람들을 찾고 있습니다.",
    "수문은 눈에 보이는 홍수 방어 시설이지만, 그것을 진짜 작동하게 만드는 것은 평소 수위를 한 번 더 살피고 쓰레기를 치우며 폭우 전에 한 바퀴 더 도는 사람들입니다. 방재는 물이 집 안으로 들어온 뒤에 시작되는 것이 아닙니다. 수문을 순찰하고 배수로를 치우는 매 순간이 다음 폭우를 막아 내는 또 하나의 방어선이 됩니다.",
  ],
  [
    "豪雨注意報が出ると、呂理粲里長の携帯電話はひっきりなしに鳴り始めます。西渓路539巷の水位を報告する人、長興路四段60巷を見回る人、すでに活動センター横の水門に到着して水況に応じて開閉する準備を整えている人もいます。彼らは公務員ではなく、長興里の水害自主防災地区のボランティアです。呂理粲里長は「以前は一人で走り回っていたが、今は役割分担ができるようになり、『こちらに走ったらあちらがもう浸水していた』と心配せずに済むようになった」と語ります。",
    "呂理粲里長が就任した当初、最も頭を悩ませたのが浸水でした。かつては大雨が降るたび、西渓路539巷や長興路四段60巷で30〜40センチも冠水し、住宅に流れ込むことさえありました。長興里のもう一つの課題は、地区内に点在する11か所の水門です。普段は農地の排水に合わせますが、豪雨時は水位を見て即座に開閉しなければなりません。以前はほぼ里長一人で対応していました。「11基の水門を、私一人ではとても管理しきれない」。2018年（民国107年）に自主防災地区を立ち上げた後、ボランティアと一緒に11か所の水門を一つずつ歩き、受け持ち区域や詰まりやすい場所、開閉のタイミングを共有したことで、防災はようやく一人の仕事からチームの分担へと変わりました。",
    "77歳の王炎宗さんもその一人です。バイクは危ないと心配した娘さんが買ってくれた電動アシスト自転車が、今では巡回の相棒になっています。豪雨が近づくとまず水門を見に行き、ついでにごみや枝を取り除きます。ボランティアに何か特典があるのかと尋ねられると、笑顔で答えます。「特典はないよ。習慣になっただけ」。",
    "長興里の自主防災メンバーの多くは、もともと環境ボランティアでした。書記の黄鳳枝さんは、台風警報が出てから動くのではなく、普段から地区の清掃や排水の確保が身についていると話します。ある豪雨の際、厚生地区の地下2階と1階が激しく浸水したとき、黄鳳枝さんは雨の中で鍋のふたとシャベルを手にシャッターを叩き、住民に車を移動するよう叫びました。実際に浸水を経験したことで、自ら加わる住民も増えました。この防災の輪はその後も広がり、義美食品などの企業が物資を提供し、企業社員が河川敷の整備を手伝い、砂利業者が重機を支援し、新住民も自宅周辺の排水整備から少しずつ地域の防災に参加しています。",
    "いま長興里にとって最大の課題は、かえって継承にあります。70歳以上のボランティアが今も最前線に立ち、王炎宗さんも息子や嫁に「自分が動けなくなったら、地域の世話に出てくれないか」と尋ね始めています。二世代目の住民、新住民、企業の社員まで、長興里はこの役目を引き継いでくれる次の担い手を探しています。",
    "水門は目に見える治水施設ですが、それを本当に機能させているのは、普段から水位をもう一目気にかけてごみを拾い、豪雨の前にもう一度見回る人たちです。防災は水が家に入ってから始まるのではありません。水門を見回り、側溝を掃除するその一回一回が、次の豪雨に対する確かな防衛線になっているのです。",
  ],
];
window.changxingFullStory = changxingFullStory;

function changxingFullStoryHtml(index) {
  const copy = changxingCopy[index] || changxingCopy[0];
  const paragraphs = changxingFullStory[index] || changxingFullStory[0];
  const summaryLabel = (typeof readingLabels !== "undefined" && readingLabels.more && readingLabels.more[index]) || copy.full;
  return `<details class="full-copy sp-full"><summary>${summaryLabel}</summary><div class="story-copy">${paragraphs.map(paragraph => `<p>${paragraph}</p>`).join("")}</div></details>`;
}

function changxingExtrasHtml(index) {
  const copy = changxingCopy[index];
  const rows = [...copy.rows, copy.pending].map(([name, value], i, all) =>
    `<dt>${name}</dt><dd${i === all.length - 1 ? ` class="pending"` : ""}>${value}</dd>`).join("");
  return `<section class="cx-section" aria-labelledby="cx-profile"><h3 id="cx-profile">${copy.profile}</h3><dl class="cx-facts">${rows}</dl></section>
    <section class="cx-section" aria-labelledby="cx-results"><h3 id="cx-results">${copy.results}</h3><ul class="cx-results">${copy.resultItems.map(item => `<li>${item}</li>`).join("")}</ul><p class="cx-note">${copy.source}</p></section>`;
}

function renderGuide() {
  const guide = guideById("site-guide");
  const statement = guideById("a11y-statement");
  if (!guide || !statement) return;
  const idx = guideLangIndex();
  const copy = guideCopy[idx];
  const guideOpen = guide.open;
  guide.innerHTML = `<summary>${copy.title}</summary>
    <div class="guide-grid">
      <div><h3>${copy.purposeTitle}</h3><p>${copy.purpose}</p>
        <button type="button" class="text-button" id="guide-directory">${copy.directory}</button></div>
      <div><h3>${copy.featuresTitle}</h3><ul>${copy.features.map(([name, text]) => `<li><strong>${name}</strong>${text}</li>`).join("")}</ul></div>
      <div><h3>${copy.stepsTitle}</h3><ol>${copy.steps.map(step => `<li>${step}</li>`).join("")}</ol></div>
    </div>`;
  guide.open = guideOpen;
  const a11y = a11yCopy[idx];
  const open = statement.open;
  statement.innerHTML = `<summary>${a11y.title}</summary>
    <h3>${a11y.done}</h3><ul>${a11y.doneItems.map(item => `<li>${item}</li>`).join("")}</ul>
    <h3>${a11y.todo}</h3><ul>${a11y.todoItems.map(item => `<li>${item}</li>`).join("")}</ul>`;
  statement.open = open;
}

document.addEventListener("click", event => {
  if (!event.target.closest("#guide-directory")) return;
  const details = guideById("directory");
  if (!details) return;
  details.hidden = false;
  renderDirectory();
  viewDirectory();
});
document.addEventListener("map-rendered", renderGuide);
renderGuide();

function readAloudHtml() {
  return `<button type="button" class="read-aloud" data-read-aloud aria-pressed="false">🔊 ${label("read")}</button>`;
}

function stopReading() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  for (const button of document.querySelectorAll("[data-read-aloud]")) {
    button.setAttribute("aria-pressed", "false");
    button.textContent = `🔊 ${label("read")}`;
  }
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-read-aloud]");
  if (!button) return;
  if (!("speechSynthesis" in window)) { alert(label("noVoice")); return; }
  if (button.getAttribute("aria-pressed") === "true") return stopReading();
  stopReading();
  const idx = guideLangIndex();
  const [, title, lead, paragraphs] = stories[state.story][idx];
  const extra = state.story === 13 ? (changxingFullStory[idx] || []) : [];
  const sep = idx === 0 || idx === 3 ? "。 " : ". ";
  const utterance = new SpeechSynthesisUtterance([title, lead, ...paragraphs, ...extra].join(sep).replace(/<[^>]+>/g, ""));
  utterance.lang = t.locale;
  utterance.onend = stopReading;
  utterance.onerror = stopReading;
  button.setAttribute("aria-pressed", "true");
  button.textContent = `■ ${label("stopRead")}`;
  speechSynthesis.speak(utterance);
});
window.addEventListener("hashchange", stopReading);
window.addEventListener("pagehide", stopReading);
