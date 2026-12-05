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
      "桃水鄰距離 ｜一起玩出防災力‧桃園 41 處水患自主防災社區",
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
    embedUrl: "https://www.youtube-nocookie.com/embed/oD4QxnuXiOI?list=PLPitpcsuIAqU&rel=0",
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
      "台整防救災公益資訊平台收錄 75 支在地紀實與演練影片，可點選右側清單切換影片或前往 YouTube 瀏覽完整清單。",
      "75 documentary and flood-drill videos from Taoyuan communities. Select any video in the playlist or open the full list on YouTube.",
      "타오위안 방재 마을의 현장 기록과 훈련 영상 75편을 담았습니다. 오른쪽 재생목록에서 영상을 선택하거나 YouTube에서 전체 목록을 보세요.",
      "桃園の防災地区による記録・訓練動画75本を収録。右の再生リストから動画を切り替えるか、YouTubeで全リストを開けます。",
    ],
    openPlaylist: [
      "在 YouTube 查看完整播放清單",
      "View full playlist on YouTube",
      "YouTube에서 전체 재생목록 보기",
      "YouTubeで全再生リストを見る",
    ],
    playlistHeading: [
      "播放清單",
      "Playlist",
      "재생목록",
      "再生リスト",
    ],
    nowPlaying: [
      "現正播放",
      "Now Playing",
      "현재 재생 중",
      "再生中",
    ],
    itemCount: [
      n => `精選 ${n} 支影片`,
      n => `${n} featured videos`,
      n => `엄선 영상 ${n}편`,
      n => `厳選 ${n}本`,
    ],
    items: [
      {
        id: "oD4QxnuXiOI",
        sceneDescription: [
          "長興里志工在水溝旁彎身查看，之後在樹叢旁清理溝道。另有成員在會議桌前討論，以及全隊穿反光背心集合的畫面。",
          "Changxing volunteers inspect a drain and clear a channel beside vegetation. Members meet around a table, and the team gathers in reflective vests.",
          "창싱리 대원들이 몸을 숙여 배수로를 살피고 수풀 옆 물길을 정리합니다. 회의 탁자에 모인 모습과 반사 조끼를 입은 대원들의 단체 모습도 나옵니다.",
          "長興里の隊員が側溝をのぞき込み、草木の脇の水路を整備します。テーブルを囲んで話し合う場面や、反射ベストを着た隊員の集合写真もあります。",
        ],
        autoCaption: "en",
        duration: "0:37",
        title: [
          "113年度 蘆竹區長興里 水患自主防災社區評鑑影片",
          "2024 Luzhu Changxing Village Flood-Resilient Community Review",
          "2024년 루주구 창싱리 수해 자율방재 마을 평가 영상",
          "2024年 蘆竹区長興里 水害自主防災地区 評価動画",
        ],
        tag: [
          "蘆竹區‧113年‧0:37",
          "Luzhu · 2024 · 0:37",
          "루주구 · 2024년 · 0:37",
          "蘆竹区・2024年・0:37",
        ],
      },
      {
        id: "hvZlJFoasDo",
        sceneDescription: [
          "普忠里志工查看路旁排水口。影片接著呈現舞台上的團體活動，以及隊員在戶外集合並參加演練的畫面。",
          "Puzhong volunteers inspect roadside drains. Other scenes show a group event on stage and teams assembling for an outdoor drill.",
          "푸중리 대원들이 길가의 배수구를 살핍니다. 무대 단체 행사와 야외에 모여 훈련에 참여하는 대원들의 모습이 이어집니다.",
          "普忠里の隊員が道端の排水口を点検します。舞台での団体活動と、屋外に集合して訓練に参加する様子も映ります。",
        ],
        duration: "2:11",
        title: [
          "111年度 中壢區普忠里 社區評鑑影片",
          "2022 Zhongli Puzhong Village Community Review",
          "2022년 중리구 푸중리 마을 평가 영상",
          "2022年 中壢区普忠里 地区評価動画",
        ],
        tag: [
          "中壢區‧111年‧2:11",
          "Zhongli · 2022 · 2:11",
          "중리구 · 2022년 · 2:11",
          "中壢区・2022年・2:11",
        ],
      },
      {
        id: "UBIVFmh3w6s",
        sceneDescription: [
          "廣興里志工沿路巡查水溝，查看牆上的水尺。居民在門口接受疏散協助，之後有人在室內桌前辦理登記。",
          "Guangxing volunteers inspect roadside drains and a water-level gauge on a wall. Residents receive evacuation assistance at their doorway, and people register at an indoor table.",
          "광싱리 대원들이 도로변 배수로와 벽의 수위 눈금을 살핍니다. 주민들이 집 앞에서 대피 지원을 받고 실내 접수대에서 등록하는 모습이 나옵니다.",
          "広興里の隊員が道沿いの側溝と壁の水位標を点検します。住民の玄関で避難を支援する場面と、室内の受付で登録する場面があります。",
        ],
        duration: "0:31",
        title: [
          "113年度 觀音區廣興里 水患自主防災社區評鑑影片",
          "2024 Guanyin Guangxing Village Flood-Resilient Community Review",
          "2024년 관인구 광싱리 수해 자율방재 마을 평가 영상",
          "2024年 観音区広興里 水害自主防災地区 評価動画",
        ],
        tag: [
          "觀音區‧113年‧0:31",
          "Guanyin · 2024 · 0:31",
          "관인구 · 2024년 · 0:31",
          "観音区・2024年・0:31",
        ],
      },
      {
        id: "NuwWTmYe5Wc",
        sceneDescription: [
          "瑞豐里志工合力裝袋、在雨中清掃路面與排水口，也扶助一名居民起身，並清理住家旁的雜草。",
          "Ruifeng volunteers fill bags, sweep the street and a drain in the rain, help a resident to their feet, and clear vegetation beside a home.",
          "루이펑리 대원들이 함께 포대를 채우고 빗속에서 도로와 배수구를 청소합니다. 주민이 일어나도록 돕고 주택 옆 잡초를 정리합니다.",
          "瑞豊里の隊員が一緒に袋詰めをし、雨の中で路面と排水口を掃除します。住民の立ち上がりを助け、住宅脇の雑草も取り除きます。",
        ],
        duration: "0:31",
        title: [
          "113年度 八德區瑞豐里 水患自主防災社區評鑑影片",
          "2024 Bade Ruifeng Village Flood-Resilient Community Review",
          "2024년 바더구 루이펑리 수해 자율방재 마을 평가 영상",
          "2024年 八徳区瑞豊里 水害自主防災地区 評価動画",
        ],
        tag: [
          "八德區‧113年‧0:31",
          "Bade · 2024 · 0:31",
          "바더구 · 2024년 · 0:31",
          "八徳区・2024年・0:31",
        ],
      },
      {
        id: "sT76gaxDkr8",
        sceneDescription: [
          "永福里居民在室內演練、圍著桌上的圖紙討論。另有志工向住戶發送物資，以及沿著欄杆巡視水道的畫面。",
          "Yongfu residents take part in an indoor exercise and gather around a map. Volunteers deliver supplies to a household and inspect a waterway from its railing.",
          "융푸리 주민들이 실내에서 훈련을 하고 탁자에 펼친 지도를 살핍니다. 대원들이 가정에 물품을 전달하고 난간에서 물길을 살피는 모습도 나옵니다.",
          "永福里の住民が屋内で訓練を行い、机に広げた図面を囲みます。隊員が世帯に物資を届け、水路の柵から様子を確認する場面もあります。",
        ],
        duration: "0:31",
        title: [
          "113年度 中壢區永福里 水患自主防災社區評鑑影片",
          "2024 Zhongli Yongfu Village Flood-Resilient Community Review",
          "2024년 중리구 융푸리 수해 자율방재 마을 평가 영상",
          "2024年 中壢区永福里 水害自主防災地区 評価動画",
        ],
        tag: [
          "中壢區‧113年‧0:31",
          "Zhongli · 2024 · 0:31",
          "중리구 · 2024년 · 0:31",
          "中壢区・2024年・0:31",
        ],
      },
      {
        id: "U_Qp6yGgMzY",
        sceneDescription: [
          "永福愛鄉土成長發展協會的成員查看水尺、在積水路面巡查，並協助居民乘車疏散。最後可見隊員清掃環境。",
          "Members of the Yongfu association check a water-level gauge, patrol a flooded street, help a resident board a vehicle to evacuate, and clean up afterward.",
          "융푸 향토사랑 성장발전협회 대원들이 수위 눈금을 확인하고 물이 찬 도로를 순찰합니다. 주민이 차량에 타서 대피하도록 돕고 주변을 청소합니다.",
          "永福愛郷土成長発展協会の隊員が水位標を確認し、冠水した道を巡回します。住民が避難車に乗るのを手伝い、その後の清掃も行います。",
        ],
        duration: "0:36",
        title: [
          "113年度 永福愛鄉土成長發展協會 水患自主防災社區評鑑影片",
          "2024 Yongfu Heritage Growth Association Flood-Resilient Review",
          "2024년 융푸 향토사랑 성장발전협회 수해 자율방재 마을 평가 영상",
          "2024年 永福愛郷土成長発展協会 水害自主防災地区 評価動画",
        ],
        tag: [
          "中壢區‧113年‧0:36",
          "Zhongli · 2024 · 0:36",
          "중리구 · 2024년 · 0:36",
          "中壢区・2024年・0:36",
        ],
      },
      {
        id: "7yjcBSYI27I",
        sceneDescription: [
          "龍岡里隊員從岸上查看水位，將物資交給居民，並在長桌上整理物品；影片也收錄室內的團體活動。",
          "Longgang team members look at the water level from the bank, hand supplies to residents, and arrange items on long tables. An indoor group activity is also shown.",
          "룽강리 대원들이 둑에서 수위를 확인하고 주민들에게 물품을 건네며 긴 탁자에 물건을 정리합니다. 실내 단체 활동 장면도 있습니다.",
          "龍岡里の隊員が岸から水位を確認し、住民に物資を手渡し、長机に品物を並べます。室内での団体活動も紹介されています。",
        ],
        autoCaption: "ru",
        duration: "0:31",
        title: [
          "113年度 桃園區龍岡里 水患自主防災社區評鑑影片",
          "2024 Taoyuan Longgang Village Flood-Resilient Community Review",
          "2024년 타오위안구 룽강리 수해 자율방재 마을 평가 영상",
          "2024年 桃園区龍岡里 水害自主防災地区 評価動画",
        ],
        tag: [
          "桃園區‧113年‧0:31",
          "Taoyuan · 2024 · 0:31",
          "타오위안구 · 2024년 · 0:31",
          "桃園区・2024年・0:31",
        ],
      },
      {
        id: "kgoKC_PzLeo",
        sceneDescription: [
          "大林里志工穿著反光背心、拿起掃具一起清掃，也有兩名志工在居民身旁攙扶。其他畫面包括室內訓練與隊員集合。",
          "Dalin volunteers in reflective vests sweep together. Two volunteers support a resident. Other scenes show indoor training and the team gathered outdoors.",
          "다린리 대원들이 반사 조끼를 입고 함께 청소하며, 두 대원이 주민을 양쪽에서 부축합니다. 실내 훈련과 야외 집합 장면도 있습니다.",
          "大林里の隊員が反射ベストを着て一緒に清掃を行い、二人で住民を支えます。室内訓練と屋外での集合場面もあります。",
        ],
        duration: "0:31",
        title: [
          "113年度 桃園區大林里 水患自主防災社區評鑑影片",
          "2024 Taoyuan Dalin Village Flood-Resilient Community Review",
          "2024년 타오위안구 다린리 수해 자율방재 마을 평가 영상",
          "2024年 桃園区大林里 水害自主防災地区 評価動画",
        ],
        tag: [
          "桃園區‧113年‧0:31",
          "Taoyuan · 2024 · 0:31",
          "타오위안구 · 2024년 · 0:31",
          "桃園区・2024年・0:31",
        ],
      },
      {
        id: "nDI0wmPgGws",
        sceneDescription: [
          "瑞泰里志工清理排水設施周邊、查看雨量桶，再協助住戶疏散。災後消毒的畫面中，隊員在路旁噴灑藥劑。",
          "Ruitai volunteers clear vegetation around drainage facilities, check a rain gauge and help residents evacuate. A later scene shows roadside disinfection.",
          "루이타이리 대원들이 배수시설 주변을 정리하고 우량계를 확인한 뒤 주민의 대피를 돕습니다. 이어서 길가를 소독하는 모습이 나옵니다.",
          "瑞泰里の隊員が排水設備の周囲を整備し、雨量計を確認して住民の避難を支援します。災害後に路上を消毒する様子も映ります。",
        ],
        autoCaption: "ko",
        duration: "0:37",
        title: [
          "113年度 八德區瑞泰里 水患自主防災社區評鑑影片",
          "2024 Bade Ruitai Village Flood-Resilient Community Review",
          "2024년 바더구 루이타이리 수해 자율방재 마을 평가 영상",
          "2024年 八徳区瑞泰里 水害自主防災地区 評価動画",
        ],
        tag: [
          "八德區‧113年‧0:37",
          "Bade · 2024 · 0:37",
          "바더구 · 2024년 · 0:37",
          "八徳区・2024年・0:37",
        ],
      },
      {
        id: "8MSif2Qcnc4",
        sceneDescription: [
          "瑞發里志工在巷口協助居民乘車疏散，接著在雨中清理溝渠旁的垃圾與雜物；另有居民圍桌參與活動的畫面。",
          "Ruifa volunteers help residents evacuate by vehicle. In the rain, a volunteer clears debris beside a drain. Residents also gather around tables for an activity.",
          "루이파리 대원들이 골목에서 주민의 차량 대피를 돕고 빗속에서 배수로 주변의 쓰레기를 치웁니다. 주민들이 탁자에 둘러앉은 장면도 나옵니다.",
          "瑞発里の隊員が路地で住民の車による避難を支援し、雨の中、水路脇のごみを片付けます。住民がテーブルを囲んで活動する場面もあります。",
        ],
        autoCaption: "en",
        duration: "0:31",
        title: [
          "113年度 八德區瑞發里 水患自主防災社區評鑑影片",
          "2024 Bade Ruifa Village Flood-Resilient Community Review",
          "2024년 바더구 루이파리 수해 자율방재 마을 평가 영상",
          "2024年 八徳区瑞発里 水害自主防災地区 評価動画",
        ],
        tag: [
          "八德區‧113年‧0:31",
          "Bade · 2024 · 0:31",
          "바더구 · 2024년 · 0:31",
          "八徳区・2024年・0:31",
        ],
      },
      {
        id: "4_hZlpBvjnU",
        sceneDescription: [
          "興仁里志工把水溝旁的雜物裝袋清除，觀測雨量桶，也在室內向居民發送物資並聚在會議桌旁。",
          "Xingren volunteers bag debris beside a drain and check a rain gauge. Indoors, they distribute supplies to residents and gather around a meeting table.",
          "싱런리 대원들이 배수로 주변의 쓰레기를 봉투에 담고 우량계를 확인합니다. 실내에서는 주민들에게 물품을 나누고 회의 탁자에 모입니다.",
          "興仁里の隊員が側溝脇のごみを袋に集め、雨量計を確認します。室内では住民に物資を配り、会議用の長机を囲みます。",
        ],
        autoCaption: "en",
        duration: "0:31",
        title: [
          "113年度 八德區興仁里 水患自主防災社區評鑑影片",
          "2024 Bade Xingren Village Flood-Resilient Community Review",
          "2024년 바더구 싱런리 수해 자율방재 마을 평가 영상",
          "2024年 八徳区興仁里 水害自主防災地区 評価動画",
        ],
        tag: [
          "八德區‧113年‧0:31",
          "Bade · 2024 · 0:31",
          "바더구 · 2024년 · 0:31",
          "八徳区・2024年・0:31",
        ],
      },
      {
        id: "cdxLpG2Fs4g",
        sceneDescription: [
          "水頭伯公福德祠發展協會與學生一同上課。隊員在橋邊操作水門、撐傘查看雨量桶，並協助居民乘車。",
          "Members of the Shuitou Bogong association join students for a lesson. Volunteers operate a water gate beside a bridge, check a rain gauge under an umbrella, and help a resident into a vehicle.",
          "수이터우 보궁 발전협회 대원들이 학생들과 수업에 참여합니다. 다리 옆 수문을 조작하고 우산을 쓴 채 우량계를 확인하며 주민의 승차를 돕습니다.",
          "水頭伯公福徳祠発展協会の隊員が児童と授業に参加します。橋のそばで水門を操作し、傘を差して雨量計を点検し、住民の乗車を手伝います。",
        ],
        autoCaption: "en",
        duration: "0:42",
        title: [
          "113年度 平鎮區水頭伯公福德祠發展協會 評鑑影片",
          "2024 Pingzhen Shuitou Bogong Association Flood-Resilient Review",
          "2024년 핑전구 수이터우 보궁 발전협회 수해 자율방재 마을 평가 영상",
          "2024年 平鎮区水頭伯公福徳祠発展協会 評価動画",
        ],
        tag: [
          "平鎮區‧113年‧0:42",
          "Pingzhen · 2024 · 0:42",
          "핑전구 · 2024년 · 0:42",
          "平鎮区・2024年・0:42",
        ],
      },
      {
        id: "EH-DonzvHNc",
        sceneDescription: [
          "內海社區發展協會成員集合合影。隊員在路旁查看地面狀況，另可見居民圍著桌面填寫或查看資料。",
          "Members of the Neihai association gather for a group photograph. Team members examine the ground by the roadside, and residents gather at tables to review or fill in documents.",
          "네이하이 지역사회발전협회 대원들이 모여 단체 사진을 찍습니다. 대원들이 길가의 바닥 상태를 살피고 주민들이 탁자에서 자료를 확인하거나 작성합니다.",
          "内海社区発展協会の隊員が集合写真に収まります。隊員が道端の地面を点検し、住民が机を囲んで資料に目を通したり記入したりします。",
        ],
        duration: "0:32",
        title: [
          "113年度 大園區內海社區發展協會 水患自主防災社區評鑑影片",
          "2024 Dayuan Neihai Community Association Flood-Resilient Review",
          "2024년 다위안구 네이하이 지역사회발전협회 수해 자율방재 평가 영상",
          "2024年 大園区内海社区発展協会 水害自主防災地区 評価動画",
        ],
        tag: [
          "大園區‧113年‧0:32",
          "Dayuan · 2024 · 0:32",
          "다위안구 · 2024년 · 0:32",
          "大園区・2024年・0:32",
        ],
      },
      {
        id: "ehaz5PIQ5po",
        sceneDescription: [
          "中正里隊員察看水尺，沿路清理溝渠與雜草，並協助住戶疏散；隊員也在室內圍著桌面討論。",
          "Zhongzheng volunteers inspect a water-level gauge, clear roadside drains and vegetation, and help residents evacuate. They also meet indoors around a table.",
          "중정리 대원들이 수위 눈금을 확인하고 도로변 배수로와 잡초를 정리하며 주민 대피를 돕습니다. 실내 회의 장면도 있습니다.",
          "中正里の隊員が水位標を確認し、道沿いの排水路を清掃して雑草を取り、住民の避難を支援します。室内で机を囲んだ話し合いもあります。",
        ],
        autoCaption: "ru",
        duration: "0:32",
        title: [
          "113年度 龍潭區中正里 水患自主防災社區評鑑影片",
          "2024 Longtan Zhongzheng Village Flood-Resilient Community Review",
          "2024년 룽탄구 중정리 수해 자율방재 마을 평가 영상",
          "2024年 龍潭区中正里 水害自主防災地区 評価動画",
        ],
        tag: [
          "龍潭區‧113年‧0:32",
          "Longtan · 2024 · 0:32",
          "룽탄구 · 2024년 · 0:32",
          "龍潭区・2024年・0:32",
        ],
      },
      {
        id: "TjAUfL-jUWw",
        sceneDescription: [
          "永平里志工在水溝邊清除雜草、查看街上的雨量桶，到住戶門口訪視，也在室內舉辦防災教育宣導。",
          "Yongping volunteers remove weeds from drains, check a rain gauge on the street, visit residents at their doors, and hold an indoor preparedness lesson.",
          "융핑리 대원들이 배수로의 잡초를 제거하고 길가 우량계를 확인합니다. 주민의 집을 방문하고 실내에서 방재 교육을 진행합니다.",
          "永平里の隊員が側溝の雑草を取り、通りの雨量計を確認します。住民宅を訪問し、室内で防災の講習も開いています。",
        ],
        autoCaption: "ja",
        duration: "0:32",
        title: [
          "113年度 楊梅區永平里 水患自主防災社區評鑑影片",
          "2024 Yangmei Yongping Village Flood-Resilient Community Review",
          "2024년 양메이구 융핑리 수해 자율방재 마을 평가 영상",
          "2024年 楊梅区永平里 水害自主防災地区 評価動画",
        ],
        tag: [
          "楊梅區‧113年‧0:32",
          "Yangmei · 2024 · 0:32",
          "양메이구 · 2024년 · 0:32",
          "楊梅区・2024年・0:32",
        ],
      },
      {
        id: "uefkiOz-rkk",
        sceneDescription: [
          "長興里志工撥開草叢查看排水處、從橋上巡視水道，也到店家門前訪視。後段可見隊員在植被間操作水門設備。",
          "Changxing volunteers inspect a drain in thick grass, survey a waterway from a bridge, and visit a storefront. Later scenes show volunteers operating water-gate equipment among vegetation.",
          "창싱리 대원들이 풀을 헤쳐 배수시설을 살피고 다리에서 수로를 확인한 뒤 가게를 방문합니다. 후반에는 수풀 사이의 수문 설비를 조작합니다.",
          "長興里の隊員が草をかき分けて排水箇所を点検し、橋から水路を確認して商店を訪ねます。後半には草木の間で水門設備を操作する場面があります。",
        ],
        duration: "0:24",
        title: [
          "112年度 蘆竹區長興里 水患自主防災社區",
          "2023 Luzhu Changxing Village Flood-Resilient Community",
          "2023년 루주구 창싱리 수해 자율방재 마을",
          "2023年 蘆竹区長興里 水害自主防災地区",
        ],
        tag: [
          "蘆竹區‧112年‧0:24",
          "Luzhu · 2023 · 0:24",
          "루주구 · 2023년 · 0:24",
          "蘆竹区・2023年・0:24",
        ],
      },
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
