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
  {"id": "drink",   "icon": "🧋", "zh": "喝的",     "en": "Drinks"},
  {"id": "gift",    "icon": "🎁", "zh": "手信",     "en": "Gifts to bring home"},
  {"id": "shop",    "icon": "🛍️", "zh": "购物",     "en": "Shopping"}
];

const EXPLORE = [
  /* ---------- 早茶点心 ---------- */
  {"id": "yindeng", "cat": "dimsum", "name": "银灯食府（北京路·起义路店）", "en": "Yindeng — locals' favourite dim sum", "area": "越秀区广州起义路2号，离一德路、圣心大教堂很近", "city": "广州", "lat": 23.115912, "lng": 113.265621, "hours": "10:00-22:00", "vibe": "local", "price": "约 ¥60–80",
   "order": "炒面、叉烧包、烧鹅、粥", "avoid": "黑胡椒大肠是内脏",
   "says": "小红书推荐最多的点心店，好几个人说「早茶银灯就够了」。有夜茶。人多要排队，可以用美团先取号。", "kw": "银灯食府 广州起义路"},
  {"id": "diandian", "cat": "dimsum", "name": "点点心思（宝华路）", "en": "Diandian Xinsi — neighbourhood teahouse", "area": "荔湾区宝华路49号，上下九附近", "city": "广州", "lat": 23.114404, "lng": 113.241602, "hours": null, "vibe": "local", "price": "约 ¥30–50",
   "order": "虾饺、烧卖、萝卜糕", "says": "有人 8 个人叫了 41 笼，人均才 30 多块，「全部都是本地人」。有网友说早上 11 点前有折扣，也有人说下午 2 点后打折，以店里为准。", "note": "早上很早就开，出菜比较慢", "kw": "点点心思 宝华路"},
  {"id": "qiuda", "cat": "dimsum", "name": "丘大更仔酒家（沿江中路·阳光天地）", "en": "Qiu Da Geng Zai — where local seniors yum cha", "area": "越秀区沿江中路298号阳光天地3楼，珠江边，离酒店很近", "city": "广州", "lat": 23.115197, "lng": 113.278334, "hours": null, "vibe": "local", "price": "约 ¥60",
   "order": "点心、烧味", "says": "网友说「全部是老人在 yamcha」，性价比和味道都不错。也有人觉得服务一般。", "note": "名字是按网友写的，高德上可能叫「丘大鹅仔」之类，搜不到就换着搜", "kw": "丘大 酒家 沿江中路"},
  {"id": "yutang", "cat": "dimsum", "name": "白天鹅宾馆 · 玉堂春暖", "en": "White Swan Hotel — Michelin-starred dim sum", "area": "荔湾区沙面南街1号，沙面岛上", "city": "广州", "lat": 23.10601, "lng": 113.242899, "hours": "08:00-22:00", "vibe": "mix", "price": "约 ¥200+",
   "order": "虾饺、叉烧、粥", "says": "网友说是广府老牌，本地人认可。米其林一星，比较贵，周末要等很久，最好提前订。", "kw": "白天鹅宾馆 玉堂春暖"},
  {"id": "taotao", "cat": "dimsum", "name": "陶陶居（北京路店）", "en": "Tao Tao Ju — famous old brand", "area": "北京路168号悦海洋中汇7楼", "city": "广州", "lat": 23.119071, "lng": 113.269982, "hours": null, "vibe": "tourist", "price": "约 ¥100",
   "order": "炸油条、烧鹅、流沙包、红米肠", "says": "评价两极：有人说烧鹅惊艳，也有人说「可以忽略，去银灯吧」。", "kw": "陶陶居 北京路"},
  {"id": "ronghua", "cat": "dimsum", "name": "荣华楼（龙津东路）", "en": "Rong Hua Lou — century-old teahouse", "area": "荔湾区龙津东路714号，陈家祠附近", "city": "广州", "lat": 23.121888, "lng": 113.250397, "hours": "08:00-22:00", "vibe": "mix", "price": "约 ¥60",
   "order": "一楼买饼、酥点当手信", "says": "网友说「名头大于实际」，早茶一般、服务态度差，但一楼的饼和酥点很值得买。", "kw": "荣华楼 龙津东路"},
  {"id": "fanlou", "cat": "dimsum", "name": "蘩楼（北京路一带）", "en": "Fan Lou — Xiguan-style teahouse", "area": "北京路一带（分店多，出发前用高德确认）", "city": "广州", "hours": null, "vibe": "mix", "price": "约 ¥80",
   "order": "红米肠、虾饺", "says": "有网友推荐北京路的蘩楼点心。", "kw": "蘩楼 北京路"},
  {"id": "yupin", "cat": "dimsum", "name": "御品名点轩（佛山）", "en": "Yupin Mingdian — Foshan dim sum", "area": "佛山南海区佛平三路", "city": "佛山", "lat": 23.037492, "lng": 113.15809, "hours": null, "vibe": "local", "price": "约 ¥60",
   "order": "虾饺（虾很饱满）", "says": "网友在佛山吃的点心，「虾都是超级饱满的」，一桌约马币 250。", "kw": "御品名点轩 佛山"},

  /* ---------- 饭菜 ---------- */
  {"id": "dagefan", "cat": "meal", "name": "大鸽饭（西湖路店）", "en": "Da Ge Fan — famous pigeon restaurant", "area": "越秀区西湖路68号，北京路旁边，离酒店走路几分钟", "city": "广州", "lat": 23.12313, "lng": 113.26677, "hours": null, "vibe": "mix", "price": "约 ¥100–150",
   "order": "乳鸽、鸽汤泡饭、啫啫煲", "says": "好多人说一定要吃，「等了 2 个小时都觉得值得」。要早点去拿号，再去北京路逛。", "note": "可以在美团排队取号", "kw": "大鸽饭 西湖路"},
  {"id": "xiaobingsheng", "cat": "meal", "name": "小炳胜（北京路店）", "en": "Xiao Bingsheng — casual Cantonese", "area": "北京路168号悦海洋中汇6楼", "city": "广州", "lat": 23.119071, "lng": 113.269982, "hours": null, "vibe": "mix", "price": "约 ¥80",
   "order": "黄鳝煲仔饭、炸火龙果、青椒豆腐", "says": "有人说好吃，也有人说「不如炳胜品味」。17:00 前到比较不用排。", "kw": "小炳胜 北京路"},
  {"id": "tiantian", "cat": "meal", "name": "甜甜屋（解放中路，巷子里）", "en": "Tian Tian Wu — home-style dishes in a lane", "area": "越秀区解放中路一带的巷子里", "city": "广州", "lat": 23.121419, "lng": 113.262349, "approx": true, "hours": null, "vibe": "local", "price": "约 ¥60",
   "order": "叫菜吃饭，家常粤菜", "says": "马来西亚网友推荐的「叫菜吃饭」小馆，在巷子里。", "kw": "甜甜屋 解放中路"},
  {"id": "youmi", "cat": "meal", "name": "有米粥料（粥底火锅）", "en": "You Mi — congee hotpot", "area": "荔湾区中山七路一带", "city": "广州", "lat": 23.128449, "lng": 113.243656, "approx": true, "hours": null, "vibe": "local", "price": "约 ¥80",
   "order": "海鲜粥底火锅", "says": "网友说「盲选都好吃，食材新鲜大份，价格合理」。", "kw": "有米粥料"},
  {"id": "shunxin", "cat": "meal", "name": "顺心知味", "en": "Shun Xin Zhi Wei", "area": "（出发前用高德确认地址）", "city": "广州", "hours": null, "vibe": "local", "price": "—",
   "says": "马来西亚网友说「没有游客，好吃到没话说，还有折扣」。", "kw": "顺心知味"},
  {"id": "chuanjin", "cat": "meal", "name": "传锦记烧鹅（佛山祖庙附近）", "en": "Chuan Jin Kee roast goose, Foshan", "area": "佛山禅城区，祖庙附近", "city": "佛山", "hours": "11:30-21:00", "vibe": "local", "price": "约 ¥50",
   "order": "烧鹅腿", "says": "网友连续吃了 2 天，「烧鹅腿念念不忘」，最早 11:30 可以吃。", "kw": "传锦记烧鹅 佛山"},

  /* ---------- 煲仔饭·啫啫煲 ---------- */
  {"id": "huishijia", "cat": "claypot", "name": "惠食佳（滨江西店）", "en": "Hui Shi Jia — famous sizzling claypots", "area": "海珠区滨江西路172号，过江就到", "city": "广州", "lat": 23.107974, "lng": 113.259576, "hours": "09:00-22:00", "vibe": "mix", "price": "约 ¥120",
   "order": "啫啫鸡、黄鳝饭、啫啫菜心", "avoid": "有啫啫牛肉，不要点", "says": "网友说「啫煲惠食佳足够了」，煲仔饭也不错，价格偏高。", "kw": "惠食佳 滨江西"},
  {"id": "zheba", "cat": "claypot", "name": "啫八", "en": "Zhe Ba — sizzling claypots, cheaper", "area": "（分店多，出发前用高德找最近的）", "city": "广州", "hours": null, "vibe": "local", "price": "约 ¥80",
   "order": "啫啫鸡、啫啫菜", "says": "网友说「啫八和惠食佳味道差不多，而且价格更便宜」。", "kw": "啫八"},
  {"id": "minji", "cat": "claypot", "name": "民记煲仔饭", "en": "Min Kee claypot rice", "area": "越秀区沿江东路（北京路附近）", "city": "广州", "lat": 23.1149, "lng": 113.28158, "approx": true, "hours": "10:00-22:00", "vibe": "mix", "price": "约 ¥35",
   "order": "滑鸡煲仔饭、腊味煲仔饭", "says": "评价两极：有人说比较传统、不错，也有人说「一般，还不如吃超记」。要排位就算了。", "kw": "民记煲仔饭 北京路"},
  {"id": "wanxing", "cat": "claypot", "name": "万兴小食", "en": "Wan Xing — claypot rice", "area": "越秀区万福路289号，离酒店很近", "city": "广州", "lat": 23.119617, "lng": 113.271879, "hours": "10:00-22:00", "vibe": "local", "price": "约 ¥30",
   "order": "滑鸡煲仔饭", "says": "老街坊煲仔饭，早点去，不然要排队。", "kw": "万兴小食 万福路"},
  {"id": "baolongxing", "cat": "claypot", "name": "煲笼兴（西华路）", "en": "Bao Long Xing — sizzling claypots", "area": "西华路一带", "city": "广州", "lat": 23.1315, "lng": 113.2485, "approx": true, "hours": null, "vibe": "local", "price": "约 ¥70",
   "order": "酱油糖鸡翅、啫啫煲", "avoid": "招牌脆皮牛腩是牛肉", "says": "本地人说「比以前好吃」，可以选它代替天宝食坊。", "kw": "煲笼兴 西华路"},
  {"id": "tianbao", "cat": "claypot", "name": "天宝食坊（西华路）", "en": "Tian Bao — claypots on Xihua Road", "area": "西华路323号", "city": "广州", "lat": 23.13115, "lng": 113.24934, "hours": null, "vibe": "local", "price": "约 ¥70",
   "order": "啫黄鳝、啫通菜梗", "avoid": "九层塔啫牛肉是牛肉", "says": "本地人说「还可以，但没以前好吃」，要早点去排队。", "kw": "天宝食坊 西华路"},

  /* ---------- 粉面肠粉 ---------- */
  {"id": "lide", "cat": "noodle", "name": "丽的面家（多宝路）", "en": "Lai Dik — springy wonton noodles", "area": "荔湾区多宝路298号，上下九附近", "city": "广州", "lat": 23.116444, "lng": 113.240848, "hours": null, "vibe": "local", "price": "约 ¥30",
   "order": "云吞面、虾子捞面、叉烧", "says": "网友说竹升面「丽的足够了」，叉烧也推荐。要跟陌生人搭台。", "kw": "丽的面家 多宝路"},
  {"id": "lilin", "cat": "noodle", "name": "荔林食店（西华路）", "en": "Li Lin — crab roe rice noodles", "area": "西华路163号", "city": "广州", "lat": 23.132685, "lng": 113.246258, "hours": null, "vibe": "mix", "price": "约 ¥30",
   "order": "蟹黄河粉、鱼腐", "says": "网友推荐的粉面店。网红店，人多要排，蟹黄河粉加醋和辣椒比较好吃。", "kw": "荔林食店 西华路"},
  {"id": "ruyi", "cat": "noodle", "name": "如意（竹升面）", "en": "Ru Yi — bamboo-pressed noodles", "area": "（出发前用高德确认分店）", "city": "广州", "hours": null, "vibe": "local", "price": "约 ¥30",
   "order": "竹升面、云吞", "says": "本地网友说「竹升面去吃如意」。", "kw": "如意 竹升面 广州"},
  {"id": "jianji", "cat": "noodle", "name": "坚记面店（长寿东路）", "en": "Kin Kee — Michelin Bib Gourmand noodles", "area": "荔湾区长寿东路299号", "city": "广州", "lat": 23.118204, "lng": 113.250514, "hours": "09:30-22:00", "vibe": "local", "price": "约 ¥25",
   "order": "伊面、云吞面、猪手", "avoid": "牛腩、猪杂是牛肉和内脏", "says": "网友说「要体验伊面可以去坚记」。小店，先在柜台点再找位。", "kw": "坚记面店 长寿东路"},
  {"id": "huaji", "cat": "noodle", "name": "华记石磨肠粉（西华路）", "en": "Hua Kee stone-ground rice rolls", "area": "西华路377号（有两间华记，要招牌写「石磨」那间）", "city": "广州", "lat": 23.13052, "lng": 113.25071, "hours": null, "vibe": "local", "price": "约 ¥10–20",
   "order": "鸡蛋肠、瘦肉肠", "avoid": "猪润肠是内脏", "says": "马来西亚网友说「便宜好吃大份」。", "kw": "华记石磨肠粉 西华路"},
  {"id": "datong", "cat": "noodle", "name": "大同肠粉（永庆坊附近）", "en": "Da Tong rice rolls", "area": "荔湾区，永庆坊附近", "city": "广州", "hours": null, "vibe": "local", "price": "约 ¥15",
   "order": "鲜虾肠", "says": "马来西亚网友推荐，离永庆坊很近，拍照前后可以去吃。", "kw": "大同肠粉 荔湾"},
  {"id": "yuanji", "cat": "noodle", "name": "源记肠粉（华贵路）", "en": "Yuan Kee — former Bib Gourmand rice rolls", "area": "荔湾区华贵路93号", "city": "广州", "lat": 23.122586, "lng": 113.241901, "hours": "10:00-22:00", "vibe": "local", "price": "约 ¥15",
   "order": "肠粉、粥", "says": "以前上过必比登，人多要等 30 分钟左右，搭台、自助拿。", "kw": "源记肠粉 华贵路"},
  {"id": "zhengxing", "cat": "noodle", "name": "正兴肠粉（源记附近）", "en": "Zheng Xing rice rolls", "area": "华贵路，源记肠粉再走几步", "city": "广州", "lat": 23.1227, "lng": 113.2421, "approx": true, "hours": null, "vibe": "local", "price": "约 ¥15",
   "order": "肠粉", "says": "网友说「到了源记再走几步，正兴肠粉超级好吃」。", "kw": "正兴肠粉"},
  {"id": "xinlian", "cat": "noodle", "name": "新联肠粉店（多宝路）", "en": "Xin Lian — 40-year family rice rolls", "area": "荔湾区多宝路88号", "city": "广州", "lat": 23.116726, "lng": 113.235158, "hours": "09:00-22:00", "vibe": "local", "price": "约 ¥10",
   "order": "肠粉加自家豆酱", "says": "Google 上本地人说同一班师傅做了 40 年。", "kw": "新联肠粉 多宝路"},
  {"id": "liyin", "cat": "noodle", "name": "利银肠粉（中山四路）", "en": "Liyin rice rolls", "area": "越秀区中山四路336号，北京路北边", "city": "广州", "lat": 23.125822, "lng": 113.269588, "hours": null, "vibe": "local", "price": "约 ¥20",
   "order": "红米肠、烧鹅", "avoid": "干炒牛河是牛肉", "says": "Google 网友说红米肠是吃过最好的，离北京路很近。", "kw": "利银肠粉 中山四路"},
  {"id": "jiaji", "cat": "noodle", "name": "佳记 / 厚街烧鹅濑粉", "en": "Roast goose rice noodles", "area": "西华路469号（有同类的厚街烧鹅濑粉）", "city": "广州", "lat": 23.129675, "lng": 113.252025, "hours": null, "vibe": "local", "price": "约 ¥25",
   "order": "烧鹅濑粉、加他们的辣椒", "says": "网友说店面不起眼，但烧鹅烧鸭的皮「绝了」，汤也入味。", "kw": "烧鹅濑粉 西华路"},
  {"id": "liufuji", "cat": "noodle", "name": "恩宁刘福记（东山口）", "en": "Lau Fook Kee wonton noodles", "area": "越秀区东华东路549号，东山口", "city": "广州", "lat": 23.120863, "lng": 113.2918, "hours": null, "vibe": "local", "price": "约 ¥25",
   "order": "云吞面、蟹子云吞、干捞面", "says": "Google 评价很高的老式云吞面，在东山口小街上，12/20 去东山口可以吃。", "kw": "刘福记 东华东路"},

  /* ---------- 甜品糖水 ---------- */
  {"id": "zhima", "cat": "dessert", "name": "芝麻糊世家（西华路）", "en": "Sesame paste specialist", "area": "西华路，沙园市场那间网友说更香", "city": "广州", "lat": 23.130408, "lng": 113.25092, "hours": "09:00-22:00", "vibe": "local", "price": "约 ¥7–15",
   "order": "芝麻糊、杏仁糊、花生糊、双拼", "says": "古早味糖水，偏甜。北京路也有分店。", "kw": "芝麻糊世家"},
  {"id": "baihua", "cat": "dessert", "name": "百花甜品（文明路）", "en": "Baihua desserts — next to our hotel", "area": "越秀区文明路212号，离宜致酒店很近", "city": "广州", "lat": 23.12251, "lng": 113.27555, "hours": null, "vibe": "local", "price": "约 ¥15–25",
   "order": "芝麻糊、双皮奶、芋圆西米", "says": "Google 网友说芝麻糊浓、双皮奶滑，不会太甜。晚上回酒店前可以吃。", "kw": "百花甜品 文明路"},
  {"id": "shawan", "cat": "dessert", "name": "沙湾甜品（第一津街）", "en": "Shawan — buffalo milk desserts", "area": "越秀区第一津街33号，西华路旁边的巷子", "city": "广州", "lat": 23.130306, "lng": 113.252718, "hours": "09:00-22:00", "vibe": "local", "price": "约 ¥15",
   "order": "姜撞奶、杏仁奶、双皮奶（水牛奶做的）", "says": "本地网友说「甜品店可以全删，就去杏福和西华路的沙湾甜品」。在住宅区巷子里，用高德导航。", "kw": "沙湾甜品 第一津街"},
  {"id": "xingfu", "cat": "dessert", "name": "杏福甜品", "en": "Xing Fu desserts", "area": "（分店离市区较远，出发前用高德找最近的）", "city": "广州", "hours": null, "vibe": "local", "price": "约 ¥15",
   "order": "黑芝麻糊", "says": "本地网友把它和沙湾甜品并列推荐。", "kw": "杏福甜品"},
  {"id": "liangazhen", "cat": "dessert", "name": "梁阿珍糖水铺", "en": "Liang A Zhen — old-style sweet soups", "area": "（出发前用高德确认）", "city": "广州", "hours": null, "vibe": "local", "price": "约 ¥8–15",
   "order": "椰汁马蹄沙、白果腐竹", "says": "本地人「吃得最多」，古早味糖水，低糖，价钱也古早。", "kw": "梁阿珍糖水铺"},
  {"id": "lanfang", "cat": "dessert", "name": "兰芳园", "en": "Lan Fong Yuen — HK milk tea & snacks", "area": "（分店多）", "city": "广州", "hours": null, "vibe": "mix", "price": "约 ¥40",
   "order": "丝袜奶茶、猪扒包", "says": "马来西亚网友推荐的甜品／茶餐厅。", "kw": "兰芳园 广州"},
  {"id": "sange", "cat": "dessert", "name": "三哥芝麻糊（体育西一带）", "en": "San Ge sesame paste", "area": "天河体育西一带（名字是网友记的，出发前确认）", "city": "广州", "hours": null, "vibe": "local", "price": "约 ¥10",
   "order": "芝麻糊、花生糊", "says": "网友说体育西那边的芝麻糊和花生糊也很不错。12/18 去珠江新城可以顺路。", "kw": "三哥芝麻糊"},

  /* ---------- 小吃（西华路一条街） ---------- */
  {"id": "chengcheng", "cat": "snack", "name": "诚成煎饺（西华路）", "en": "Cheng Cheng — lace-bottom potstickers", "area": "西华路464号", "city": "广州", "lat": 23.12938, "lng": 113.25197, "hours": null, "vibe": "local", "price": "约 ¥20–30",
   "order": "芋头芹菜饺、紫菜饺、玉米猪肉煎饺，配秘制辣椒酱", "says": "冰花底很松脆。马来西亚网友连续叫了 3 天外卖。", "kw": "诚成煎饺 西华路"},
  {"id": "tengyuan", "cat": "snack", "name": "腾元生煎（西华路）", "en": "Teng Yuan — Shanghai pan-fried buns", "area": "西华路439号", "city": "广州", "lat": 23.129845, "lng": 113.251722, "hours": null, "vibe": "mix", "price": "约 ¥11",
   "order": "生煎包（加醋）", "says": "很烫很多汁。不是广州菜，本地人说「其实很少吃」，排队长就不用等。", "kw": "腾元生煎 西华路"},
  {"id": "getsquab", "cat": "snack", "name": "整只乳鸽 GetSQUAB（西华路）", "en": "Whole fried squab to go", "area": "西华路", "city": "广州", "lat": 23.1306, "lng": 113.2505, "approx": true, "hours": null, "vibe": "mix", "price": "约 ¥33–35 一只",
   "order": "炸乳鸽", "says": "现炸，拿到手还超烫，皮脆肉嫩多汁。", "kw": "整只乳鸽 西华路"},
  {"id": "eggwaffle", "cat": "snack", "name": "诚诚恳恳鸡蛋仔（西华路）", "en": "Egg waffles", "area": "西华路", "city": "广州", "lat": 23.1312, "lng": 113.2490, "approx": true, "hours": "12:00-21:00", "vibe": "local", "price": "约 ¥13–18",
   "order": "花生酱口味、咸蛋黄、抹茶", "says": "老板做好会用风扇吹几分钟，更脆，一定要当场吃。", "kw": "鸡蛋仔 西华路"},
  {"id": "gelinduo", "cat": "snack", "name": "哥林多三文治（西华路）", "en": "Gelinduo toasted sandwiches", "area": "西华路233号", "city": "广州", "lat": 23.131985, "lng": 113.247775, "hours": null, "vibe": "local", "price": "约 ¥7–10",
   "order": "芝士蛋三文治、招牌三文治", "says": "老板会叫你「加油」！几分钟内吃完最脆。早上 10 点前会送奶茶。", "kw": "哥林多 西华路"},
  {"id": "shahefen", "cat": "snack", "name": "沙河粉村（云台花园旁）", "en": "Shahe Fen Village", "area": "白云山云台花园旁", "city": "广州", "lat": 23.15535, "lng": 113.29394, "hours": null, "vibe": "mix", "price": "约 ¥30–60",
   "order": "沙河粉、韭菜饺", "says": "Google 网友说非遗沙河粉只卖到早上 10:30，要早点去。评价有好有坏。", "kw": "沙河粉村 云台花园"},

  /* ---------- 喝的 ---------- */
  {"id": "ninghao", "cat": "drink", "name": "柠好手作（西华路）", "en": "Ning Hao — handmade lemon tea", "area": "西华路", "city": "广州", "lat": 23.1318, "lng": 113.2476, "approx": true, "hours": null, "vibe": "local", "price": "约 ¥15–20",
   "order": "龙眼椰子冰、抹茶", "says": "本地网友称它「西华路之光」，椰子味很香。", "kw": "柠好手作 西华路"},
  {"id": "licun", "cat": "drink", "name": "梨村（西华路）", "en": "Li Cun — longan coconut ice", "area": "西华路", "city": "广州", "lat": 23.1316, "lng": 113.2480, "approx": true, "hours": null, "vibe": "local", "price": "约 ¥15–20",
   "order": "龙眼冰", "says": "和柠好差不多，网友说梨村的椰子味更香一点。", "kw": "梨村 西华路"},

  /* ---------- 手信 ---------- */
  {"id": "jialin", "cat": "gift", "name": "家琳甜品工作坊", "en": "Jia Lin cookies", "area": "海珠区江南东路51号（也可以网上买送货）", "city": "广州", "lat": 23.097237, "lng": 113.276652, "hours": null, "vibe": "local", "price": "—",
   "order": "曲奇、菠萝卷", "says": "传统酥点去一家就能买齐，像香港珍妮曲奇，价钱约三分之一。", "kw": "家琳甜品工作坊"},
  {"id": "ronghua_gift", "cat": "gift", "name": "荣华楼（一楼饼店）", "en": "Rong Hua Lou pastries", "area": "荔湾区龙津东路714号", "city": "广州", "lat": 23.121888, "lng": 113.250397, "hours": "08:00-22:00", "vibe": "mix", "price": "—",
   "order": "鸡仔饼、老婆饼、酥点", "says": "网友说早茶不怎样，但一楼的饼和酥点非常值得买。", "kw": "荣华楼 龙津东路"},
  {"id": "qingxin", "cat": "gift", "name": "清心鸡蛋挞", "en": "Qing Xin egg tarts", "area": "（分店多）", "city": "广州", "hours": null, "vibe": "local", "price": "—",
   "order": "原味蛋挞", "says": "网友说原味最好吃。", "kw": "清心 鸡蛋挞"},
  {"id": "zongshi", "cat": "gift", "name": "粽氏清源（粽子）", "en": "Zong Shi Qing Yuan rice dumplings", "area": "（出发前用高德确认）", "city": "广州", "hours": null, "vibe": "local", "price": "—",
   "order": "粽子", "avoid": "如果有牛肉馅就不要买", "says": "本地网友说喜欢粽子可以去买，「巨好吃」。", "kw": "粽氏清源"},

  /* ---------- 购物 ---------- */
  {"id": "s_bjl", "cat": "shop", "name": "北京路步行街", "en": "Beijing Road pedestrian street", "area": "酒店旁边", "city": "广州", "lat": 23.1255, "lng": 113.2690, "approx": true, "hours": "10:00-22:00", "vibe": "tourist", "price": "—",
   "order": "服装、国货品牌、奶茶店", "says": "游客多，但就在酒店旁边，晚上散步很方便。", "kw": "北京路步行街"},
  {"id": "s_yide", "cat": "shop", "name": "一德路（干货、零食、玩具批发）", "en": "Yide Road wholesale", "area": "圣心大教堂旁边", "city": "广州", "lat": 23.1132, "lng": 113.2597, "approx": true, "hours": "09:00-18:00", "vibe": "local", "price": "批发价",
   "order": "干货、零食、海味、玩具、手信", "says": "网友推荐带父母去一德路走走，顺便去圣心大教堂。", "kw": "一德路"},
  {"id": "s_sxj", "cat": "shop", "name": "上下九步行街", "en": "Shangxiajiu street", "area": "荔湾区", "city": "广州", "lat": 23.1150, "lng": 113.2440, "approx": true, "hours": "10:00-22:00", "vibe": "tourist", "price": "—",
   "order": "骑楼老街、小吃、衣服", "says": "老西关骑楼街，游客多，但南信、顺记都在这里。", "kw": "上下九步行街"},
  {"id": "s_xihua", "cat": "shop", "name": "西华路（吃货一条街）", "en": "Xihua Road food street", "area": "越秀区／荔湾区，陈家祠北边", "city": "广州", "lat": 23.1310, "lng": 113.2490, "approx": true, "hours": null, "vibe": "mix", "price": "—",
   "order": "煎饺、乳鸽、肠粉、糖水、鸡蛋仔", "says": "本地人说「来了就得扶墙走」。游客也多，吃喝选择很多。", "kw": "西华路"},
  {"id": "s_shahe", "cat": "shop", "name": "沙河服装批发市场", "en": "Shahe clothing wholesale", "area": "白云山南门旁边", "city": "广州", "lat": 23.155834, "lng": 113.309175, "hours": null, "vibe": "local", "price": "批发价",
   "order": "衣服", "says": "很大、很多人，质量有好有差，早上最热闹。", "kw": "沙河服装批发市场"},
  {"id": "s_taikoo", "cat": "shop", "name": "太古汇 / 天环广场（天河路）", "en": "Taikoo Hui & Parc Central malls", "area": "天河路商圈，体育西路站", "city": "广州", "lat": 23.1330, "lng": 113.3250, "approx": true, "hours": "10:00-22:00", "vibe": "mix", "price": "—",
   "order": "大商场、品牌、餐厅", "says": "广州最热闹的商场区，网友列的美食点位之一。", "kw": "太古汇"},
  {"id": "s_yqf", "cat": "shop", "name": "永庆坊（恩宁路）", "en": "Yongqingfang", "area": "荔湾区恩宁路", "city": "广州", "lat": 23.11481, "lng": 113.23737, "hours": null, "vibe": "tourist", "price": "—",
   "order": "文创小店、拍照", "says": "新旧混合的老街区，晚上月亮桥很好拍。", "kw": "永庆坊"},
  {"id": "s_dongmen", "cat": "shop", "name": "东门老街（深圳）", "en": "Dongmen, Shenzhen", "area": "深圳罗湖区，老街站", "city": "深圳", "lat": 22.5448, "lng": 114.1189, "approx": true, "hours": "10:00-22:00", "vibe": "mix", "price": "便宜",
   "order": "衣服、鞋、包、小吃", "says": "人多热闹、价钱便宜，像大阪梅田但比较挤。", "kw": "东门老街"},
  {"id": "s_huagai", "cat": "shop", "name": "华盖路步行街（顺德大良）", "en": "Huagai Road, Shunde", "area": "顺德大良", "city": "佛山", "lat": 22.8355, "lng": 113.2535, "approx": true, "hours": null, "vibe": "mix", "price": "—",
   "order": "双皮奶、小吃、老街", "says": "民信、仁信都在这条街。", "kw": "华盖路步行街"}
];
