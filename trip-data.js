/* ============================================================
   广州行程资料 Guangzhou trip data
   ------------------------------------------------------------
   要改行程只改这个文件。改完在 GitHub 按 Commit，过一两分钟
   家人重新整理网页就会看到。

   places：地点（地图上的点）
     name  = 显示的名字
     lat / lng = 坐标（可以在 Google Maps 上按住地点复制）
     amap  = 在高德里搜索用的名字
     city  = 城市（广州 / 深圳 / 佛山）
     approx: true = 位置只是大概

   days：每一天
     time / zh / en       = 时间、中文、英文
     note_zh / note_en    = 补充说明（可以留空 ""）
     eat: true            = 会出现「吃 Eat」标签
     key: true            = 黄色底，重要事项
     place: "xxx"         = 对应上面 places 的代号，会出现在地图上
     split: [...]         = 分组（拍照组 / 其他人那种）

   注意：每一项后面要有逗号，最后一项后面不要逗号。
   ============================================================ */

const TRIP = {
  "places": {
    "hotel":    {"short": "🏨 宜致酒店", "en": "Yizhi Hotel", "name": "宜致酒店（北京路步行街店）", "lat": 23.1216, "lng": 113.2706, "amap": "宜致酒店(广州北京路步行街店)", "city": "广州", "approx": true},
    "hotel2":   {"short": "🏨 波普格酒店", "en": "PLOG Hotel", "name": "波普格酒店 PLOG（惠福东路455号景腾商业大厦5楼）", "lat": 23.121177, "lng": 113.266597, "amap": "波普格酒店 惠福东路", "city": "广州"},
    "airport":  {"short": "白云机场", "en": "Airport", "name": "白云机场 T2", "lat": 23.3921, "lng": 113.3014, "amap": "广州白云国际机场T2航站楼", "city": "广州"},
    "cmh":      {"short": "中山纪念堂", "en": "Sun Yat-sen Hall", "name": "中山纪念堂", "lat": 23.1334886, "lng": 113.2646612, "amap": "中山纪念堂", "city": "广州"},
    "yuexiu":   {"short": "越秀公园", "en": "Yuexiu Park", "name": "越秀公园", "lat": 23.140349, "lng": 113.268062, "amap": "越秀公园", "city": "广州"},
    "liuhua":   {"short": "流花湖公园", "en": "Liuhua Lake", "name": "流花湖公园", "lat": 23.13618, "lng": 113.24982, "amap": "流花湖公园", "city": "广州"},
    "bjl":      {"short": "北京路", "en": "Beijing Road", "name": "北京路步行街", "lat": 23.127168, "lng": 113.268742, "amap": "北京路步行街", "city": "广州"},
    "tianzi":   {"short": "天字码头", "en": "Tianzi Pier", "name": "天字码头", "lat": 23.1147692, "lng": 113.2710021, "amap": "天字码头", "city": "广州"},
    "chenjia":  {"short": "陈家祠", "en": "Chen Clan Academy", "name": "陈家祠", "lat": 23.1298714, "lng": 113.2401119, "amap": "陈家祠", "city": "广州"},
    "sxj":      {"short": "上下九", "en": "Shangxiajiu", "name": "上下九步行街", "lat": 23.11395, "lng": 113.24668, "amap": "上下九步行街", "city": "广州"},
    "ssh":      {"short": "十三行", "en": "Shisanhang", "name": "十三行服装批发（新中国大厦一带）", "lat": 23.1112, "lng": 113.2515, "amap": "十三行新中国大厦", "city": "广州", "approx": true},
    "shamian":  {"short": "沙面", "en": "Shamian Island", "name": "沙面", "lat": 23.1067982, "lng": 113.2447706, "amap": "沙面岛", "city": "广州"},
    "yqf":      {"short": "永庆坊", "en": "Yongqingfang", "name": "永庆坊", "lat": 23.11481, "lng": 113.23737, "amap": "永庆坊", "city": "广州"},
    "gzs":      {"short": "广州南站", "en": "Guangzhou South Stn", "name": "广州南站", "lat": 22.989053, "lng": 113.269698, "amap": "广州南站", "city": "广州"},
    "dongmen":  {"short": "东门", "en": "Dongmen", "name": "东门步行街", "lat": 22.54661, "lng": 114.11946, "amap": "东门步行街", "city": "深圳"},
    "nantou":   {"short": "南头古城", "en": "Nantou Old Town", "name": "南头古城", "lat": 22.540857, "lng": 113.920009, "amap": "南头古城", "city": "深圳"},
    "szbay":    {"short": "深圳湾公园", "en": "Shenzhen Bay Park", "name": "深圳湾公园", "lat": 22.506537, "lng": 113.95348, "amap": "深圳湾公园", "city": "深圳"},
    "shahe":    {"short": "沙河", "en": "Shahe market", "name": "沙河万佳服装批发", "lat": 23.1504921, "lng": 113.3087935, "amap": "万佳服装批发广场", "city": "广州"},
    "yide":     {"short": "一德路", "en": "Yide Road", "name": "一德路", "lat": 23.11323, "lng": 113.25965, "amap": "一德路", "city": "广州"},
    "yuntai":   {"short": "云台花园", "en": "Yuntai Garden", "name": "白云山 云台花园", "lat": 23.157333, "lng": 113.294057, "amap": "云台花园", "city": "广州"},
    "shanding": {"short": "白云山山顶", "en": "Baiyun Mtn top", "name": "白云山 山顶公园", "lat": 23.172004, "lng": 113.300079, "amap": "白云山山顶公园", "city": "广州"},
    "church":   {"short": "圣心大教堂", "en": "Sacred Heart Cathedral", "name": "石室圣心大教堂", "lat": 23.1150769, "lng": 113.2645959, "amap": "石室圣心大教堂", "city": "广州"},
    "gdm":      {"short": "省博物馆", "en": "Guangdong Museum", "name": "广东省博物馆", "lat": 23.114825, "lng": 113.326861, "amap": "广东省博物馆", "city": "广州"},
    "hxs":      {"short": "海心沙", "en": "Haixinsha", "name": "海心沙", "lat": 23.1114573, "lng": 113.3246734, "amap": "海心沙亚运公园", "city": "广州"},
    "zumiao":   {"short": "佛山祖庙", "en": "Foshan Temple", "name": "佛山祖庙", "lat": 23.029002, "lng": 113.1130549, "amap": "佛山祖庙", "city": "佛山"},
    "lntd":     {"short": "岭南天地", "en": "Lingnan Tiandi", "name": "岭南天地", "lat": 23.029824, "lng": 113.115466, "amap": "岭南天地", "city": "佛山"},
    "qhy":      {"short": "清晖园", "en": "Qinghui Garden", "name": "清晖园", "lat": 22.835628, "lng": 113.255053, "amap": "清晖园", "city": "佛山"},
    "huagai":   {"short": "华盖路", "en": "Huagai Road", "name": "华盖路步行街", "lat": 22.8351833, "lng": 113.2531628, "amap": "华盖路步行街", "city": "佛山"},
    "nongjiang":{"short": "农讲所", "en": "Peasant Institute", "name": "农讲所", "lat": 23.127693, "lng": 113.276394, "amap": "广州农民运动讲习所旧址", "city": "广州"},
    "dsk":      {"short": "东山口", "en": "Dongshankou", "name": "东山口", "lat": 23.1184942, "lng": 113.2946303, "amap": "东山口", "city": "广州"},
    "whg":      {"short": "文化馆", "en": "Culture Centre", "name": "广州市文化馆", "lat": 23.0836, "lng": 113.3262, "amap": "广州市文化馆", "city": "广州", "approx": true}
  },

  "days": [
    {
      "id": "d15", "date": "12/15", "wd": "周二", "wde": "Tue", "ymd": "2026-12-15",
      "title": "到达广州，北京路一带", "title_en": "Arrival day, around Beijing Road",
      "sub": "早上到，第一天都在酒店附近", "sub_en": "Morning arrival; we stay close to the hotel today",
      "passport_zh": "今天要带护照：珠江夜游上船要用", "passport_en": "Bring your passport today: needed to board the night cruise",
      "items": [
        {"time": "06:40", "zh": "抵达白云机场 T2", "en": "Land at Baiyun Airport T2", "note_zh": "航班 CZ8072，入境、拿行李", "note_en": "Flight CZ8072; immigration and baggage", "key": true, "place": "airport"},
        {"time": "08:00", "go_zh": "🚇 白云机场 T2 → 机场北站 · 3 号线到嘉禾望岗，换 2 号线到公园前站 → 走到宜致酒店 · 约 1 小时 10 分钟", "go_en": "🚇 Airport T2 → Airport North station · Line 3 to Jiahewanggang, change to Line 2 to Gongyuanqian → walk to the hotel · about 1 h 10 min", "zh": "坐地铁回酒店寄存行李", "en": "Metro to the hotel, leave bags", "note_zh": "T2 的地铁站是「机场北」。3 号线到嘉禾望岗，换 2 号线到公园前，大约 1 小时。酒店 15:00 后才能入住，先把行李寄存在前台", "note_en": "Airport North station: Line 3 to Jiahewanggang, Line 2 to Gongyuanqian, about 1 hour. Check-in is after 15:00, so leave bags at the front desk", "place": "hotel"},
        {"time": "09:30", "zh": "早茶", "en": "Dim sum breakfast", "note_zh": "北京路附近的老字号茶楼，虾饺、烧卖、叉烧包、肠粉、马拉糕", "note_en": "An old teahouse near Beijing Road: har gow, siu mai, char siu bao, rice rolls", "eat": true},
        {"time": "11:00", "go_zh": "🚇 北京路的茶楼 → 走到公园前站 · 2 号线 1 站到纪念堂站 → 经过中山纪念堂，走到越秀公园 · 约 25 分钟", "go_en": "🚇 Tea house on Beijing Rd → walk to Gongyuanqian · Line 2, 1 stop to Jinianguan → past the Memorial Hall to Yuexiu Park · about 25 min", "zh": "越秀公园", "en": "Yuexiu Park", "note_zh": "走到公园前站，坐 2 号线（往嘉禾望岗方向）1 站到纪念堂站，出来会经过中山纪念堂门口，在外面拍照就好（不用进去）。公园里看五羊石像，想看的话可以上镇海楼（广州博物馆，约 ¥10，65 岁以上免费）", "note_en": "Walk to Gongyuanqian, Line 2 (towards Jiahewanggang) 1 stop to Jinianguan — you pass the Sun Yat-sen Memorial Hall gate on the way; just take photos outside. In the park: the Five Goats statue, and Zhenhai Tower (Guangzhou Museum, about ¥10, free for 65+) if you like", "place": "yuexiu"},
        {"time": "12:30", "go_zh": "🚶 越秀公园 → 往西走到流花湖公园 · 约 15 分钟", "go_en": "🚶 Yuexiu Park → walk west to Liuhua Lake Park · about 15 min", "zh": "流花湖公园", "en": "Liuhua Lake Park", "note_zh": "从越秀公园往西走过去，沿湖散步。累了可以跳过", "note_en": "Walk west from Yuexiu Park for a lakeside stroll. Skip it if tired", "place": "liuhua"},
        {"time": "13:30", "zh": "午餐：烧腊饭", "en": "Lunch: roast meat rice", "note_zh": "叉烧、烧鹅、白切鸡", "note_en": "Char siu, roast goose, white-cut chicken", "eat": true},
        {"time": "15:00", "go_zh": "🚇 流花湖 / 吃午餐的地方 → 走到越秀公园站 · 2 号线 2 站到公园前站 → 走回宜致酒店 · 约 25 分钟", "go_en": "🚇 Liuhua Lake / lunch spot → walk to Yuexiu Park station · Line 2, 2 stops to Gongyuanqian → walk to the hotel · about 25 min", "zh": "回酒店 check-in，休息", "en": "Hotel check-in and rest", "note_zh": "地铁：越秀公园站坐 2 号线（往广州南站方向）2 站到公园前，走回酒店。太累就打车，约 10 分钟", "note_en": "Metro: Yuexiu Park station, Line 2 (towards Guangzhou South) 2 stops to Gongyuanqian, walk to the hotel. Or a taxi, about 10 min", "place": "hotel"},
        {"time": "15:45", "go_zh": "🚶 宜致酒店 → 石室圣心大教堂 · 约 10–15 分钟", "go_en": "🚶 Hotel → Sacred Heart Cathedral · about 10–15 min", "zh": "石室圣心大教堂", "en": "Sacred Heart Cathedral", "note_zh": "从酒店走路约 10–15 分钟。周二下午大约 14:30–17:00 开放，做弥撒时不能参观。要穿遮住肩膀和膝盖的衣服。太累可以休息到 16:15 再去", "note_en": "10–15 min walk from the hotel. Usually open about 14:30–17:00 on Tuesday afternoons, not during Mass. Cover shoulders and knees. If tired, rest until 16:15", "place": "church"},
        {"time": "16:45", "zh": "一德路", "en": "Yide Road", "note_zh": "就在教堂旁边。零食、干货、玩具、手信", "note_en": "Right next to the cathedral: snacks, dried goods, toys and gifts", "place": "yide"},
        {"time": "17:15", "zh": "北京路步行街", "en": "Beijing Road Pedestrian Street", "note_zh": "千年古道遗址、大佛寺", "note_en": "Ancient road ruins and Dafo Temple", "place": "bjl"},
        {"time": "18:00", "zh": "晚餐：粤菜", "en": "Dinner: Cantonese food", "note_zh": "白切鸡、蒸鱼、炒时蔬、例汤", "note_en": "White-cut chicken, steamed fish, greens, soup", "eat": true},
        {"time": "19:30", "go_zh": "🚶 北京路吃晚餐的地方 → 往南走到天字码头 · 约 10–15 分钟", "go_en": "🚶 Dinner on Beijing Rd → walk south to Tianzi Pier · about 10–15 min", "zh": "珠江夜游", "en": "Pearl River night cruise", "note_zh": "在天字码头上船，要带护照。三楼露天最好看，但晚上江风冷，要穿外套", "note_en": "Board at Tianzi Pier with your passport. The open top deck has the best view but is cold — bring a jacket", "place": "tianzi"},
        {"time": "21:00", "go_zh": "🚶 天字码头 → 沿北京路走回宜致酒店 · 约 15 分钟", "go_en": "🚶 Tianzi Pier → walk up Beijing Rd to the hotel · about 15 min", "zh": "回酒店", "en": "Back to the hotel", "note_zh": "从天字码头沿北京路走回去，约 15 分钟", "note_en": "Walk back from Tianzi Pier up Beijing Road, about 15 min", "place": "hotel"}
      ]
    },
    {
      "id": "d16", "date": "12/16", "wd": "周三", "wde": "Wed", "ymd": "2026-12-16",
      "title": "荔湾老城 + 永庆坊", "title_en": "Old Liwan + Yongqingfang",
      "sub": "下午分两组，晚上一起吃饭", "sub_en": "Two groups in the afternoon, dinner together",
      "items": [
        {"time": "08:30", "go_zh": "🚇 宜致酒店 → 走到公园前站 · 1 号线 3 站到长寿路站 → 走到茶楼 · 约 30 分钟", "go_en": "🚇 Hotel → walk to Gongyuanqian · Line 1, 3 stops to Changshou Lu → walk to the tea house · about 30 min", "zh": "早茶：荔湾", "en": "Dim sum in Liwan", "note_zh": "公园前站坐 1 号线（往西塱方向）3 站到长寿路站，出站沿宝华路走约 10 分钟。例如陶陶居第十甫路总店", "note_en": "Line 1 from Gongyuanqian (towards Xilang) 3 stops to Changshou Lu, then about 10 min walk along Baohua Road. e.g. Tao Tao Ju on Dishifu Road", "eat": true},
        {"time": "10:30", "go_zh": "🚇 茶楼 → 长寿路站 · 1 号线 1 站到陈家祠站 → 出站就是陈家祠 · 约 15 分钟", "go_en": "🚇 Tea house → Changshou Lu · Line 1, 1 stop to Chen Clan Academy station → right outside · about 15 min", "zh": "陈家祠", "en": "Chen Clan Academy", "note_zh": "长寿路站坐 1 号线（往广州东站方向）1 站到陈家祠站，出站就到；或打车约 10 分钟。周二休息，周三开", "note_en": "Line 1 from Changshou Lu (towards Guangzhou East) 1 stop to Chen Clan Academy station, right outside; or a taxi, about 10 min. Closed Tuesdays, open today", "place": "chenjia"},
        {"time": "12:30", "zh": "午餐：西关小吃", "en": "Lunch: Xiguan street food", "note_zh": "上下九、宝华路一带，艇仔粥、肠粉、云吞", "note_en": "Around Shangxiajiu and Baohua Road: congee, rice rolls, wonton", "eat": true, "place": "sxj"},
        {"time": "13:15", "go_zh": "🚶 上下九 → 十三行 · 约 15 分钟", "go_en": "🚶 Shangxiajiu → Thirteen Hongs · about 15 min", "zh": "十三行：看有没有年底清仓", "en": "Shisanhang: check the year-end clearance", "note_zh": "想买衣服的人从上下九走路约 15 分钟过来，不买的人直接慢慢走去沙面。12 月有清仓：外面多数男装，楼里面女装；有仓库清毛衣 100 元 5 件，可以买一件。批发下午 3 点左右开始收。没标价的要砍价（开价 100 可以砍到 30 左右）。一般不能试穿、不能退。人多、手推车多，看好包包", "note_en": "Shoppers walk about 15 min from Shangxiajiu; everyone else strolls straight to Shamian. December clearance: menswear mostly outside, womenswear inside; a warehouse sells sweaters 5 for ¥100, single pieces OK. Stalls start closing around 3pm. Haggle where there's no price tag (¥100 can go to about ¥30). Usually no fitting, no returns. Crowded with carts — watch your bag", "key": true, "place": "ssh"},
        {"time": "14:00", "go_zh": "🚶 十三行 → 上下九（麦当劳那栋楼）· 约 15 分钟", "go_en": "🚶 Thirteen Hongs → Shangxiajiu (the McDonald's building) · about 15 min", "zh": "没买到？走回上下九", "en": "Nothing yet? Walk back to Shangxiajiu", "note_zh": "走路约 15 分钟。认准麦当劳那栋楼：侧面和二楼有 25 元起的工厂店，29 / 39 元一口价，不用砍价。多比较三家再买，只能换不能退", "note_en": "About a 15-min walk. Look for the McDonald's building: its side entrance and 2nd floor have factory shops from ¥25, fixed ¥29 / ¥39, no haggling. Compare three shops first; exchange only, no refunds", "place": "sxj"},
        {"time": "14:45", "go_zh": "🚶 上下九 → 沙面 · 约 15 分钟", "go_en": "🚶 Shangxiajiu → Shamian · about 15 min", "zh": "沙面（全家会合）", "en": "Shamian Island (everyone meets up)", "note_zh": "从上下九走路约 15 分钟。散步、拍照，路很平好走。不买衣服的人可以早点到，在这里慢慢逛", "note_en": "About a 15-min walk from Shangxiajiu. Easy flat walk and photos. Non-shoppers can arrive earlier and take their time", "place": "shamian"},
        {"time": "15:30", "zh": "分两组", "en": "Split into two groups", "note_zh": "", "note_en": "", "place": "yqf", "split": [
          {"zh": "拍照组", "en": "Photo group", "note_zh": "去旅拍店换装妆造，拍黄昏和永庆坊夜景", "note_en": "Costume, make-up and an evening photo shoot at Yongqingfang"},
          {"zh": "其他人", "en": "Everyone else", "note_zh": "吃双皮奶、姜撞奶当下午茶，之后回酒店休息或继续逛", "note_en": "Dessert break (double-skin milk, ginger milk curd), then rest or keep exploring"}
        ]},
        {"time": "19:30", "zh": "粤剧免费演出", "en": "Free Cantonese opera show", "note_zh": "粤剧艺术博物馆，每天 19:30（周一休息）", "note_en": "Cantonese Opera Art Museum, daily 19:30 (closed Mondays)", "place": "yqf"},
        {"time": "20:30", "go_zh": "🚇 吃完回酒店：永庆坊 → 走到黄沙站 · 6 号线 4 站到北京路站 → 走回宜致酒店 · 约 30 分钟", "go_en": "🚇 Back after dinner: Yongqingfang → walk to Huangsha · Line 6, 4 stops to Beijing Lu → walk to the hotel · about 30 min", "zh": "全家会合吃晚餐", "en": "Dinner together", "note_zh": "恩宁路、永庆坊一带。小孩饿的话可以先吃。吃完回酒店：走到黄沙站，坐 6 号线（往香雪方向）4 站到北京路站；或打车约 15 分钟", "note_en": "Around Enning Road. Kids can eat earlier if hungry. Back to the hotel: walk to Huangsha, Line 6 (towards Xiangxue) 4 stops to Beijing Lu; or a taxi, about 15 min", "eat": true}
      ]
    },
    {
      "id": "d17", "date": "12/17", "wd": "周四", "wde": "Thu", "ymd": "2026-12-17",
      "title": "深圳吃一天", "title_en": "Shenzhen food day",
      "sub": "叫两辆车来回，门口上车、门口下车。累了就找咖啡厅坐一下，用「📍 附近 → 喝的 → ☕ 咖啡」找", "sub_en": "Two ride-hail cars both ways, door to door. If tired, rest at a café — use Near me → Drinks → Coffee",
      "items": [
        {"time": "08:45", "go_zh": "🚗 宜致酒店门口 → 深圳东门步行街（新园路入口）· 约 2 小时", "go_en": "🚗 Hotel door → Dongmen Pedestrian St, Shenzhen (Xinyuan Rd entrance) · about 2 h", "zh": "酒店门口叫两辆车去深圳东门", "en": "Two cars from the hotel to Dongmen, Shenzhen", "note_zh": "滴滴选「花小猪」或「特惠快车」（一辆最多 4 人），目的地填「东门步行街(新园路)」。一辆约 ¥255–275，已经算上另付的过路费约 ¥54。约 2 小时，两辆车可能前后到，在新园路入口集合", "note_en": "In DiDi pick Huaxiaozhu or Special Express (max 4 per car); destination 东门步行街(新园路). About ¥255–275 per car including ~¥54 tolls paid separately. About 2 hours — the cars may arrive apart, meet at the Xinyuan Road entrance", "key": true},
        {"time": "10:45", "zh": "东门小吃", "en": "Dongmen street snacks", "note_zh": "门口下车。少吃一点，留肚子", "note_en": "Dropped right at the street. Eat light, save room", "eat": true, "place": "dongmen"},
        {"time": "12:30", "zh": "午餐：潮汕菜", "en": "Lunch: Teochew food", "note_zh": "卤鹅（只要鹅肉）、蚝烙、鱼丸粿条、炒粿", "note_en": "Braised goose (meat only), oyster omelette, fish ball noodles", "eat": true},
        {"time": "14:30", "go_zh": "🚇 东门 → 老街站上车，坐到 12 号线中山公园站（中间换车看高德）→ D 出口沿南山大道往南走约 500 米到南头古城东门 · 约 1 小时", "go_en": "🚇 Dongmen → board at Laojie, ride to Zhongshan Park on Line 12 (Amap shows the change) → exit D, 500 m south on Nanshan Ave to Nantou east gate · about 1 h", "zh": "南头古城", "en": "Nantou Ancient City", "note_zh": "坐地铁到 12 号线「中山公园」站，D 出口沿南山大道往南走约 500 米到东门（从哪里换 12 号线，看高德）；走不动的话，打车两辆约 ¥80–100。逛老街小店，吃牛奶冰和小吃", "note_en": "Metro to Zhongshan Park on Line 12, exit D, walk about 500 m south along Nanshan Avenue to the east gate (Amap shows where to change to Line 12); or two cars (about ¥80–100 for both). Old streets, little shops, milk shaved ice and snacks", "eat": true, "place": "nantou"},
        {"time": "17:00", "go_zh": "🚗 南头古城 → 打车到深圳湾公园 · 约 15 分钟", "go_en": "🚗 Nantou → taxi to Shenzhen Bay Park · about 15 min", "zh": "深圳湾公园", "en": "Shenzhen Bay Park", "note_zh": "从南头古城打车约 15 分钟。散步看日落", "note_en": "About 15 min by taxi from Nantou. Sunset walk", "place": "szbay"},
        {"time": "18:30", "zh": "晚餐：椰子鸡火锅", "en": "Dinner: coconut chicken hotpot", "note_zh": "", "note_en": "", "eat": true},
        {"time": "20:00", "go_zh": "🚗 餐厅门口 → 宜致酒店（广州北京路步行街店）· 约 2 小时", "go_en": "🚗 Restaurant door → Yizhi Hotel, Guangzhou · about 2 h", "zh": "餐厅门口叫两辆车回广州", "en": "Two cars back to Guangzhou from the restaurant", "note_zh": "目的地填「宜致酒店（广州北京路步行街店）」。约 2 小时，晚上可能会加价，叫车前先看价钱", "note_en": "Destination: 宜致酒店（广州北京路步行街店）. About 2 hours; evening prices may be higher — check before booking", "key": true},
        {"time": "22:00", "zh": "回到酒店", "en": "Back to the hotel", "note_zh": "", "note_en": "", "place": "hotel"}
      ]
    },
    {
      "id": "d18", "date": "12/18", "wd": "周五", "wde": "Fri", "ymd": "2026-12-18",
      "title": "白云山 + 沙河 + 博物馆", "title_en": "Baiyun Mountain, Shahe + museum",
      "sub": "早上上白云山，中午在沙河会合，下午去珠江新城", "sub_en": "Baiyun Mountain in the morning, meet at Shahe at noon, Zhujiang New Town in the afternoon",
      "passport_zh": "今天要带护照：省博物馆进场要用", "passport_en": "Bring your passport today: needed to enter Guangdong Museum",
      "items": [
        {"time": "08:15", "zh": "早餐", "en": "Breakfast", "note_zh": "酒店附近吃粥或肠粉", "note_en": "Congee or rice rolls near the hotel", "eat": true},
        {"time": "08:50", "go_zh": "🚇 宜致酒店 → 走到公园前站 · 2 号线 7 站到白云文化广场站 → 走到白云山南门 · 约 35 分钟", "go_en": "🚇 Hotel → walk to Gongyuanqian · Line 2, 7 stops to Baiyun Cultural Square → walk to Baiyun Mountain south gate · about 35 min", "zh": "坐地铁去白云山", "en": "Metro to Baiyun Mountain", "note_zh": "公园前站坐 2 号线到白云文化广场站，大约 20 分钟。山上比较冷，带外套", "note_en": "Line 2 from Gongyuanqian to Baiyun Cultural Square, about 20 min. Cooler on the mountain — bring a jacket"},
        {"time": "09:15", "zh": "云台花园", "en": "Yuntai Garden", "note_zh": "全部人一起逛。路很平，花坛、喷泉、温室，适合拍照。要买门票", "note_en": "Everyone together. Flat paths, flower beds, fountains and greenhouses. Entry ticket needed", "place": "yuntai"},
        {"time": "10:00", "zh": "分两组上山", "en": "Two groups go up the mountain", "note_zh": "", "note_en": "", "place": "shanding", "split": [
          {"zh": "🚶 走路组", "en": "Walking group", "note_zh": "走路上山顶公园，大约 1–1.5 小时。之后自己走下山到沙河，大家不用等", "note_en": "Hike up to Mountaintop Park (about 1–1.5 hours), then walk down to Shahe on your own — no need for others to wait"},
          {"zh": "🚌 坐车组", "en": "Shuttle group", "note_zh": "坐景区观光车上山顶公园，在上面散步、看广州全景", "note_en": "Take the scenic shuttle up to Mountaintop Park, stroll and enjoy the city view"}]},
        {"time": "11:15", "zh": "坐车组坐观光车下山，去沙河", "en": "Shuttle group rides down, heads to Shahe", "note_zh": "索道停运维修中（12 月中旬才可能恢复），先当作坐不到。下车地点问工作人员，再用高德走去沙河", "note_en": "The cable car is closed for works (may reopen mid-December), so plan without it. Ask staff where the shuttle stops, then use Amap to walk to Shahe"},
        {"time": "11:45", "zh": "沙河", "en": "Shahe", "note_zh": "想买衣服的人逛沙河服装批发。其他人可以在附近找个地方坐下休息。批发档口早上最热闹，中午后有些会比较早收", "note_en": "Clothes shoppers browse the Shahe wholesale market; others rest nearby. Stalls are busiest in the morning; some close early", "place": "shahe"},
        {"time": "12:30", "zh": "全部人在沙河会合", "en": "Everyone meets at Shahe", "note_zh": "在群里约好会合点。走路组没到就先走，之后自己坐地铁来珠江新城", "note_en": "Agree on a meeting spot in the group chat. If the walking group isn't there yet, go ahead — they'll take the metro to Zhujiang New Town", "key": true},
        {"time": "12:40", "go_zh": "🚇 沙河 → 沙河顶站 · 6 号线到区庄，换 5 号线到珠江新城，换 APM 线到大剧院站 → 广东省博物馆一带 · 约 35 分钟", "go_en": "🚇 Shahe → Shaheding · Line 6 to Ouzhuang, Line 5 to Zhujiang New Town, APM to Opera House → Guangdong Museum area · about 35 min", "zh": "坐地铁去珠江新城", "en": "Metro to Zhujiang New Town", "note_zh": "沙河顶站坐 6 号线到区庄，换 5 号线到珠江新城，再换 APM 线到大剧院站，大约 35 分钟", "note_en": "Line 6 from Shaheding to Ouzhuang, Line 5 to Zhujiang New Town, then APM to Opera House, about 35 min"},
        {"time": "13:15", "zh": "午餐", "en": "Lunch", "note_zh": "珠江新城，博物馆附近", "note_en": "In Zhujiang New Town, near the museum", "eat": true},
        {"time": "14:15", "zh": "广东省博物馆", "en": "Guangdong Museum", "note_zh": "免费但要先用微信预约，带护照。16:00 停止入场，周一闭馆", "note_en": "Free but book ahead on WeChat; bring passport. Last entry 16:00, closed Mondays", "key": true, "place": "gdm"},
        {"time": "16:30", "go_zh": "🚶 广东省博物馆 → 花城广场 → 海心沙 · 约 15 分钟", "go_en": "🚶 Guangdong Museum → Huacheng Square → Haixinsha · about 15 min", "zh": "花城广场 → 海心沙", "en": "Huacheng Square → Haixinsha", "note_zh": "散步看日落、广州塔亮灯。20:00 有灯光表演，想看可以留下来", "note_en": "Sunset and Canton Tower lights. Light show at 20:00 if you want to stay", "place": "hxs"},
        {"time": "18:30", "zh": "晚餐", "en": "Dinner", "note_zh": "珠江新城或天河路的商场，想逛街的人吃完可以顺便逛", "note_en": "Malls in Zhujiang New Town or Tianhe Road; shop after dinner if you like", "eat": true},
        {"time": "20:30", "go_zh": "🚇 珠江新城吃饭的商场 → 珠江新城站 · 3 号线 1 站到体育西路，换 1 号线 5 站到公园前站 → 走回宜致酒店 · 约 35 分钟。在天河城、正佳广场吃的话，直接从体育西路站坐 1 号线", "go_en": "🚇 Mall in Zhujiang New Town → Zhujiang New Town station · Line 3, 1 stop to Tiyu Xilu, Line 1, 5 stops to Gongyuanqian → walk to the hotel · about 35 min. From Teemall or Grandview, take Line 1 straight from Tiyu Xilu", "zh": "回酒店", "en": "Back to the hotel", "note_zh": "珠江新城站坐 3 号线 1 站到体育西路，换 1 号线（往西塱方向）5 站到公园前，约 25 分钟。在天河路的商场吃的话，直接在体育西路站坐 1 号线", "note_en": "Line 3 from Zhujiang New Town 1 stop to Tiyu Xilu, then Line 1 (towards Xilang) 5 stops to Gongyuanqian, about 25 min. If you ate on Tianhe Road, take Line 1 straight from Tiyu Xilu", "place": "hotel"}
      ]
    },
    {
      "id": "d19", "date": "12/19", "wd": "周六", "wde": "Sat", "ymd": "2026-12-19",
      "title": "佛山 + 顺德", "title_en": "Foshan + Shunde",
      "sub": "早出晚归的一天，地铁来回", "sub_en": "A long day out by metro",
      "items": [
        {"time": "08:30", "zh": "早餐", "en": "Breakfast", "note_zh": "肠粉或粥", "note_en": "Rice rolls or congee", "eat": true},
        {"time": "09:00", "go_zh": "🚇 地铁的话：宜致酒店 → 公园前站 · 1 号线到西塱，换广佛线到祖庙站 → 走到祖庙 · 约 1 小时", "go_en": "🚇 By metro: Hotel → Gongyuanqian · Line 1 to Xilang, Guangfo Line to Zumiao → walk to Ancestral Temple · about 1 h", "zh": "去佛山", "en": "To Foshan", "note_zh": "坐地铁还是坐车，在「吃什么」页投票决定（价钱都写在里面）。地铁：1 号线到西朗，换广佛线到祖庙站，大约 1 小时", "note_en": "Metro or cars — vote on the Food page (prices are listed there). Metro: Line 1 to Xilang, Guangfo Line to Zumiao, about 1 hour", "vote": true},
        {"time": "10:00", "zh": "佛山祖庙", "en": "Foshan Ancestral Temple", "note_zh": "看醒狮和功夫表演", "note_en": "Lion dance and kung fu show", "place": "zumiao"},
        {"time": "12:00", "zh": "午餐：岭南天地", "en": "Lunch at Lingnan Tiandi", "note_zh": "吃轻一点，鱼腐、云吞面、点心，留肚子给顺德", "note_en": "Light lunch: fish puffs, wonton noodles, dim sum", "eat": true, "place": "lntd"},
        {"time": "13:30", "go_zh": "🚇 地铁的话：祖庙站 · 广佛线到东平，换佛山 3 号线到大良站 → 清晖园一带 · 约 1 小时", "go_en": "🚇 By metro: Zumiao · Guangfo Line to Dongping, Foshan Line 3 to Daliang → Qinghui Garden area · about 1 h", "zh": "去顺德", "en": "To Shunde", "note_zh": "看投票结果：坐车约 40 分钟；地铁是广佛线到东平站，换 3 号线到大良，大约 1 小时", "note_en": "Depends on the vote: about 40 min by car; by metro, Guangfo Line to Dongping, then Foshan Line 3 to Daliang, about 1 hour"},
        {"time": "14:30", "zh": "清晖园", "en": "Qinghui Garden", "note_zh": "17:00 停止入园", "note_en": "Last entry 17:00", "place": "qhy"},
        {"time": "16:00", "zh": "甜品 + 华盖路", "en": "Dessert + Huagai Road", "note_zh": "民信双皮奶、姜撞奶，逛华盖路步行街", "note_en": "Minxin double-skin milk, ginger milk curd, then the pedestrian street", "eat": true, "place": "huagai"},
        {"time": "17:30", "zh": "晚餐：顺德菜", "en": "Dinner: Shunde food", "note_zh": "煎焗鱼嘴、炸牛奶、蒸鱼、啫啫鸡。鱼生点一小份给大人试", "note_en": "Fish, fried milk, sizzling chicken. Raw fish salad is a small order for adults", "eat": true},
        {"time": "19:30", "go_zh": "🚇 地铁的话：大良站 · 3 号线到东平，换广佛线到西塱，换 1 号线到公园前站 → 走回宜致酒店 · 约 1.5 小时", "go_en": "🚇 By metro: Daliang · Line 3 to Dongping, Guangfo Line to Xilang, Line 1 to Gongyuanqian → walk to the hotel · about 1.5 h", "zh": "回广州", "en": "Back to Guangzhou", "note_zh": "看投票结果：坐车约 1 小时到酒店门口；地铁约 1.5 小时", "note_en": "Depends on the vote: about 1 hour by car to the hotel door, or 1.5 hours by metro"},
        {"time": "21:00", "zh": "回到酒店", "en": "Back to the hotel", "note_zh": "", "note_en": "", "place": "hotel"}
      ]
    },
    {
      "id": "d20", "date": "12/20", "wd": "周日", "wde": "Sun", "ymd": "2026-12-20",
      "title": "水上茶居 + 老城 + 告别晚餐", "title_en": "River dim sum, old town + farewell dinner",
      "sub": "早上船上吃早茶，晚上早点睡，明天凌晨出发", "sub_en": "Dim sum on the river; early night — we leave before dawn",
      "passport_zh": "今天要带护照：坐船可能要看", "passport_en": "Bring your passport today: the boat may ask for it",
      "items": [
        {"time": "08:00", "go_zh": "🚶 宜致酒店 → 沿北京路往南走到天字码头 · 约 15 分钟", "go_en": "🚶 Hotel → walk south down Beijing Rd to Tianzi Pier · about 15 min", "zh": "走去天字码头", "en": "Walk to Tianzi Pier", "note_zh": "提早 20 分钟取号登船，带护照", "note_en": "Collect boarding numbers 20 minutes early; bring passports", "place": "tianzi"},
        {"time": "08:30", "zh": "水上茶居：船上吃早茶", "en": "Dim sum cruise on the Pearl River", "note_zh": "开到广州塔、猎德大桥再回来，大约 2 小时。要先买团购、提前一天预约", "note_en": "Out to Canton Tower and Liede Bridge and back, about 2 hours. Buy the deal and book a day ahead", "eat": true, "key": true, "place": "tianzi"},
        {"time": "10:30", "go_zh": "🚇 天字码头 → 走到海珠广场站 · 6 号线 4 站到东山口站 → 出站就是东山口 · 约 20 分钟", "go_en": "🚇 Tianzi Pier → walk to Haizhu Square station · Line 6, 4 stops to Dongshankou → you're there · about 20 min", "zh": "下船，坐地铁去东山口", "en": "Metro to Dongshankou", "note_zh": "从天字码头走到海珠广场站（约 5 分钟），坐 6 号线（往香雪方向）4 站到东山口", "note_en": "Walk from Tianzi Pier to Haizhu Square station (about 5 min), Line 6 (towards Xiangxue) 4 stops to Dongshankou"},
        {"time": "11:00", "zh": "东山口：慢慢逛", "en": "Dongshankou: a slow wander", "note_zh": "新河浦的老洋房、庙前西街的小店和潮牌店，很好拍照。逛累了就喝咖啡，午餐也在这里吃", "note_en": "Old villas around Xinhepu, small shops and local labels on Miaoqian West Street — very photogenic. Coffee when tired; lunch here too", "place": "dsk"},
        {"time": "13:30", "go_zh": "🚇 东山口站 · 6 号线 5 站到一德路站 → 一德路干货街 · 约 20 分钟", "go_en": "🚇 Dongshankou · Line 6, 5 stops to Yide Lu → Yide Road dried-goods street · about 20 min", "zh": "回酒店附近：最后买手信", "en": "Back near the hotel: last gift shopping", "note_zh": "东山口站坐 6 号线（往浔峰岗方向）5 站到一德路站。一德路买海味干货（瑶柱、虾米、花胶，长辈最爱），柏众零食市场有全场 9.9 元的店，高第街买袜子、睡衣。都在酒店走路 10 分钟内，买完直接拿回酒店。肉干和有肉的零食不能带回马来西亚", "note_en": "Line 6 from Dongshankou (towards Xunfenggang) 5 stops to Yide Lu. Yide Road for dried seafood (scallops, shrimp, fish maw — elders love these), Baizhong snack market (some everything-¥9.9 shops), Gaodi Street for socks and pyjamas. All within a 10-min walk of the hotel. Meat jerky and meat snacks can't go into Malaysia", "place": "yide"},
        {"time": "16:00", "zh": "回酒店收拾行李", "en": "Back to the hotel, pack", "note_zh": "顺便买好明早的面包和水", "note_en": "Buy bread and water for tomorrow morning", "place": "hotel"},
        {"time": "18:00", "zh": "告别晚餐：粤菜酒家", "en": "Farewell dinner: Cantonese restaurant", "note_zh": "烧鹅、白切鸡、清蒸鱼、白灼虾、啫啫煲、甜品", "note_en": "Roast goose, chicken, steamed fish, prawns, claypot, dessert", "eat": true},
        {"time": "20:00", "zh": "回酒店，早点睡", "en": "Back to the hotel, sleep early", "note_zh": "预约好明天 04:15 的车（人多叫两辆或 6 座车）", "note_en": "Book a car for 04:15 tomorrow (two cars or a 6-seater)", "key": true, "place": "hotel"}
      ]
    },
    {
      "id": "d21", "date": "12/21", "wd": "周一", "wde": "Mon", "ymd": "2026-12-21",
      "title": "回家", "title_en": "Flying home",
      "sub": "凌晨出发，地铁还没开，要叫车", "sub_en": "Very early start: the metro is not running yet, so we take a car",
      "passport_zh": "今天要带护照：坐飞机回家", "passport_en": "Bring your passport today: flying home",
      "items": [
        {"time": "03:45", "zh": "起床", "en": "Wake up", "note_zh": "", "note_en": ""},
        {"time": "04:15", "go_zh": "🚗 宜致酒店门口 → 白云机场 T2 · 约 1 小时", "go_en": "🚗 Hotel door → Baiyun Airport T2 · about 1 h", "zh": "叫车离开酒店", "en": "Leave the hotel by car", "note_zh": "去白云机场 T2，大约 1 小时", "note_en": "To Baiyun Airport T2, about 1 hour", "key": true, "place": "hotel"},
        {"time": "05:15", "zh": "到机场办登机", "en": "Check in at T2", "note_zh": "办登机、托运行李、过安检，在机场吃早餐", "note_en": "Check in, bags, security; breakfast at the airport", "eat": true, "place": "airport"},
        {"time": "08:05", "zh": "起飞 CZ349", "en": "Flight CZ349 departs", "note_zh": "", "note_en": ""},
        {"time": "12:20", "zh": "抵达吉隆坡 KLIA T1", "en": "Arrive KLIA T1", "note_zh": "", "note_en": ""}
      ]
    }
  ]
};
