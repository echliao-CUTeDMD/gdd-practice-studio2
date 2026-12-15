/**
 * GDD 遊戲企劃實戰研究室 PRO — 九大章節核心教材、實機影音案例、練習題與檢核清單
 * 所有圖片皆為本地最佳化官方實機截圖，所有 YouTube 影片 ID 皆已驗證為官方實機影片
 */

window.GDD_CHAPTERS = [
  {
    id: 'concept',
    num: '01',
    title: '遊戲概念',
    shortDesc: '用 30 秒讓第一次聽見的人腦中浮現遊玩畫面、主角身分與核心取捨。',
    formula: '這是一款［視角＋主類型］遊戲。玩家扮演［角色身分］，在［場域／危機］中透過［具體動詞］完成［目標］，同時面對［核心取捨］。',
    checklist: [
      '交代玩家扮演誰、目標是什麼、核心體驗感受為何。',
      '把「好玩」翻譯成玩家反覆面對的兩難選擇（速度 vs. 安全、輸出 vs. 省資源）。',
      '誠實框出本學期／團隊的「企劃範圍」：要完整做到哪一段？'
    ],
    ng: '「這是一款結合史詩劇情與極致自由的 3D 動作冒險大作，玩家將在奇幻大陸展開令人難忘的旅程，體驗前所未有的樂趣！」（遮住片名後可套在 100 款遊戲上，毫無具體操作與取捨）',
    ok: '「《夜校送信員》是一款 2D 俯視潛行冒險遊戲。玩家扮演無戰鬥力的夜校工讀生，在熄燈前觀察巡邏手電筒光錐並投遞 3 封急件；核心取捨在於冒險走短距光亮走廊省時，或繞行遮蔽物多的安全花圃。」',
    tip: '遮名檢核法：把遊戲名稱蓋掉唸給同學聽，如果對方 15 秒內能想像玩家手上在按什麼、在猶豫什麼，這一章就及格了！',
    fields: [
      { key: 'c01_pitch', label: '一句話概念（High Concept）', hint: '交代玩家身分、核心動詞、目標與預期體驗。', placeholder: '例：這是一款 2D 俯視潛行遊戲，玩家扮演夜校工讀生，在熄燈前躲避巡邏光錐並投遞 3 封緊急通知信…' },
      { key: 'c01_usp', label: '核心體驗與取捨特色', hint: '玩家最常感受到什麼情緒？哪個兩難取捨支撐這種體驗？', placeholder: '例：核心體驗為「微緊張的路線規劃」。玩家每次移動都必須在「省時但暴露的捷徑」與「安全但耗時的繞路」之間做取捨…' },
      { key: 'c01_scope', label: '平台與企劃範圍', hint: '預定平台、單人或多人，以及本企劃完整實作的關卡規模。', placeholder: '例：PC（鍵盤操作）、單人遊玩；本次企劃完整規格涵蓋 1 棟夜間教學大樓、3 個信箱、2 名巡邏員與 5 分鐘代表關卡。' }
    ],
    mediaCases: [
      {
        game: '薩爾達傳說：王國之淚',
        tag: '探索與物理實驗概念',
        img: './assets/games/totk_sky.jpg',
        videoId: 'a6qna-ZCbxA',
        videoTitle: 'The Legend of Zelda: Tears of the Kingdom – Mr. Aonuma Gameplay Demonstration',
        analysis: '核心概念不是空泛的「開放世界」，而是「用四項右臂物理能力，把整個海拉魯的地形與古代零件變成自由解題的實驗場」。',
        watchTip: '看影片中青沼製作人只靠 3 根圓木＋2 個風扇就造出木筏過河：1 分鐘就讓玩家懂這遊戲的核心賣點！'
      },
      {
        game: 'Minecraft',
        tag: '極簡動詞撐起創作與生存',
        img: './assets/games/minecraft.jpg',
        videoId: 'MmB9b5njVbA',
        videoTitle: 'Official Minecraft Trailer',
        analysis: '全遊戲概念用四個動詞就能講完：採集方塊 → 合成工具 → 建造避難所 → 抵禦夜晚，透過生存／創造雙模式承接不同玩家。',
        watchTip: '觀察影片如何用「白晝自由蓋房子 vs. 夜晚怪物襲來」的鮮明反差，在 30 秒內交代核心取捨！'
      },
      {
        game: '孤山獨影 Cairn（TGA 2026 最佳獨立入圍）',
        tag: '把「1 個動詞」做成整款遊戲的銳利高概念',
        img: './assets/games/cairn.jpg',
        videoId: '6Ejphz8fY0A',
        videoTitle: 'Cairn - Launch Trailer',
        analysis: '別的動作遊戲按住前進就自動爬牆，《Cairn》卻徹底拿掉戰鬥，把「逐一擺放四肢抓點、打岩釘與高海拔生存」做成極度鮮明的 5 秒高概念！',
        watchTip: '看預告片如何零戰鬥卻令人手心冒汗：當核心動詞夠深，不需要塞滿 10 種雜亂系統就能震撼評審！'
      }
    ],
    quiz: {
      question: '下列哪一句「遊戲概念」最符合專業 GDD 的寫作標準？',
      options: [
        { text: 'A. 一款畫面精美、劇情震撼、自由度超高的次世代冒險遊戲，讓玩家流連忘返。', correct: false, feedback: '再想一想。這段都是行銷形容詞，看不出玩家實際做什麼動作，也看不到核心取捨。' },
        { text: 'B. 一款 2D 橫向時間循環解謎遊戲：玩家扮演只剩 60 秒電力的維修機器人，透過錄製自己的舊行動軌跡與過去的自己合作開門，在「節省電力」與「多留分身」之間取捨。', correct: true, feedback: '答對了！同時具備視角類型、角色身分、具體動詞、資源限制與核心取捨，一眼就能想像怎麼玩！' }
      ]
    }
  },

  {
    id: 'audience',
    num: '02',
    title: '類型與目標玩家',
    shortDesc: '拆開四條分類軸，拒絕寫「適合所有人」，並把玩家遊玩情境直接連到設計決策。',
    formula: '主類型為［單一主軸］（視角：＿＿｜題材：＿＿｜呈現：＿＿）。目標玩家偏好［遊玩習慣與時長］，因此我們特別設計了［對應規格］。',
    checklist: [
      '把「主類型、視角、題材、美術呈現」四條軸分開寫，主類型只選 1 個核心。',
      '描述玩家喜好、操作熟悉度與單次遊玩情境（不要只寫「12–40 歲男女」）。',
      '每項目標玩家特徵，都必須連到至少 1 個具體設計決定（難度、單局時長、提示方式）。'
    ],
    ng: '「類型：3D 奇幻可愛合作生存解謎動作 RPG。目標玩家：10～50 歲喜歡玩遊戲的男女老少皆宜。」（四軸混寫＋貪心堆疊＋毫無客群聚焦）',
    ok: '「主類型：生活模擬（3D 俯斜視角／現代無人島／Q 版玩具風）。鎖定每日有 15–30 分鐘碎片時間、排斥高難度操作與失敗懲罰的療癒受眾 → 因此導入現實時鐘同步、零 Game Over 機制與直覺化佈置。」',
    tip: '專業加分項：誠實標註哪些玩家推論是「目前設計假設」，並在後續白盒試玩訪談中驗證修正！',
    fields: [
      { key: 'c02_genre', label: '四軸類型與判斷理由', hint: '分別列出主類型、視角、題材、呈現方式，並用主要玩法解釋為何屬於此類型。', placeholder: '主類型：潛行益智｜視角：2D 俯視｜題材：現代夜間校園｜呈現：手繪插畫。理由：主要樂趣來自路線解讀而非反應操作…' },
      { key: 'c02_player', label: '目標玩家與遊玩情境', hint: '寫出偏好、操作門檻、挫敗耐受度與單次可投入時間；註明設計假設。', placeholder: '鎖定偏愛 5–10 分鐘短局推理、喜歡微緊張氛圍但不擅長高難度動作手速的大學生與通勤輕中度玩家（待初版試玩訪談驗證）。' },
      { key: 'c02_align', label: '設計如何配合這群玩家', hint: '操作複雜度、單局時長、提示機制與失誤代價怎麼回應他們的需求？', placeholder: '① 單局控管在 3–5 分鐘內；② 巡邏光錐直接可視化降低猜測成本；③ 被發現 2 秒快速回安全點不重跑全圖。' }
    ],
    mediaCases: [
      {
        game: '集合啦！動物森友會',
        tag: '精準鎖定零壓力休閒受眾',
        img: './assets/games/acnh.jpg',
        videoId: '_3YNL0OWio0',
        videoTitle: 'Animal Crossing: New Horizons - Nintendo Switch Trailer',
        analysis: '刻意拿掉血條與失敗懲罰，把設計資源全砸在現實時間同步、季節活動與家具佈置分享，完美契合每日 20 分鐘舒壓客群。',
        watchTip: '留意影片中完全沒有緊張倒數或敵人追殺，節奏刻意放慢，每項系統都在配合「療癒與社交展示」動機。'
      },
      {
        game: '艾爾登法環',
        tag: '放棄所有人反而成就現象級爆款',
        img: './assets/games/elden_ring.jpg',
        videoId: 'E3Huy2cdih0',
        videoTitle: 'ELDEN RING - Official Gameplay Reveal',
        analysis: '精準鎖定喜愛高難度研究與成就感的核心玩家，同時透過「開放探索繞路＋召喚骨灰」作為彈性降壓閥，擴大受眾邊界。',
        watchTip: '觀察強敵壓迫感與自由騎馬探索的並存：如何維持硬核定位又避免讓玩家卡死在單一 Boss？'
      },
      {
        game: '瑪利歐賽車 8 豪華版',
        tag: '客廳多人同樂平衡設計',
        img: './assets/games/mk8d.jpg',
        videoId: 'ZKB9FEXhJ68',
        videoTitle: 'Mario Kart 8 Deluxe Overview Trailer',
        analysis: '為了讓新手與老手同場都能開心尖叫，特別設計「輔助轉向防掉崖」與「依落後距離發放強力逆轉道具」。',
        watchTip: '注意實機介紹中「智慧駕駛」與「落後抽藍龜／無敵星」如何直接回應派對同樂目標受眾！'
      },
      {
        game: 'Dressmaker（TGA 2026 最佳新晉入圍）',
        tag: '零壓力 Cozy 職人手作受眾精準對齊',
        img: './assets/games/dressmaker.jpg',
        videoId: 'YZKhzajdu58',
        videoTitle: 'Dressmaker - Launch Trailer',
        analysis: '鎖定熱愛服裝美學與放鬆手作的 Cozy 玩家，刻意拿掉倒數計時與破產懲罰，把資源全放在擬真打版剪裁手感、溫馨對話與攝影棚曬圖分享！',
        watchTip: '對照《轉角早餐店》與《Dressmaker》：同樣是單店經營，不同目標玩家如何決定「要不要倒數計時」？'
      }
    ],
    quiz: {
      question: '為什麼專業企劃書不建議在「目標玩家」寫「適合 8～60 歲所有喜歡遊戲的人」？',
      options: [
        { text: 'A. 因為年齡範圍寫太大看起來不夠專業，改寫成 18～25 歲就好。', correct: false, feedback: '再想一想。問題不只是年齡數字，而是沒有寫出玩家的「偏好、情境與痛點」，無法推導出具體設計決策。' },
        { text: 'B. 因為不同客群對難度、單局時長與操作門檻的需求互相衝突，寫「所有人」會讓團隊無法決定系統取捨。', correct: true, feedback: '答對了！目標玩家的用途是「幫設計做取捨」：確定客群後，難度、存檔頻率與介面複雜度才有依據！' }
      ]
    }
  },

  {
    id: 'world',
    num: '03',
    title: '遊戲世界觀',
    shortDesc: '把背景設定寫成「支持玩法的世界規則」，通過刪減測試，拒絕三千年創世百科全書！',
    formula: '故事發生在［可畫出草圖的場所］，此刻正面臨［眼前困境 Why Now］。因為這世界的［特殊法則］，玩家扮演［身分］必須採取［特定行動］。',
    checklist: [
      '第一段直接交代「場所」與「Why Now 眼前困境」，不從三千年前歷史背起。',
      '至少 2 條世界設定直接轉化為玩家的操作規則或策略限制。',
      '寫出 3 個具體環境敘事視覺線索（地標、光源、遺跡），讓美術不用猜氣氛。'
    ],
    ng: '「三千年前光之女神與暗黑魔龍大戰七天七夜，大陸分裂為七大帝國，主角是隱居邊境的神秘少年，體內流著古老血脈…」（刪掉整段後，玩法與關卡完全不受影響！）',
    ok: '「能源塔失控後，全城低處被腐蝕毒霧淹沒，踏入霧區每秒消耗 2% 濾芯電量。僅高樓屋頂安全。玩家身為無武裝維修實習生，必須靠鉤索在斷電屋頂間穿梭搶修中繼站。」',
    tip: '刪減測試：寫完每句世界觀都問「如果把這句刪掉，關卡、規則或美術會改變嗎？」不會就移去選讀圖鑑！',
    fields: [
      { key: 'c03_setting', label: '時間、地點與視覺氣氛', hint: '交代具體場域、當下危機（Why Now）與能畫出示意圖的環境特徵。', placeholder: '例：晚間十點實施宵禁的舊教學大樓。走廊冷暗安靜，唯有巡邏員移動的暖黃手電筒光錐與安全出口綠燈…' },
      { key: 'c03_worldrules', label: '世界運作規則（設定 → 玩法）', hint: '這世界有哪些被允許或禁止的法則？它們如何直接影響玩家的策略？', placeholder: '例：宵禁後走廊大燈全熄，巡邏員僅依手電筒視線與腳步聲偵測；木課桌與中庭花圃可完全隔絕光錐…' },
      { key: 'c03_conflict', label: '衝突與玩家處境', hint: '玩家為何此刻非行動不可？面對什麼阻礙與時間／資源壓力？', placeholder: '例：廣播將於 5 分鐘後鎖死大門，若沒把 3 封緊急通知送達指定信箱，小晴將失去學費工讀資格…' }
    ],
    mediaCases: [
      {
        game: '死亡擱淺 DEATH STRANDING',
        tag: '世界規則即核心障礙與主題',
        img: './assets/games/death_stranding.jpg',
        videoId: 'tCI396HyhbQ',
        videoTitle: 'Death Stranding - Launch Trailer',
        analysis: '「時間雨加速腐蝕貨物」與「災變孤立地下城」不是背景文字，而是逼玩家規劃路線、攜帶修復噴霧並與其他玩家共建橋樑的核心規則。',
        watchTip: '看主角背負沉重貨物穿越崎嶇荒原與雨幕的壓力：體會如何把「社會連結」主題翻譯成實機行動！'
      },
      {
        game: '地平線：西域禁地',
        tag: '機械生態與資源循環世界觀',
        img: './assets/games/horizon.jpg',
        videoId: 'pekGiBPMg2Q',
        videoTitle: 'Horizon Forbidden West - Gameplay Trailer',
        analysis: '末日自然叢林 × 精密動物機械獸形成極強視覺辨識，且機械獸身負淨水、翻土等生態職能，讓狩獵零件自然成立。',
        watchTip: '注意機械生物的發光弱點零件如何與自然植被形成視覺對比，讓世界設定直接變成戰鬥決策！'
      },
      {
        game: '風之旅人 Journey',
        tag: '零文字遠景地標環境敘事',
        img: './assets/games/journey.jpg',
        videoId: 'mU3nNT4rcFg',
        videoTitle: 'Journey Launch Trailer',
        analysis: '全遊戲不寫一句旁白，靠遠方永遠可見的發光聖山建立探索目標，並用掩埋在沙丘下的遺跡壁畫無聲說完文明興衰。',
        watchTip: '觀察畫面構圖如何始終把「發光山頂」置於視線遠方：對小團隊來說，1 個遠景地標勝過千字劇情！'
      }
    ],
    quiz: {
      question: '以下哪個做法最符合「遊戲世界觀」而非「小說世界觀」的企劃思維？',
      options: [
        { text: 'A. 先寫 2000 字歷代國王年表與魔法學院派系鬥爭，最後一段再補上這是一款橫向跳躍遊戲。', correct: false, feedback: '再想一想。如果歷史年表沒有改變玩家的跳躍規則或場景互動，請把它移到選讀圖鑑，別塞在企劃主文！' },
        { text: 'B. 設定「這座浮空島每 30 秒重力反轉一次」，並直接讓關卡地形與敵人移動圍繞這條世界法則設計。', correct: true, feedback: '答對了！讓世界觀直接變成「玩家每 30 秒都會切身感受到的運作規則」，這就是最棒的可遊玩世界觀！' }
      ]
    }
  },

  {
    id: 'core',
    num: '04',
    title: '核心玩法',
    shortDesc: '寫出令人上癮的「30 秒微循環」，並確保遮掉全部美術只留白盒方塊依然好玩！',
    formula: '核心動詞（與按鍵分離）→ 30 秒微循環（行動→回饋→推動下一輪）→ 有代價的風險回報取捨。',
    checklist: [
      '精選 3–5 個可操作動詞（如觀察、彈反、黏合、投遞），與實體按鍵表分開描述。',
      '畫出或寫出「閉環」的 30 秒微循環，說明行動結果如何自然推回下一輪決策。',
      '明確寫出有限資源與風險回報取捨，避免出現永遠無腦連點的唯一最佳解。'
    ],
    ng: '「系統清單：本遊戲包含背包系統、技能樹、商城抽卡、好友排行榜與成就系統，戰鬥操作流暢、打擊感超強！」（完全沒講玩家 30 秒內實際在玩什麼）',
    ok: '「核心動詞：進攻、完美彈反、跳踩、忍殺。微循環：主動壓制逼敵出招 → 精準彈反累積敵方架勢條 → 破防一擊忍殺。風險取捨：退後喘息會讓敵人架勢快速回復，逼玩家越危險越要正面迎擊！」',
    tip: '白盒檢驗法：想像用純灰方塊在白紙或 Unity 裡跑這段循環，如果能玩且會猶豫要做什麼選擇，核心玩法才真正成立！',
    fields: [
      { key: 'c04_verbs', label: '主要行動（核心動詞）', hint: '列出 3–5 個高頻動詞，並寫出每個動作的直接效果與回饋（先不綁死按鍵）。', placeholder: '① 觀察：辨識巡邏光錐與路徑；② 蹲行：降噪但移速減 40%；③ 躲藏：進入掩體隔絕視線；④ 投遞：長按 1.5 秒完成交信。' },
      { key: 'c04_loop', label: '30 秒核心循環（閉環）', hint: '說明「行動 → 回饋 → 狀態更新 → 下一輪決策」如何首尾相接。', placeholder: '觀察巡邏光錐節奏 → 趁轉身推進至下一個掩體 → 抵達信箱完成投遞（點亮綠燈＋進度更新 1/3）→ 依剩餘時間重新規劃下一封路線。' },
      { key: 'c04_choice', label: '有意義的選擇與風險回報', hint: '玩家在什麼代價之間取捨？有限資源是什麼？', placeholder: '受限於 180 秒倒數：直衝穿堂捷徑可省 15 秒但暴露於雙光錐；蹲行繞花圃安全但移速僅 60% 恐致超時。' }
    ],
    mediaCases: [
      {
        game: '隻狼：暗影雙死',
        tag: '進攻型防禦 × 架勢條節奏微循環',
        img: './assets/games/sekiro.jpg',
        videoId: 'rXMX4YJ7Lks',
        videoTitle: 'Sekiro: Shadows Die Twice - Official Launch Trailer',
        analysis: '把「完美彈反」設計成比攻擊更有效率的破防武器，且後退會讓敵人架勢回復，徹底塑造獨一無二的冷兵器高壓對決節奏。',
        watchTip: '仔細聽影片裡刀劍完美彈反的「清脆高音＋大火花」回饋：視聽回饋如何一瞬間告訴玩家這拍抓對了！'
      },
      {
        game: '毀滅戰士：永恆 DOOM Eternal',
        tag: '進攻即生存（資源強制閉環）',
        img: './assets/games/doom_eternal.jpg',
        videoId: 'CGq8Ee2gOe4',
        videoTitle: 'DOOM Eternal – Official Gameplay Reveal',
        analysis: '故意壓低彈藥攜帶上限，並將「壯烈處決＝回血、火焰噴射＝回甲、電鋸擊殺＝滿彈」綁定在貼臉進攻上，絕不讓玩家龜縮掩體！',
        watchTip: '觀察彈藥見底時玩家如何不逃跑，反而主動衝進敵群開電鋸與處決回補給——用規則驅動爽感！'
      },
      {
        game: '九日 Nine Sols',
        tag: '精準格擋積氣 × 貼符引爆內傷微循環',
        img: './assets/games/nine_sols_combat.jpg',
        videoId: 'evsOg5A2DtQ',
        videoTitle: 'Nine Sols 九日 - Official Launch Trailer',
        analysis: '台灣赤燭打造的高張力 2D 動作閉環：唯有迎面格擋敵招才能積蓄「氣」，再衝刺貼上道教符咒一次性引爆內傷，讓防禦與爆發完美合一！',
        watchTip: '看預告片中白光格擋、紅光「無量反擊」與貼符瞬間停幀引爆的爽快回饋節奏！'
      },
      {
        game: '🥇 探地者米娜 Mina the Hollower（TGA 2026 最佳獨立得獎）',
        tag: '單一「鑽地」核心動詞貫穿閃避、越坑與突襲',
        img: './assets/games/mina.jpg',
        videoId: '_Fx0aJCRRpE',
        videoTitle: 'Mina the Hollower Announcement Trailer',
        analysis: '2026 TGA 最佳獨立得主把「鑽地（Hollowing）」做成萬能核心動詞：地底高速潛行躲彈幕、破土瞬間飛躍深淵、順手挖出寶藏，一套動作撐起全作！',
        watchTip: '看預告片中米娜如何在泥土與石磚之間切換鑽地破土，把 8-bit 復古動作玩出超現代流暢感！'
      }
    ],
    quiz: {
      question: '《毀滅戰士：永恆》故意把彈藥攜帶上限做得很小，最主要的核心玩法目的是什麼？',
      options: [
        { text: 'A. 為了增加寫實軍事模擬感，讓玩家躲在掩體後面慢慢瞄準節省每一發子彈。', correct: false, feedback: '再想一想。剛好相反！如果躲在掩體裡慢慢打就沒有彈藥可以撿了。' },
        { text: 'B. 逼迫玩家把敵人當成補給來源（電鋸回彈、處決回血），強化「越危險越要衝鋒」的核心循環！', correct: true, feedback: '答對了！好的資源限制會自然「推著玩家」照著設計師最希望的爽快玩法去玩，完全不用靠文字說教！' }
      ]
    }
  },

  {
    id: 'rules',
    num: '05',
    title: '遊戲規則',
    shortDesc: '用「When 條件 → If 事件 → Then 結果」寫出工程師零歧義實作的遊戲法律與邊界例外！',
    formula: 'When［前置有效條件］，If［觸發事件］，Then［明確數值/狀態變化（含單位）＋回饋］；例外／同時衝突依［優先級］處理。',
    checklist: [
      '所有時間、距離、血量、冷卻都寫出「單位、範圍與變化量」，禁用「一下下、適度」。',
      '把「不能做（無效條件）」與「防重複計分」寫成明確系統結果。',
      '明訂勝負條件、重試重設清單，以及兩件事同時發生的判定優先級。'
    ],
    ng: '「按 E 鍵投遞信件加 100 分；被照到一下下就會輸掉，重新開始就能再試。」（玩家連按 E 十次不就刷滿分？一下下是幾秒？同時投完與歸零算誰贏？）',
    ok: '「R-01：When 信箱 delivered==false 且距離 ≤1.5m，If 長按 E 滿 1.5s，Then 設為 true、進度 +1、亮綠燈（已投遞再按 E 僅提示無效）。衝突優先級：第 0.0 秒同時投完第 3 封與時間歸零時，勝利優先於失敗。」',
    tip: '寫完規則後假裝自己是愛找 Bug 的測試員，用「連點、歸零、同時觸發」三種極端情境拷問你的條文！',
    fields: [
      { key: 'c05_interaction', label: '行動條件與結果（When / If / Then）', hint: '至少完整寫出 2 條核心互動規則，包含單位、有效條件、回饋與防重複鎖定。', placeholder: 'R-01 投遞：When 距離目標信箱 ≤1.5m 且 delivered==false，If 長按 E 1.5s，Then delivered=true、進度 +1、播放叮咚音；中途放開則進度歸零。' },
      { key: 'c05_winlose', label: '勝利、失敗與同時衝突優先級', hint: '寫出可明確觀察的勝負條件、資源／時間上下限與同時觸發順序。', placeholder: '勝利：3 個信箱皆為 delivered==true。失敗：總倒數 180 秒歸零。優先級：勝利判定優先於時間歸零失敗判定。' },
      { key: 'c05_retry', label: '失誤、重試與狀態重設清單', hint: '失誤會失去什麼、保留什麼？按重試時哪些數值歸零？有無隱性手感容錯？', placeholder: '進入光錐滿 1.5s 判捕獲：扣時 10 秒並傳回最近安全點（保留已投遞進度）。按「重試本關」重設時間為 180s、信箱全歸 false。' }
    ],
    mediaCases: [
      {
        game: '快打旋風 6 Street Fighter 6',
        tag: '鬥氣槽資源條 × 幀數優先級規則',
        img: './assets/games/sf6.jpg',
        videoId: '1INU3FOJsTw',
        videoTitle: 'Street Fighter 6 - Announce Trailer',
        analysis: '開局滿 6 格鬥氣槽共用攻防，耗盡立刻進入明確懲罰狀態（Burnout），且無敵技＞摔技＞招架／衝擊擁有零歧義相剋表。',
        watchTip: '觀察畫面發綠光的鬥氣衝擊與藍色招架對撞：規則色碼清晰到雙方玩家 0.1 秒就判得出誰贏！'
      },
      {
        game: '超級瑪利歐兄弟 驚奇',
        tag: '外型降階顯性規則 × 隱性手感規則',
        img: './assets/games/mario_wonder.jpg',
        videoId: 'ljx3QQ4uApg',
        videoTitle: 'Super Mario Bros. Wonder – Overview Trailer',
        analysis: '不用數字血條，直接靠「特殊變身 → 大瑪利歐 → 小瑪利歐 → 死亡」視覺化剩餘容錯，底層更藏有土狼時間與輸入緩衝偷偷偏袒玩家！',
        watchTip: '觀察角色在平台邊緣起跳與受擊降階的瞬間：顯性規則要公平透明，隱性手感規則要默默體貼玩家！'
      }
    ],
    quiz: {
      question: '當規則寫著「時間歸零算失敗，投完 3 封信算勝利」，但實測時玩家在第 0.0 秒同時完成了最後一封投遞，專業企劃應該怎麼處理？',
      options: [
        { text: 'A. 這種機率太低了不用管，交給工程師看程式碼執行順序隨機決定就好。', correct: false, feedback: '再想一想。沒寫優先級會導致玩家明明按完卻判敗，產生極差的系統不公平感，且程式無法驗收。' },
        { text: 'B. 在規則書明訂「同時觸發優先級：勝利判定優先於時間歸零失敗判定」，既消除程式歧義又照顧玩家體驗！', correct: true, feedback: '答對了！優秀的邊界優先級規則通常會「在極限平手時偏袒玩家」，製造死裡逃生的絕佳回憶！' }
      ]
    }
  },

  {
    id: 'flow',
    num: '06',
    title: '遊戲流程',
    shortDesc: '畫出零死路、低摩擦的交通路線圖，分清大流程（Macro）與單局流程（Micro），讓玩家跌倒 1 秒就能再戰！',
    formula: '大流程（標題→選單→遊玩→結算）× 單局流程（進場→互動→雙出口判斷→結算重試）＋ 暫停／存檔防呆。',
    checklist: [
      '每個條件判斷（菱形）都必須交代「是／否」兩個出口，絕不留死路孤島。',
      '區分大流程（畫面轉場）與單局流程（任務階段），每階段交代進出條件。',
      '追求低摩擦重試（失敗後 ≤ 1–2 鍵立即再戰、重試自動跳過開場教學動畫）。'
    ],
    ng: '「玩家進入遊戲 → 開始挑戰 → 打贏過關！」（漏畫失敗去哪裡、沒寫按暫停怎麼辦、重試時竟然要退回標題重新讀條 15 秒）',
    ok: '「單局中：投遞完成（Yes→勝利結算；No→檢查時間歸零？Yes→失敗頁預設游標停於『立即重試』且跳過開場動畫）。途中被抓只扣時退回檢查點；任一時刻按 Esc 凍結計時開啟暫停選單。」',
    tip: '手指走查法：把流程圖交給同學，請他用手指依序走完「勝利、失敗重試、中途按暫停退出」三條路線，卡住就是 Bug！',
    fields: [
      { key: 'c06_stages', label: '主要階段（大流程與單局順序）', hint: '依序寫出從啟動、任務說明、遊玩到結算的階段與各階段進出條件。', placeholder: '標題畫面 → 主選單 → 關卡簡報（重試時自動跳過）→ 潛行送信遊玩階段 → 勝利／失敗結算頁。' },
      { key: 'c06_branches', label: '關鍵條件與雙出口分支', hint: '列出至少 3 組判斷分支（勝、敗、被抓例外、暫停中斷），每個判斷必有兩出口。', placeholder: '① 3 封皆投遞？（是→勝利結算；否→繼續）② 時間歸零？（是→失敗結算；否→繼續）③ 按 Esc？（凍結計時開暫停選單，回主選單前跳二次確認）。' },
      { key: 'c06_replay', label: '結束、低摩擦重試與回流設計', hint: '結算後能做什麼？按幾下回到操作？失敗後是否保留部分進度？', placeholder: '失敗結算 0.5 秒內顯示「立即重試（預設反白一鍵開局）」與「回主選單」；單局內被抓僅回退安全點不中斷整局。' }
    ],
    mediaCases: [
      {
        game: '黑帝斯 Hades',
        tag: '雙層閉環 × 死亡即推動敘事',
        img: './assets/games/hades.jpg',
        videoId: 'Bz8l935Bv0Y',
        videoTitle: 'Hades - v1.0 Launch Trailer',
        analysis: '把 Roguelite 最痛苦的「死亡重來」變成玩家期待的回流節點：每次死回冥界大廳立刻解鎖新劇情與永久強化，零挫折感！',
        watchTip: '體會「戰鬥單局內環 ↔ 冥界大廳敘事外環」如何互相滋養，讓玩家永遠想說「再打最後一局」！'
      },
      {
        game: '蔚藍 Celeste',
        tag: '0.5 秒極速重試微流程典範',
        img: './assets/games/celeste.jpg',
        videoId: '70d9irlxiB4',
        videoTitle: 'Celeste - Launch Trailer',
        analysis: '超高難度平台跳躍卻讓人死 500 次依然沉迷：單螢幕檢查點＋死亡 0.4 秒自動滿血重生＋BGM 不中斷，把重試摩擦壓到趨近於零！',
        watchTip: '看影片中極限跳躍失誤的瞬間：沒有讀取畫面、沒有「你死了」選單按鈕，直接 0.5 秒重回操作！'
      },
      {
        game: '死亡細胞 Dead Cells',
        tag: '過渡房安全成長 × 限時／無傷雙獎勵門流程',
        img: './assets/games/dead_cells_combat.jpg',
        videoId: 'gX4cGcwmdsY',
        videoTitle: 'Dead Cells - Official Trailer',
        analysis: '每張關卡結束後必定進入「安全過渡房」讓玩家存細胞投資永久藍圖與選天賦，就算下一關陣亡也能帶走實質永久成長！',
        watchTip: '感受影片裡高速翻滾砍殺與瞬間重生重來的流暢銜接，思考「張弛過渡房」對 Roguelite 留存的重要性！'
      }
    ],
    quiz: {
      question: '在繪製遊戲流程圖時，哪一項設計最能顯著提升高難度遊戲的「再試一次」意願？',
      options: [
        { text: 'A. 玩家失敗後播放 8 秒悲壯死亡過場動畫，並強制跳回標題畫面重選關卡以營造莊嚴感。', correct: false, feedback: '再想一想。這會造成極高「重試摩擦」，玩家死個三次就會想直接關掉遊戲！' },
        { text: 'B. 將「立即重試」設為失敗畫面預設焦點、重試自動跳過開場教學動畫，並將等候時間壓在 1 秒內！', correct: true, feedback: '答對了！減少等待時間與按鍵次數是流程潤滑的第一秘訣（參考《蔚藍 Celeste》）。' }
      ]
    }
  },

  {
    id: 'characters',
    num: '07',
    title: '角色設定',
    shortDesc: '別貼血型星座表！寫出有記憶點的反差、成對的「能力與限制」，並通過 0.5 秒純黑剪影測試！',
    formula: '一句話定位（含反差記憶點）＋ 目標與動機 ＋ 能力與限制成對寫 ＋ 轉譯成「外型即玩法」的剪影與道具。',
    checklist: [
      '目標（要達成的結果）與動機（為何非做不可）分開寫，且性格能轉換成招牌行為。',
      '能力與限制必須成對撰寫，有弱點才會逼出操作策略與角色立體感。',
      '外型特徵要服務玩法並配合遊戲實際視角（第三人稱重背面、俯視角重頭肩與裝備）。'
    ],
    ng: '「主角叫艾倫，18 歲、身高 178cm、血型 O 型、獅子座、喜歡吃拉麵、個性冷酷但溫柔，擁有超強劍術與魔法。」（全是與玩法無關的履歷表，也沒有任何限制與弱點）',
    ok: '「主角小晴：怕黑卻極負責任的夜校工讀生。目標送完 3 封急件、動機保住學費工讀。能力可蹲行降噪與躲掩體；限制完全無反擊能力。俯視角以亮青圍巾＋米白郵差包與寬肩方正巡邏員 0.5 秒區分！」',
    tip: '下方內建「0.5 秒純黑剪影實戰實驗室」！試著按下按鈕把真實遊戲角色塗黑，體驗何謂一眼秒認的外輪廓！',
    interactiveLab: 'silhouette',
    fields: [
      { key: 'c07_identity', label: '身分、目標與動機（含反差記憶點）', hint: '別貼星座表！寫出角色定位、具體目標、內在動機與一個推動行為的反差性格。', placeholder: '主角「小晴」：夜校工讀生，個性有點怕黑但極度守時。目標在熄燈前送完 3 封信，動機是不能丟掉賴以為生的學費工讀。' },
      { key: 'c07_ability', label: '行為、能力與限制（成對寫）', hint: '個性如何化為動作／語氣？能做什麼？絕對不能做什麼？', placeholder: '行為：緊張時緊抱郵差包、投遞成功輕拍胸口。能力：蹲行降噪、躲藏掩體。限制：無任何攻擊能力，遇巡邏員只能閃避。' },
      { key: 'c07_relations', label: '角色關係與互動功能（含剪影對比）', hint: '主角、NPC、敵人之間的關係如何轉成遊戲互動？外型如何一眼區分？', placeholder: '巡邏員為主要障礙（寬肩方正深色制服＋暖黃光錐），與嬌小圓潤＋亮青圍巾的小晴形成 0.5 秒純黑剪影反差。' }
    ],
    mediaCases: [
      {
        game: '閃光 Tracer（鬥陣特攻 2）',
        tag: '外型即玩法 × 胸口時空加速器',
        img: './assets/games/tracer.jpg',
        videoId: 'dZl1yGUetjI',
        videoTitle: 'Overwatch 2 Gameplay Trailer',
        analysis: '尖刺短髮＋前傾高速三角剪影＋亮橘緊身褲強調腿部衝刺，胸口發光反應爐直接視覺化「時間回溯」核心能力！',
        watchTip: '看閃光在戰場上閃現的藍色殘影與高速姿態：連沒玩過的新手看 3 秒就知道她是敏捷低血刺客！'
      },
      {
        game: '克雷多斯（戰神）× 克勞德（FFVII R）',
        tag: '第三人稱背面畫布 × 最強武器剪影',
        img: './assets/games/kratos.jpg',
        videoId: 'CJ_GCPaKywg',
        videoTitle: 'God of War - E3 Gameplay Trailer',
        analysis: '克雷多斯將 70% 美術巧思放在越肩視角最常看到的背部（斜掛戰斧、紅紋肩帶與舊傷）；克勞德則靠巨型毀滅劍與即時顯示魔晶石的劍孔稱霸剪影辨識度。',
        watchTip: '觀察第三人稱鏡頭裡角色「背影」佔了多少比例：設計角色千萬別只畫正面大頭照！'
      }
    ],
    quiz: {
      question: '如果你的遊戲是「第三人稱越肩視角動作遊戲」，在撰寫角色美術設定時哪個部位最該投入細節巧思？',
      options: [
        { text: 'A. 把所有時間拿來設計角色鞋底花紋與正面胸針上的微型雕花。', correct: false, feedback: '再想一想。實際遊玩時鏡頭幾乎看不到鞋底與胸前微距雕花，這會浪費大量美術工時。' },
        { text: 'B. 把視覺焦點集中在「背面輪廓、肩披、斜掛武器與動態光效」，因為玩家 80% 時間都盯著角色背影！', correct: true, feedback: '答對了！永遠依據「實際遊戲視角」分配角色美術預算與視覺焦點！' }
      ]
    }
  },

  {
    id: 'art',
    num: '08',
    title: '美術設定與視覺方向',
    shortDesc: '好美術不是越寫實越好，而是「辨識度 × 灰階可讀性 × 小團隊可行性」！色彩是用來引導注意力的號誌！',
    formula: '3 個可驗收視覺關鍵詞 ＋ 60-30-10 色彩用途計畫 ＋ 前中遠景灰階對比 ＋ 顏色以外的雙重無障礙訊號。',
    checklist: [
      '把「漂亮、黑暗、可愛」換成具體視角、風格、輪廓比例與 3 個可檢查關鍵詞。',
      '制定 60% 背景 / 30% 中景 / 10% 互動強調色票，且每個顏色註明遊戲內用途。',
      '畫面轉成黑白灰階時，3 秒內依然找得到主角、地板邊界與危險區！'
    ],
    ng: '「畫風走唯美 3A 寫實奇幻風，場景要超細緻、顏色要鮮豔華麗，參考圖我找了吉卜力、賽博龐克跟黑暗靈魂。」（風格打架、雜訊過載、小團隊絕對做不完）',
    ok: '「2D 俯視手繪插畫，關鍵詞：深藍夜校、高對比暖黃光錐、粗邊幾何角色。60% 低飽和藍灰地板退後、30% 木質掩體清晰框線、10% 亮青主角／暖黃危險（附斜線與驚嘆號）／翠綠信箱。」',
    tip: '下方內建「黑白灰階可讀性現場實測」與「60-30-10 色票規劃器」：專業美術指導定案前必做的 10 秒檢查！',
    interactiveLab: 'grayscale',
    fields: [
      { key: 'c08_style', label: '風格、視角與 3 個視覺關鍵詞', hint: '分開寫呈現(2D/3D)、視角、畫風、造型輪廓與團隊可行性評估。', placeholder: '2D 俯視手繪視覺筆記風格。3 大關鍵詞：深藍夜色、手電筒高反差光錐、粗外框簡約角色。捨棄高成本 3D 寫實，專注光影對比。' },
      { key: 'c08_color', label: '60-30-10 配色計畫與物件用途', hint: '明確分配背景／中景／強調色的用途，並說明情緒板參考「借什麼、不借什麼」。', placeholder: '60% 夜藍灰地板(#253042)降低雜訊；30% 暖褐課桌掩體(#5C5248)；10% 青白主角(#32A89D)＋暖黃危險光錐(#F2C14E)＋翠綠信箱(#42B874)。' },
      { key: 'c08_ui', label: '動作狀態、雙重訊號與介面層級', hint: '重要資訊如何「不只靠顏色」？HUD 優先順序怎麼擺放？', placeholder: '光錐加斜線紋與紅色驚嘆號防色弱誤判；HUD 僅保留左上倒數時間與右上信件進度（1/3），90% 畫面留給場地視野。' }
    ],
    mediaCases: [
      {
        game: '空洞騎士 Hollow Knight',
        tag: '3 人團隊灰階明度與亮橘危險色碼',
        img: './assets/games/hollow_knight_combat.jpg',
        videoId: 'UAO2urG23S4',
        videoTitle: 'Hollow Knight - Release Trailer',
        analysis: '全作 90% 採冷暗低飽和遺跡色調，刻意只把「高飽和亮橘色」專留給感染危險，搭配純白主角頭盔，造就無敵灰階可讀性！',
        watchTip: '待會用下方「黑白灰階開關」實測這張實機戰鬥圖：抽掉全部色彩後，主角與平台照樣一清二楚！'
      },
      {
        game: '茶杯頭 Cuphead',
        tag: '無黑邊水彩背景 vs. 粉紅格擋規則色碼',
        img: './assets/games/cuphead.jpg',
        videoId: 'N5B-GlawugI',
        videoTitle: 'CUPHEAD Launch Trailer',
        analysis: '背景全部採柔和無黑線水彩退後，前景彈幕與角色加粗黑邊跳出；全作統一規定「粉紅色物件＝可格擋彈跳」，零文字秒懂！',
        watchTip: '看 Boss 彈幕滿天飛時，為何眼睛能瞬間鎖定粉紅色球體衝過去格擋？這就是「色彩即規則」！'
      },
      {
        game: '完美音浪 Hi-Fi RUSH',
        tag: '3D 漫畫賽璐璐 × 場景即節拍器 UI',
        img: './assets/games/hifi_rush.jpg',
        videoId: 'Y-2TR7_k8mE',
        videoTitle: 'Hi-Fi Rush - Reveal Trailer',
        analysis: '把整座工廠的燈光、管線與小貓光圈做成同步打節拍的環境 UI，玩家完全不必低頭盯節拍條，看著戰鬥畫面就踩準拍子！',
        watchTip: '觀察影片中路燈、管線和角色步伐如何全跟著鼓點律動——美術直接成為核心玩法介面！'
      },
      {
        game: '🥇 軌道雙子星 Orbitals（TGA 2026 最佳新晉得獎）',
        tag: '80s 懷舊動畫賽璐璐 × 雙主角互補色彩辨識',
        img: './assets/games/orbitals.jpg',
        videoId: 'M0tO8Nml-do',
        videoTitle: 'Orbitals | Gameplay Reveal Trailer',
        analysis: '2026 TGA 最佳新晉得主以 1980 年代日本太空 OVA 動畫風格在遊戲海 0.5 秒出圈，更用「暖橘抓鉤 vs. 亮青光束」讓雙人分割螢幕永不搞混！',
        watchTip: '觀察預告片裡的賽璐璐手繪陰影與高飽和太空藍背景：小團隊選對鮮明風格遠勝硬拚 3A 寫實！'
      }
    ],
    quiz: {
      question: '把遊戲畫面截圖轉成「黑白灰階」進行檢驗，最主要是在檢查哪一項美術設計指標？',
      options: [
        { text: 'A. 檢查遊戲改成復古黑白電影濾鏡之後看起來夠不夠文青。', correct: false, feedback: '再想一想。灰階測試不是為了做黑白遊戲，而是為了抽離色相干擾，檢查畫面最底層的資訊層級！' },
        { text: 'B. 檢查「明度對比（Value）」與前／中／遠景層級是否清楚，確保主角、可踩地板與危險不會融進背景裡！', correct: true, feedback: '答對了！只要灰階狀態下可讀性過關，再加上色相只會更清楚，而且對色弱玩家也完全友善！' }
      ]
    }
  },

  {
    id: 'levels',
    num: '09',
    title: '關卡設計',
    shortDesc: '關卡是空間編排的「起・承・轉・合」樂章！讓讀者沿著 2D 地圖藍圖就能說出玩家每一步怎麼玩！',
    formula: '每關聚焦 1–2 個核心機制 → 任天堂「起(安全學)→承(單一練)→轉(複合變)→合(高潮考驗)」＋ 六大地圖標示 ＋ 紙上走查！',
    checklist: [
      '區分「玩家過關目標」與「本關教學目的」，新機制第一次出現必配安全練習區。',
      '2D 地圖至少標出六種資訊：起終點、動線岔路、挑戰、遮蔽機關、獎勵、存檔回退點。',
      '岔路要有明確取捨（短險 vs. 長穩），並用光源／地標／構圖做零文字視覺引導。'
    ],
    ng: '「第一關是陰森校園，走廊放 8 個隨機亂跑的敵人，玩家要想辦法躲過去找到出口，地圖到時候進引擎再隨便擺。」（無教學節奏、無岔路理由、失誤回退未定）',
    ok: '「起(校門S)：安全領信練蹲行 → 承(岔路A)：可視雙路線（R1穿堂捷徑省15s有1巡邏 vs. R2花圃安全但慢20s）→ 轉(會合存檔點B)：雙巡邏交錯光錐 → 合(導師室G)：衝刺交信；過B點失誤只退回B。」',
    tip: '下方提供「互動式短路／長路動線解析圖」，工作坊更內建「2D 關卡草圖畫板」讓你免開軟體直接畫出代表關卡！',
    interactiveLab: 'route',
    fields: [
      { key: 'c09_meta', label: '關卡資料與設計目的（起承轉合）', hint: '寫清名稱、玩家目標、教學目的、預估時長與本關聚焦的 1–2 個機制。', placeholder: '第一關〈放學後的校園〉｜預估 3–4 分鐘｜玩家目標：送達 3 樓導師室｜教學目的：掌握蹲行遮蔽與捷徑／安全路取捨。' },
      { key: 'c09_map', label: '地圖動線、岔路取捨與存檔回退', hint: '依序說明起點、岔路、會合點、終點及失誤後的回退範圍（可於下方畫板繪製草圖）。', placeholder: '起點 S → 中庭岔路 A（R1 穿堂捷徑：1巡邏省15s＋鑰匙 vs. R2 花圃安全繞道）→ 會合存檔點 B → 終點導師室 G。過 B 後失誤僅退回 B。' },
      { key: 'c09_challenge', label: '挑戰、零文字線索與應對方式', hint: '每個障礙給玩家什麼視覺線索？玩家能用哪幾種方式通過？', placeholder: '岔路 A 預先可見暖黃巡邏光錐與亮綠導師室門燈引導視線；玩家可抓巡邏轉身空隙直衝，或利用花圃遮蔽穩健繞行。' }
    ],
    mediaCases: [
      {
        game: '傳送門 2 Portal 2',
        tag: '白黑牆材質反差 × 發光因果線',
        img: './assets/games/portal2.jpg',
        videoId: 'tax4e4hBBZc',
        videoTitle: 'Portal 2 Official Trailer',
        analysis: '不跳一整頁說明書：一進門視線構圖直接鎖定機關，白牆可開門、黑牆不可開，踩鈕後地板發光導線亮橘直通大門，0 秒懂因果！',
        watchTip: '留意測試室內如何用單一白牆與發光導線自然引導視線，讓玩家覺得「是我自己聰明想出解法的」！'
      },
      {
        game: '黑暗靈魂 DARK SOULS',
        tag: '立體折疊箱庭 × 單向捷徑門魔法',
        img: './assets/games/dark_souls.jpg',
        videoId: 'nzwnFYKNNdc',
        videoTitle: 'DARK SOULS: REMASTERED - Launch Trailer',
        analysis: '將關卡立體盤旋折疊，在血瓶見底、手心冒汗時從背面踢開鎖門驚覺回到最初營火——張弛節奏與空間互連的最高傑作！',
        watchTip: '思考營火間隔與遠景城堡地標如何控管「高壓探索 → 喘息釋放」的心跳曲線！'
      },
      {
        game: '泰坦降臨 2〈因果報應〉× 冤罪殺機 2',
        tag: '單機制四段封神 × 多重解法空間',
        img: './assets/games/titanfall2.jpg',
        videoId: '90eFsDRxdS8',
        videoTitle: 'Titanfall 2 - Effect and Cause 60FPS Gameplay',
        analysis: '〈因果報應〉只靠「一鍵切換過去／現在」玩出教科書級起承轉合；〈發條宅邸〉則用牆後夾層與垂直通風管提供多種過關流派！',
        watchTip: '看這段 60FPS 實機演示中主角在半空中瞬切時空踩牆：寧可把 1 個點子玩出 4 種層次，也別貪心塞滿雜亂機關！'
      }
    ],
    quiz: {
      question: '依照任天堂經典關卡設計公式「起・承・轉・合」，當一個全新危險機關（例如會消失的地板）第一次登場時，應該怎麼設計？',
      options: [
        { text: 'A. 立刻把它架在無底深淵上方再配兩隻會射子彈的敵人，給玩家震撼下馬威！', correct: false, feedback: '再想一想。玩家還沒搞懂地板會消失就直接墜崖死亡，會覺得是不公平的陰人陷阱！' },
        { text: 'B. 先放在下方有安全地板的地方（起），讓玩家在零死亡風險下親身體驗消失節奏，後面再逐步移除安全網並加入變化！', correct: true, feedback: '答對了！這就是《超級瑪利歐》零文字卻人人秒懂的「安全練習區 → 逐步加壓」封神法則！' }
      ]
    }
  }
];

