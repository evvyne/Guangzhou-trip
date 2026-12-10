// Google 地图短链接小工具（可以不装）
// 用途：在「发现」的搜索框贴 maps.app.goo.gl 这种短链接时，帮忙打开它，找出位置。
// 安装：Supabase → Edge Functions → Deploy a new function → Via Editor
//       名字一定要叫 unfurl，把这整个文件贴进去 → Deploy
//       然后在这个 function 的设定里，把「Verify JWT / Enforce JWT verification」关掉 → Save
// 只会打开 Google 的链接，不能拿来打开别的网站。

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const isGoogle = (h: string) =>
  /(^|\.)goo\.gl$/.test(h) || /(^|\.)google\.[a-z.]{2,6}$/.test(h) || h === "g.co";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const raw = new URL(req.url).searchParams.get("url") || "";
  let cur: URL;
  try { cur = new URL(raw); } catch { return json({ error: "bad url" }, 400); }
  if (!/^https?:$/.test(cur.protocol) || !isGoogle(cur.hostname)) return json({ error: "only Google Maps links" }, 400);

  for (let i = 0; i < 8; i++) {
    const r = await fetch(cur.toString(), { redirect: "manual", headers: { "User-Agent": "Mozilla/5.0" } });
    const loc = r.headers.get("location");
    if (!loc || r.status < 300 || r.status >= 400) break;
    const next = new URL(loc, cur);
    if (next.hostname === "consent.google.com" && next.searchParams.get("continue")) {
      try { cur = new URL(next.searchParams.get("continue")!); continue; } catch { break; }
    }
    if (!isGoogle(next.hostname)) break;
    cur = next;
  }
  return json({ url: cur.toString() });
});
