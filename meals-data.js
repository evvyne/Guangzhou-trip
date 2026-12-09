/* ============================================================
   吃什么 · 投票选项  Meal options for voting
   ------------------------------------------------------------
   每一餐 = 一个 { }，里面的 options 是 A / B / C 选项。
   要加店：复制一个 option 的 { } 改内容。
   vibe = local 本地人多 / mix 本地人游客都有 / tourist 游客比较多
   ecat =「发现」页的类别（dimsum/meal/claypot/noodle/dessert/snack/drink）
   hours = 营业时间，例如 "10:00-22:00"
   cat = eat 吃的 / drink 喝的 / dessert 甜品（「附近」页用）
   lat / lng = 坐标（「附近」页算距离用；没有就不会出现在附近列表）
   已经决定好的餐：在那一餐加 "decided": "B"（填选中的字母），
   网页会显示「已决定」，投票按钮会关掉。
   不要写牛肉、内脏的菜。
   ============================================================ */

const MEALS = [
  /* ---------------- 12/15 ---------------- */
  {"id": "m15b", "day": "d15", "time": "09:30", "zh": "早茶 / 早餐", "en": "Breakfast", "area": "北京路一带（酒店附近）",
   "options": [
    {"key": "A", "name": "西关明记肠粉（北京路店）", "vibe": "local", "en": "Ming Kee rice rolls — 40+ year local shop", "addr": "越秀区教育路61号", "dishes": "招牌鸳鸯肠、鲜虾肠、红豆双皮奶", "dishes_en": "Rice rolls with shrimp, double-skin milk", "price": "约 ¥25", "tag": "街坊老店", "amap": "西关明记肠粉 北京路店", "city": "广州", "cat": "eat", "lat": 23.1245, "lng": 113.266, "approx": true, "ecat": "noodle"},
    {"key": "B", "name": "银灯食府（广州起义路）", "vibe": "local", "en": "Yindeng — locals' favourite dim sum", "addr": "越秀区广州起义路2号", "dishes": "虾饺、烧卖、叉烧包、炒面、烧鹅、粥", "dishes_en": "Dim sum, fried noodles, roast goose, congee", "price": "约 ¥60–80", "tag": "网友推荐最多", "note": "10:00 开门；人多，可用美团先取号", "amap": "银灯食府 广州起义路", "city": "广州", "cat": "eat", "lat": 23.115912, "lng": 113.265621, "hours": "10:00-22:00", "ecat": "dimsum"},
    {"key": "C", "name": "老西关濑粉（文明路）", "vibe": "local", "en": "Old Xiguan rice noodles — Michelin Bib Gourmand", "addr": "越秀区文明路216号（离酒店很近）", "dishes": "手工濑粉、水菱角（米浆做的西关小吃）", "dishes_en": "Handmade rice noodles in broth, rice-flour dumplings", "price": "约 ¥20", "tag": "必比登", "note": "09:00 开门", "amap": "老西关濑粉 文明路", "city": "广州", "cat": "eat", "lat": 23.1225825, "lng": 113.2758593, "ecat": "noodle", "hours": "09:00-22:00"}
   ]},
  {"id": "m15l", "day": "d15", "time": "13:30", "zh": "午餐", "en": "Lunch", "area": "越秀公园、流花湖附近",
   "options": [
    {"key": "A", "name": "新文记饭庄（盘福路）", "vibe": "local", "en": "Xin Wen Kee — Michelin Bib Gourmand", "addr": "越秀区盘福路67号华茂中心1–3楼", "dishes": "啫啫煲、海鲜砂锅粥、沙虾膏蟹粥", "dishes_en": "Sizzling claypots, seafood congee", "price": "约 ¥80–100", "tag": "必比登", "amap": "新文记饭庄 盘福路", "city": "广州", "cat": "eat", "lat": 23.1356, "lng": 113.26005, "approx": true, "ecat": "meal"},
    {"key": "B", "name": "汇兴源", "vibe": "local", "en": "Hui Xing Yuan — Michelin Bib Gourmand, since 1981", "addr": "越秀区小北路177号", "dishes": "清远白切鸡、家常粤菜（鹅肠是内脏，不要点）", "dishes_en": "White-cut Qingyuan chicken, home-style Cantonese", "price": "约 ¥60–80", "tag": "必比登", "note": "繁忙时段满座，早点到", "amap": "汇兴源 小北路", "city": "广州", "cat": "eat", "lat": 23.134755, "lng": 113.271604, "ecat": "meal"},
    {"key": "C", "name": "惠爱饭店", "vibe": "local", "en": "Hui Ai — local chicken specialist", "addr": "越秀区挹翠路3号", "dishes": "惠爱鲜味鸡（白切）、果汁猪扒、蒜蓉蒸生蚝", "dishes_en": "White-cut chicken, sweet-sour pork chop, garlic oysters", "price": "约 ¥60–80", "tag": "街坊连锁", "amap": "惠爱饭店 挹翠路", "city": "广州", "cat": "eat", "lat": 23.11579, "lng": 113.277838, "ecat": "meal", "hours": "10:00-22:00"}
   ]},
  {"id": "m15d", "day": "d15", "time": "18:00", "zh": "晚餐", "en": "Dinner", "area": "北京路一带（吃完去天字码头坐船）",
   "options": [
    {"key": "A", "name": "雅苑", "vibe": "local", "en": "Ya Yuan — Michelin Bib Gourmand, 30+ years", "addr": "越秀区朝天路14号", "dishes": "葱油鸡、煲仔饭、老火汤，饭后送糖水", "dishes_en": "Scallion-oil chicken, claypot rice, slow soup, free dessert soup", "price": "约 ¥80–100", "tag": "必比登", "note": "有包厢，人多可以先订", "amap": "雅苑 朝天路", "city": "广州", "cat": "eat", "lat": 23.123581, "lng": 113.260469, "ecat": "meal", "hours": "10:00-22:00"},
    {"key": "B", "name": "达扬原味炖品（文明路）", "vibe": "local", "en": "Dayang double-boiled soups — since 1983, Bib Gourmand", "addr": "越秀区文明路160-1（离酒店很近）", "dishes": "椰子竹丝鸡炖汤、各种炖品、龟苓膏", "dishes_en": "Coconut silkie chicken soup, tonic soups, herbal jelly", "price": "约 ¥40", "tag": "必比登", "note": "小店，比较简单，适合吃清淡一点", "amap": "达扬原味炖品 文明路", "city": "广州", "cat": "eat", "lat": 23.122551, "lng": 113.274143, "ecat": "dessert", "hours": "09:00-22:00"},
    {"key": "C", "name": "好彩煲仔饭", "vibe": "local", "en": "Ho Choi claypot rice — neighborhood favourite", "addr": "越秀区北京南路44号", "dishes": "腊味煲仔饭、鸡肉煲仔饭、例汤", "dishes_en": "Cured-meat or chicken claypot rice, soup", "price": "约 ¥30", "tag": "街坊小店", "note": "现点现煲要等，资料比较旧，出发前看看还有没有开", "amap": "好彩煲仔饭 北京南路", "city": "广州", "cat": "eat", "lat": 23.117118, "lng": 113.270448, "ecat": "claypot", "hours": "10:00-22:00"}
   ]},

  /* ---------------- 12/16 ---------------- */
  {"id": "m16b", "day": "d16", "time": "08:30", "zh": "早餐", "en": "Breakfast", "area": "荔湾（陈家祠附近）",
   "options": [
    {"key": "A", "name": "西关竹园（十八甫）", "vibe": "local", "en": "Xiguan Zhuyuan noodles — Bib Gourmand, 30+ years", "addr": "荔湾区十八甫南路107号", "dishes": "竹升面、虾子云吞、蟹子云吞（牛三星汤是内脏，不要点）", "dishes_en": "Bamboo-pressed egg noodles, shrimp roe wonton", "price": "约 ¥30", "tag": "必比登", "amap": "西关竹园 十八甫", "city": "广州", "cat": "eat", "lat": 23.111333, "lng": 113.246646, "approx": true, "ecat": "noodle"},
    {"key": "B", "name": "点点心思（宝华路）", "vibe": "local", "en": "Diandian Xinsi — neighbourhood teahouse", "addr": "荔湾区宝华路49号", "dishes": "虾饺、烧卖、萝卜糕、粥", "dishes_en": "Classic dim sum, congee", "price": "约 ¥30–50", "tag": "本地老茶楼", "note": "早上很早开；网友说有时段折扣，以店里为准；出菜比较慢", "amap": "点点心思 宝华路", "city": "广州", "cat": "eat", "lat": 23.114404, "lng": 113.241602, "ecat": "dimsum"},
    {"key": "C", "name": "广州酒家（文昌南路总店）", "vibe": "tourist", "en": "Guangzhou Restaurant — grand old teahouse", "addr": "荔湾区文昌南路2号", "dishes": "虾饺、烧卖、叉烧包、马拉糕", "dishes_en": "Classic dim sum", "price": "约 ¥100", "tag": "老字号", "note": "想正式坐下饮早茶选这个", "amap": "广州酒家 文昌南路", "city": "广州", "cat": "eat", "lat": 23.113813, "lng": 113.245888, "ecat": "dimsum"}
   ]},
  {"id": "m16l", "day": "d16", "time": "12:30", "zh": "午餐", "en": "Lunch", "area": "陈家祠、上下九一带",
   "options": [
    {"key": "A", "name": "向群饭店（龙津东路）", "vibe": "local", "en": "Heung Kwan — local canteen famous for scallion chicken", "addr": "荔湾区龙津东路", "dishes": "葱油鸡、白灼菜心、煲仔饭", "dishes_en": "Scallion-oil chicken, greens, claypot rice", "price": "约 ¥70", "tag": "街坊老店", "note": "饭点要排队，可以早点去", "amap": "向群饭店 龙津东路", "city": "广州", "cat": "eat", "lat": 23.121802, "lng": 113.25143, "ecat": "meal", "hours": "10:00-22:00"},
    {"key": "B", "name": "超记煲仔饭（荔湾）", "vibe": "mix", "en": "Chiu Kee claypot rice — Michelin", "addr": "荔湾区龙津东路723号（陈家祠站B出口）", "dishes": "窝蛋冬菇滑鸡煲仔饭、腊味煲仔饭、排骨煲仔饭", "dishes_en": "Chicken & mushroom or cured-meat claypot rice", "price": "约 ¥25–35", "tag": "必比登", "note": "10:30–21:00", "amap": "超记煲仔饭 龙津东路", "city": "广州", "cat": "eat", "lat": 23.1255, "lng": 113.2425, "approx": true, "ecat": "claypot", "hours": "10:30-21:00"},
    {"key": "C", "name": "华哥私厨", "vibe": "local", "en": "Hua Ge — Michelin Bib Gourmand, Hakka-style", "addr": "荔湾区光复北路443号", "dishes": "古法盐焗鸡、醉琼鸡、萝卜丸", "dishes_en": "Salt-baked chicken, Hakka dishes", "price": "约 ¥60–80", "tag": "必比登", "amap": "华哥私厨 光复北路", "city": "广州", "cat": "eat", "lat": 23.1217, "lng": 113.25204, "ecat": "meal"}
   ]},
  {"id": "m16t", "day": "d16", "time": "15:30", "zh": "下午茶甜品（其他人）", "en": "Dessert break (non-photo group)", "area": "上下九、宝华路",
   "options": [
    {"key": "A", "name": "南信牛奶甜品专家", "vibe": "mix", "en": "Nam Sun dessert — classic milk puddings", "addr": "荔湾区第十甫路47号", "dishes": "双皮奶、姜撞奶、芝麻糊", "dishes_en": "Double-skin milk, ginger milk curd, sesame soup", "price": "约 ¥20", "tag": "老字号", "amap": "南信牛奶甜品", "city": "广州", "cat": "dessert", "lat": 23.113514, "lng": 113.242838, "ecat": "dessert", "hours": "10:00-22:30"},
    {"key": "B", "name": "顺记冰室", "vibe": "mix", "en": "Shun Kee ice room — old-style ice cream", "addr": "荔湾区宝华路85号", "dishes": "椰子雪糕、芒果雪糕", "dishes_en": "Coconut and mango ice cream", "price": "约 ¥20", "tag": "老字号", "amap": "顺记冰室 宝华路", "city": "广州", "cat": "dessert", "lat": 23.115374, "lng": 113.24171, "ecat": "dessert", "hours": "10:00-22:00"},
    {"key": "C", "name": "西华路小吃街", "vibe": "mix", "en": "Xihua Road snack street", "addr": "西华路（陈家祠北边）", "dishes": "诚成煎饺、整只乳鸽、鸡蛋仔、芝麻糊、柠好手作", "dishes_en": "Potstickers, fried squab, egg waffles, sesame paste, lemon tea", "price": "约 ¥50", "tag": "边走边吃", "note": "离上下九约 2 公里，坐地铁或走路；详细看「发现」页的小吃", "amap": "西华路", "nonear": true, "city": "广州", "cat": "eat", "ecat": "snack"}
   ]},
  {"id": "m16d", "day": "d16", "time": "20:30", "zh": "晚餐（全家会合）", "en": "Dinner together", "area": "永庆坊、荔枝湾",
   "options": [
    {"key": "A", "name": "东湖酒楼（永庆坊店）", "vibe": "local", "en": "Tung Wu — 20-year local Cantonese restaurant", "addr": "荔湾区恩宁路钟巷33号", "dishes": "烧鹅、鸳鸯鸡（酱油鸡+白切鸡）、蒸鱼嘴、山水豆腐", "dishes_en": "Roast goose, soy & white-cut chicken, steamed fish, tofu", "price": "约 ¥100", "tag": "街坊老店", "amap": "东湖酒楼 永庆坊", "city": "广州", "cat": "eat", "lat": 23.11481, "lng": 113.23737, "approx": true, "ecat": "meal"},
    {"key": "B", "name": "西关竹园（荔枝湾）", "vibe": "mix", "en": "Xiguan Zhuyuan — noodle workshop by the canal, Bib Gourmand", "addr": "荔湾区荔枝湾风景区二期C4号铺", "dishes": "竹升面、蟹子云吞", "dishes_en": "Egg noodles, crab-roe wonton", "price": "约 ¥30", "tag": "必比登", "note": "比较简单，适合吃轻一点", "amap": "西关竹园 荔枝湾", "city": "广州", "cat": "eat", "lat": 23.118774, "lng": 113.23315, "ecat": "noodle", "hours": "10:00-22:30"},
    {"key": "C", "name": "泮溪酒家（荔枝湾店）", "vibe": "tourist", "en": "Panxi — 70-year-old garden restaurant", "addr": "荔湾区荔枝湾", "dishes": "八宝冬瓜盅、点心、粤菜", "dishes_en": "Winter melon soup, dim sum, Cantonese dishes", "price": "约 ¥90", "tag": "老字号", "amap": "泮溪酒家", "city": "广州", "cat": "eat", "lat": 23.121346, "lng": 113.236244, "ecat": "dimsum", "hours": "10:30-22:00"}
   ]},

  /* ---------------- 12/17 ---------------- */
  {"id": "m17b", "day": "d17", "time": "07:30", "zh": "早餐（出发前）", "en": "Breakfast before the train", "area": "酒店附近 / 广州南站",
   "options": [
    {"key": "A", "name": "酒店附近买了带走", "en": "Grab something near the hotel", "addr": "北京路一带", "dishes": "肠粉、包子、豆浆", "dishes_en": "Rice rolls, buns, soy milk", "price": "约 ¥15", "tag": "快", "note": "很多店 08:00 后才开，要先确认", "amap": "北京路 早餐", "nonear": true, "city": "广州", "cat": "eat", "lat": 23.1216, "lng": 113.2706, "approx": true, "ecat": "noodle"},
    {"key": "B", "name": "在广州南站里面吃", "en": "Eat inside Guangzhou South Station", "addr": "广州南站", "dishes": "快餐、便利店、麦当劳", "dishes_en": "Fast food, convenience stores", "price": "约 ¥20–30", "tag": "方便", "amap": "广州南站", "nonear": true, "city": "广州", "cat": "eat", "lat": 22.989053, "lng": 113.269698, "ecat": "meal"}
   ]},
  {"id": "m17s", "day": "d17", "time": "10:30", "zh": "东门小吃", "en": "Snacks in Dongmen", "area": "深圳东门老街（老街站）",
   "options": [
    {"key": "A", "name": "储香楼·粤式茶点", "vibe": "mix", "en": "Chu Xiang Lou — five-generation teahouse", "addr": "深圳罗湖区人民南路3009-7号（老街站C出口）", "dishes": "虾饺、红米肠、水牛奶包、蛋挞、马蹄糕", "dishes_en": "Har gow, red rice rolls, buffalo-milk buns, egg tarts", "price": "约 ¥60–80", "tag": "老字号", "note": "08:30 开门", "amap": "储香楼 人民南路", "city": "深圳", "cat": "eat", "lat": 22.5445, "lng": 114.1185, "approx": true, "ecat": "dimsum"},
    {"key": "B", "name": "东门町美食广场", "vibe": "tourist", "en": "Dongmenting food court", "addr": "深圳罗湖区东门（老街站）", "dishes": "各地小吃随便吃", "dishes_en": "Street snacks from all over China", "price": "约 ¥30", "tag": "小吃", "amap": "东门町美食广场", "nonear": true, "city": "深圳", "cat": "eat", "lat": 22.544816, "lng": 114.11894, "ecat": "snack", "hours": "09:30-22:00"}
   ]},
  {"id": "m17l", "day": "d17", "time": "12:30", "zh": "午餐：潮汕菜", "en": "Lunch: Teochew food", "area": "东门 / 福田",
   "options": [
    {"key": "A", "name": "东门隐院·家传潮汕味", "vibe": "local", "en": "Dongmen Yinyuan — family Teochew recipes, quiet rooftop", "addr": "深圳东门步行街鸿展中心城4楼", "dishes": "卤水鹅肉、蚝仔烙、豆酱煮鱼", "dishes_en": "Braised goose, oyster omelette, fish in bean sauce", "price": "约 ¥100", "tag": "潮汕菜", "note": "11:00–14:00", "amap": "东门隐院 家传潮汕味", "city": "深圳", "cat": "eat", "lat": 22.5455, "lng": 114.1195, "approx": true, "ecat": "meal"},
    {"key": "B", "name": "澄鹅（东海缤纷天地店）", "vibe": "local", "en": "Cheng E — 26-year braised goose specialist", "addr": "深圳福田区东海缤纷天地负一楼", "dishes": "卤狮头鹅（只要鹅肉）、珍珠苦瓜煲、鲜虾干贝砂锅粥", "dishes_en": "Braised lion-head goose (meat only), bitter gourd, seafood congee", "price": "约 ¥100", "tag": "本地人排队", "note": "在去南头古城的路上", "amap": "澄鹅 东海缤纷天地", "city": "深圳", "cat": "eat", "ecat": "meal"},
    {"key": "C", "name": "大地小馆", "vibe": "local", "en": "Da Di — Cantonese seafood dai pai dong", "addr": "深圳罗湖区东门", "dishes": "胡椒鸡、啫鱿鱼、海鲜小炒", "dishes_en": "Pepper chicken, sizzling squid, seafood", "price": "约 ¥100 以内", "tag": "大排档", "amap": "大地小馆 东门", "city": "深圳", "cat": "eat", "ecat": "meal"}
   ]},
  {"id": "m17d", "day": "d17", "time": "18:30", "zh": "晚餐：椰子鸡", "en": "Dinner: coconut chicken hotpot", "area": "深圳南山（深圳湾公园附近）",
   "options": [
    {"key": "A", "name": "润园四季椰子鸡（欢乐海岸店）", "vibe": "mix", "en": "Run Yuan Si Ji — the original coconut chicken brand", "addr": "深圳南山区欢乐海岸", "dishes": "竹笙椰子鸡、珍珠马蹄、腊味煲仔饭", "dishes_en": "Coconut chicken hotpot, water chestnuts, claypot rice", "price": "约 ¥110", "tag": "深圳招牌", "amap": "润园四季椰子鸡 欢乐海岸", "city": "深圳", "cat": "eat", "lat": 22.5221955, "lng": 113.993014, "ecat": "meal"},
    {"key": "B", "name": "润园四季椰子鸡（京基百纳店）", "vibe": "mix", "en": "Run Yuan Si Ji — mall branch with private rooms", "addr": "深圳南山区京基百纳广场3楼", "dishes": "竹笙椰子鸡、珍珠马蹄", "dishes_en": "Coconut chicken hotpot", "price": "约 ¥110", "tag": "有包间", "amap": "润园四季椰子鸡 京基百纳", "city": "深圳", "cat": "eat", "ecat": "meal"},
    {"key": "C", "name": "四季椰林椰子鸡（深圳湾睿印店）", "vibe": "mix", "en": "Si Ji Ye Lin — popular coconut chicken chain", "addr": "深圳南山区深圳湾睿印", "dishes": "海南椰子鸡", "dishes_en": "Hainan coconut chicken hotpot", "price": "约 ¥100", "tag": "离公园近", "amap": "四季椰林椰子鸡 深圳湾睿印", "city": "深圳", "cat": "eat", "ecat": "meal"}
   ]},

  /* ---------------- 12/18 ---------------- */
  {"id": "m18b", "day": "d18", "time": "08:15", "zh": "早餐", "en": "Breakfast", "area": "酒店附近",
   "options": [
    {"key": "A", "name": "老西关濑粉（文明路）", "vibe": "local", "en": "Old Xiguan rice noodles — Bib Gourmand", "addr": "越秀区文明路216号", "dishes": "手工濑粉、水菱角", "dishes_en": "Handmade rice noodles, rice-flour dumplings", "price": "约 ¥20", "tag": "必比登", "amap": "老西关濑粉 文明路", "city": "广州", "cat": "eat", "lat": 23.1225825, "lng": 113.2758593, "ecat": "noodle", "hours": "09:00-22:00"},
    {"key": "B", "name": "西关明记肠粉（北京路店）", "vibe": "local", "en": "Ming Kee rice rolls", "addr": "越秀区教育路61号", "dishes": "鸳鸯肠、鲜虾肠", "dishes_en": "Rice rolls", "price": "约 ¥25", "tag": "街坊老店", "amap": "西关明记肠粉 北京路店", "city": "广州", "cat": "eat", "lat": 23.1245, "lng": 113.266, "approx": true, "ecat": "noodle"},
    {"key": "C", "name": "沙河粉村（到了云台花园才吃）", "vibe": "mix", "en": "Shahe Fen Village — eat once we reach Baiyun Mountain", "addr": "白云区云山南路，云台花园旁", "dishes": "沙河粉、韭菜饺、粥", "dishes_en": "Shahe rice noodles, chive dumplings, congee", "price": "约 ¥30–60", "tag": "沙河粉发源", "note": "酒店出门前不吃，09:15 到了再吃；沙河粉只卖到 10:30", "amap": "沙河粉村 云台花园", "city": "广州", "cat": "eat", "lat": 23.15535, "lng": 113.29394, "ecat": "noodle"}
   ]},
  {"id": "m18l", "day": "d18", "time": "13:15", "zh": "午餐", "en": "Lunch", "area": "珠江新城（博物馆附近）",
   "options": [
    {"key": "A", "name": "广州酒家（临江大道店）", "vibe": "mix", "en": "Guangzhou Restaurant — riverside branch near the museum", "addr": "天河区临江大道57号中和广场2楼", "dishes": "虾饺、烧卖、叉烧包、白切鸡、炒饭", "dishes_en": "Dim sum, white-cut chicken, fried rice", "price": "约 ¥100", "tag": "老字号", "note": "走路到博物馆很近", "amap": "广州酒家 临江大道", "city": "广州", "cat": "eat", "lat": 23.11431, "lng": 113.32889, "ecat": "dimsum"},
    {"key": "B", "name": "炳胜品味（珠江新城店）", "vibe": "mix", "en": "Bingsheng — 28-year Guangzhou favourite", "addr": "天河区冼村路2号", "dishes": "秘制黑叉烧、白切鸡、菠萝包、姜撞奶", "dishes_en": "Black char siu, white-cut chicken, pineapple bun, ginger milk curd", "price": "约 ¥130", "tag": "本地人宴客", "note": "11:00 开门。晚餐也有这家，两餐选一次就好", "amap": "炳胜品味 珠江新城", "city": "广州", "cat": "eat", "lat": 23.114926, "lng": 113.328296, "ecat": "meal", "hours": "11:00-22:30"},
    {"key": "C", "name": "沙河粉村（云台花园旁）", "vibe": "mix", "en": "Shahe Fen Village — Guangzhou's own rice noodles, by Yuntai Garden", "addr": "白云区云山南路，云台花园旁", "dishes": "炒沙河粉、汤沙河粉、韭菜饺、烧鹅", "dishes_en": "Stir-fried or soup Shahe rice noodles, chive dumplings, roast goose", "price": "约 ¥60", "tag": "沙河粉发源", "note": "选这个就改成坐车组下山后先在这里吃（11:30 左右），吃完再去沙河。网上评价有好有坏", "amap": "沙河粉村 云台花园", "city": "广州", "cat": "eat", "lat": 23.15535, "lng": 113.29394, "ecat": "noodle"}
   ]},
  {"id": "m18d", "day": "d18", "time": "18:30", "zh": "晚餐", "en": "Dinner", "area": "珠江新城（海心沙附近）",
   "options": [
    {"key": "A", "name": "炳胜品味（珠江新城店）", "vibe": "mix", "en": "Bingsheng — 28-year Guangzhou favourite", "addr": "珠江新城（近海心沙）", "dishes": "秘制黑叉烧、白切鸡、蒸鱼", "dishes_en": "Black char siu, white-cut chicken, steamed fish", "price": "约 ¥130", "tag": "本地人宴客", "amap": "炳胜品味 珠江新城", "city": "广州", "cat": "eat", "lat": 23.114926, "lng": 113.328296, "ecat": "meal", "hours": "11:00-22:30"},
    {"key": "B", "name": "南海渔村·空中一号", "vibe": "mix", "en": "Nanhai Fishing Village — seafood with river view", "addr": "珠江新城（近海心沙）", "dishes": "海鲜、粤菜", "dishes_en": "Seafood, Cantonese dishes", "price": "约 ¥100", "tag": "看夜景", "amap": "南海渔村 空中一号", "city": "广州", "cat": "eat", "lat": 23.114623, "lng": 113.320719, "ecat": "meal", "hours": "10:30-22:00"},
    {"key": "C", "name": "御膳汤品（K11 店）", "vibe": "mix", "en": "Yu Shan soups — Michelin-listed", "addr": "天河区珠江东路6号 K11 5楼", "dishes": "黑蒜老鸡炖花胶、梅菜蒸肉饼、咕噜肉", "dishes_en": "Double-boiled soups, steamed pork patty, sweet-sour pork", "price": "约 ¥200", "tag": "比较贵", "amap": "御膳汤品 K11", "city": "广州", "cat": "eat", "lat": 23.1206, "lng": 113.329, "approx": true, "ecat": "meal"}
   ]},

  /* ---------------- 12/19 ---------------- */
  {"id": "m19b", "day": "d19", "time": "08:30", "zh": "早餐", "en": "Breakfast", "area": "酒店附近",
   "options": [
    {"key": "A", "name": "老西关濑粉（文明路）", "vibe": "local", "en": "Old Xiguan rice noodles", "addr": "越秀区文明路216号", "dishes": "濑粉、水菱角", "dishes_en": "Rice noodles", "price": "约 ¥20", "tag": "必比登", "note": "09:00 开门，可能太晚", "amap": "老西关濑粉 文明路", "city": "广州", "cat": "eat", "lat": 23.1225825, "lng": 113.2758593, "ecat": "noodle", "hours": "09:00-22:00"},
    {"key": "B", "name": "西关明记肠粉（北京路店）", "vibe": "local", "en": "Ming Kee rice rolls", "addr": "越秀区教育路61号", "dishes": "鸳鸯肠、鲜虾肠", "dishes_en": "Rice rolls", "price": "约 ¥25", "tag": "街坊老店", "amap": "西关明记肠粉 北京路店", "city": "广州", "cat": "eat", "lat": 23.1245, "lng": 113.266, "approx": true, "ecat": "noodle"},
    {"key": "C", "name": "酒店附近随便吃", "vibe": "local", "en": "Anything near the hotel", "addr": "北京路、文明路一带", "dishes": "肠粉、粥、包子", "dishes_en": "Rice rolls, congee, buns", "price": "约 ¥15–25", "tag": "快", "note": "网友说：看哪家老人多就去哪家，味道不会差", "amap": "肠粉 文明路", "nonear": true, "city": "广州", "cat": "eat"}
   ]},
  {"id": "m19l", "day": "d19", "time": "12:00", "zh": "午餐", "en": "Lunch", "area": "佛山祖庙、岭南天地",
   "options": [
    {"key": "A", "name": "有记餐厅（金鱼街店）", "vibe": "local", "en": "Yau Kee — local Foshan eatery", "addr": "佛山禅城区金鱼街（离祖庙很近）", "dishes": "佛山家常粤菜", "dishes_en": "Foshan home-style Cantonese", "price": "约 ¥60", "tag": "本地小馆", "note": "11:00–14:30", "amap": "有记餐厅 金鱼街", "city": "佛山", "cat": "eat", "lat": 23.020466, "lng": 113.117461, "ecat": "meal", "hours": "11:00-14:30"},
    {"key": "B", "name": "黄祥华养生堂（岭南天地店）", "vibe": "mix", "en": "Wong Cheung Wah — steamed rice and tonic soups", "addr": "佛山岭南天地天地路", "dishes": "无花果炖瘦肉汤、豉汁鱼腩蒸饭、排骨蒸饭（有牛杂、猪横脷，不要点）", "dishes_en": "Steamed rice pots, double-boiled soups", "price": "约 ¥60", "tag": "清淡", "note": "11:30 开门", "amap": "黄祥华养生堂 岭南天地", "city": "佛山", "cat": "eat", "lat": 23.0296, "lng": 113.107, "approx": true, "ecat": "meal"},
    {"key": "C", "name": "大良毋米粥·粥底火锅（岭南天地店）", "vibe": "tourist", "en": "Rice-congee hotpot — Shunde specialty", "addr": "佛山岭南天地", "dishes": "粥底火锅：海鲜、鸡、鱼片、青菜", "dishes_en": "Congee-broth hotpot with seafood, chicken, fish", "price": "约 ¥80", "tag": "顺德特色", "note": "会比较饱；晚餐也有毋米粥选项，两餐选一个就好", "amap": "大良毋米粥 岭南天地", "city": "佛山", "cat": "eat", "lat": 23.031255, "lng": 113.114268, "ecat": "meal"}
   ]},
  {"id": "m19t", "day": "d19", "time": "16:00", "zh": "甜品", "en": "Dessert", "area": "顺德大良（华盖路）",
   "options": [
    {"key": "A", "name": "民信老铺（双皮奶博物馆店）", "vibe": "tourist", "en": "Minxin — since 1930, double-skin milk", "addr": "顺德区大良华盖路1号", "dishes": "双皮奶、炸牛奶、姜撞奶", "dishes_en": "Double-skin milk, fried milk, ginger milk curd", "price": "约 ¥26", "tag": "老字号", "amap": "民信老铺 华盖路", "city": "佛山", "cat": "dessert", "lat": 22.835316, "lng": 113.252965, "ecat": "dessert"},
    {"key": "B", "name": "仁信老铺", "vibe": "tourist", "en": "Renxin — the other famous double-skin milk shop", "addr": "顺德大良", "dishes": "双皮奶、姜撞奶", "dishes_en": "Double-skin milk, ginger milk curd", "price": "约 ¥20", "tag": "老字号", "amap": "仁信老铺 大良", "city": "佛山", "cat": "dessert", "lat": 22.835299, "lng": 113.258285, "ecat": "dessert"}
   ]},
  {"id": "m19d", "day": "d19", "time": "17:30", "zh": "晚餐：顺德菜", "en": "Dinner: Shunde food", "area": "顺德大良",
   "options": [
    {"key": "A", "name": "江记海鲜酒家（西胜街店）", "vibe": "local", "en": "Kong Kee — where Shunde locals eat", "addr": "顺德大良西胜街", "dishes": "清蒸鲩鱼、鱼生、顺德家常菜", "dishes_en": "Steamed grass carp, raw fish salad, home-style dishes", "price": "约 ¥60", "tag": "本地人食堂", "note": "网上资料较少，出发前确认", "amap": "江记海鲜酒家 西胜街", "city": "佛山", "cat": "eat", "ecat": "meal"},
    {"key": "B", "name": "香云纱园林酒店·香云轩（清晖园店）", "vibe": "mix", "en": "Heung Wan Hin — Shunde dishes next to Qinghui Garden", "addr": "顺德大良清晖园旁", "dishes": "顺德鱼生、煎焗鱼嘴、炸牛奶", "dishes_en": "Raw fish salad, pan-fried fish, fried milk", "price": "约 ¥120", "tag": "环境好", "note": "17:00 开始晚市", "amap": "香云纱园林酒店 香云轩", "city": "佛山", "cat": "eat", "lat": 22.836758, "lng": 113.254479, "ecat": "meal"},
    {"key": "C", "name": "毋米粥（顺德大良）", "vibe": "local", "en": "Congee-broth hotpot — Shunde original", "addr": "顺德大良金龙路", "dishes": "粥底火锅：海鲜、鸡、鱼片、叉烧、青菜", "dishes_en": "Congee-broth hotpot: seafood, chicken, fish, char siu, greens", "price": "约 ¥100", "tag": "顺德特色", "note": "17:00 开晚市；午餐也有毋米粥选项，两餐选一个就好", "amap": "毋米粥 顺德金龙路", "city": "佛山", "cat": "eat", "lat": 22.849374, "lng": 113.242118, "ecat": "meal", "hours": "11:00-14:00,17:00-21:00"}
   ]},

  /* ---------------- 12/20 ---------------- */
  {"id": "m20b", "day": "d20", "time": "08:30", "zh": "早茶：水上茶居", "en": "Dim sum cruise", "area": "天字码头",
   "decided": "A",
   "options": [
    {"key": "A", "name": "水上茶居（天字码头）", "vibe": "tourist", "en": "Dim sum on the Pearl River", "addr": "越秀区沿江中路200号天字码头", "dishes": "虾饺皇、芋头糕、灼生菜等点心", "dishes_en": "Har gow, taro cake, greens and more", "price": "双人团购 ¥88", "tag": "已决定", "note": "要先买团购、提前一天预约", "amap": "天字码头", "city": "广州", "cat": "eat", "lat": 23.1147692, "lng": 113.2710021, "ecat": "dimsum"}
   ]},
  {"id": "m20l", "day": "d20", "time": "12:00", "zh": "午餐（轻食）", "en": "Light lunch", "area": "东山口",
   "options": [
    {"key": "A", "name": "穗银肠粉", "vibe": "local", "en": "Sui Ngan rice rolls — neighbourhood shop", "addr": "越秀区东川路", "dishes": "鲜虾肠、叉烧肠", "dishes_en": "Shrimp or char siu rice rolls", "price": "约 ¥20–30", "tag": "街坊小店", "amap": "穗银肠粉 东川路", "city": "广州", "cat": "eat", "lat": 23.123865, "lng": 113.286647, "ecat": "noodle"},
    {"key": "B", "name": "tic tac toe 可颂·华夫", "vibe": "tourist", "en": "Croissant waffles café", "addr": "东山街道署前路33号", "dishes": "可颂华夫饼、抹茶雪糕、气泡水", "dishes_en": "Croissant waffles, matcha ice cream", "price": "约 ¥40", "tag": "咖啡甜点", "note": "11:00 开门", "amap": "tic tac toe 可颂华夫 署前路", "city": "广州", "cat": "dessert", "lat": 23.1225, "lng": 113.2955, "approx": true, "ecat": "dessert"},
    {"key": "C", "name": "前街咖啡", "vibe": "local", "en": "Qianjie Coffee — specialty coffee in a quiet lane", "addr": "东山口小巷内", "dishes": "咖啡、小点", "dishes_en": "Coffee and snacks", "price": "约 ¥35", "tag": "咖啡", "amap": "前街咖啡 东山口", "city": "广州", "cat": "drink", "lat": 23.12031, "lng": 113.300402, "ecat": "drink"}
   ]},
  {"id": "m20d", "day": "d20", "time": "18:00", "zh": "告别晚餐", "en": "Farewell dinner", "area": "广州",
   "options": [
    {"key": "A", "name": "北园酒家", "vibe": "mix", "en": "Beiyuan — 90-year garden restaurant, Michelin-listed", "addr": "越秀区小北路202号", "dishes": "花雕鸡、砂锅鱼头、蜜汁叉烧酥", "dishes_en": "Huadiao wine chicken, fish head claypot, char siu pastry", "price": "约 ¥150", "tag": "园林老店", "note": "17:00 开晚市，人多先订位", "amap": "北园酒家 小北路", "city": "广州", "cat": "eat", "lat": 23.136537, "lng": 113.272668, "ecat": "meal", "hours": "11:00-22:30"},
    {"key": "B", "name": "南园酒家", "vibe": "mix", "en": "Nanyuan — garden restaurant, Bib Gourmand", "addr": "海珠区前进路142号", "dishes": "骨香斑鱼卷、粤菜、点心", "dishes_en": "Grouper rolls, Cantonese dishes", "price": "约 ¥100", "tag": "必比登", "note": "10:00–22:00", "amap": "南园酒家 前进路", "city": "广州", "cat": "eat", "lat": 23.100156, "lng": 113.279646, "ecat": "meal", "hours": "10:00-22:00"},
    {"key": "C", "name": "大鸽饭（西湖路）", "vibe": "mix", "en": "Da Ge Fan — famous pigeon restaurant", "addr": "越秀区西湖路68号，离酒店走路几分钟", "dishes": "乳鸽、鸽汤泡饭、啫啫煲、炒菜", "dishes_en": "Roast pigeon, pigeon-broth rice, claypots", "price": "约 ¥100–150", "tag": "网友说一定要吃", "note": "常常要排 1–2 小时：16:00 左右先去拿号（可用美团），再去北京路逛", "amap": "大鸽饭 西湖路", "city": "广州", "cat": "eat", "lat": 23.12313, "lng": 113.26677, "ecat": "meal"}
   ]}
];
