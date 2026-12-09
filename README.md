# 广州行程 Guangzhou Trip

家人看的行程网页：每天地图、高德按钮、每一餐投票。

## 文件
| 文件 | 做什么 |
|---|---|
| `index.html` | 网页本身（一般不用改） |
| `trip-data.js` | **行程**：每天的时间、地点、地图坐标 |
| `meals-data.js` | **吃什么**：每一餐的餐厅选项。决定好了就加 `"decided": "B"` |
| `config.js` | 投票用的 Supabase 设定 |
| `supabase.sql` | 开投票时在 Supabase 跑一次 |
| `img/` | App 图标 |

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