window.GDD_CHECKLIST = [
  { id: 'chk1', title: '概念清晰（遮名測試過關）', desc: '遮住遊戲片名唸出第 01 章，同學 15 秒內能想像玩家做什麼與面對何種取捨。' },
  { id: 'chk2', title: '四軸類型與目標玩家已對齊設計', desc: '主類型單一明確，沒有寫「適合所有人」，且每個玩家習慣都連到具體設計決定。' },
  { id: 'chk3', title: '世界觀通過「刪減測試」', desc: '設定不是三千年編年史，至少 2 條世界規則直接影響玩法、任務動機或場景視覺。' },
  { id: 'chk4', title: '核心玩法形成「30 秒閉環」', desc: '行動動詞具體（與按鍵分離），每次回饋都能自然推回下一次更有深度的抉擇。' },
  { id: 'chk5', title: '遊戲規則零歧義且補齊邊界例外', desc: '數值皆附單位與範圍，防重複觸發、同時衝突優先級與重試重設狀態寫得清清楚楚。' },
  { id: 'chk6', title: '遊戲流程沒有孤島與單出口菱形', desc: '用手指走完「勝利、失敗重試、中途暫停退出」三條路線皆順暢低摩擦。' },
  { id: 'chk7', title: '角色能力與限制成對且通過剪影檢驗', desc: '刪掉無用星座血型表，主角與敵人依實際視角能於 0.5 秒靠外輪廓與道具區分。' },
  { id: 'chk8', title: '視覺方向具體且通過灰階可讀性', desc: '具備 60-30-10 色票用途、雙重無障礙訊號，且符合團隊人數與學期可實作規模。' },
  { id: 'chk9', title: '代表關卡具備「起承轉合」與 2D 藍圖', desc: '已標齊六大資訊（起終點、動線、挑戰、遮蔽、獎勵、存檔點），新機制有安全練習區。' },
  { id: 'chk10', title: '九章前後一致且完成同儕紙上走查', desc: '角色限制、規則條件與關卡障礙完全對得上，並已依同學盲測回饋修正過至少一版。' }
];

