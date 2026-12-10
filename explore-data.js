/* ============================================================
   发现 · 吃喝玩买清单  Explore list
   ------------------------------------------------------------
   cat 类别：dimsum 早茶点心 / meal 饭菜 / claypot 煲仔饭·啫啫煲 /
             noodle 粉面肠粉 / dessert 甜品糖水 / snack 小吃 /
             drink 喝的 / gift 手信 / shop 购物
   hours 营业时间：如 "09:00-22:00"，两段用逗号 "11:00-14:00,17:00-21:00"；
                   不知道就写 null（网页会显示「时间未确认」）
   vibe：local 本地人多 / mix 都有 / tourist 游客比较多
   says：网友怎么说（小红书留言整理）
   avoid：有牛肉或内脏的菜，提醒不要点
   lat/lng：地图坐标（没有就不会出现在地图上，但按钮照样能用）
   「吃什么」投票页里的餐厅会自动加进来，不用重复写。
   ============================================================ */

const EXPLORE_CATS = [
  {"id": "dimsum",  "icon": "🥟", "zh": "早茶点心", "en": "Dim sum"},
  {"id": "meal",    "icon": "🍲", "zh": "饭菜",     "en": "Meals"},
  {"id": "claypot", "icon": "🔥", "zh": "煲仔饭·啫啫煲", "en": "Claypot"},
  {"id": "noodle",  "icon": "🍜", "zh": "粉面肠粉", "en": "Noodles & rice rolls"},
  {"id": "dessert", "icon": "🍮", "zh": "甜品糖水", "en": "Desserts"},
  {"id": "snack",   "icon": "🍡", "zh": "小吃",     "en": "Street snacks"},
  {"id": "late",    "icon": "🌙", "zh": "宵夜",     "en": "Late-night food"},
  {"id": "drink",   "icon": "🧋", "zh": "喝的",     "en": "Drinks"},
  {"id": "gift",    "icon": "🎁", "zh": "手信",     "en": "Gifts to bring home"},
  {"id": "shop",    "icon": "🛍️", "zh": "购物",     "en": "Shopping"},
  {"id": "nails",   "icon": "💅", "zh": "美甲美睫", "en": "Nails & lashes"},
  {"id": "hair",    "icon": "💇", "zh": "理发洗头", "en": "Haircut & head spa"}
];

