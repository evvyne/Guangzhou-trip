# 广州行程 Guangzhou Trip

家人看的行程网页：每天地图、高德按钮、每一餐投票。

## 文件
| 文件 | 做什么 |
|---|---|
| `index.html` | 网页本身（一般不用改） |
| `trip-data.js` | **行程**：每天的时间、地点、地图坐标 |
| `explore-data.js` | **发现**页的店家清单（类别、营业时间、网友评价） |
| `meals-data.js` | **吃什么**：每一餐的餐厅选项。决定好了就加 `"decided": "B"` |
| `config.js` | 投票用的 Supabase 设定 |
| `supabase.sql` | 开投票时在 Supabase 跑一次 |
| `supabase-money.sql` | 开「分账」时在 Supabase 跑一次 |
| `supabase-access.sql` | **家人码 / 朋友链接**，也包括分账、⭐ 大家标的、定餐厅。在 Supabase 跑一次就好 |
| `sw.js` | 离线功能（一般不用改） |
| `manifest.webmanifest`、`icon-180.png`、`icon-192.png`、`icon-512.png` | 放到手机桌面用的名字和图标 |
| `supabase-unfurl.ts` | （可以不装）贴 Google 地图短链接用的小工具 |

## 一、放上 GitHub Pages
1. GitHub 右上角 **+ → New repository**，名字例如 `guangzhou-trip`，选 **Public**，按 Create。
2. 进去后按 **uploading an existing file**，把这个文件夹里**所有文件和 img 文件夹**拖进去，按 **Commit changes**。
3. **Settings → Pages** → Source 选 **Deploy from a branch**，Branch 选 **main**、**/(root)**，按 Save。
4. 等 1–2 分钟，上面会出现网址：`https://你的用户名.github.io/guangzhou-trip/`。把这个发进群。

## 二、开投票（Supabase，免费）
1. 去 supabase.com 注册，按 **New project**（名字随便，地区选 Singapore，密码自己记好）。
2. 左边 **SQL Editor** → New query → 把 `supabase.sql` 全部贴进去 → **Run**。
3. 左边 **Project Settings → API**（或 Data API / API Keys），复制：
   - **Project URL**（像 `https://xxxx.supabase.co`）
   - **anon public** key（很长的一串，`eyJ...` 开头；新版也可能是 `sb_publishable_...`）
4. 在 GitHub 打开 `config.js` → 按铅笔 ✏️ → 把两个值贴进引号里 → Commit。
5. 过一两分钟重新整理网页，「吃什么」页就可以投票了。

> anon key 本来就是给网页公开用的，放在 GitHub 没问题。**不要**放 `service_role` key。
> 注意：知道网址的人都可以投票、改票，所以只发进家人群。
> Supabase 免费项目一个星期没人用会暂停，出发前打开 Supabase 看一下，暂停了就按 Restore。

## 三、之后要改东西
- 在 GitHub 点文件 → 铅笔 ✏️ → 改 → **Commit changes**，1–2 分钟后网页更新。
- 改坏了（网页空白）：多半是少了逗号或引号。文件右上角 **History** 可以看回之前的版本。
- 某一餐决定好了：在 `meals-data.js` 那一餐加 `"decided": "A",`（填赢的字母）。
- 清掉所有票：Supabase → SQL Editor → `delete from public.votes;`

## 四、离线和「有新版本」提示
- 家人打开过一次，网页和看过的地图就会存在手机里，没网络也能看行程。
- 「🎒 出发前」页有「⬇️ 保存地图」按钮，会把广州、深圳、佛山顺德的地图先存起来（大约 10 MB）。旅行期间第一次打开时也会自动存。
- 你在 GitHub 改了东西之后，家人的网页上方会出现「✨ 有新版本 · Reload」，按一下就是最新的。

## 五、Google 地图短链接小工具（可以不装）
在「发现」的搜索框贴 Google 地图的**完整链接**或**坐标**（例如 `23.1225, 113.2740`）不用装任何东西。
如果要贴 `maps.app.goo.gl/...` 这种**短链接**：
1. Supabase → **Edge Functions** → **Deploy a new function** → **Via Editor**
2. 名字一定要叫 `unfurl`，把 `supabase-unfurl.ts` 整个贴进去 → **Deploy**
3. 打开这个 function 的设定，把 **Verify JWT / Enforce JWT verification** 关掉 → **Save**

## 六、🔒 管理码、家人码和朋友链接
1. 先把新文件上传到 GitHub。
2. Supabase → **SQL Editor** → New query → 把 `supabase-access.sql` 全部贴进去 → **Run**。
3. 下面结果栏会出现两个码：
   - **管理码**（`adm-...`）：只有你自己用，不要发给别人。
   - **家人码**（`fam-...`）：发给家人。
4. 你自己用手机打开 `https://你的网址/#k=管理码`。
5. 到「🎒 出发前」页的「🔗 分享链接」→「复制家人链接」，发进家人群，每个人按一次就会记住。
6. 想给朋友看：在「🔗 分享链接」写名字，勾他可以看的页面（行程 / 吃什么的选项 / 发现 / 出发前），按「＋ 做一个朋友链接」，链接会自动复制，发给他。之后也可以改他能看的页面，或按「关掉」。

- 只有管理码看得到「🔗 分享链接」。家人可以投票、分账、标地方、定餐厅，但不能做朋友链接。
- 没有码的人（包括直接打开普通网址的人）只会看到锁住的画面。
- 投票、分账、大家标的、定了哪家永远只有家人看得到，朋友不管勾哪几页都看不到。
- 忘了码：在 SQL Editor 跑 `select role, code from public.access_codes where role in ('admin','family');`
- 家人码不小心外流：SQL 文件最下面有换新码的指令，换了要重新发家人链接。
- 注意：行程和店家内容写在 GitHub 的文件里，懂电脑的人去 GitHub 翻还是看得到；投票、分账、大家标的、定了哪家存在 Supabase，翻不到。

## 🔒 只给管理码看的日子（12/13、12/14、12/21 下午、12/22、12/23）

- 内容放在 Supabase 的 `private_days` 表，只有用**管理码**打开才拿得到，家人码、朋友码都看不到。
- 设定：在 Supabase → SQL Editor 跑 `supabase-private.sql`（这个文件**不要**上传到 GitHub，因为里面就是私人行程）。
- 网页上，管理码会多出紫色虚线的 🔒 日子；12/21 会在家人的行程下面多一段「家人走了之后」。
