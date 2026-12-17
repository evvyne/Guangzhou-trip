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
    "hotel":    {"short": "🏨 宜致酒店", "en": "Yizhi Hotel", "name": "宜致酒店（北京路步行街店）", "lat": 23.1247, "lng": 113.2718, "amap": "宜致酒店(广州北京路步行街店)", "addr": "越秀区文明路38号", "city": "广州", "approx": true},
    "hotel2":   {"short": "🏨 波普格酒店", "en": "PLOG Hotel", "name": "波普格酒店 PLOG（惠福东路455号景腾商业大厦5楼）", "lat": 23.121177, "lng": 113.266597, "amap": "波普格酒店 惠福东路", "city": "广州"},
    "airport":  {"short": "白云机场", "en": "Airport", "name": "白云机场 T2", "lat": 23.3921, "lng": 113.3014, "amap": "广州白云国际机场T2航站楼", "city": "广州"},
    "cmh":      {"short": "中山纪念堂", "en": "Sun Yat-sen Hall", "name": "中山纪念堂", "lat": 23.1334886, "lng": 113.2646612, "amap": "中山纪念堂", "city": "广州"},
    "yuexiu":   {"short": "越秀公园", "en": "Yuexiu Park", "name": "越秀公园", "lat": 23.140349, "lng": 113.268062, "amap": "越秀公园", "city": "广州"},
    "liuhua":   {"short": "流花湖公园", "en": "Liuhua Lake", "name": "流花湖公园", "lat": 23.13618, "lng": 113.24982, "amap": "流花湖公园", "city": "广州"},
    "bjl":      {"short": "北京路", "en": "Beijing Road", "name": "北京路步行街", "lat": 23.127168, "lng": 113.268742, "amap": "北京路步行街主入口（中山路口）", "city": "广州", "navfix": true, "navtip": "老巷岔路多，主入口牌坊进去就是千年古道和老街"},
    "tianzi":   {"short": "天字码头", "en": "Tianzi Pier", "name": "天字码头", "lat": 23.1147692, "lng": 113.2710021, "amap": "天字码头", "city": "广州"},
    "chenjia":  {"short": "陈家祠", "station": "陈家祠", "en": "Chen Clan Academy", "name": "陈家祠", "lat": 23.1262, "lng": 113.2453, "amap": "陈家祠正门（中山七路）", "city": "广州", "navfix": true, "navtip": "直接搜容易导到侧巷或停车场；地铁 1 号线陈家祠站 D 口出来直达"},
    "sxj":      {"short": "上下九", "en": "Shangxiajiu", "name": "上下九步行街", "lat": 23.11395, "lng": 113.24668, "amap": "上下九步行街", "city": "广州"},
    "ssh":      {"short": "十三行", "en": "Shisanhang", "name": "十三行服装批发（新中国大厦一带）", "lat": 23.1112, "lng": 113.2515, "amap": "十三行新中国大厦", "city": "广州", "approx": true},
    "shamian":  {"short": "沙面", "en": "Shamian Island", "name": "沙面", "lat": 23.1067982, "lng": 113.2447706, "amap": "沙面岛东入口（黄沙站）", "city": "广州", "navfix": true, "navtip": "沙面范围很长，容易导到桥对面；地铁 1/6 号线黄沙站 E/F 口出来过桥就是"},
    "yqf":      {"short": "永庆坊", "en": "Yongqingfang", "name": "永庆坊", "lat": 23.11481, "lng": 113.23737, "amap": "永庆坊主入口（恩宁路）", "city": "广州", "navfix": true, "navtip": "片区很大，直接搜容易带到停车场或居民区，主入口进去才是骑楼老街和月亮桥"},
    "gzs":      {"short": "广州南站", "en": "Guangzhou South Stn", "name": "广州南站", "lat": 22.989053, "lng": 113.269698, "amap": "广州南站", "city": "广州"},
    "dongmen":  {"short": "东门", "en": "Dongmen", "name": "东门步行街", "lat": 22.54661, "lng": 114.11946, "amap": "东门步行街", "city": "深圳"},
    "igc":      {"short": "天汇广场 igc", "en": "igc (Tianhui Plaza)", "name": "天汇广场igc", "lat": 23.1197, "lng": 113.3365, "amap": "天汇广场igc", "city": "广州", "approx": true},
    "wlh":      {"short": "万菱汇", "en": "OneLink Walk", "name": "万菱汇", "lat": 23.1335, "lng": 113.3315, "amap": "万菱汇", "city": "广州", "approx": true},
    "yuyin":    {"short": "余荫山房", "en": "Yuyin Shanfang", "name": "余荫山房", "lat": 22.9930, "lng": 113.3990, "amap": "余荫山房", "city": "广州", "approx": true},
    "jiangjun": {"short": "将军东电器城", "en": "Jiangjun East electronics mall", "name": "将军东电器城", "lat": 23.1268, "lng": 113.2660, "amap": "将军东电器城", "city": "广州", "approx": true},
    "ssth":     {"short": "时尚天河", "en": "Fashion Tianhe", "name": "时尚天河", "lat": 23.1385, "lng": 113.3245, "amap": "时尚天河", "city": "广州", "approx": true, "station": "体育西路"},
    "dmxc2":    {"short": "动漫星城", "en": "Animation City", "name": "动漫星城", "lat": 23.1262, "lng": 113.2668, "amap": "动漫星城", "city": "广州", "approx": true, "station": "公园前"},
    "teemall":  {"short": "天河城 / 天环", "en": "Teemall / Parc Central", "name": "天河城", "lat": 23.1325, "lng": 113.3225, "amap": "天河城", "city": "广州", "approx": true},
    "dmxc":     {"short": "动漫星城", "en": "Anime Star City", "name": "动漫星城", "lat": 23.1262, "lng": 113.2650, "amap": "动漫星城", "city": "广州", "approx": true},
    "shengyuan":{"short": "圣源摄影器材城", "en": "Shengyuan Photography City", "name": "圣源摄影器材城", "lat": 23.1226, "lng": 113.2860, "amap": "圣源摄影器材城", "city": "广州", "approx": true},
    "jxnail":   {"short": "锦喜美甲", "en": "JX Nail", "name": "白云万象汇", "lat": 23.1905, "lng": 113.2690, "amap": "百信领寓", "city": "广州", "approx": true},
    "huaxia":   {"short": "华厦大酒店（乐陶轩）", "en": "Huaxia Hotel (Le Tao Xuan)", "name": "华厦大酒店", "lat": 23.1155, "lng": 113.2705, "amap": "广州华厦大酒店", "city": "广州", "approx": true},
    "julong":   {"short": "聚龙古村", "en": "Julong Village", "name": "聚龙古村（荔湾芳村）", "lat": 23.0963, "lng": 113.2349, "amap": "聚龙村 荔湾区", "city": "广州", "approx": true},
    "xihua":    {"short": "西华路", "en": "Xihua Road", "name": "西华路（吃货一条街，陈家祠北边）", "lat": 23.1310, "lng": 113.2490, "amap": "西华路（中山七路口段）", "city": "广州", "approx": true, "navfix": true, "navtip": "直接搜容易导到居民区，这个定位才是老店扎堆那条"},
    "ronghua":  {"short": "荣华楼", "en": "Wing Wah Lau", "name": "荣华楼", "lat": 23.1248, "lng": 113.2492, "amap": "荣华楼 龙津东路", "city": "广州", "approx": true},
    "nantou":   {"short": "南头古城", "en": "Nantou Old Town", "name": "南头古城", "lat": 22.540857, "lng": 113.920009, "amap": "南头古城", "city": "深圳"},
    "szbay":    {"short": "深圳湾公园", "en": "Shenzhen Bay Park", "name": "深圳湾公园", "lat": 22.506537, "lng": 113.95348, "amap": "深圳湾公园", "city": "深圳"},
    "shahe":    {"short": "沙河", "en": "Shahe market", "name": "沙河万佳服装批发", "lat": 23.1504921, "lng": 113.3087935, "amap": "万佳服装批发广场", "city": "广州"},
    "yide":     {"short": "一德路", "en": "Yide Road", "name": "一德路", "lat": 23.11323, "lng": 113.25965, "amap": "一德路", "city": "广州"},
    "yuntai":   {"short": "云台花园", "en": "Yuntai Garden", "name": "白云山 云台花园", "lat": 23.157333, "lng": 113.294057, "amap": "云台花园", "city": "广州"},
    "shanding": {"short": "白云山山顶", "en": "Baiyun Mtn top", "name": "白云山 山顶公园", "lat": 23.172004, "lng": 113.300079, "amap": "白云山山顶公园", "city": "广州"},
    "church":   {"short": "圣心大教堂", "en": "Sacred Heart Cathedral", "name": "石室圣心大教堂", "lat": 23.1150769, "lng": 113.2645959, "amap": "石室圣心大教堂正门（一德路）", "city": "广州", "navfix": true, "navtip": "只搜名字会导到侧巷居民区，正门广场拍全景最好"},
    "gdm":      {"short": "省博物馆", "en": "Guangdong Museum", "name": "广东省博物馆", "lat": 23.114825, "lng": 113.326861, "amap": "广东省博物馆西门（珠江东路）", "city": "广州", "navfix": true, "navtip": "直接搜常跳到停车场侧门，西门散客通道就是检票入口"},
    "hxs":      {"short": "海心沙", "en": "Haixinsha", "name": "海心沙", "lat": 23.1114573, "lng": 113.3246734, "amap": "海心沙亚运公园", "city": "广州"},
    "mingguan": {"short": "名冠服装城", "en": "Mingguan clothing mall", "name": "名冠服装城（昌岗）", "lat": 23.0975, "lng": 113.276, "approx": true, "amap": "名冠服装批发城", "city": "广州", "station": "昌岗"},
    "hefeng":   {"short": "和丰大厦", "en": "Hefeng Building", "name": "和丰大厦 12 楼 1205（叠景路）", "lat": 23.0905, "lng": 113.3055, "approx": true, "amap": "和丰大厦 叠景路", "city": "广州"},
    "jnx":      {"short": "江南西", "en": "Jiangnanxi", "name": "江南西", "lat": 23.104, "lng": 113.2725, "approx": true, "amap": "江南西", "city": "广州", "station": "江南西"},
    "dadushi":  {"short": "大都市鞋城", "en": "Dadushi shoe mall", "name": "大都市鞋城（三元里）", "lat": 23.1545, "lng": 113.2605, "approx": true, "amap": "大都市鞋城 三元里", "city": "广州"},
    "apm":      {"short": "apM", "en": "apM", "name": "apM 时代国际（广州火车站）", "lat": 23.1475, "lng": 113.26, "approx": true, "amap": "apM 时代国际服装城", "city": "广州", "station": "广州火车站"},
    "gaodi":    {"short": "高第街", "en": "Gaodi Street", "name": "高第街", "lat": 23.1192, "lng": 113.2684, "amap": "高第街", "city": "广州"},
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
        {"time": "16:45", "go_zh": "🚇 宜致酒店 → 公园前站 · 1 号线到体育西路，换 3 号线 1 站到珠江新城，换 5 号线 1 站到猎德站 → B 出口地下通道直接进天汇广场 igc · 约 40 分钟。打车约 25 分钟", "go_en": "🚇 Hotel → Gongyuanqian · Line 1 to Tiyu Xilu, Line 3, 1 stop to Zhujiang New Town, Line 5, 1 stop to Liede → exit B tunnel straight into igc · about 40 min. Taxi about 25 min", "zh": "全家去天汇广场 igc", "en": "Everyone to igc (Tianhui Plaza)", "note_zh": "", "note_en": ""},
        {"time": "17:30", "zh": "天汇广场 igc：逛街拍照", "en": "igc: shopping and photos", "note_zh": "igc 外墙像钻石，晚上亮灯很好拍", "note_en": "igc's faceted glass front lights up at night — great for photos", "place": "igc"},
        {"time": "18:30", "go_zh": "🚗 天汇广场 igc → 华厦大酒店（海珠广场，侨光路 8 号）· 打车约 25 分钟。叫两辆车", "go_en": "🚗 igc → Huaxia Hotel (Haizhu Square, 8 Qiaoguang Rd) · about 25 min by taxi. Two cars", "zh": "晚餐：跟亲戚吃饭（乐陶轩）", "en": "Dinner with relatives (Le Tao Xuan)", "note_zh": "越秀区侨光路 8 号，就是海珠广场旁边的华厦大酒店，江边，离天字码头几百米。从北京路往南走到底就到", "note_en": "8 Qiaoguang Road, Yuexiu — the Huaxia Hotel (Hotel Landmark Canton) by Haizhu Square, on the river a few hundred metres from Tianzi Pier. Walk south to the end of Beijing Road", "place": "huaxia"},
        {"time": "20:00", "go_zh": "🚇 华厦大酒店 → 走到海珠广场站 · 2 号线 1 站到公园前站，出站就是动漫星城 · 约 15 分钟（走路沿北京路约 20 分钟）", "go_en": "🚇 Huaxia Hotel → walk to Haizhu Square station · Line 2, 1 stop to Gongyuanqian, exits lead into Anime Star City · about 15 min (or a 20-min walk up Beijing Road)", "zh": "动漫星城：逛街", "en": "Anime Star City: shopping", "note_zh": "在公园前地铁站下面的地下商场，分东区和西区，中间隔着地铁站。东区 B2 有 animate，B1 有万代魂（TAMASHII NATIONS）；西区 B2 有动漫书店、Tomica，B1 多数是吃喝。上面就是人民公园。几点关门去之前在高德或点评看一下", "note_en": "Underground mall under Gongyuanqian station, split into East and West zones with the station in between. East B2 has animate, East B1 has TAMASHII NATIONS (Bandai); West B2 has anime bookshops and Tomica, West B1 is mostly food. People's Park is above. Check closing time on Amap or Dianping first", "place": "dmxc"},
        {"time": "21:30", "go_zh": "🚶 动漫星城 → 走回宜致酒店 · 约 10 分钟", "go_en": "🚶 Anime Star City → walk to the hotel · about 10 min", "zh": "回酒店", "en": "Back to the hotel", "note_zh": "", "note_en": "", "place": "hotel"}
      ]
    },
    {
      "id": "d16", "date": "12/16", "wd": "周三", "wde": "Wed", "ymd": "2026-12-16",
      "title": "荔湾老城 + 永庆坊", "title_en": "Old Liwan + Yongqingfang",
      "sub": "下午分两组，晚上一起吃饭", "sub_en": "Two groups in the afternoon, dinner together",
      "items": [
                {"time": "08:30", "go_zh": "🚇 宜致酒店 → 走到公园前站 · 1 号线 3 站到长寿路站 → 走到茶楼 · 约 30 分钟", "go_en": "🚇 Hotel → walk to Gongyuanqian · Line 1, 3 stops to Changshou Lu → walk to the tea house · about 30 min", "zh": "早茶：荔湾", "en": "Dim sum in Liwan", "note_zh": "公园前站坐 1 号线（往西塱方向）3 站到长寿路站，出站沿宝华路走约 10 分钟。例如禄运、宝汉", "note_en": "Line 1 from Gongyuanqian (towards Xilang) 3 stops to Changshou Lu, then about 10 min walk along Baohua Road. e.g. Luk Wan or Bao Han", "eat": true},
        {"time": "10:30", "go_zh": "🚇 茶楼 → 长寿路站 · 1 号线 1 站到陈家祠站 → 出站就是陈家祠 · 约 15 分钟", "go_en": "🚇 Tea house → Changshou Lu · Line 1, 1 stop to Chen Clan Academy station → right outside · about 15 min", "zh": "陈家祠", "en": "Chen Clan Academy", "note_zh": "慢慢看大约 2 小时。周二闭馆，周三有开。17:00 停止进场", "note_en": "Allow about 2 hours. Closed Tuesdays, open today. Last entry 17:00", "place": "chenjia"},
        {"time": "12:30", "go_zh": "🚶 陈家祠 → 往北走到西华路 · 约 10 分钟", "go_en": "🚶 Chen Clan Academy → walk north to Xihua Road · about 10 min", "zh": "午餐：西华路小吃街（陈家祠旁边）", "en": "Lunch: Xihua Road snack street (next to Chen Clan Academy)", "note_zh": "你说要加的。边走边吃：诚成煎饺、整只乳鸽、华记石磨肠粉、鸡蛋仔、芝麻糊。打开「附近逛逛」能看到每家。导航要搜「西华路（中山七路口段）」，直接搜「西华路美食街」容易导到居民区（小红书帖子说的）", "note_en": "Added as you asked. Snack as you walk: potstickers, fried squab, rice rolls, egg waffles, sesame paste — see Nearby. Navigate to “西华路（中山七路口段）”; searching the food street name can send you into a housing estate (tip from a Xiaohongshu post)", "eat": true, "place": "xihua"},
                {"time": "13:30", "go_zh": "🚕 西华路 → 十三行（新中国大厦）· 打车约 15 分钟", "go_en": "🚕 Xihua Road → Shisanhang (Xinzhongguo Building) · taxi about 15 min", "zh": "十三行：服装批发", "en": "Shisanhang clothing wholesale", "note_zh": "15:00 左右开始收。要砍价，一般不能试穿、不能退。人多，看好包包和手机", "note_en": "Stalls start closing around 15:00. Haggle; usually no fitting or returns. Crowded — watch your bag and phone", "place": "ssh"},
{"time": "14:45", "go_zh": "🚶 十三行 → 上下九 · 约 15 分钟", "go_en": "🚶 Shisanhang → Shangxiajiu · about 15 min", "zh": "上下九：工厂店", "en": "Shangxiajiu factory shops", "note_zh": "认准麦当劳那栋楼：侧面和二楼有 25 元起的工厂店，29 / 39 元一口价，不用砍价。多比较三家再买，只能换不能退", "note_en": "Look for the McDonald's building: its side entrance and 2nd floor have factory shops from ¥25, fixed ¥29 / ¥39, no haggling. Compare three shops first; exchange only, no refunds", "place": "sxj"},
                {"time": "15:30", "go_zh": "🚶 上下九 → 永庆坊 · 约 10 分钟", "go_en": "🚶 Shangxiajiu → Yongqingfang · about 10 min", "zh": "分组：拍照 / 下午茶", "en": "Split up: photo shoot / afternoon tea", "note_zh": "拍照的人在永庆坊旅拍店，其他人自由。19:00 全部在荣华楼会合", "note_en": "Photo people at the Yongqingfang studio, everyone else free. All meet at Wing Wah Lau at 19:00", "place": "yqf", "split": [{"zh": "拍照组（2 个人）：15:30 到店", "en": "Photo pair: at the studio 15:30", "note_zh": "15:30 化妆换装，大约 16:00–17:00 拍日景", "note_en": "Make-up and costume from 15:30, shoot about 16:00–17:00"}, {"zh": "Evvyne：16:30 到店，拍夜景", "en": "Evvyne: studio 16:30, night shoot", "note_zh": "16:30 化妆换装，天黑大约 17:45，拍夜景到 18:45 左右（时间是估的）。拍完走去荣华楼约 15 分钟，晚一点到也没关系", "note_en": "Make-up from 16:30; it gets dark around 17:45, shoot till about 18:45 (estimated). 15-min walk to dinner — fine to arrive a bit late"}, {"zh": "其他人：荣华楼下午茶 + 粤剧", "en": "Everyone else: tea + opera at Wing Wah Lau", "note_zh": "🤔 估计的：粤剧只到 4:30，所以 15:30 先去荣华楼饮下午茶看粤剧，看完回酒店休息或在永庆坊慢慢逛。先打电话问下午茶几点开、要不要订位。不想去就照旧吃双皮奶、姜撞奶", "note_en": "🤔 Best guess: the opera ends at 4:30, so go to Wing Wah Lau at 15:30 for tea and opera, then rest or wander Yongqingfang. Phone first to check afternoon hours. Or just have double-skin milk as planned"}]},
        {"time": "19:00", "go_zh": "🚶 永庆坊 → 沿恩宁路、龙津西路走到荣华楼（龙津东路 714 号）· 约 15 分钟", "go_en": "🚶 Yongqingfang → walk along Enning Rd and Longjin Rd to Wing Wah Lau (714 Longjin East Rd) · about 15 min", "zh": "晚餐：荣华楼（全家会合）", "en": "Dinner at Wing Wah Lau (everyone together)", "note_zh": "⚠️ 粤剧只到下午 4:30（你说的），晚上 7 点来已经没有粤剧了。所以改成其他人 15:30 先来下午茶看粤剧（见 15:30）。拍夜景的人 19:00 后才到。17:00–22:00 开，人多先打电话订位。人均约 ¥73。一楼的饼和酥点可以买当手信", "note_en": "⚠️ The Cantonese opera only runs until 4:30pm (per Evvyne) — none at dinner time. So the others come at 15:30 for tea and opera (see 15:30). The night-shoot person arrives after 19:00. Open 17:00–22:00; phone to book. About ¥73 a head. Ground-floor pastries make good gifts", "key": true, "place": "ronghua"},
        {"time": "21:00", "go_zh": "🚇 荣华楼 → 走到陈家祠站（C 出口约 550 米）· 1 号线（往广州东站方向）2 站到公园前站 → 走回宜致酒店 · 约 25 分钟。或打车约 15 分钟", "go_en": "🚇 Wing Wah Lau → walk to Chen Clan Academy station (exit C, about 550 m) · Line 1 (towards Guangzhou East) 2 stops to Gongyuanqian → walk to the hotel · about 25 min. Or a taxi, about 15 min", "zh": "补去：动漫星城 + 北京路夜景，然后回酒店", "en": "Catch up: Anime Star City + Beijing Road at night, then the hotel", "note_zh": "12/15 没去到的补在这里（估计的）。在公园前站下车，出站就是动漫星城，逛到大约 21:45（几点关门没确认）；再沿北京路走回酒店约 10 分钟。太累就直接回酒店", "note_en": "Catching up what we missed on 12/15 (best guess). Get off at Gongyuanqian — the exits lead into Anime Star City; browse till about 21:45 (closing time not confirmed), then walk down Beijing Road to the hotel, about 10 min. Too tired? Go straight back", "place": "dmxc"}
      ]
    },
    {
      "id": "d17", "date": "12/17", "wd": "周四", "wde": "Thu", "ymd": "2026-12-17",
      "title": "批发市场购物日", "title_en": "Wholesale shopping day",
      "sub": "沙河，十三行，下午海珠，晚上北京路", "sub_en": "Shahe, Shisanhang, Haizhu in the afternoon, Beijing Road at night", "routeimg": "d17-route.png",
      "items": [
        {"time": "07:30", "zh": "早餐", "en": "Breakfast", "note_zh": "酒店附近，吃快一点", "note_en": "Near the hotel, keep it quick", "eat": true, "vote": true},
        {"time": "10:50", "go_zh": "🚇 北京路站 · 6 号线（往香雪）6 站到沙河顶站 → 走约 8 分钟 · 共约 30 分钟（打车约 20 分钟）", "go_en": "🚇 Beijing Lu · Line 6, 6 stops to Shaheding → 8 min walk · about 30 min (taxi ~20 min)", "zh": "沙河 + 南城 + 沙河广场", "en": "Shahe, Nancheng + Shahe Plaza", "note_zh": "中午后会收，先逛。南城大部分不零售，清仓期可以捡漏；沙河广场有人讲价 240 元买了 5 件", "note_en": "Closes after noon. Nancheng mostly wholesale; Shahe Plaza: 5 pieces for ¥240 after haggling", "place": "shahe"},
        {"time": "12:45", "go_zh": "🚇 沙河顶站 · 6 号线（往浔峰岗）9 站到文化公园站 · 约 35 分钟（打车约 25 分钟）", "go_en": "🚇 Shaheding · Line 6, 9 stops to Wenhua Gongyuan · about 35 min (taxi ~25 min)", "zh": "午餐：十三行一带", "en": "Lunch: around Shisanhang", "note_zh": "吃快一点", "note_en": "Keep it quick", "eat": true, "vote": true},
        {"time": "13:15", "zh": "十三行", "en": "Shisanhang", "note_zh": "15:00 左右开始收档。外面多数是男装，楼里面是女装", "note_en": "Stalls start closing around 15:00. Mostly menswear outside, womenswear inside", "place": "ssh"},
        {"time": "14:45", "go_zh": "🚇 文化公园站 · 6 号线 2 站到海珠广场，换 2 号线 2 站到江南西站 · 约 25 分钟（打车约 10 分钟）", "go_en": "🚇 Wenhua Gongyuan · Line 6, 2 stops to Haizhu Square, Line 2, 2 stops to Jiangnanxi · about 25 min (taxi ~10 min)", "zh": "江南西：100 元 4 件", "en": "Jiangnanxi: 4 items for ¥100", "note_zh": "可以试穿，逛得舒服", "note_en": "Try-on OK, comfortable to browse", "place": "jnx"},
        {"time": "15:45", "go_zh": "🚇 江南西站 · 2 号线 1 站到昌岗站 → 走到名冠 · 约 15 分钟（走路约 12 分钟）", "go_en": "🚇 Jiangnanxi · Line 2, 1 stop to Changgang → walk · about 15 min (or 12 min walk)", "zh": "名冠服装城 + 西市大街", "en": "Mingguan clothing mall + Xishi Street", "note_zh": "大部分可以零售。旁边西市大街的路边小店更便宜，很多是工厂尾货", "note_en": "Most stalls sell retail. The roadside shops on Xishi Street next door are cheaper", "place": "mingguan"},
        {"time": "16:45", "go_zh": "🚇 昌岗站 · 8 号线 3 站到鹭江站 → 走约 10 分钟到和丰大厦（海珠万达广场旁边）· 约 25 分钟（打车约 10 分钟）", "go_en": "🚇 Changgang · Line 8, 3 stops to Lujiang → 10 min walk · about 25 min (taxi ~10 min)", "zh": "和丰大厦 12 楼 1205：十三行厂家清仓", "en": "Hefeng Building Rm 1205: factory clearance", "note_zh": "女装，可以随意试穿，价钱「几十吧」", "note_en": "Womenswear, try-on OK, tens of yuan", "place": "hefeng"},
        {"time": "17:45", "go_zh": "🚇 鹭江站 · 8 号线 3 站到昌岗，换 2 号线 3 站到海珠广场，换 6 号线 1 站到北京路站 · 约 45 分钟（打车约 20 分钟）", "go_en": "🚇 Lujiang · Line 8 to Changgang, Line 2 to Haizhu Square, Line 6 to Beijing Lu · about 45 min (taxi ~20 min)", "zh": "回酒店放东西", "en": "Back to the hotel to drop bags", "note_zh": "", "note_en": "", "place": "hotel"},
        {"time": "18:15", "go_zh": "🚶 宜致酒店 → 高第街 · 走路约 5 分钟", "go_en": "🚶 Hotel → Gaodi Street · 5 min walk", "zh": "高第街尾货夜市", "en": "Gaodi Street night clearance market", "note_zh": "有些档口 19:30 就收，先逛这里", "note_en": "Some stalls close by 19:30 — go here first", "place": "gaodi"},
        {"time": "19:15", "zh": "晚餐：北京路一带", "en": "Dinner: around Beijing Road", "note_zh": "在「吃什么」投票", "note_en": "Vote in Eat", "eat": true, "vote": true},
        {"time": "20:15", "zh": "北京路步行街 + 动漫星城", "en": "Beijing Road + Animation City", "note_zh": "动漫星城 10:00–22:00", "note_en": "Animation City 10:00–22:00", "place": "bjl"},
        {"time": "21:45", "go_zh": "🚶 北京路 → 宜致酒店 · 走路约 5 分钟", "go_en": "🚶 Beijing Road → hotel · 5 min walk", "zh": "回酒店", "en": "Back to the hotel", "note_zh": "", "note_en": "", "place": "hotel"}
      ]
    },
    {
      "id": "d18", "date": "12/18", "wd": "周五", "wde": "Fri", "ymd": "2026-12-18",
      "title": "白云山 + 逛街", "title_en": "Baiyun Mountain + shopping",
      "sub": "早上白云山，下午北京路一带，晚上天河", "sub_en": "Baiyun Mountain in the morning, Beijing Road area in the afternoon, Tianhe at night",
      "items": [
        {"time": "08:15", "zh": "早餐", "en": "Breakfast", "note_zh": "在「吃什么」投票", "note_en": "Vote in Eat", "eat": true, "vote": true},
        {"time": "08:50", "go_zh": "🚇 宜致酒店 → 走到公园前站 · 2 号线 7 站到白云文化广场站 → 走到白云山南门 · 约 35 分钟", "go_en": "🚇 Hotel → walk to Gongyuanqian · Line 2, 7 stops to Baiyun Cultural Square → walk to Baiyun Mountain south gate · about 35 min", "zh": "坐地铁去白云山", "en": "Metro to Baiyun Mountain", "note_zh": "公园前站坐 2 号线到白云文化广场站，大约 20 分钟。山上比较冷，带外套", "note_en": "Line 2 from Gongyuanqian to Baiyun Cultural Square, about 20 min. Cooler on the mountain — bring a jacket"},
        {"time": "09:15", "zh": "云台花园", "en": "Yuntai Garden", "note_zh": "全部人一起逛。路很平，花坛、喷泉、温室，适合拍照。要买门票", "note_en": "Everyone together. Flat paths, flower beds, fountains and greenhouses. Entry ticket needed", "place": "yuntai"},
        {"time": "10:00", "zh": "分两组上山", "en": "Two groups go up the mountain", "note_zh": "", "note_en": "", "place": "shanding", "split": [
          {"zh": "🚶 走路组", "en": "Walking group", "note_zh": "走路上山顶公园，大约 1–1.5 小时。之后自己走下山到南门", "note_en": "Hike up to Mountaintop Park (about 1–1.5 hours), then walk down to the south gate"},
          {"zh": "🚌 坐车组", "en": "Shuttle group", "note_zh": "坐景区观光车上山顶公园，在上面散步、看广州全景", "note_en": "Take the scenic shuttle up to Mountaintop Park, stroll and enjoy the city view"}]},
        {"time": "11:15", "zh": "坐车组坐观光车下山", "en": "Shuttle group rides down", "note_zh": "索道停运维修中（12 月中旬才可能恢复），先当作坐不到。下车地点问工作人员", "note_en": "The cable car is closed for works (may reopen mid-December), so plan without it. Ask staff where the shuttle stops"},
        {"time": "11:30", "go_zh": "🚗 白云山南门 → 白云万象汇（原百信广场西区，新市墟）· 打车约 15 分钟", "go_en": "🚗 Baiyun Mountain south gate → Baiyun MixC (former Baixin Plaza West, Xinshixu) · about 15 min by taxi", "zh": "美甲：锦喜美甲（要做的人）", "en": "Nails: JX Nail (whoever is going)", "note_zh": "在白云万象汇旁边的百信领寓 A 塔 16 楼，要先微信预约，跟她约 12/18 11:30。做大约 1.5–2 小时，在万象汇里面顺便吃午餐。做完坐地铁回公园前跟大家会合", "note_en": "Baixin Lingyu Tower A, 16th floor, next to Baiyun MixC — book on WeChat first for 12/18 at 11:30. About 1.5–2 hours; have lunch in the mall. Then the metro back to Gongyuanqian to meet everyone", "place": "jxnail"},
        {"time": "11:45", "zh": "坐车组在山脚休息、吃点东西", "en": "Shuttle group rests and snacks at the foot", "note_zh": "", "note_en": ""},
        {"time": "12:30", "zh": "全部人在山脚会合", "en": "Everyone meets at the foot", "note_zh": "在群里约好会合点。走路组没到就先走，之后自己坐地铁回公园前", "note_en": "Agree on a meeting spot in the group chat. If the walking group isn't there yet, go ahead — they'll take the metro back to Gongyuanqian", "key": true},
        {"time": "13:00", "zh": "午餐：山脚附近", "en": "Lunch near the foot of the mountain", "note_zh": "", "note_en": "", "eat": true},
        {"time": "14:00", "go_zh": "🚇 白云文化广场站 · 2 号线 7 站到公园前站 · 约 20 分钟", "go_en": "🚇 Baiyun Cultural Square · Line 2, 7 stops to Gongyuanqian · about 20 min", "zh": "坐地铁回市区", "en": "Metro back to the city", "note_zh": "", "note_en": ""},
        {"time": "14:15", "go_zh": "🚶 公园前站 → 将军东电器城 · 走路几分钟", "go_en": "🚶 Gongyuanqian → Jiangjun East · a few minutes' walk", "zh": "将军东电器城：逛 CCD", "en": "Jiangjun East electronics mall: CCD cameras", "note_zh": "几点关门没查到，先看高德", "note_en": "Closing time not found — check Amap", "place": "jiangjun"},
        {"time": "15:15", "go_zh": "🚶 老城里走路，用高德导航", "go_en": "🚶 Walk in the old town, use Amap", "zh": "颀聚士多（扬韬广场店）+ 爱淘精品陶瓷店", "en": "Qiju store (Yangtao Plaza) + Aitao ceramics", "note_zh": "颀聚：追星周边、公仔。爱淘：杯碟 2–10 元。营业时间没查到", "note_en": "Qiju: idol merch and plush toys. Aitao: cups and plates ¥2–10. Hours not found"},
        {"time": "16:15", "go_zh": "🚶 公园前站下面", "go_en": "🚶 Under Gongyuanqian station", "zh": "动漫星城", "en": "Animation City", "note_zh": "10:00–22:00", "note_en": "10:00–22:00", "place": "dmxc2"},
        {"time": "17:15", "go_zh": "🚶 动漫星城 → 高第街 · 走路约 10 分钟", "go_en": "🚶 Animation City → Gaodi Street · about 10 min walk", "zh": "高第街尾货夜市", "en": "Gaodi Street night clearance market", "note_zh": "有些档口 19:30 就收", "note_en": "Some stalls close by 19:30", "place": "gaodi"},
        {"time": "18:30", "zh": "晚餐：北京路一带", "en": "Dinner: around Beijing Road", "note_zh": "在「吃什么」投票", "note_en": "Vote in Eat", "eat": true, "vote": true},
        {"time": "19:30", "go_zh": "🚇 公园前站 · 1 号线 5 站到体育西路站 · 约 15 分钟", "go_en": "🚇 Gongyuanqian · Line 1, 5 stops to Tiyu Xilu · about 15 min", "zh": "时尚天河：追星店", "en": "Fashion Tianhe: K-pop / idol shops", "note_zh": "一直娱、My Dream World、Love Star 追星馆、星趣场。10:00–22:00", "note_en": "Yizhiyu, My Dream World, Love Star, Xingquchang. 10:00–22:00", "place": "ssth"},
        {"time": "20:30", "go_zh": "🚶 时尚天河 → 正佳广场 · 走路约 5 分钟", "go_en": "🚶 Fashion Tianhe → Grandview · 5 min walk", "zh": "正佳广场 Super Rare + 天河城、天环圣诞布置", "en": "Grandview Super Rare + Teemall / Parc Central Christmas displays", "note_zh": "正佳 10:00–22:00", "note_en": "Grandview 10:00–22:00", "place": "teemall"},
        {"time": "21:45", "go_zh": "🚇 体育西路站 · 1 号线 5 站到公园前站 → 走回酒店 · 约 25 分钟", "go_en": "🚇 Tiyu Xilu · Line 1, 5 stops to Gongyuanqian → walk · about 25 min", "zh": "回酒店", "en": "Back to the hotel", "note_zh": "", "note_en": "", "place": "hotel"}
      ]
    },
    {
      "id": "d19", "date": "12/19", "wd": "周六", "wde": "Sat", "ymd": "2026-12-19",
      "title": "佛山 + 顺德", "title_en": "Foshan + Shunde",
      "sub": "早出晚归的一天，地铁来回", "sub_en": "A long day out by metro",
      "items": [
        {"time": "08:30", "zh": "早餐", "en": "Breakfast", "note_zh": "肠粉或粥", "note_en": "Rice rolls or congee", "eat": true},
        {"time": "09:00", "go_zh": "🚇 地铁的话：宜致酒店 → 公园前站 · 1 号线到西塱，换广佛线到祖庙站 → 走到祖庙 · 约 1 小时", "go_en": "🚇 By metro: Hotel → Gongyuanqian · Line 1 to Xilang, Guangfo Line to Zumiao → walk to Ancestral Temple · about 1 h", "zh": "去佛山", "en": "To Foshan", "note_zh": "坐地铁还是坐车，在「吃什么」页投票决定（价钱都写在里面）。地铁：1 号线到西朗，换广佛线到祖庙站，大约 1 小时", "note_en": "Metro or cars — vote on the Food page (prices are listed there). Metro: Line 1 to Xilang, Guangfo Line to Zumiao, about 1 hour", "vote": true},
        {"time": "10:00", "zh": "佛山祖庙", "en": "Foshan Ancestral Temple", "note_zh": "醒狮表演 10:00", "note_en": "Lion dance at 10:00", "alt_zh": "当天决定进不进去。不进去的话：门口外面看看 → 走 5 分钟到岭南天地，看简氏别墅、龙塘诗社、李众胜堂等老房子，陈永才剪纸艺苑看剪纸。免费，10:00 开，午餐本来就在这里。", "alt_en": "Decide on the day. If not going in: look from outside, walk 5 min to Lingnan Tiandi for the old houses and the paper-cutting studio. Free, opens 10:00, lunch is there anyway.", "place": "zumiao"},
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
      "title": "余荫山房 + 东山口 + 摄影器材城", "title_en": "Yuyin garden, Dongshankou + farewell dinner",
      "sub": "早上去番禺看园林，下午东山口、摄影器材城、买手信，晚上早点睡，明天凌晨出发", "sub_en": "Garden in Panyu, then Dongshankou and souvenirs; early night — we leave before dawn",
      "items": [
        {"time": "08:30", "go_zh": "🚶 宜致酒店附近，走路 5–10 分钟", "go_en": "🚶 Near the hotel, 5–10 min walk", "zh": "早餐：酒店附近", "en": "Breakfast near the hotel", "note_zh": "北京路一带随便吃，例如西关明记肠粉、文明路的老西关濑粉", "note_en": "Eat anywhere around Beijing Road, e.g. Xiguan Mingji rice rolls or the rice noodles on Wenming Road"},
        {"time": "09:15", "go_zh": "🚗 宜致酒店门口 → 余荫山房（番禺南村镇北大街）· 约 45 分钟。叫两辆车，叫车前先看价钱", "go_en": "🚗 Hotel door → Yuyin Shanfang (Nancun, Panyu) · about 45 min. Two cars; check the fare first", "zh": "叫车去番禺余荫山房", "en": "Cars to Yuyin Shanfang, Panyu", "note_zh": "地铁也可以，但要转公交，大约 1 小时 20 分钟：3 号线到汉溪长隆站，转番 30 路到余荫山房总站", "note_en": "Metro is possible but needs a bus, about 1 h 20 min: Line 3 to Hanxi Changlong, then bus Pan 30 to Yuyin Shanfang terminus"},
        {"time": "10:00", "zh": "余荫山房：岭南四大名园", "en": "Yuyin Shanfang garden", "note_zh": "清代的岭南园林，小而精，一步一景，雕花窗、灰塑、木雕很好拍。慢慢逛大约 2 小时。08:00–18:00 开，17:00 停止入园", "note_en": "Qing-dynasty Lingnan garden, small and exquisite — carved windows, plaster and wood carvings. About 2 hours at a slow pace. Open 08:00–18:00, last entry 17:00", "key": true, "place": "yuyin"},
        {"time": "12:15", "go_zh": "🚗 余荫山房门口 → 东山口（署前路一带）· 约 45 分钟", "go_en": "🚗 Yuyin Shanfang → Dongshankou (Shuqian Road) · about 45 min", "zh": "叫车去东山口", "en": "Cars to Dongshankou", "note_zh": "", "note_en": ""},
        {"time": "13:45", "zh": "东山口：慢慢逛", "en": "Dongshankou: a slow wander", "note_zh": "新河浦的老洋房、庙前西街的小店和潮牌店，很好拍照。逛累了就喝咖啡，午餐也在这里吃", "note_en": "Old villas around Xinhepu, small shops and local labels on Miaoqian West Street — very photogenic. Coffee when tired; lunch here too", "place": "dsk"},
        {"time": "14:45", "go_zh": "🚇 东山口站 · 6 号线 1 站到东湖站 → B2 出口，走到大沙头三马路 · 约 15 分钟", "go_en": "🚇 Dongshankou · Line 6, 1 stop to Donghu → exit B2, walk to Dashatou 3rd Road · about 15 min", "zh": "圣源摄影器材城（看 C 区）", "en": "Shengyuan Photography City (Zone C)", "note_zh": "整栋都是相机、镜头、配件的店，有 A、B、C 区，徕卡店在 B 区。店铺大多大约 18:30 关，所以要白天去。逛大约 1 小时", "note_en": "A whole building of camera, lens and accessory shops in Zones A, B and C; the Leica store is in Zone B. Most shops close around 18:30, so go in the daytime. Allow about 1 hour", "place": "shengyuan"},
        {"time": "15:45", "go_zh": "🚇 东湖站 · 6 号线 4 站到一德路站 → 一德路干货街 · 约 20 分钟", "go_en": "🚇 Donghu · Line 6, 4 stops to Yide Lu → Yide Road dried-goods street · about 20 min", "zh": "回酒店附近：最后买手信", "en": "Back near the hotel: last gift shopping", "note_zh": "东山口站坐 6 号线（往浔峰岗方向）5 站到一德路站。一德路买海味干货（瑶柱、虾米、花胶，长辈最爱），柏众零食市场有全场 9.9 元的店，高第街买袜子、睡衣。都在酒店走路 10 分钟内，买完直接拿回酒店。肉干和有肉的零食不能带回马来西亚", "note_en": "Line 6 from Dongshankou (towards Xunfenggang) 5 stops to Yide Lu. Yide Road for dried seafood (scallops, shrimp, fish maw — elders love these), Baizhong snack market (some everything-¥9.9 shops), Gaodi Street for socks and pyjamas. All within a 10-min walk of the hotel. Meat jerky and meat snacks can't go into Malaysia", "place": "yide"},
        {"time": "16:45", "zh": "回酒店收拾行李", "en": "Back to the hotel, pack", "note_zh": "顺便买好明早的面包和水", "note_en": "Buy bread and water for tomorrow morning", "place": "hotel"},
        {"time": "18:00", "zh": "告别晚餐：粤菜酒家", "en": "Farewell dinner: Cantonese restaurant", "note_zh": "烧鹅、白切鸡、清蒸鱼、白灼虾、啫啫煲、甜品", "note_en": "Roast goose, chicken, steamed fish, prawns, claypot, dessert", "eat": true},
        {"time": "20:00", "zh": "回酒店，早点睡", "en": "Back to the hotel, sleep early", "note_zh": "明天 04:15 在酒店门口坐车去机场", "note_en": "Tomorrow: car to the airport at 04:15 from the hotel door", "key": true, "place": "hotel"}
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