const EXPLORE = [
  /* ---------- 早茶点心 ---------- */
  {"id": "yindeng", "cat": "dimsum", "name": "银灯食府（北京路·起义路店）", "en": "Yindeng — locals' favourite dim sum", "area": "越秀区广州起义路2号，离一德路、圣心大教堂很近", "city": "广州", "lat": 23.115912, "lng": 113.265621, "hours": "10:00-22:00", "vibe": "local", "price": "约 ¥60–80",
   "order": "炒面、叉烧包、烧鹅、粥", "avoid": "黑胡椒大肠是内脏",
   "says": "小红书推荐最多的点心店，好几个人说「早茶银灯就够了」。有夜茶。人多要排队，可以用美团先取号。", "kw": "银灯食府 广州起义路", "area_en": "Near Yide Road and the cathedral", "order_en": "Fried noodles, char siu buns, roast goose, congee", "avoid_en": "Black-pepper pork intestines are offal", "says_en": "The most recommended dim sum place on Xiaohongshu — several people said “for dim sum, Yindeng is all you need”. Also open in the evening. Expect a queue; you can take a number on Meituan."},
  {"id": "diandian", "cat": "dimsum", "name": "点点心思（宝华路）", "en": "Diandian Xinsi — neighbourhood teahouse", "area": "荔湾区宝华路49号，上下九附近", "city": "广州", "lat": 23.114404, "lng": 113.241602, "hours": null, "vibe": "local", "price": "约 ¥30–50",
   "order": "虾饺、烧卖、萝卜糕", "says": "有人 8 个人叫了 41 笼，人均才 30 多块，「全部都是本地人」。有网友说早上 11 点前有折扣，也有人说下午 2 点后打折，以店里为准。", "note": "早上很早就开，出菜比较慢", "kw": "点点心思 宝华路", "area_en": "Near Shangxiajiu", "order_en": "Shrimp dumplings, siu mai, turnip cake", "says_en": "One group of 8 ordered 41 baskets for about ¥30 each, and “everyone there was local”. Some say there's a discount before 11am, others after 2pm — check in the shop.", "note_en": "Opens very early; dishes come out a bit slowly"},
  {"id": "qiuda", "cat": "dimsum", "name": "丘大更仔酒家（沿江中路·阳光天地）", "en": "Qiu Da Geng Zai — where local seniors yum cha", "area": "越秀区沿江中路298号阳光天地3楼，珠江边，离酒店很近", "city": "广州", "lat": 23.115197, "lng": 113.278334, "hours": null, "vibe": "local", "price": "约 ¥60",
   "order": "点心、烧味", "says": "网友说「全部是老人在 yamcha」，性价比和味道都不错。也有人觉得服务一般。", "note": "名字是按网友写的，高德上可能叫「丘大鹅仔」之类，搜不到就换着搜", "kw": "丘大 酒家 沿江中路", "area_en": "Riverside mall, 3rd floor, close to the hotel", "order_en": "Dim sum, roast meats", "says_en": "Reviewers say it's “all elderly folks having yum cha” — good value and tasty. Some found the service so-so.", "note_en": "Name is as reviewers wrote it; Amap may list it slightly differently — try other spellings if it doesn't show up"},
  {"id": "yutang", "cat": "dimsum", "name": "白天鹅宾馆 · 玉堂春暖", "en": "White Swan Hotel — Michelin-starred dim sum", "area": "荔湾区沙面南街1号，沙面岛上", "city": "广州", "lat": 23.10601, "lng": 113.242899, "hours": "08:00-22:00", "vibe": "mix", "price": "约 ¥200+",
   "order": "虾饺、叉烧、粥", "says": "网友说是广府老牌，本地人认可。米其林一星，比较贵，周末要等很久，最好提前订。", "kw": "白天鹅宾馆 玉堂春暖", "area_en": "On Shamian Island", "order_en": "Shrimp dumplings, char siu, congee", "says_en": "An old Cantonese name that locals trust. One Michelin star, pricier, long waits at weekends — book ahead."},
  {"id": "taotao", "cat": "dimsum", "name": "陶陶居（北京路店）", "en": "Tao Tao Ju — famous old brand", "area": "北京路168号悦海洋中汇7楼", "city": "广州", "lat": 23.119071, "lng": 113.269982, "hours": null, "vibe": "tourist", "price": "约 ¥100",
   "order": "炸油条、烧鹅、流沙包、红米肠", "says": "评价两极：有人说烧鹅惊艳，也有人说「可以忽略，去银灯吧」。", "kw": "陶陶居 北京路", "area_en": "Beijing Road mall, 7th floor", "order_en": "Fried dough sticks, roast goose, custard buns, red rice rolls", "says_en": "Mixed reviews: some loved the roast goose, others said “skip it and go to Yindeng”."},
  {"id": "ronghua", "cat": "dimsum", "name": "荣华楼（龙津东路）", "en": "Rong Hua Lou — century-old teahouse", "area": "荔湾区龙津东路714号，陈家祠附近", "city": "广州", "lat": 23.121888, "lng": 113.250397, "hours": "08:00-22:00", "vibe": "mix", "price": "约 ¥60",
   "order": "一楼买饼、酥点当手信", "says": "网友说「名头大于实际」，早茶一般、服务态度差，但一楼的饼和酥点很值得买。", "kw": "荣华楼 龙津东路", "area_en": "Near Chen Clan Academy", "order_en": "Buy pastries on the ground floor as gifts", "says_en": "Reviewers say it's “more famous than it deserves” — the dim sum is average and service poor, but the ground-floor pastries are worth buying."},
  {"id": "fanlou", "cat": "dimsum", "name": "蘩楼（北京路一带）", "en": "Fan Lou — Xiguan-style teahouse", "area": "北京路一带（分店多，出发前用高德确认）", "city": "广州", "hours": null, "vibe": "mix", "price": "约 ¥80",
   "order": "红米肠、虾饺", "says": "有网友推荐北京路的蘩楼点心。", "kw": "蘩楼 北京路", "area_en": "Around Beijing Road (several branches — check Amap)", "order_en": "Red rice rolls, shrimp dumplings", "says_en": "Recommended by a reviewer for dim sum near Beijing Road."},
  {"id": "yupin", "cat": "dimsum", "name": "御品名点轩（佛山）", "en": "Yupin Mingdian — Foshan dim sum", "area": "佛山南海区佛平三路", "city": "佛山", "lat": 23.037492, "lng": 113.15809, "hours": null, "vibe": "local", "price": "约 ¥60",
   "order": "虾饺（虾很饱满）", "says": "网友在佛山吃的点心，「虾都是超级饱满的」，一桌约马币 250。", "kw": "御品名点轩 佛山", "area_en": "Nanhai, Foshan", "order_en": "Shrimp dumplings (very plump shrimp)", "says_en": "A reviewer's dim sum in Foshan: “the shrimp were super plump”, about RM250 for a table."},

  /* ---------- 饭菜 ---------- */
  {"id": "dagefan", "cat": "meal", "name": "大鸽饭（西湖路店）", "en": "Da Ge Fan — famous pigeon restaurant", "area": "越秀区西湖路68号，北京路旁边，离酒店走路几分钟", "city": "广州", "lat": 23.12313, "lng": 113.26677, "hours": null, "vibe": "mix", "price": "约 ¥100–150",
   "order": "乳鸽、鸽汤泡饭、啫啫煲", "says": "好多人说一定要吃，「等了 2 个小时都觉得值得」。要早点去拿号，再去北京路逛。", "note": "可以在美团排队取号", "kw": "大鸽饭 西湖路", "area_en": "Next to Beijing Road, a few minutes' walk from the hotel", "order_en": "Roast squab, rice in pigeon soup, sizzling claypots", "says_en": "Many say it's a must — “waited 2 hours and it was still worth it”. Take a queue number early, then go shopping on Beijing Road.", "note_en": "You can queue online with Meituan"},
  {"id": "xiaobingsheng", "cat": "meal", "name": "小炳胜（北京路店）", "en": "Xiao Bingsheng — casual Cantonese", "area": "北京路168号悦海洋中汇6楼", "city": "广州", "lat": 23.119071, "lng": 113.269982, "hours": null, "vibe": "mix", "price": "约 ¥80",
   "order": "黄鳝煲仔饭、炸火龙果、青椒豆腐", "says": "有人说好吃，也有人说「不如炳胜品味」。17:00 前到比较不用排。", "kw": "小炳胜 北京路", "area_en": "Beijing Road mall, 6th floor", "order_en": "Eel claypot rice, fried dragon fruit, peppers with tofu", "says_en": "Some loved it, others said “not as good as Bingsheng Pinwei”. Arrive before 5pm to avoid the queue."},
  {"id": "tiantian", "cat": "meal", "name": "甜甜屋（解放中路，巷子里）", "en": "Tian Tian Wu — home-style dishes in a lane", "area": "越秀区解放中路一带的巷子里", "city": "广州", "lat": 23.121419, "lng": 113.262349, "approx": true, "hours": null, "vibe": "local", "price": "约 ¥60",
   "order": "叫菜吃饭，家常粤菜", "says": "马来西亚网友推荐的「叫菜吃饭」小馆，在巷子里。", "kw": "甜甜屋 解放中路", "area_en": "In the lanes off Jiefang Middle Road", "order_en": "Order dishes with rice — home-style Cantonese", "says_en": "A small home-cooking place in a back lane, recommended by a Malaysian reviewer."},
  {"id": "youmi", "cat": "meal", "name": "有米粥料（粥底火锅）", "en": "You Mi — congee hotpot", "area": "荔湾区中山七路一带", "city": "广州", "lat": 23.128449, "lng": 113.243656, "approx": true, "hours": null, "vibe": "local", "price": "约 ¥80",
   "order": "海鲜粥底火锅", "says": "网友说「盲选都好吃，食材新鲜大份，价格合理」。", "kw": "有米粥料", "area_en": "Around Zhongshan 7th Road, Liwan", "order_en": "Seafood congee-broth hotpot", "says_en": "Reviewers say “everything is good even if you order blind — fresh, generous and reasonably priced”."},
  {"id": "shunxin", "cat": "meal", "name": "顺心知味", "en": "Shun Xin Zhi Wei", "area": "（出发前用高德确认地址）", "city": "广州", "hours": null, "vibe": "local", "price": "—",
   "says": "马来西亚网友说「没有游客，好吃到没话说，还有折扣」。", "kw": "顺心知味", "area_en": "Check the address in Amap before you go", "says_en": "A Malaysian reviewer: “no tourists, unbelievably good, and there were discounts”."},
  {"id": "chuanjin", "cat": "meal", "name": "传锦记烧鹅（佛山祖庙附近）", "en": "Chuan Jin Kee roast goose, Foshan", "area": "佛山禅城区，祖庙附近", "city": "佛山", "hours": "11:30-21:00", "vibe": "local", "price": "约 ¥50",
   "order": "烧鹅腿", "says": "网友连续吃了 2 天，「烧鹅腿念念不忘」，最早 11:30 可以吃。", "kw": "传锦记烧鹅 佛山", "area_en": "Chancheng, Foshan, near the Ancestral Temple", "order_en": "Roast goose leg", "says_en": "A reviewer went 2 days in a row — “can't stop thinking about the goose leg”. Available from 11:30."},

  /* ---------- 煲仔饭·啫啫煲 ---------- */
  {"id": "huishijia", "cat": "claypot", "name": "惠食佳（滨江西店）", "en": "Hui Shi Jia — famous sizzling claypots", "area": "海珠区滨江西路172号，过江就到", "city": "广州", "lat": 23.107974, "lng": 113.259576, "hours": "09:00-22:00", "vibe": "mix", "price": "约 ¥120",
   "order": "啫啫鸡、黄鳝饭、啫啫菜心", "avoid": "有啫啫牛肉，不要点", "says": "网友说「啫煲惠食佳足够了」，煲仔饭也不错，价格偏高。", "kw": "惠食佳 滨江西", "area_en": "Across the river in Haizhu", "order_en": "Sizzling chicken, eel rice, sizzling choy sum", "avoid_en": "Sizzling beef is on the menu — don't order it", "says_en": "Reviewers say “for sizzling claypots, Huishijia is enough”. Claypot rice is good too; a bit pricey."},
  {"id": "zheba", "cat": "claypot", "name": "啫八", "en": "Zhe Ba — sizzling claypots, cheaper", "area": "（分店多，出发前用高德找最近的）", "city": "广州", "hours": null, "vibe": "local", "price": "约 ¥80",
   "order": "啫啫鸡、啫啫菜", "says": "网友说「啫八和惠食佳味道差不多，而且价格更便宜」。", "kw": "啫八", "area_en": "Several branches — find the nearest in Amap", "order_en": "Sizzling chicken, sizzling greens", "says_en": "Reviewers say “tastes about the same as Huishijia and it's cheaper”."},
  {"id": "minji", "cat": "claypot", "name": "民记煲仔饭", "en": "Min Kee claypot rice", "area": "越秀区沿江东路（北京路附近）", "city": "广州", "lat": 23.1149, "lng": 113.28158, "approx": true, "hours": "10:00-22:00", "vibe": "mix", "price": "约 ¥35",
   "order": "滑鸡煲仔饭、腊味煲仔饭", "says": "评价两极：有人说比较传统、不错，也有人说「一般，还不如吃超记」。要排位就算了。", "kw": "民记煲仔饭 北京路", "area_en": "Near Beijing Road, by the river", "order_en": "Chicken claypot rice, preserved-meat claypot rice", "says_en": "Mixed reviews: some say traditional and good, others “average, Chaoji is better”. Skip it if there's a queue."},
  {"id": "wanxing", "cat": "claypot", "name": "万兴小食", "en": "Wan Xing — claypot rice", "area": "越秀区万福路289号，离酒店很近", "city": "广州", "lat": 23.119617, "lng": 113.271879, "hours": "10:00-22:00", "vibe": "local", "price": "约 ¥30",
   "order": "滑鸡煲仔饭", "says": "老街坊煲仔饭，早点去，不然要排队。", "kw": "万兴小食 万福路", "area_en": "Very close to the hotel", "order_en": "Chicken claypot rice", "says_en": "An old neighbourhood claypot rice shop. Go early or you'll queue."},
  {"id": "baolongxing", "cat": "claypot", "name": "煲笼兴（西华路）", "en": "Bao Long Xing — sizzling claypots", "area": "西华路一带", "city": "广州", "lat": 23.1315, "lng": 113.2485, "approx": true, "hours": null, "vibe": "local", "price": "约 ¥70",
   "order": "酱油糖鸡翅、啫啫煲", "avoid": "招牌脆皮牛腩是牛肉", "says": "本地人说「比以前好吃」，可以选它代替天宝食坊。", "kw": "煲笼兴 西华路", "area_en": "Around Xihua Road", "order_en": "Soy-sugar chicken wings, sizzling claypots", "avoid_en": "The signature crispy beef brisket is beef", "says_en": "Locals say it's “better than it used to be” — a good alternative to Tianbao."},
  {"id": "tianbao", "cat": "claypot", "name": "天宝食坊（西华路）", "en": "Tian Bao — claypots on Xihua Road", "area": "西华路323号", "city": "广州", "lat": 23.13115, "lng": 113.24934, "hours": null, "vibe": "local", "price": "约 ¥70",
   "order": "啫黄鳝、啫通菜梗", "avoid": "九层塔啫牛肉是牛肉", "says": "本地人说「还可以，但没以前好吃」，要早点去排队。", "kw": "天宝食坊 西华路", "area_en": "Xihua Road", "order_en": "Sizzling eel, sizzling water spinach stems", "avoid_en": "Basil sizzling beef is beef", "says_en": "Locals say “still OK, but not as good as before”. Go early and queue."},

  /* ---------- 粉面肠粉 ---------- */
  {"id": "lide", "cat": "noodle", "name": "丽的面家（多宝路）", "en": "Lai Dik — springy wonton noodles", "area": "荔湾区多宝路298号，上下九附近", "city": "广州", "lat": 23.116444, "lng": 113.240848, "hours": null, "vibe": "local", "price": "约 ¥30",
   "order": "云吞面、虾子捞面、叉烧", "says": "网友说竹升面「丽的足够了」，叉烧也推荐。要跟陌生人搭台。", "kw": "丽的面家 多宝路", "area_en": "Near Shangxiajiu", "order_en": "Wonton noodles, shrimp-roe lo mein, char siu", "says_en": "Reviewers say for bamboo-pressed noodles “Lide is enough”; the char siu is good too. You'll share tables with strangers."},
  {"id": "lilin", "cat": "noodle", "name": "荔林食店（西华路）", "en": "Li Lin — crab roe rice noodles", "area": "西华路163号", "city": "广州", "lat": 23.132685, "lng": 113.246258, "hours": null, "vibe": "mix", "price": "约 ¥30",
   "order": "蟹黄河粉、鱼腐", "says": "网友推荐的粉面店。网红店，人多要排，蟹黄河粉加醋和辣椒比较好吃。", "kw": "荔林食店 西华路", "area_en": "Xihua Road", "order_en": "Crab-roe rice noodles, fish puffs", "says_en": "A popular noodle shop with queues. The crab-roe noodles are better with vinegar and chilli."},
  {"id": "ruyi", "cat": "noodle", "name": "如意（竹升面）", "en": "Ru Yi — bamboo-pressed noodles", "area": "（出发前用高德确认分店）", "city": "广州", "hours": null, "vibe": "local", "price": "约 ¥30",
   "order": "竹升面、云吞", "says": "本地网友说「竹升面去吃如意」。", "kw": "如意 竹升面 广州", "area_en": "Check the branch in Amap before you go", "order_en": "Bamboo-pressed noodles, wontons", "says_en": "A local reviewer: “for bamboo-pressed noodles, go to Ruyi”."},
  {"id": "jianji", "cat": "noodle", "name": "坚记面店（长寿东路）", "en": "Kin Kee — Michelin Bib Gourmand noodles", "area": "荔湾区长寿东路299号", "city": "广州", "lat": 23.118204, "lng": 113.250514, "hours": "09:30-22:00", "vibe": "local", "price": "约 ¥25",
   "order": "伊面、云吞面、猪手", "avoid": "牛腩、猪杂是牛肉和内脏", "says": "网友说「要体验伊面可以去坚记」。小店，先在柜台点再找位。", "kw": "坚记面店 长寿东路", "area_en": "Changshou East Road, Liwan", "order_en": "Yi mein, wonton noodles, pork knuckle", "avoid_en": "Beef brisket and pork offal — beef and offal", "says_en": "Reviewers say “to try yi mein, go to Jianji”. Small shop: order at the counter, then find a seat."},
  {"id": "huaji", "cat": "noodle", "name": "华记石磨肠粉（西华路）", "en": "Hua Kee stone-ground rice rolls", "area": "西华路377号（有两间华记，要招牌写「石磨」那间）", "city": "广州", "lat": 23.13052, "lng": 113.25071, "hours": null, "vibe": "local", "price": "约 ¥10–20",
   "order": "鸡蛋肠、瘦肉肠", "avoid": "猪润肠是内脏", "says": "马来西亚网友说「便宜好吃大份」。", "kw": "华记石磨肠粉 西华路", "area_en": "Xihua Road (two Huaji shops — pick the one signed “stone-ground”)", "order_en": "Egg rice rolls, lean pork rice rolls", "avoid_en": "Pork liver rice rolls are offal", "says_en": "A Malaysian reviewer: “cheap, tasty, big portions”."},
  {"id": "datong", "cat": "noodle", "name": "大同肠粉（永庆坊附近）", "en": "Da Tong rice rolls", "area": "荔湾区，永庆坊附近", "city": "广州", "hours": null, "vibe": "local", "price": "约 ¥15",
   "order": "鲜虾肠", "says": "马来西亚网友推荐，离永庆坊很近，拍照前后可以去吃。", "kw": "大同肠粉 荔湾", "area_en": "Liwan, near Yongqingfang", "order_en": "Fresh shrimp rice rolls", "says_en": "Recommended by a Malaysian reviewer; very close to Yongqingfang, handy before or after the photo shoot."},
  {"id": "yuanji", "cat": "noodle", "name": "源记肠粉（华贵路）", "en": "Yuan Kee — former Bib Gourmand rice rolls", "area": "荔湾区华贵路93号", "city": "广州", "lat": 23.122586, "lng": 113.241901, "hours": "10:00-22:00", "vibe": "local", "price": "约 ¥15",
   "order": "肠粉、粥", "says": "以前上过必比登，人多要等 30 分钟左右，搭台、自助拿。", "kw": "源记肠粉 华贵路", "area_en": "Huagui Road, Liwan", "order_en": "Rice rolls, congee", "says_en": "Formerly Bib Gourmand. Expect a 30-minute wait, shared tables and self-service."},
  {"id": "zhengxing", "cat": "noodle", "name": "正兴肠粉（源记附近）", "en": "Zheng Xing rice rolls", "area": "华贵路，源记肠粉再走几步", "city": "广州", "lat": 23.1227, "lng": 113.2421, "approx": true, "hours": null, "vibe": "local", "price": "约 ¥15",
   "order": "肠粉", "says": "网友说「到了源记再走几步，正兴肠粉超级好吃」。", "kw": "正兴肠粉", "area_en": "Huagui Road, a few steps past Yuanji", "order_en": "Rice rolls", "says_en": "Reviewers say “walk a few steps past Yuanji — Zhengxing's rice rolls are amazing”."},
  {"id": "xinlian", "cat": "noodle", "name": "新联肠粉店（多宝路）", "en": "Xin Lian — 40-year family rice rolls", "area": "荔湾区多宝路88号", "city": "广州", "lat": 23.116726, "lng": 113.235158, "hours": "09:00-22:00", "vibe": "local", "price": "约 ¥10",
   "order": "肠粉加自家豆酱", "says": "Google 上本地人说同一班师傅做了 40 年。", "kw": "新联肠粉 多宝路", "area_en": "Duobao Road, Liwan", "order_en": "Rice rolls with their own bean sauce", "says_en": "Locals on Google say the same cooks have made them for 40 years."},
  {"id": "liyin", "cat": "noodle", "name": "利银肠粉（中山四路）", "en": "Liyin rice rolls", "area": "越秀区中山四路336号，北京路北边", "city": "广州", "lat": 23.125822, "lng": 113.269588, "hours": null, "vibe": "local", "price": "约 ¥20",
   "order": "红米肠、烧鹅", "avoid": "干炒牛河是牛肉", "says": "Google 网友说红米肠是吃过最好的，离北京路很近。", "kw": "利银肠粉 中山四路", "area_en": "North end of Beijing Road", "order_en": "Red rice rolls, roast goose", "avoid_en": "Dry-fried beef noodles are beef", "says_en": "A Google reviewer says the red rice rolls were the best they've had; close to Beijing Road."},
  {"id": "jiaji", "cat": "noodle", "name": "佳记 / 厚街烧鹅濑粉", "en": "Roast goose rice noodles", "area": "西华路469号（有同类的厚街烧鹅濑粉）", "city": "广州", "lat": 23.129675, "lng": 113.252025, "hours": null, "vibe": "local", "price": "约 ¥25",
   "order": "烧鹅濑粉、加他们的辣椒", "says": "网友说店面不起眼，但烧鹅烧鸭的皮「绝了」，汤也入味。", "kw": "烧鹅濑粉 西华路", "area_en": "Xihua Road (there's a similar Houjie roast goose noodle shop too)", "order_en": "Roast goose with rice noodles, plus their chilli", "says_en": "Reviewers say the shop looks plain but the goose and duck skin is “incredible” and the soup is full of flavour."},
  {"id": "liufuji", "cat": "noodle", "name": "恩宁刘福记（东山口）", "en": "Lau Fook Kee wonton noodles", "area": "越秀区东华东路549号，东山口", "city": "广州", "lat": 23.120863, "lng": 113.2918, "hours": null, "vibe": "local", "price": "约 ¥25",
   "order": "云吞面、蟹子云吞、干捞面", "says": "Google 评价很高的老式云吞面，在东山口小街上，12/20 去东山口可以吃。", "kw": "刘福记 东华东路", "area_en": "Dongshankou", "order_en": "Wonton noodles, crab-roe wontons, dry-tossed noodles", "says_en": "Old-style wonton noodles with high Google ratings, on a little street in Dongshankou — handy on 12/20."},

  /* ---------- 甜品糖水 ---------- */
  {"id": "zhima", "cat": "dessert", "name": "芝麻糊世家（西华路）", "en": "Sesame paste specialist", "area": "西华路，沙园市场那间网友说更香", "city": "广州", "lat": 23.130408, "lng": 113.25092, "hours": "09:00-22:00", "vibe": "local", "price": "约 ¥7–15",
   "order": "芝麻糊、杏仁糊、花生糊、双拼", "says": "古早味糖水，偏甜。北京路也有分店。", "kw": "芝麻糊世家", "area_en": "Xihua Road (reviewers say the Shayuan market branch is more fragrant)", "order_en": "Black sesame soup, almond soup, peanut soup, half-and-half", "says_en": "Old-fashioned sweet soups, on the sweet side. Also has a branch on Beijing Road."},
  {"id": "baihua", "cat": "dessert", "name": "百花甜品（文明路）", "en": "Baihua desserts — next to our hotel", "area": "越秀区文明路212号，离宜致酒店很近", "city": "广州", "lat": 23.12251, "lng": 113.27555, "hours": null, "vibe": "local", "price": "约 ¥15–25",
   "order": "芝麻糊、双皮奶、芋圆西米", "says": "Google 网友说芝麻糊浓、双皮奶滑，不会太甜。晚上回酒店前可以吃。", "kw": "百花甜品 文明路", "area_en": "Wenming Road dessert street, close to the Yizhi Hotel", "order_en": "Black sesame soup, double-skin milk, taro balls with sago", "says_en": "Google reviewers say the sesame soup is rich and the milk pudding silky, not too sweet. Good stop before heading back to the hotel."},
  {"id": "shawan", "cat": "dessert", "name": "沙湾甜品（第一津街）", "en": "Shawan — buffalo milk desserts", "area": "越秀区第一津街33号，西华路旁边的巷子", "city": "广州", "lat": 23.130306, "lng": 113.252718, "hours": "09:00-22:00", "vibe": "local", "price": "约 ¥15",
   "order": "姜撞奶、杏仁奶、双皮奶（水牛奶做的）", "says": "本地网友说「甜品店可以全删，就去杏福和西华路的沙湾甜品」。在住宅区巷子里，用高德导航。", "kw": "沙湾甜品 第一津街", "area_en": "A lane next to Xihua Road", "order_en": "Ginger milk curd, almond milk, double-skin milk (buffalo milk)", "says_en": "A local reviewer: “cross every other dessert shop off — just go to Xingfu and Shawan on Xihua Road”. It's in a residential lane; navigate with Amap."},
  {"id": "xingfu", "cat": "dessert", "name": "杏福甜品", "en": "Xing Fu desserts", "area": "（分店离市区较远，出发前用高德找最近的）", "city": "广州", "hours": null, "vibe": "local", "price": "约 ¥15",
   "order": "黑芝麻糊", "says": "本地网友把它和沙湾甜品并列推荐。", "kw": "杏福甜品", "area_en": "Branches are further out — find the nearest in Amap", "order_en": "Black sesame soup", "says_en": "A local reviewer recommends it alongside Shawan Desserts."},
  {"id": "liangazhen", "cat": "dessert", "name": "梁阿珍糖水铺", "en": "Liang A Zhen — old-style sweet soups", "area": "（出发前用高德确认）", "city": "广州", "hours": null, "vibe": "local", "price": "约 ¥8–15",
   "order": "椰汁马蹄沙、白果腐竹", "says": "本地人「吃得最多」，古早味糖水，低糖，价钱也古早。", "kw": "梁阿珍糖水铺", "area_en": "Check in Amap before you go", "order_en": "Coconut water-chestnut soup, ginkgo and beancurd skin soup", "says_en": "What locals “eat the most” — old-fashioned sweet soups, low sugar, old-fashioned prices too."},
  {"id": "lanfang", "cat": "dessert", "name": "兰芳园", "en": "Lan Fong Yuen — HK milk tea & snacks", "area": "（分店多）", "city": "广州", "hours": null, "vibe": "mix", "price": "约 ¥40",
   "order": "丝袜奶茶、猪扒包", "says": "马来西亚网友推荐的甜品／茶餐厅。", "kw": "兰芳园 广州", "area_en": "Several branches", "order_en": "Silk-stocking milk tea, pork chop bun", "says_en": "A dessert / cha chaan teng place recommended by a Malaysian reviewer."},
  {"id": "sange", "cat": "dessert", "name": "三哥芝麻糊（体育西一带）", "en": "San Ge sesame paste", "area": "天河体育西一带（名字是网友记的，出发前确认）", "city": "广州", "hours": null, "vibe": "local", "price": "约 ¥10",
   "order": "芝麻糊、花生糊", "says": "网友说体育西那边的芝麻糊和花生糊也很不错。12/18 去珠江新城可以顺路。", "kw": "三哥芝麻糊", "area_en": "Around Tiyu Xilu, Tianhe (name as a reviewer remembered it — check first)", "order_en": "Black sesame soup, peanut soup", "says_en": "A reviewer says the sesame and peanut soups there are very good. On the way when you're in Zhujiang New Town on 12/18."},

  /* ---------- 小吃（西华路一条街） ---------- */
  {"id": "chengcheng", "cat": "snack", "name": "诚成煎饺（西华路）", "en": "Cheng Cheng — lace-bottom potstickers", "area": "西华路464号", "city": "广州", "lat": 23.12938, "lng": 113.25197, "hours": null, "vibe": "local", "price": "约 ¥20–30",
   "order": "芋头芹菜饺、紫菜饺、玉米猪肉煎饺，配秘制辣椒酱", "says": "冰花底很松脆。马来西亚网友连续叫了 3 天外卖。", "kw": "诚成煎饺 西华路", "area_en": "Xihua Road", "order_en": "Taro-celery, seaweed and corn-pork pan-fried dumplings, with their secret chilli sauce", "says_en": "Lacy, crispy bottoms. A Malaysian reviewer ordered delivery 3 days running."},
  {"id": "tengyuan", "cat": "snack", "name": "腾元生煎（西华路）", "en": "Teng Yuan — Shanghai pan-fried buns", "area": "西华路439号", "city": "广州", "lat": 23.129845, "lng": 113.251722, "hours": null, "vibe": "mix", "price": "约 ¥11",
   "order": "生煎包（加醋）", "says": "很烫很多汁。不是广州菜，本地人说「其实很少吃」，排队长就不用等。", "kw": "腾元生煎 西华路", "area_en": "Xihua Road", "order_en": "Pan-fried pork buns (with vinegar)", "says_en": "Very hot and juicy. Not Cantonese — locals say they “rarely eat it”, so skip it if the queue is long."},
  {"id": "getsquab", "cat": "snack", "name": "整只乳鸽 GetSQUAB（西华路）", "en": "Whole fried squab to go", "area": "西华路", "city": "广州", "lat": 23.1306, "lng": 113.2505, "approx": true, "hours": null, "vibe": "mix", "price": "约 ¥33–35 一只",
   "order": "炸乳鸽", "says": "现炸，拿到手还超烫，皮脆肉嫩多汁。", "kw": "整只乳鸽 西华路", "area_en": "Xihua Road", "order_en": "Deep-fried squab", "says_en": "Fried to order and still piping hot — crispy skin, tender juicy meat."},
  {"id": "eggwaffle", "cat": "snack", "name": "诚诚恳恳鸡蛋仔（西华路）", "en": "Egg waffles", "area": "西华路", "city": "广州", "lat": 23.1312, "lng": 113.2490, "approx": true, "hours": "12:00-21:00", "vibe": "local", "price": "约 ¥13–18",
   "order": "花生酱口味、咸蛋黄、抹茶", "says": "老板做好会用风扇吹几分钟，更脆，一定要当场吃。", "kw": "鸡蛋仔 西华路", "area_en": "Xihua Road", "order_en": "Peanut butter, salted egg yolk or matcha egg waffles", "says_en": "The owner fans them for a few minutes so they're extra crispy — eat them on the spot."},
  {"id": "gelinduo", "cat": "snack", "name": "哥林多三文治（西华路）", "en": "Gelinduo toasted sandwiches", "area": "西华路233号", "city": "广州", "lat": 23.131985, "lng": 113.247775, "hours": null, "vibe": "local", "price": "约 ¥7–10",
   "order": "芝士蛋三文治、招牌三文治", "says": "老板会叫你「加油」！几分钟内吃完最脆。早上 10 点前会送奶茶。", "kw": "哥林多 西华路", "area_en": "Xihua Road", "order_en": "Cheese and egg sandwich, house sandwich", "says_en": "The owner cheers you on! Eat within a few minutes while it's crispy. Free milk tea before 10am."},
  {"id": "shahefen", "cat": "snack", "name": "沙河粉村（云台花园旁）", "en": "Shahe Fen Village", "area": "白云山云台花园旁", "city": "广州", "lat": 23.15535, "lng": 113.29394, "hours": null, "vibe": "mix", "price": "约 ¥30–60",
   "order": "沙河粉、韭菜饺", "says": "Google 网友说非遗沙河粉只卖到早上 10:30，要早点去。评价有好有坏。", "kw": "沙河粉村 云台花园", "area_en": "Next to Yuntai Garden, Baiyun Mountain", "order_en": "Shahe rice noodles, chive dumplings", "says_en": "Google reviewers say the heritage Shahe noodles are only sold until 10:30am, so go early. Reviews are mixed."},

  /* ---------- 喝的 ---------- */
  {"id": "ninghao", "cat": "drink", "name": "柠好手作（西华路）", "en": "Ning Hao — handmade lemon tea", "area": "西华路", "city": "广州", "lat": 23.1318, "lng": 113.2476, "approx": true, "hours": null, "vibe": "local", "price": "约 ¥15–20",
   "order": "龙眼椰子冰、抹茶", "says": "本地网友称它「西华路之光」，椰子味很香。", "kw": "柠好手作 西华路", "area_en": "Xihua Road", "order_en": "Longan coconut ice, matcha", "says_en": "Locals call it “the pride of Xihua Road” — lovely coconut flavour."},
  {"id": "licun", "cat": "drink", "name": "梨村（西华路）", "en": "Li Cun — longan coconut ice", "area": "西华路", "city": "广州", "lat": 23.1316, "lng": 113.2480, "approx": true, "hours": null, "vibe": "local", "price": "约 ¥15–20",
   "order": "龙眼冰", "says": "和柠好差不多，网友说梨村的椰子味更香一点。", "kw": "梨村 西华路", "area_en": "Xihua Road", "order_en": "Longan ice", "says_en": "Similar to Ninghao; reviewers say Licun's coconut flavour is a little stronger."},

  /* ---------- 宵夜（北京路附近） ---------- */
  {"id": "meirong", "cat": "late", "name": "美荣粉店", "en": "Mei Rong — late-night noodles & seafood", "area": "越秀区北京南路西横街（万福路附近），离酒店走路约 5 分钟", "city": "广州", "lat": 23.11912, "lng": 113.268843, "hours": "08:00-04:00", "vibe": "local", "price": "约 ¥30–60",
   "order": "海鲜米粉、蒸生蚝（蒜蓉姜葱）、炸九肚鱼、烧烤", "avoid": "猪杂汤粉有猪肝猪肠（小朋友不要）；牛肉粉不要点", "says": "本地人说从初中吃到现在。开到凌晨 4 点左右，宵夜时间要排队。米粉直接跟煮面师傅点、付钱就可以。", "note": "营业时间是网友说的，去之前在高德确认一下。", "kw": "美荣粉店 北京南路", "area_en": "Off Wanfu Road, about 5 minutes' walk from the hotel", "order_en": "Seafood rice noodles, steamed oysters with garlic and ginger, fried Bombay duck fish, barbecue skewers", "avoid_en": "The pork soup noodles have liver and intestines (not for the kids); skip the beef noodles", "says_en": "A local said they've eaten here since junior high. Open until about 4am, with queues at supper time. For noodles, just order and pay the noodle cook directly.", "note_en": "Opening hours are from reviews — double-check in Amap."},
  {"id": "feiyi", "cat": "late", "name": "肥姨濑尿虾", "en": "Fei Yi — mantis shrimp & seafood", "area": "越秀区万福路349号，离酒店很近", "city": "广州", "lat": 23.119129, "lng": 113.270915, "hours": null, "vibe": "local", "price": "看海鲜时价",
   "order": "濑尿虾、海鲜", "says": "网友说本地人多、海鲜新鲜，人很多要等。", "note": "海鲜按斤算，点之前先问价钱。", "kw": "肥姨濑尿虾 万福路", "area_en": "Very close to the hotel", "order_en": "Mantis shrimp, seafood", "says_en": "Reviewers say it's mostly locals and the seafood is fresh; busy, expect to wait.", "note_en": "Seafood is priced by weight — ask before ordering."},
  {"id": "chaoxing", "cat": "late", "name": "潮兴砂锅粥", "en": "Chao Xing — claypot congee", "area": "越秀区东堤二马路2号，天字码头东边", "city": "广州", "lat": 23.116074, "lng": 113.27897, "hours": null, "vibe": "local", "price": "约 ¥50–80",
   "order": "虾蟹粥、鱼片粥", "says": "街坊砂锅粥店，网上资料不多。", "note": "资料少，去之前先看点评或小红书的评价和营业时间。", "kw": "潮兴砂锅粥", "area_en": "East of Tianzi Pier", "order_en": "Shrimp and crab congee, fish congee", "says_en": "A neighbourhood claypot congee shop; not much info online.", "note_en": "Little info — check Dianping or Xiaohongshu for reviews and hours first."},
  {"id": "yunteng", "cat": "late", "name": "云腾沙锅粥", "en": "Yun Teng — claypot congee", "area": "荔湾区龙津东路713号（荣华楼对面一带），离北京路约 2 公里，坐地铁或打车", "city": "广州", "lat": 23.12259, "lng": 113.24867, "hours": "09:00-22:00", "vibe": "local", "price": "约 ¥60–90",
   "order": "虾仁生蚝粥、田鸡粥、椒盐鸡中翼、鱼皮", "avoid": "干炒牛河是牛肉，不要点", "says": "本地人推荐的老派粥店。网友说晚上 11 点还很多人，粥要煮 30 分钟左右。", "note": "Google 写到 22:00，但网友说晚上 11 点还开，去之前用高德确认。", "kw": "云腾沙锅粥", "area_en": "Opposite Ronghua Lou, about 2 km from Beijing Road — take the metro or a taxi", "order_en": "Shrimp and oyster congee, frog congee, salt-and-pepper chicken wings, fish skin", "avoid_en": "Dry-fried beef noodles are beef — don't order", "says_en": "An old-school congee place locals recommend. Still busy at 11pm; congee takes about 30 minutes.", "note_en": "Google says it closes at 22:00, but reviewers say it's open at 11pm — check Amap."},
  {"id": "dayang", "cat": "late", "name": "达杨原味炖品", "en": "Da Yang — coconut chicken soup", "area": "越秀区文明路160号，糖水街那一段", "city": "广州", "lat": 23.122551, "lng": 113.274143, "hours": "09:00-22:00", "vibe": "local", "price": "约 ¥20–30 一盅",
   "order": "椰子炖鸡汤、炖水鸭、龟苓膏", "says": "很小的老店，位子很少，可以外带。网友说米其林推荐过好几年，晚上来一盅汤很舒服。", "kw": "达杨原味炖品 文明路", "area_en": "Wenming Road dessert street", "order_en": "Chicken soup steamed in a coconut, steamed duck soup, herbal jelly", "says_en": "A tiny old shop with very few seats; takeaway is fine. Michelin-recommended for several years. A bowl of soup at night is lovely."},
  {"id": "mingji", "cat": "dessert", "name": "明记甜品", "en": "Ming Ji desserts", "area": "越秀区文明路205号（糖水街）", "city": "广州", "lat": 23.12282, "lng": 113.27525, "hours": null, "vibe": "mix", "price": "约 ¥20",
   "order": "双皮奶加芒果、杨枝甘露、芒果双皮奶", "says": "网友说选择很多、位子多，晚上 8 点半不用等。有人说椰汁西米露太稀。", "kw": "明记甜品 文明路", "area_en": "Wenming Road dessert street", "order_en": "Double-skin milk with mango, mango pomelo sago", "says_en": "Lots of choice and plenty of seats; no wait at 8:30pm. One reviewer found the coconut sago too watery."},
  {"id": "meigui", "cat": "dessert", "name": "美桂甜品", "en": "Mei Gui desserts", "area": "越秀区文明路218号（糖水街）", "city": "广州", "lat": 23.122586, "lng": 113.275903, "hours": "10:00-22:30", "vibe": "local", "price": "约 ¥15–25",
   "order": "杏仁豆腐、各种糖水", "says": "网友说是吃过最好的本地甜品之一。也有人说某天的核桃糊不新鲜，可以点别的。", "kw": "美桂甜品 文明路", "area_en": "Wenming Road dessert street", "order_en": "Almond tofu, all kinds of sweet soups", "says_en": "A reviewer called it one of the best local dessert shops. Someone found the walnut soup off one day — order something else."},

  /* ---------- 美甲美睫 ---------- */
  {"id": "n_tiara", "cat": "nails", "name": "Tiara Studio 美甲美睫", "en": "Tiara Studio — nails & lashes", "area": "越秀区北京路238号（名盛广场那栋）12楼14室，离酒店走路 3 分钟", "city": "广州", "lat": 23.12259, "lng": 113.27054, "hours": null, "vibe": "mix", "price": "看款式，先问价",
   "order": "美甲、美睫、半永久", "note": "这类店多数要预约。先在大众点评/小红书看作品和评价，用微信或点评预约。网上资料少，我没办法确认评价。", "kw": "Tiara美甲美睫 北京路", "area_en": "Beijing Road, 12th floor of the Mingsheng Plaza building, 3 minutes' walk from the hotel", "order_en": "Nails, lashes, semi-permanent makeup", "note_en": "These salons usually need a booking. Check their work and reviews on Dianping/Xiaohongshu first, then book on WeChat or Dianping. There's little info online, so I couldn't check the reviews."},
  {"id": "n_ebeauty", "cat": "nails", "name": "E.Beauty 韩式美甲美睫", "en": "E.Beauty — Korean-style nails & lashes", "area": "越秀区文明路8号宝升商业大厦27楼2706，离酒店很近", "city": "广州", "lat": 23.12105, "lng": 113.26972, "hours": null, "vibe": "mix", "price": "看款式，先问价",
   "order": "韩式美甲、美睫", "note": "在写字楼里面，要预约。先看点评/小红书的作品照片。", "kw": "E.Beauty 美甲美睫 文明路", "area_en": "Office tower on Wenming Road, very close to the hotel", "order_en": "Korean-style nails, lashes", "note_en": "Inside an office building; booking needed. Check their photos on Dianping/Xiaohongshu first."},
  {"id": "n_lingmu", "cat": "nails", "name": "灵木美甲美睫", "en": "Lingmu — nails & lashes", "area": "越秀区万福路339号（美荣粉店、肥姨那一带）", "city": "广州", "lat": 23.11934, "lng": 113.2713, "hours": null, "vibe": "local", "price": "看款式，先问价",
   "order": "美甲、美睫", "note": "街边小店，资料少。先看点评评价，或者直接走过去看看环境。", "kw": "灵木美甲美睫 万福路", "area_en": "Wanfu Road (same stretch as Meirong and Feiyi)", "order_en": "Nails, lashes", "note_en": "A small street-front salon with little info online. Check Dianping, or just walk past and have a look."},
  {"id": "n_grandview", "cat": "nails", "name": "正佳广场里的美甲店", "en": "Nail salons in Grandview Mall", "area": "天河路228号正佳广场，体育西路站", "city": "广州", "lat": 23.132146, "lng": 113.326998, "hours": "10:00-22:00", "vibe": "mix", "price": "约 ¥100–300",
   "order": "美甲（商场里有好几家可以比较）", "says": "有游客说在正佳做了美甲，商场里还有水族馆、博物馆，家人可以去逛。", "note": "12/18 晚上在天河路一带吃饭，可以顺便做。", "kw": "正佳广场 美甲", "area_en": "Grandview Mall, Tiyu Xilu station", "order_en": "Nails (several salons in the mall to compare)", "says_en": "A visitor had their nails done here; the mall also has an aquarium and museums for the family.", "note_en": "Handy on the evening of 12/18 when we eat around Tianhe Road."},

  /* ---------- 理发洗头 ---------- */
  {"id": "h_moc", "cat": "hair", "name": "Moc Hair Salon（光明广场）", "en": "Moc Hair Salon", "area": "越秀区西湖路63号光明广场2楼242铺，北京路旁边", "city": "广州", "lat": 23.12293, "lng": 113.26714, "hours": null, "vibe": "local", "price": "偏贵，先问价",
   "order": "洗剪吹、拉直、剪发（男女都可以）", "says": "游客说做了拉直 + 洗 + 剪很满意，客人多数是本地人，一天四五十个客。也有人说价钱比较贵。", "note": "进去先问清楚价钱，说「只剪，不办卡」。", "kw": "Moc Hair Salon 光明广场", "area_en": "Guangming Plaza, 2nd floor, next to Beijing Road", "order_en": "Wash, cut and blow-dry; straightening; haircuts (men and women)", "says_en": "A visitor was happy with a straighten, wash and cut; customers are mostly locals, 40–50 a day. Some say it's pricey.", "note_en": "Ask the price first and say “just the cut, no membership card”."},
  {"id": "h_hmsh", "cat": "hair", "name": "汇美舍（北京路天河城）", "en": "Huimeishe — oil head spa", "area": "北京路天河城商场 3–4 楼，公园前站走路 5 分钟", "city": "广州", "lat": 23.123024, "lng": 113.269326, "approx": true, "hours": "10:00-22:00", "vibe": "mix", "price": "头疗约 ¥200–400",
   "order": "精油头疗（洗头 + 头部按摩）", "says": "网上评测说用自家精油，价钱比一般头部按摩贵一些。在商场里面，逛街吃饭顺便做很方便。", "note": "营业时间是商场的时间，店的时间去之前确认。", "kw": "汇美舍 北京路天河城", "area_en": "Beijing Road Teemall, 3rd–4th floor, 5 minutes from Gongyuanqian station", "order_en": "Essential-oil head spa (wash + head massage)", "says_en": "Reviews say they use their own oils, so it costs a bit more than a normal head massage. Easy to fit in while shopping.", "note_en": "Hours shown are the mall's — check the salon's own hours."},
  {"id": "h_hcode", "cat": "hair", "name": "Hair Code（粤海仰忠汇）", "en": "Hair Code", "area": "越秀区北京路168号粤海仰忠汇5楼 A501", "city": "广州", "lat": 23.119071, "lng": 113.269982, "hours": null, "vibe": "mix", "price": "先问价",
   "order": "剪发、洗剪吹", "note": "资料少，先看点评评价。电话 020-8352 7052。", "kw": "Hair Code 粤海仰忠汇", "area_en": "Beijing Road, 5th floor of the Yuehai mall", "order_en": "Haircut, wash and blow-dry", "note_en": "Little info — check Dianping reviews first. Phone 020-8352 7052."},
  {"id": "h_toudao", "cat": "hair", "name": "头道堂头疗馆（东山）", "en": "Tou Dao Tang head spa", "area": "越秀区桂岗五马路10号，东山口那边", "city": "广州", "lat": 23.1216, "lng": 113.29458, "hours": null, "vibe": "local", "price": "先问价",
   "order": "头疗、洗头按摩", "note": "12/20 中午在东山口，可以顺便。资料少，先看点评评价。", "kw": "头道堂头疗馆", "area_en": "Dongshankou area", "order_en": "Head spa, hair wash with massage", "note_en": "We're at Dongshankou around noon on 12/20. Little info — check Dianping reviews first."},

  /* ---------- 手信 ---------- */
  {"id": "jialin", "cat": "gift", "name": "家琳甜品工作坊", "en": "Jia Lin cookies", "area": "海珠区江南东路51号（也可以网上买送货）", "city": "广州", "lat": 23.097237, "lng": 113.276652, "hours": null, "vibe": "local", "price": "—",
   "order": "曲奇、菠萝卷", "says": "传统酥点去一家就能买齐，像香港珍妮曲奇，价钱约三分之一。", "kw": "家琳甜品工作坊", "area_en": "Haizhu (also sells online with delivery)", "order_en": "Cookies, pineapple rolls", "says_en": "All the traditional pastries in one shop — like Hong Kong's Jenny Bakery at about a third of the price."},
  {"id": "ronghua_gift", "cat": "gift", "name": "荣华楼（一楼饼店）", "en": "Rong Hua Lou pastries", "area": "荔湾区龙津东路714号", "city": "广州", "lat": 23.121888, "lng": 113.250397, "hours": "08:00-22:00", "vibe": "mix", "price": "—",
   "order": "鸡仔饼、老婆饼、酥点", "says": "网友说早茶不怎样，但一楼的饼和酥点非常值得买。", "kw": "荣华楼 龙津东路", "area_en": "Near Chen Clan Academy", "order_en": "Chicken biscuits, wife cakes, pastries", "says_en": "Reviewers say the dim sum isn't great, but the ground-floor pastries are well worth buying."},
  {"id": "qingxin", "cat": "gift", "name": "清心鸡蛋挞", "en": "Qing Xin egg tarts", "area": "（分店多）", "city": "广州", "hours": null, "vibe": "local", "price": "—",
   "order": "原味蛋挞", "says": "网友说原味最好吃。", "kw": "清心 鸡蛋挞", "area_en": "Several branches", "order_en": "Original egg tarts", "says_en": "Reviewers say the original flavour is the best."},
  {"id": "zongshi", "cat": "gift", "name": "粽氏清源（粽子）", "en": "Zong Shi Qing Yuan rice dumplings", "area": "（出发前用高德确认）", "city": "广州", "hours": null, "vibe": "local", "price": "—",
   "order": "粽子", "avoid": "如果有牛肉馅就不要买", "says": "本地网友说喜欢粽子可以去买，「巨好吃」。", "kw": "粽氏清源", "area_en": "Check in Amap before you go", "order_en": "Sticky rice dumplings", "avoid_en": "Don't buy any with beef filling", "says_en": "A local reviewer says if you like rice dumplings, these are “insanely good”."},

  /* ---------- 购物 ---------- */
  {"id": "s_ssh", "cat": "shop", "name": "十三行（新中国大厦一带，服装批发）", "en": "Shisanhang clothing wholesale", "area": "荔湾区十三行路、人民南路一带，地铁 1 号线文化公园站；沙面北边", "city": "广州", "lat": 23.1112, "lng": 113.2515, "approx": true, "hours": "07:00-15:00", "vibe": "local", "price": "批发价，要砍价",
   "order": "女装为主（男装比较少，男装去沙河）", "avoid": "一定要砍价！开价 100 可以砍到 30 左右。不满意就假装要走，老板通常会叫你回来。", "says": "很多档口一款要拿 5–10 件才给批发价，有些不卖一件。买一件也可以，但价钱比较高，要讲价。12 月多数卖冬装和春装，夏装比较少，多数是尾货。", "note": "早上最热闹，下午 3 点左右开始收。一般不能试穿、不能退。人多、手推车多，看好包包和手机。", "kw": "十三行 新中国大厦", "area_en": "Shisanhang Road, Wenhua Gongyuan station (Line 1), just north of Shamian", "order_en": "Mostly womenswear (little menswear — go to Shahe for men)", "avoid_en": "Bargain hard! An asking price of ¥100 can come down to about ¥30. If you're not happy, pretend to walk away — they'll usually call you back.", "says_en": "Many stalls only give wholesale prices for 5–10 pieces per style, and some won't sell single pieces. You can buy one, but it costs more — haggle. In December it's mostly winter and spring clothes; summer clothes are few, mostly leftovers.", "note_en": "Busiest in the morning; stalls start packing up around 3pm. Usually no fitting and no returns. Crowded with carts — watch your bag and phone."},
  {"id": "s_bjl", "cat": "shop", "name": "北京路步行街", "en": "Beijing Road pedestrian street", "area": "酒店旁边", "city": "广州", "lat": 23.1255, "lng": 113.2690, "approx": true, "hours": "10:00-22:00", "vibe": "tourist", "price": "—",
   "order": "服装、国货品牌、奶茶店", "says": "游客多，但就在酒店旁边，晚上散步很方便。", "kw": "北京路步行街", "area_en": "Next to the hotel", "order_en": "Clothes, Chinese brands, bubble tea", "says_en": "Touristy, but right by the hotel — great for an evening stroll."},
  {"id": "s_yide", "cat": "shop", "name": "一德路（干货、零食、玩具批发）", "en": "Yide Road wholesale", "area": "圣心大教堂旁边", "city": "广州", "lat": 23.1132, "lng": 113.2597, "approx": true, "hours": "09:00-18:00", "vibe": "local", "price": "批发价",
   "order": "干货、零食、海味、玩具、手信", "says": "网友推荐带父母去一德路走走，顺便去圣心大教堂。", "kw": "一德路", "area_en": "Next to Sacred Heart Cathedral", "order_en": "Dried goods, snacks, dried seafood, toys, gifts", "says_en": "Reviewers suggest taking parents for a stroll here and visiting the cathedral too."},
  {"id": "s_sxj", "cat": "shop", "name": "上下九步行街", "en": "Shangxiajiu street", "area": "荔湾区", "city": "广州", "lat": 23.1150, "lng": 113.2440, "approx": true, "hours": "10:00-22:00", "vibe": "tourist", "price": "—",
   "order": "骑楼老街、小吃、衣服", "says": "老西关骑楼街，游客多，但南信、顺记都在这里。", "kw": "上下九步行街", "area_en": "Liwan", "order_en": "Old arcade street, snacks, clothes", "says_en": "The old Xiguan arcade street — touristy, but Nanxin and Shunji are here."},
  {"id": "s_xihua", "cat": "shop", "name": "西华路（吃货一条街）", "en": "Xihua Road food street", "area": "越秀区／荔湾区，陈家祠北边", "city": "广州", "lat": 23.1310, "lng": 113.2490, "approx": true, "hours": null, "vibe": "mix", "price": "—",
   "order": "煎饺、乳鸽、肠粉、糖水、鸡蛋仔", "says": "本地人说「来了就得扶墙走」。游客也多，吃喝选择很多。", "kw": "西华路", "area_en": "North of Chen Clan Academy", "order_en": "Pan-fried dumplings, squab, rice rolls, sweet soups, egg waffles", "says_en": "Locals joke you'll “need the wall to hold you up” after eating here. Touristy too, with tons to eat and drink."},
  {"id": "s_shahe", "cat": "shop", "name": "沙河服装批发市场", "en": "Shahe clothing wholesale", "area": "白云山南门旁边", "city": "广州", "lat": 23.155834, "lng": 113.309175, "hours": null, "vibe": "local", "price": "批发价",
   "order": "衣服", "says": "很大、很多人，质量有好有差，早上最热闹。", "kw": "沙河服装批发市场", "area_en": "By the south gate of Baiyun Mountain", "order_en": "Clothes", "says_en": "Huge and crowded; quality varies; busiest in the morning."},
  {"id": "s_taikoo", "cat": "shop", "name": "太古汇 / 天环广场（天河路）", "en": "Taikoo Hui & Parc Central malls", "area": "天河路商圈，体育西路站", "city": "广州", "lat": 23.1330, "lng": 113.3250, "approx": true, "hours": "10:00-22:00", "vibe": "mix", "price": "—",
   "order": "大商场、品牌、餐厅", "says": "广州最热闹的商场区，网友列的美食点位之一。", "kw": "太古汇", "area_en": "Tianhe Road shopping area, Tiyu Xilu station", "order_en": "Big malls, brands, restaurants", "says_en": "Guangzhou's busiest mall district; on reviewers' lists of food spots too."},
  {"id": "s_yqf", "cat": "shop", "name": "永庆坊（恩宁路）", "en": "Yongqingfang", "area": "荔湾区恩宁路", "city": "广州", "lat": 23.11481, "lng": 113.23737, "hours": null, "vibe": "tourist", "price": "—",
   "order": "文创小店、拍照", "says": "新旧混合的老街区，晚上月亮桥很好拍。", "kw": "永庆坊", "area_en": "Enning Road, Liwan", "order_en": "Little design shops, photos", "says_en": "An old neighbourhood mixed with new; the moon bridge is beautiful at night."},
  {"id": "s_dongmen", "cat": "shop", "name": "东门老街（深圳）", "en": "Dongmen, Shenzhen", "area": "深圳罗湖区，老街站", "city": "深圳", "lat": 22.5448, "lng": 114.1189, "approx": true, "hours": "10:00-22:00", "vibe": "mix", "price": "便宜",
   "order": "衣服、鞋、包、小吃", "says": "人多热闹、价钱便宜，像大阪梅田但比较挤。", "kw": "东门老街", "area_en": "Luohu, Shenzhen — Laojie station", "order_en": "Clothes, shoes, bags, snacks", "says_en": "Busy and cheap — like Osaka's Umeda but more crowded."},
  {"id": "s_huagai", "cat": "shop", "name": "华盖路步行街（顺德大良）", "en": "Huagai Road, Shunde", "area": "顺德大良", "city": "佛山", "lat": 22.8355, "lng": 113.2535, "approx": true, "hours": null, "vibe": "mix", "price": "—",
   "order": "双皮奶、小吃、老街", "says": "民信、仁信都在这条街。", "kw": "华盖路步行街", "area_en": "Daliang, Shunde", "order_en": "Double-skin milk, snacks, old street", "says_en": "Both Minxin and Renxin are on this street."}
];

