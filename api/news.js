/* ==========================================================
   NEWS FOR THE APP. This runs on the server at /api/news and gives back
     { at, fields: { general: [{ title, url, from, seen }], any: [...], fire: [...] } }

   The headlines come from the GDELT Project (www.gdeltproject.org), an open list of the world's news. GDELT allows any use
   without a fee when it is named with a link. It writes a new file every quarter of an hour. This part reads the files of
   the last six hours, keeps the Indian newspapers, and sorts the headlines by the words below. Only titles and addresses
   are passed on, never the articles. Nobody can send words to it, so nothing that is typed in the app goes out.
   One answer is kept for an hour for everybody, so GDELT is asked at most once an hour.

   To change what a field shows, change its words in FIELDS. To leave something out, add it to NO.
   ========================================================== */
const zlib = require("zlib");
const HOURS = 6, MOST = 10, BASE = "http://data.gdeltproject.org/gdeltv3/gal/";

const PAPERS = /(^|\.)(thehindu|indianexpress|hindustantimes|indiatimes|business-standard|livemint|ndtv|ndtvprofit|deccanherald|telanganatoday|thehindubusinessline|financialexpress|newindianexpress|news18|indiatoday|deccanchronicle|tribuneindia|telegraphindia|dtnext|yourstory|knnindia|businesstoday|downtoearth|digit|zeebiz|moneycontrol|theprint|thenewsminute|aninews|ianslive|ptinews)\.(com|in|net|org\.in|co\.in)$/;
const FIELDS = {
  general: /\b(isro|space|satellite|science|scientists?|research|cricket|odi|test match|hockey|badminton|chess|olympi\w*|medal|railways?|vande bharat|metro|airport|expressway|tourism|festival|museum|heritage|wildlife|tigers?|weather|monsoon|rain|school|students?|university|technology|smartphones?|electric|solar|films?|music|books?|new year)\b/i,
  any: /\b(gst|msmes?|small business\w*|start-?ups?|rbi|upi|income tax|tax|exports?|imports?|retail\w*|e-commerce|economy|inflation|manufactur\w*|logistics|fssai|e-way|e-invoic\w*|consumer|traders?|shops?|onion|gold|festive sales?)\b/i,
  fire: /\b(fire safety|fire audits?|fire drills?|fire (and|&) (emergency|rescue)|fire services?|fire department|fire noc|building code|safety norms|safety audit)\b/i,
};
/* Not for a page that stands open in an office: crime, death, war, party politics, gossip. And no pages of share prices */
const NO = /kill|murder|dead|death|\bdie[sd]?\b|rape|suicid|assault|molest|terror|bomb|blast|stabb|\bshot\b|shoot|gun\b|crash|accident|arrest|jail|\bsex|porn|corpse|body found|lynch|riot|\bwars?\b|attack|drown|hanged|abus|kidnap|\bbet(s|ting)?\b|casino|crypto|bitcoin|horoscope|zodiac|cancer|victim|injur|tragedy|missile|military|strikes?\b|army|protest|slams?|row\b|scam|fraud|brib|smuggl|raid|\bED\b|\bCBI\b|\bFIR\b|custody|court|\bBJP\b|congress|\bAAP\b|\bTMC\b|\bDMK\b|election|poll\b|minister|\bCM\b|trump|pakistan|share price|stock|sensex|nifty|\bIPO\b|debt sale|live updates?|live:|quiz|wordle|puzzle|box office|bigg boss|divorce|dating|bikini|breach|security incident|hacked|\bhack\b|clash|israel|gaza|palestin|netanyahu|nuclear|opinion|editorial|trade spotlight|how should you trade|\bshares\b|markets open|compounder|multibagger|top \d+ most|latest .{0,30}news|news (india|today)|gold rate|check (latest )?rates|price today|prices on|stranded|rescue|crisis|jewellery|chinese actor|\b18\+|liquor|alcohol|\bbeer\b|whisky/i;