window.GDD_MEDIA_LIBRARY = [
  { game: '薩爾達傳說：王國之淚', focus: '空間工具世界觀 / 組合解題 / 開放地標', yt: 'https://www.youtube.com/watch?v=a6qna-ZCbxA', official: 'https://www.nintendo.com/us/store/products/the-legend-of-zelda-tears-of-the-kingdom-switch/' },
  { game: '空洞騎士 Hollow Knight', focus: '灰階明度層級 / 亮橘危險色碼 / 碎片敘事', yt: 'https://www.youtube.com/watch?v=UAO2urG23S4', official: 'https://store.steampowered.com/app/367520/' },
  { game: '傳送門 2 Portal 2', focus: '無文字起承轉合解謎 / 白黑牆與發光因果線', yt: 'https://www.youtube.com/watch?v=tax4e4hBBZc', official: 'https://store.steampowered.com/app/620/' },
  { game: '隻狼：暗影雙死', focus: '完美彈反架勢條核心微循環', yt: 'https://www.youtube.com/watch?v=rXMX4YJ7Lks', official: 'https://store.steampowered.com/app/814380/' },
  { game: '毀滅戰士：永恆', focus: '低彈藥上限驅動進攻即生存資源網', yt: 'https://www.youtube.com/watch?v=CGq8Ee2gOe4', official: 'https://store.steampowered.com/app/782330/' },
  { game: '黑帝斯 Hades', focus: 'Roguelite 雙層閉環 × 死亡推動敘事', yt: 'https://www.youtube.com/watch?v=Bz8l935Bv0Y', official: 'https://store.steampowered.com/app/1145360/' },
  { game: '蔚藍 Celeste', focus: '單螢幕 0.5 秒極速重試低摩擦微流程', yt: 'https://www.youtube.com/watch?v=70d9irlxiB4', official: 'https://store.steampowered.com/app/504230/' },
  { game: '茶杯頭 Cuphead', focus: '1930s 賽璐璐背景減法 × 粉紅格擋規則色碼', yt: 'https://www.youtube.com/watch?v=N5B-GlawugI', official: 'https://store.steampowered.com/app/268910/' },
  { game: '完美音浪 Hi-Fi RUSH', focus: '3D 漫畫賽璐璐 × 場景即節拍器介面', yt: 'https://www.youtube.com/watch?v=Y-2TR7_k8mE', official: 'https://store.steampowered.com/app/1817230/' },
  { game: '快打旋風 6', focus: '6 格鬥氣槽共用攻防 × 嚴謹判定優先級', yt: 'https://www.youtube.com/watch?v=1INU3FOJsTw', official: 'https://store.steampowered.com/app/1364780/' },
  { game: '超級瑪利歐兄弟 驚奇', focus: '外型降階規則 × 土狼時間與安全練習區', yt: 'https://www.youtube.com/watch?v=ljx3QQ4uApg', official: 'https://www.nintendo.com/us/store/products/super-mario-bros-wonder-switch/' },
  { game: '黑暗靈魂 DARK SOULS', focus: '立體箱庭折疊 × 單向捷徑門與營火張弛', yt: 'https://www.youtube.com/watch?v=nzwnFYKNNdc', official: 'https://store.steampowered.com/app/570940/' },
  { game: '泰坦降臨 2〈因果報應〉', focus: '單一時空切換機制四段起承轉合封神', yt: 'https://www.youtube.com/watch?v=90eFsDRxdS8', official: 'https://store.steampowered.com/app/1237970/' },
  { game: '風之旅人 Journey', focus: '零文字遠景聖山引導 × 60-30-10 色溫弧線', yt: 'https://www.youtube.com/watch?v=mU3nNT4rcFg', official: 'https://store.steampowered.com/app/638230/' },
  { game: '九日 Nine Sols', focus: '道龐克世界觀 × 精準格擋積氣貼符引爆微循環', yt: 'https://www.youtube.com/watch?v=evsOg5A2DtQ', official: 'https://store.steampowered.com/app/1809540/' },
  { game: '死亡細胞 Dead Cells', focus: 'Roguevania 極致手感 × 過渡房雙層成長流程', yt: 'https://www.youtube.com/watch?v=gX4cGcwmdsY', official: 'https://store.steampowered.com/app/588650/' },
  { game: '🥇 探地者米娜 Mina the Hollower（TGA 2026 最佳獨立得獎）', focus: 'GBC 8-bit 減法美學 × 單一「鑽地」核心動詞做深', yt: 'https://www.youtube.com/watch?v=_Fx0aJCRRpE', official: 'https://store.steampowered.com/app/1875580/' },
  { game: '🥇 軌道雙子星 Orbitals（TGA 2026 最佳新晉得獎）', focus: '80s 懷舊日本動畫 × 強制雙人非對稱工具與 GameShare', yt: 'https://www.youtube.com/watch?v=M0tO8Nml-do', official: 'https://www.nintendo.com/' },
  { game: '孤山獨影 Cairn（TGA 2026 最佳獨立入圍）', focus: '零戰鬥寫實四肢攀岩生存模擬 × 歐漫手繪零 UI 讀壁', yt: 'https://www.youtube.com/watch?v=6Ejphz8fY0A', official: 'https://store.steampowered.com/app/1588550/' },
  { game: 'Dressmaker（TGA 2026 最佳新晉入圍）', focus: '零壓力療癒維多利亞裁縫打版模擬 × 單店四視角省工結構', yt: 'https://www.youtube.com/watch?v=YZKhzajdu58', official: 'https://store.steampowered.com/app/4019220/' }
];