/* ---------- 地铁站（地图上的「🚇 地铁站」按钮）----------
   位置是大概的，出口以高德为准。要加站：复制一行改名字和坐标。 */
const METRO = [
  {"name": "公园前",   "en": "Gongyuanqian",           "lines": "1号线 / 2号线", "lat": 23.124994, "lng": 113.262835},
  {"name": "纪念堂",   "en": "Sun Yat-sen Memorial Hall", "lines": "2号线",      "lat": 23.130981, "lng": 113.263146},
  {"name": "越秀公园", "en": "Yuexiu Park",            "lines": "2号线",          "lat": 23.142420, "lng": 113.261513},
  {"name": "海珠广场", "en": "Haizhu Square",          "lines": "2号线 / 6号线", "lat": 23.115016, "lng": 113.265831},
  {"name": "市二宫",   "en": "Shiergong",              "lines": "2号线",          "lat": 23.106789, "lng": 113.269608},
  {"name": "农讲所",   "en": "Peasant Movement Institute", "lines": "1号线",      "lat": 23.126602, "lng": 113.274536},
  {"name": "烈士陵园", "en": "Martyrs' Park",          "lines": "1号线",          "lat": 23.126207, "lng": 113.284554},
  {"name": "东山口",   "en": "Dongshankou",            "lines": "1号线 / 6号线", "lat": 23.129628, "lng": 113.298420},
  {"name": "陈家祠",   "en": "Chen Clan Academy",      "lines": "1号线 / 8号线", "lat": 23.125726, "lng": 113.246453},
  {"name": "文化公园", "en": "Cultural Park",          "lines": "6号线 / 8号线", "lat": 23.109582, "lng": 113.251109},
  {"name": "黄沙",     "en": "Huangsha",               "lines": "1号线 / 6号线", "lat": 23.110976, "lng": 113.239099},
  {"name": "沙河顶",   "en": "Shaheding",              "lines": "6号线",          "lat": 23.147149, "lng": 113.307000},
  {"name": "大剧院",   "en": "Guangzhou Opera House",  "lines": "APM线",          "lat": 23.116161, "lng": 113.324461},
  {"name": "广州塔",   "en": "Canton Tower",           "lines": "3号线 / APM线", "lat": 23.105979, "lng": 113.323671},
  {"name": "广州东站", "en": "Guangzhou East Railway Station", "lines": "1号线 / 3号线", "lat": 23.149647, "lng": 113.324752},
  {"name": "广州南站", "en": "Guangzhou South Railway Station", "lines": "2号线 / 7号线 / 22号线", "lat": 22.989053, "lng": 113.269698}
];