/* many papers write their own name behind the headline: "Rupee opens lower - The Economic Times" */
const bare = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/^the/, "");
function tidy(title, r) {
  const t = String(title || "").replace(/\s+/g, " ").trim(), m = /^(.{20,}?)\s*[-\u2013\u2014|]\s*([^-\u2013\u2014|]{3,28})$/.exec(t);
  if (!m) return t;
  const name = bare(m[2].replace(/\.(com|in|net)$/, "")), of = [bare(String(r.outletName || "")), bare(r.domain.replace(/^www\./, ""))];
  return of.some((x) => x && (x.includes(name) || name.includes(x))) || /news$|^mint$|^tribune$/.test(name) ? m[1].trim() : t;
}

/* rows of the files, newest first, sorted into the fields */
function sort(rows, now) {
  const seen = new Set(), l = [];
  rows.forEach((r) => {
    const title = tidy(r.title, r), at = Date.parse(r.date), key = title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 45);
    if (!/^https?:\/\//.test(r.url || "") || !(at <= now + 6e5 && at > now - 48 * 36e5) || title.length < 28 || title.length > 170 || NO.test(title) || !/[a-z]{3}/.test(title) || seen.has(key)) return;
    seen.add(key);
    l.push({ title, url: r.url.replace(/^http:/, "https:"), from: String(r.outletName && !/\.(com|in|net)$/.test(r.outletName) ? r.outletName : r.domain.replace(/^www\./, "")).slice(0, 40), seen: new Date(Math.min(at, now)).toISOString() });
  });
  l.sort((a, b) => (a.seen < b.seen ? 1 : -1));
  const out = {};
  Object.keys(FIELDS).forEach((f) => {
    const one = {};
    /* two of each newspaper, so that no single one fills the box */
    out[f] = l.filter((x) => FIELDS[f].test(x.title) && (one[x.from] = (one[x.from] || 0) + 1) <= 2).slice(0, MOST);
  });
  return out;
}

async function file(name) {
  try {
    const r = await fetch(BASE + name + ".gal.json.gz", { signal: AbortSignal.timeout(9000) });
    if (!r.ok) return [];
    const text = zlib.gunzipSync(Buffer.from(await r.arrayBuffer())).toString("utf8"), rows = [];
    text.split("\n").forEach((x) => {
      const d = /"domain": ?"([^"]+)"/.exec(x);
      if (!d || !PAPERS.test(d[1]) || !/"lang": ?"en/i.test(x)) return;
      try { rows.push(JSON.parse(x)); } catch (e) { /* half a line */ }
    });
    return rows;
  } catch (e) { return []; }
}

module.exports = async function (req, res) {
  const now = Date.now(), names = [];
  res.setHeader("X-Content-Type-Options", "nosniff");
  for (let m = 0; m < HOURS * 60; m++) {
    const d = new Date(now - m * 60000);
    if (d.getUTCMinutes() % 15 < 4) names.push(d.toISOString().replace(/[-:T]/g, "").slice(0, 12) + "00");
  }
  const rows = [], many = [];
  for (let i = 0; i < names.length; i += 24) (await Promise.all(names.slice(i, i + 24).map(file))).forEach((l, k) => { if (l.length) many.push(names[i + k].slice(8, 12)); l.forEach((r) => rows.push(r)); });
  const fields = sort(rows, now);
  console.log("files", many.join(" "), "rows", rows.length, "ms", Date.now() - now, Object.keys(fields).map((f) => f + " " + fields[f].length).join(", "));
  if (!fields.general.length && !fields.any.length) { res.setHeader("Cache-Control", "public, max-age=60, s-maxage=120"); return res.status(502).json({ fields: {} }); }
  /* fresh for an hour. After that the old answer still goes out while a new one is made, for up to a day */
  res.setHeader("Cache-Control", "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400, stale-if-error=86400");
  return res.status(200).json({ at: new Date(now).toISOString(), fields });
};
module.exports.sort = sort;
