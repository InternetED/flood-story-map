"use strict";

// People named in each community page (from its own text). Keyed by story id; chief is the village chief when the text names one.
const communityPeople = {
 "3": {
  "chief": [
   "陳耀金",
   "Chen Yaojin",
   "천야오진",
   "陳耀金"
  ],
  "people": [
   {
    "name": [
     "陳耀金",
     "Chen Yaojin",
     "천야오진",
     "陳耀金"
    ],
    "role": [
     "紀錄時里長",
     "Village chief at the time of the record",
     "기록 당시 이장",
     "記録当時の里長"
    ],
    "line": [
     "幸福里防汛紀錄收錄其里長照片。",
     "Pictured in the Xingfu Village preparedness records.",
     "싱푸리 방재 기록에 이장 사진이 수록되어 있습니다.",
     "幸福里の水防記録に里長の写真が掲載されています。"
    ]
   }
  ]
 },
 "5": {
  "chief": [
   "江朝雄",
   "Jiang Chaoxiong",
   "장차오슝",
   "江朝雄"
  ],
  "people": [
   {
    "name": [
     "江朝雄",
     "Jiang Chaoxiong",
     "장차오슝",
     "江朝雄"
    ],
    "role": [
     "紀錄時里長",
     "Village chief at the time of the record",
     "기록 당시 이장",
     "記録当時の里長"
    ],
    "line": [
     "大安里防汛紀錄收錄其里長照片。",
     "Pictured in the Da’an Village preparedness records.",
     "다안리 방재 기록에 이장 사진이 수록되어 있습니다.",
     "大安里の水防記録に里長の写真が掲載されています。"
    ]
   }
  ]
 },
 "11": {
  "chief": [
   "李東標",
   "Li Dongbiao",
   "리둥뱌오",
   "李東標"
  ],
  "people": [
   {
    "name": [
     "李東標",
     "Li Dongbiao",
     "리둥뱌오",
     "李東標"
    ],
    "role": [
     "紀錄時里長",
     "Village chief at the time of the record",
     "기록 당시 이장",
     "記録当時の里長"
    ],
    "line": [
     "大發里防汛紀錄收錄其里長照片。",
     "Pictured in the Dafa Village preparedness records.",
     "다파리 방재 기록에 이장 사진이 수록되어 있습니다.",
     "大発里の水防記録に里長の写真が掲載されています。"
    ]
   }
  ]
 },
 "12": {
  "chief": [
   "李秀雯",
   "Li Xiuwen",
   "리슈원",
   "李秀雯"
  ],
  "people": [
   {
    "name": [
     "李秀雯",
     "Li Xiuwen",
     "리슈원",
     "李秀雯"
    ],
    "role": [
     "紀錄時里長",
     "Village chief at the time of the record",
     "기록 당시 이장",
     "記録当時の里長"
    ],
    "line": [
     "瑞泰里防汛紀錄收錄其里長照片。",
     "Pictured in the Ruitai Village preparedness records.",
     "루이타이리 방재 기록에 이장 사진이 수록되어 있습니다.",
     "瑞泰里の水防記録に里長の写真が掲載されています。"
    ]
   }
  ]
 },
 "123": {
  "chief": [
   "簡玉芳",
   "Jian Yufang",
   "젠위팡",
   "簡玉芳"
  ],
  "people": [
   {
    "name": [
     "簡玉芳",
     "Jian Yufang",
     "젠위팡",
     "簡玉芳"
    ],
    "role": [
     "紀錄時里長",
     "Village chief at the time of the record",
     "기록 당시 이장",
     "記録当時の里長"
    ],
    "line": [
     "興仁里防汛紀錄收錄其里長照片。",
     "Pictured in the Xingren Village preparedness records.",
     "싱런리 방재 기록에 이장 사진이 수록되어 있습니다.",
     "興仁里の水防記録に里長の写真が掲載されています。"
    ]
   }
  ]
 },
 "102": {
  "chief": null,
  "people": [
   {
    "name": [
     "廖國坤",
     "Liao Guokun",
     "랴오궈쿤",
     "廖国坤"
    ],
    "role": [
     "警戒班班長",
     "Alert team leader",
     "경계반 반장",
     "警戒班班長"
    ],
    "line": [
     "豪雨特報後帶隊巡查水位，依SOP操作水門。",
     "Leads patrols of the water level after a heavy-rain advisory and operates the gates following the SOP.",
     "호우 특보 후 팀을 이끌고 수위를 순찰하며 SOP에 따라 수문을 조작한다.",
     "大雨特報後にチームで水位を巡回し、SOPに従って水門を操作する。"
    ]
   },
   {
    "name": [
     "楊美玉",
     "Yang Meiyu",
     "양메이위",
     "楊美玉"
    ],
    "role": [
     "志工",
     "Volunteer",
     "자원봉사자",
     "ボランティア"
    ],
    "line": [
     "依QR Code名單與疏散班逐戶確認保全戶。",
     "Uses the QR Code list to check on vulnerable households door to door with the evacuation team.",
     "QR Code 명단에 따라 대피반과 함께 보호 가구를 집집마다 확인한다.",
     "QRコードの名簿に基づき、避難班と一緒に保全戸を一軒ずつ確認する。"
    ]
   },
   {
    "name": [
     "游詠成",
     "You Yongcheng",
     "유융청",
     "游詠成"
    ],
    "role": [
     "前里長",
     "Former village chief",
     "전 이장",
     "前里長"
    ],
    "line": [
     "表示南崁溪整治後幾乎沒有淹過水。",
     "Says there has been almost no flooding since the Nankan River was improved.",
     "난칸강 정비 후 거의 침수된 적이 없다고 말한다.",
     "南崁渓の整備後はほとんど浸水していないと述べる。"
    ]
   }
  ]
 },
 "103": {
  "chief": [
   "蕭愛圓",
   "Xiao Aiyuan",
   "샤오아이위안",
   "蕭愛圓"
  ],
  "people": [
   {
    "name": [
     "蕭愛圓",
     "Xiao Aiyuan",
     "샤오아이위안",
     "蕭愛圓"
    ],
    "role": [
     "里長",
     "Village chief",
     "이장",
     "里長"
    ],
    "line": [
     "負責整合社區的防災組織。",
     "Integrates the community's preparedness organizations.",
     "지역 방재 조직을 통합한다.",
     "地域の防災組織をまとめている。"
    ]
   },
   {
    "name": [
     "郭志玲",
     "Guo Zhiling",
     "궈즈링",
     "郭志玲"
    ],
    "role": [
     "副指揮官",
     "Deputy commander",
     "부지휘관",
     "副指揮官"
    ],
    "line": [
     "串聯志工並負責教育訓練。",
     "Links volunteers and handles training.",
     "자원봉사자를 연결하고 교육훈련을 맡는다.",
     "ボランティアをつなぎ、教育訓練を担う。"
    ]
   },
   {
    "name": [
     "周玉樹",
     "Zhou Yushu",
     "저우위수",
     "周玉樹"
    ],
    "role": [
     "前里長",
     "Former village chief",
     "전 이장",
     "前里長"
    ],
    "line": [
     "提供治水經驗。",
     "Contributes flood-control experience.",
     "치수 경험을 제공한다.",
     "治水の経験を提供している。"
    ]
   }
  ]
 },
 "104": {
  "chief": null,
  "people": [
   {
    "name": [
     "温秀英",
     "Wen Xiuying",
     "원슈잉",
     "温秀英"
    ],
    "role": [
     "廣興里前任里長",
     "Former village chief of Guangxing Village",
     "광싱리 전 이장",
     "広興里の前里長"
    ],
    "line": [
     "下雨就騎機車巡查社區，並帶志工巡查、清溝。",
     "Rides her motorbike around the community when it rains and leads volunteers to patrol and clear ditches.",
     "비가 오면 오토바이로 마을을 순찰하고 자원봉사자와 도랑을 청소한다.",
     "雨が降るとバイクで地域を巡回し、ボランティアと溝掃除をする。"
    ]
   },
   {
    "name": [
     "王勝崇",
     "Wang Shengchong",
     "왕성충",
     "王勝崇"
    ],
    "role": [
     "自主防災指揮官",
     "Commander of the community flood preparedness team",
     "자율방재 지휘관",
     "自主防災の指揮官"
    ],
    "line": [
     "見證老街溪整治，多年巡查清溝。",
     "Watched the Laojie Creek restoration and spent years on patrols and ditch clearing.",
     "라오제시 정비를 지켜보며 수년간 순찰과 도랑 청소를 했다.",
     "老街渓の整備を見届け、長年巡回と溝掃除を続けた。"
    ]
   },
   {
    "name": [
     "范姜鳳麗",
     "Fanjiang Fengli",
     "판장펑리",
     "范姜鳳麗"
    ],
    "role": [
     "志工",
     "Volunteer",
     "자원봉사자",
     "ボランティア"
    ],
    "line": [
     "說明各組都有負責的區域：「我們有分組嘛，每一組都有負責的區域」。",
     "Explains that every team has its own area: “We have teams, and every team has its own area.”",
     "각 조마다 담당 구역이 있다고 말한다.",
     "各組に担当区域があると述べる。"
    ]
   },
   {
    "name": [
     "廖學明",
     "Liao Xueming",
     "랴오쉐밍",
     "廖学明"
    ],
    "role": [
     "學務主任",
     "Director of student affairs",
     "학생생활부장",
     "生徒指導主任"
    ],
    "line": [
     "期待新榮國小未來也能成為社區避難據點。",
     "Hopes Xinrong Elementary School can one day serve as a community evacuation site.",
     "신룽초등학교가 앞으로 지역 대피 거점이 되기를 기대한다.",
     "新栄小学校が将来、地域の避難拠点になることを期待している。"
    ]
   }
  ]
 },
 "106": {
  "chief": null,
  "people": [
   {
    "name": [
     "黃柏誠",
     "Huang Bocheng",
     "황바이청",
     "黄柏誠"
    ],
    "role": [
     "理事長",
     "Chairperson",
     "이사장",
     "理事長"
    ],
    "line": [
     "啟動SOP，並邀企業加入防災體系：「政府資源有限，民力無窮」。",
     "Activates the SOP and brings businesses into the preparedness network: “Government resources are limited, but the people's strength is boundless.”",
     "SOP를 가동하고 기업을 방재 체계에 참여시킨다.",
     "SOPを発動し、企業を防災体制に招き入れる。"
    ]
   }
  ]
 },
 "108": {
  "chief": [
   "謝佳秀",
   "Xie Jiaxiu",
   "셰자슈",
   "謝佳秀"
  ],
  "people": [
   {
    "name": [
     "謝佳秀",
     "Xie Jiaxiu",
     "셰자슈",
     "謝佳秀"
    ],
    "role": [
     "里長",
     "Village chief",
     "이장",
     "里長"
    ],
    "line": [
     "回憶納莉颱風災情，並到光明國小分享防災知識。",
     "Recalls Typhoon Nari's flooding and shares disaster-prevention knowledge at Guangming Elementary School.",
     "나리 태풍 피해를 회상하고 광밍초등학교에서 방재 지식을 나눈다.",
     "ナリ台風の被害を振り返り、光明国小で防災知識を伝えている。"
    ]
   },
   {
    "name": [
     "林宗萬",
     "Lin Zongwan",
     "린쭝완",
     "林宗萬"
    ],
    "role": [
     "志工（退休居民）",
     "Volunteer (retired resident)",
     "자원봉사자(은퇴 주민)",
     "ボランティア（退職した住民）"
    ],
    "line": [
     "路過災後清理現場而加入志工：「做志工是心甘情願付出的」。",
     "Joined after passing a post-flood cleanup: \"Volunteering is something you give willingly.\"",
     "재해 후 정리 현장을 지나다 합류했다. “자원봉사는 기꺼이 하는 일이다.”",
     "災害後の清掃現場を通りかかって参加した。「ボランティアは喜んで尽くすこと」。"
    ]
   },
   {
    "name": [
     "羅梅英",
     "Luo Meiying",
     "뤄메이잉",
     "羅梅英"
    ],
    "role": [
     "志工",
     "Volunteer",
     "자원봉사자",
     "ボランティア"
    ],
    "line": [
     "與丈夫長年投入防災志工。",
     "Has volunteered in disaster prevention for years together with her husband.",
     "남편과 함께 오랫동안 방재 자원봉사에 힘써 왔다.",
     "夫とともに長年防災ボランティアに取り組んでいる。"
    ]
   },
   {
    "name": [
     "黃尉文",
     "Huang Weiwen",
     "황웨이원",
     "黃尉文"
    ],
    "role": [
     "志工",
     "Volunteer",
     "자원봉사자",
     "ボランティア"
    ],
    "line": [
     "受父母影響，也成為防災志工。",
     "Became a disaster-prevention volunteer, influenced by his parents.",
     "부모의 영향으로 방재 자원봉사자가 되었다.",
     "両親の影響で防災ボランティアになった。"
    ]
   }
  ]
 },
 "109": {
  "chief": [
   "卓宗賢",
   "Zhuo Zongxian",
   "줘쭝셴",
   "卓宗賢"
  ],
  "people": [
   {
    "name": [
     "卓宗賢",
     "Zhuo Zongxian",
     "줘쭝셴",
     "卓宗賢"
    ],
    "role": [
     "里長、指揮官",
     "Village chief and commander",
     "이장, 지휘관",
     "里長・指揮官"
    ],
    "line": [
     "擔任自主防災指揮官，每回大雨第一個到現場。",
     "Serves as self-organized disaster-prevention commander and is first on site in every heavy rain.",
     "자율방재 지휘관을 맡고 큰비가 올 때마다 가장 먼저 현장에 간다.",
     "自主防災の指揮官を務め、大雨のたびに最初に現場へ駆けつける。"
    ]
   },
   {
    "name": [
     "郭文俊",
     "Guo Wenjun",
     "궈원쥔",
     "郭文俊"
    ],
    "role": [
     "副指揮官",
     "Deputy commander",
     "부지휘관",
     "副指揮官"
    ],
    "line": [
     "擔任自主防災團隊的副指揮官。",
     "Serves as deputy commander of the self-organized disaster-prevention team.",
     "자율방재 팀의 부지휘관을 맡고 있다.",
     "自主防災チームの副指揮官を務める。"
    ]
   },
   {
    "name": [
     "徐朝勇",
     "Xu Chaoyong",
     "쉬차오융",
     "徐朝勇"
    ],
    "role": [
     "疏散班負責人",
     "Head of the evacuation team",
     "대피반 책임자",
     "疎散班の責任者"
    ],
    "line": [
     "負責疏散班，笑說「我們現在很好睡，里長睡不好」。",
     "Leads the evacuation team, joking \"We sleep well now; the village chief doesn't.\"",
     "대피반을 맡고 “우리는 이제 잘 자는데 이장님은 못 주무신다”며 웃는다.",
     "疎散班を担当し、「我々は今よく眠れる、里長は眠れない」と笑う。"
    ]
   },
   {
    "name": [
     "莊連和",
     "Zhuang Lianhe",
     "좡롄허",
     "莊連和"
    ],
    "role": [
     "引導班負責人",
     "Head of the guidance team",
     "안내반 책임자",
     "引導班の責任者"
    ],
    "line": [
     "負責自主防災團隊的引導班。",
     "Leads the guidance team of the self-organized disaster-prevention group.",
     "자율방재 팀의 안내반을 맡고 있다.",
     "自主防災チームの引導班を担当する。"
    ]
   }
  ]
 },
 "110": {
  "chief": [
   "陶其瑞",
   "Tao Qirui",
   "타오치루이",
   "陶其瑞"
  ],
  "people": [
   {
    "name": [
     "陶其瑞",
     "Tao Qirui",
     "타오치루이",
     "陶其瑞"
    ],
    "role": [
     "里長",
     "Village chief",
     "이장",
     "里長"
    ],
    "line": [
     "查出排水堵塞原因，請清潔隊清淤並爭取改善排水管。",
     "Traced the drain blockage, had it cleared, and pushed to upgrade undersized pipes.",
     "배수 막힘 원인을 찾아 준설을 요청하고 배수관 개선을 이끌어 냈다.",
     "排水詰まりの原因を調べ、清掃隊に浚渫を頼み排水管の改善を働きかけた。"
    ]
   },
   {
    "name": [
     "范妙圓",
     "Fan Miaoyuan",
     "판먀오위안",
     "范妙圓"
    ],
    "role": [
     "志工，70 歲",
     "Volunteer, age 70",
     "자원봉사자, 70세",
     "ボランティア（70歳）"
    ],
    "line": [
     "每週一拿夾子與掃把巡視後巷，因為「淹水淹到怕」。",
     "Patrols back alleys with tongs and a broom every Monday because she is \"afraid after so many floods.\"",
     "매주 월요일 집게와 빗자루로 뒷골목을 순찰한다. “침수가 너무 무서워서”.",
     "毎週月曜にトングとほうきで裏路地を巡回する。「浸水が怖いから」。"
    ]
   }
  ]
 },
 "111": {
  "chief": null,
  "people": [
   {
    "name": [
     "吳武雄",
     "Wu Wuxiong",
     "우우슝",
     "吳武雄"
    ],
    "role": [
     "志工，83 歲",
     "Volunteer, age 83",
     "자원봉사자, 83세",
     "ボランティア（83歳）"
    ],
    "line": [
     "利奇馬颱風時爬上五樓頂樓觀察水情，提醒「太危險的地方不要去」。",
     "Climbed to a fifth-floor roof to watch the water in Typhoon Lekima and warns, \"Don't go to places that are too dangerous.\"",
     "리치마 태풍 때 5층 옥상에서 수위를 살폈고 “너무 위험한 곳은 가지 말라”고 당부한다.",
     "台風レキマの際に5階の屋上で水位を観察し、「危険すぎる所へは行かないで」と促す。"
    ]
   }
  ]
 },
 "112": {
  "chief": null,
  "people": [
   {
    "name": [
     "吳克釗",
     "Wu Kezhao",
     "우커자오",
     "吳克釗"
    ],
    "role": [
     "前里長",
     "Former village chief",
     "전 이장",
     "前里長"
    ],
    "line": [
     "最早的指揮官之一，長期帶居民建立防災制度。",
     "One of the earliest commanders, he long led residents in building the disaster-prevention system.",
     "초기 지휘관 중 한 명으로 오랫동안 주민과 방재 체계를 세웠다.",
     "最初期の指揮官の一人で、長年住民と防災の仕組みを築いた。"
    ]
   },
   {
    "name": [
     "林玉龍",
     "Lin Yulong",
     "린위룽",
     "林玉龍"
    ],
    "role": [
     "指揮官",
     "Commander",
     "지휘관",
     "指揮官"
    ],
    "line": [
     "豪雨特報後確認水情，聯絡隊員成立應變中心。",
     "After a heavy-rain advisory, checks the water situation and contacts members to set up the response center.",
     "호우 특보 후 수위를 확인하고 대원을 모아 대응센터를 꾸린다.",
     "大雨特報後に水情を確認し、隊員に連絡して応変センターを設ける。"
    ]
   },
   {
    "name": [
     "姜義福",
     "Jiang Yifu",
     "장이푸",
     "姜義福"
    ],
    "role": [
     "警戒班班長",
     "Alert team leader",
     "경계반 반장",
     "警戒班班長"
    ],
    "line": [
     "豪雨前先巡視水路。",
     "Inspects the waterways before heavy rain.",
     "호우 전에 먼저 수로를 순찰한다.",
     "大雨の前にまず水路を巡回する。"
    ]
   }
  ]
 },
 "113": {
  "chief": null,
  "people": [
   {
    "name": [
     "馮堯朗",
     "Feng Yaolang",
     "펑야오랑",
     "馮堯朗"
    ],
    "role": [
     "引導班長",
     "Guidance team leader",
     "안내반장",
     "引導班長"
    ],
    "line": [
     "無償提供汽車修車廠作為防災集結據點。",
     "Provides his car repair shop free of charge as a disaster-prevention assembly point.",
     "자동차 정비소를 방재 집결 거점으로 무상 제공한다.",
     "自動車修理工場を防災の集合拠点として無償で提供している。"
    ]
   },
   {
    "name": [
     "邱榮正",
     "Qiu Rongzheng",
     "추룽정",
     "邱榮正"
    ],
    "role": [
     "理事長",
     "Chairperson",
     "이사장",
     "理事長"
    ],
    "line": [
     "與核心幹部成立協會，讓防災工作不受選舉影響。",
     "Founded the association with core members so disaster-prevention work is unaffected by elections.",
     "핵심 간부와 협회를 세워 방재 활동이 선거의 영향을 받지 않게 했다.",
     "中核メンバーと協会を設立し、防災活動が選挙に左右されないようにした。"
    ]
   }
  ]
 },
 "115": {
  "chief": [
   "黃寶貞",
   "Huang Baozhen",
   "황바오전",
   "黃寶貞"
  ],
  "people": [
   {
    "name": [
     "黃寶貞",
     "Huang Baozhen",
     "황바오전",
     "黃寶貞"
    ],
    "role": [
     "里長",
     "Village chief",
     "이장",
     "里長"
    ],
    "line": [
     "每逢颱風警報先探視獨居長者，並聯繫慈濟等協助修屋頂。",
     "Visits elders living alone first at every typhoon warning and arranged Tzu Chi and others to fix a roof.",
     "태풍 경보 때마다 독거 어르신을 먼저 찾아가고 츠지(자제) 등에 지붕 수리를 연결했다.",
     "台風警報のたびに独居高齢者を最初に訪ね、慈済などに屋根の修繕を頼んだ。"
    ]
   },
   {
    "name": [
     "王漢英",
     "Wang Hanying",
     "왕한잉",
     "王漢英"
    ],
    "role": [
     "警戒班班長",
     "Alert team leader",
     "경계반 반장",
     "警戒班班長"
    ],
    "line": [
     "颱風警報時帶隊員先巡視新街溪與排水溝並清理。",
     "At typhoon warnings, leads members to inspect and clear the Xinjie River and drainage ditches.",
     "태풍 경보 때 대원을 이끌고 신제시와 배수로를 순찰하고 청소한다.",
     "台風警報時に隊員を率いて新街渓と排水溝を巡回し清掃する。"
    ]
   }
  ]
 },
 "116": {
  "chief": [
   "姜明月",
   "Jiang Mingyue",
   "장밍웨",
   "姜明月"
  ],
  "people": [
   {
    "name": [
     "姜明月",
     "Jiang Mingyue",
     "장밍웨",
     "姜明月"
    ],
    "role": [
     "里長",
     "Village chief",
     "이장",
     "里長"
    ],
    "line": [
     "在雨中清排水孔、拍照向市府反映：「以前是被動，現在是主動」。",
     "Clears drain holes in the rain and reports them to the city with photos: \"Before we were passive, now we are active.\"",
     "빗속에 배수구를 치우고 사진을 찍어 시에 알린다. “예전엔 수동적, 지금은 능동적”.",
     "雨の中で排水口を掃除し、写真で市に報告する。「以前は受け身、今は主体的」。"
    ]
   },
   {
    "name": [
     "徐順永",
     "Xu Shunyong",
     "쉬순융",
     "徐順永"
    ],
    "role": [
     "居民",
     "Resident",
     "주민",
     "住民"
    ],
    "line": [
     "家裝監視器，豪雨時整夜守畫面並到現場巡查，被稱為「第三隻眼」。",
     "Watches home cameras all night in heavy rain and inspects on site; called the \"third eye.\"",
     "집에 CCTV를 달고 호우 때 밤새 화면을 지키며 현장을 순찰해 “세 번째 눈”으로 불린다.",
     "自宅に監視カメラを設置し、豪雨時は一晩中見守り現地を巡回、「第三の目」と呼ばれる。"
    ]
   }
  ]
 },
 "119": {
  "chief": [
   "王國棟",
   "Wang Guodong",
   "왕궈둥",
   "王國棟"
  ],
  "people": [
   {
    "name": [
     "王國棟",
     "Wang Guodong",
     "왕궈둥",
     "王國棟"
    ],
    "role": [
     "里長",
     "Village chief",
     "이장",
     "里長"
    ],
    "line": [
     "常在凌晨用LINE通知志工集合巡查。",
     "Often sends a LINE message before dawn to call volunteers to gather.",
     "새벽에 LINE으로 자원봉사자들을 집합시켜 순찰한다.",
     "明け方にLINEでボランティアを招集し、巡回する。"
    ]
   }
  ]
 },
 "122": {
  "chief": [
   "黃慶玉",
   "Huang Qingyu",
   "황칭위",
   "黄慶玉"
  ],
  "people": [
   {
    "name": [
     "黃慶玉",
     "Huang Qingyu",
     "황칭위",
     "黄慶玉"
    ],
    "role": [
     "里長",
     "Village chief",
     "이장",
     "里長"
    ],
    "line": [
     "總提醒志工：「安全最重要」。",
     "Always reminds volunteers: “Safety comes first.”",
     "자원봉사자들에게 늘 “안전이 가장 중요하다”고 당부한다.",
     "ボランティアに「安全が一番大切」と常に呼びかける。"
    ]
   }
  ]
 },
 "127": {
  "chief": [
   "劉邦笙",
   "Liu Bangsheng",
   "류방성",
   "劉邦笙"
  ],
  "people": [
   {
    "name": [
     "劉邦笙",
     "Liu Bangsheng",
     "류방성",
     "劉邦笙"
    ],
    "role": [
     "里長",
     "Village chief",
     "이장",
     "里長"
    ],
    "line": [
     "找出淹水原因，並反映新街溪整治：「要建設，一定要非常的破壞」。",
     "Traced the flooding causes and pressed for Xinjie Creek works: “To build, you must first break things up.”",
     "침수 원인을 찾고 신제계 정비를 건의했다: “건설하려면 반드시 크게 허물어야 한다.”",
     "浸水の原因を突き止め、新街渓の整備を訴えた：「建設には必ず大きな破壊が要る」。"
    ]
   },
   {
    "name": [
     "戴金清",
     "Dai Jinqing",
     "다이진칭",
     "戴金清"
    ],
    "role": [
     "資深志工",
     "Veteran volunteer",
     "베테랑 자원봉사자",
     "ベテランボランティア"
    ],
    "line": [
     "快八十歲仍巡查水溝、割草。",
     "Nearly eighty, still patrols ditches and mows grass.",
     "여든에 가까운 나이에도 배수로를 순찰하고 풀을 벤다.",
     "80歳近くになっても水路の巡回や草刈りを続ける。"
    ]
   }
  ]
 },
 "128": {
  "chief": [
   "許志煒",
   "Xu Zhiwei",
   "쉬즈웨이",
   "許志煒"
  ],
  "people": [
   {
    "name": [
     "許志煒",
     "Xu Zhiwei",
     "쉬즈웨이",
     "許志煒"
    ],
    "role": [
     "里長",
     "Village chief",
     "이장",
     "里長"
    ],
    "line": [
     "建議規劃滯洪池，並帶志工巡查上游灌溉溝與水閘門。",
     "Proposed a detention pond and leads volunteers to inspect upstream ditches and water gates.",
     "저류지를 건의하고 자원봉사자와 상류 관개수로·수문을 순찰한다.",
     "貯留池を提案し、ボランティアと上流の用水路や水門を巡回する。"
    ]
   },
   {
    "name": [
     "沈春鳳",
     "Shen Chunfeng",
     "선춘펑",
     "沈春鳳"
    ],
    "role": [
     "收容班班長",
     "Care-shelter team leader",
     "수용반 반장",
     "収容班班長"
    ],
    "line": [
     "說明清溝的重要：「如果沒有清的話，水就會排到我們那邊」。",
     "Explains why clearing matters: “If we don’t clear it, the water drains over to our side.”",
     "청소하지 않으면 물이 우리 쪽으로 빠진다고 설명한다.",
     "「清掃しないと水がこちらに流れてくる」と説明する。"
    ]
   }
  ]
 },
 "129": {
  "chief": [
   "吳導君",
   "Wu Daojun",
   "우다오쥔",
   "呉導君"
  ],
  "people": [
   {
    "name": [
     "吳導君",
     "Wu Daojun",
     "우다오쥔",
     "呉導君"
    ],
    "role": [
     "里長",
     "Village chief",
     "이장",
     "里長"
    ],
    "line": [
     "向相關單位爭取排水改善，並與居民溝通。",
     "Pressed authorities for drainage improvements and kept talking with residents.",
     "관계 기관에 배수 개선을 요청하고 주민과 소통했다.",
     "関係機関に排水改善を働きかけ、住民と対話を重ねた。"
    ]
   },
   {
    "name": [
     "陳來花",
     "Chen Laihua",
     "천라이화",
     "陳來花"
    ],
    "role": [
     "鄰長",
     "Neighborhood leader",
     "이웃 대표",
     "隣長（近隣の世話役）"
    ],
    "line": [
     "颱風倒樹時照顧獨居老人。",
     "Looked after an elderly woman living alone when a typhoon felled a tree.",
     "태풍으로 나무가 쓰러졌을 때 독거노인을 돌봤다.",
     "台風で木が倒れた際、独り暮らしの高齢者を世話した。"
    ]
   }
  ]
 },
 "131": {
  "chief": [
   "張閔捷",
   "Zhang Minjie",
   "장민제",
   "張閔捷"
  ],
  "people": [
   {
    "name": [
     "張閔捷",
     "Zhang Minjie",
     "장민제",
     "張閔捷"
    ],
    "role": [
     "里長",
     "Village chief",
     "이장",
     "里長"
    ],
    "line": [
     "找出新建大樓旁排水方向錯誤，並重新調整水路。",
     "Found a drainage direction error beside a new building and had the waterway redirected.",
     "신축 건물 옆 배수 방향 오류를 찾아 수로를 다시 조정했다.",
     "新築ビル脇の排水方向の誤りを見つけ、水路を調整し直した。"
    ]
   },
   {
    "name": [
     "黃兆文",
     "Huang Zhaowen",
     "황자오원",
     "黄兆文"
    ],
    "role": [
     "志工",
     "Volunteer",
     "자원봉사자",
     "ボランティア"
    ],
    "line": [
     "納莉颱風時被水淹到大腿。",
     "Was flooded up to the thighs during Typhoon Nari.",
     "나리 태풍 때 물이 허벅지까지 차올랐다.",
     "台風ナリーの際、太ももまで水に浸かった。"
    ]
   }
  ]
 },
 "133": {
  "chief": null,
  "people": [
   {
    "name": [
     "姜尾鳳",
     "Jiang Weifeng",
     "장웨이펑",
     "姜尾鳳"
    ],
    "role": [
     "前里長",
     "Former village chief",
     "전 이장",
     "前里長"
    ],
    "line": [
     "整合環保與防災志工，邀國軍、學生一起清理排水。",
     "Brought environmental and flood volunteers together and invited the military and students to clear drains.",
     "환경·방재 자원봉사자를 모으고 국군과 학생을 초청해 배수로를 청소했다.",
     "環境・防災ボランティアをまとめ、国軍や学生と排水を清掃した。"
    ]
   },
   {
    "name": [
     "劉秀英",
     "Liu Xiuying",
     "류슈잉",
     "劉秀英"
    ],
    "role": [
     "居民",
     "Resident",
     "주민",
     "住民"
    ],
    "line": [
     "家曾進水約三十公分：「看不慣就要做啊！」",
     "Her home once took in about thirty centimeters of water: “If you can’t stand to see it, just do it!”",
     "집에 약 30cm 물이 든 적이 있다: “보기 싫으면 직접 해야죠!”",
     "自宅が約30cm浸水した：「見ていられないならやるのよ！」"
    ]
   }
  ]
 },
 "134": {
  "chief": [
   "葉姜雙鳳",
   "Yeh Chiang Shuang-feng",
   "예장솽펑",
   "葉姜雙鳳"
  ],
  "people": [
   {
    "name": [
     "葉姜雙鳳",
     "Yeh Chiang Shuang-feng",
     "예장솽펑",
     "葉姜雙鳳"
    ],
    "role": [
     "里長兼自主防災社區指揮官",
     "Village chief and community commander",
     "이장 겸 자율방재 지역사회 지휘관",
     "里長兼自主防災コミュニティ指揮官"
    ],
    "line": [
     "帶領三十多位自主防災隊員巡查、清溝、演練。",
     "Leads more than thirty community flood preparedness team members in patrols, ditch clearing and drills.",
     "30여 명의 자율방재 대원을 이끌고 순찰, 배수로 청소, 훈련을 한다.",
     "30人以上の自主防災隊員を率いて、巡回・溝の清掃・訓練を行う。"
    ]
   },
   {
    "name": [
     "陳定鴻",
     "Chen Ting-hung",
     "천딩훙",
     "陳定鴻"
    ],
    "role": [
     "志工",
     "Volunteer",
     "자원봉사자",
     "ボランティア"
    ],
    "line": [
     "每逢颱風主動到河道看水位。",
     "Goes to the river to check water levels whenever a typhoon comes.",
     "태풍이 올 때마다 직접 하천에 나가 수위를 확인한다.",
     "台風のたびに自ら河川へ行き水位を確認する。"
    ]
   }
  ]
 },
 "135": {
  "chief": null,
  "people": [
   {
    "name": [
     "龍昀慈",
     "Long Yunci",
     "룽윈츠",
     "龍昀慈"
    ],
    "role": [
     "理事長",
     "Chairperson",
     "이사장",
     "理事長"
    ],
    "line": [
     "帶八位志工開水溝蓋，清出堵塞的雜物，處所不再淹水。",
     "Took eight volunteers to open drain covers and clear the jams; the spot no longer flooded.",
     "자원봉사자 8명과 배수로 덮개를 열어 막힌 쓰레기를 치웠고 그곳은 더 이상 침수되지 않았다.",
     "ボランティア8人と溝のふたを開けて詰まりを除き、その場所は冠水しなくなった。"
    ]
   }
  ]
 },
 "139": {
  "chief": null,
  "people": [
   {
    "name": [
     "陳瑞德",
     "Chen Ruide",
     "천루이더",
     "陳瑞德"
    ],
    "role": [
     "警戒班班長",
     "Alert team leader",
     "경계반 반장",
     "警戒班班長"
    ],
    "line": [
     "接獲淹水通報，立即召集志工開溝蓋、清雜物。",
     "On a flooding call, gathered volunteers at once to open drain covers and clear debris.",
     "침수 신고를 받자 즉시 자원봉사자를 모아 배수로 덮개를 열고 잡물을 치웠다.",
     "冠水の連絡を受け、すぐボランティアを集めて溝のふたを開け、障害物を除いた。"
    ]
   }
  ]
 }
};
