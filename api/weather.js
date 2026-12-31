/* ==========================================================
   WEATHER FOR THE APP, new in version 1.14. This runs on the server at /api/weather?place=coimbatore and gives back
     { place, at, now: { t, sym, hum, wind }, day: { hi, lo }, next: [{ at, t, sym, rain }] }

   The numbers come from MET Norway, the Norwegian weather service (api.met.no). They are free, need no key and no account, and are under the
   licences NLOD 2.0 and CC BY 4.0, which allow business use as long as MET Norway is named with a link. The app names it.
   MET Norway asks three things, and this part keeps them: every request says which website it comes from (WHO), nothing is asked again
   before the time in the answer's Expires, and the server asks, not the phone of a visitor.
   Only places from desk/desk-places.js can be asked for. Nobody can send other numbers or words through it, and nothing about a user goes out.
   ========================================================== */
const PLACES = require("../desk/desk-places.js");
const WHO = "JFireDesk/1.14 https://www.jfiresafetysystem.com";
const kept = new Map(), IST = 5.5 * 36e5;

const day = (ms) => new Date(ms + IST).toISOString().slice(0, 10);
const sym = (d) => { const n = d.next_1_hours || d.next_6_hours || d.next_12_hours; return String((n && n.summary && n.summary.symbol_code) || "").replace(/[^a-z_]/g, "").slice(0, 60); };

/* the long answer of the weather service, made short */
function shorten(j, now) {
  const l = (((j || {}).properties || {}).timeseries || []).map((x) => ({ at: Date.parse(x.time), d: x.data || {} })).filter((x) => x.at && x.d.instant && x.d.instant.details);
  let i = 0;
  while (i + 1 < l.length && l[i + 1].at <= now) i++;
  const first = l[i];
  if (!first || Math.abs(first.at - now) > 6 * 36e5) return null;
  const a = first.d.instant.details, today = day(now), temps = l.filter((x) => day(x.at) === today && x.at >= first.at).map((x) => x.d.instant.details.air_temperature).filter(Number.isFinite);
  if (!Number.isFinite(a.air_temperature)) return null;
  /* the forecast begins with this hour, so the warmest and the coolest hour are those that are left of today */
  return {
    now: { t: Math.round(a.air_temperature), sym: sym(first.d), hum: Math.round(a.relative_humidity) || null, wind: Number.isFinite(a.wind_speed) ? Math.round(a.wind_speed * 3.6) : null },
    day: { hi: Math.round(Math.max(...temps, a.air_temperature)), lo: Math.round(Math.min(...temps, a.air_temperature)) },
    next: l.slice(i + 1).filter((x, k) => k % 3 === 2 && x.at < now + 27 * 36e5).slice(0, 6).map((x) => ({ at: new Date(x.at).toISOString(), t: Math.round(x.d.instant.details.air_temperature), sym: sym(x.d), rain: ((x.d.next_1_hours || x.d.next_6_hours || {}).details || {}).precipitation_amount || 0 })),
  };
}

module.exports = async function (req, res) {
  const id = String((req.query || {}).place || ""), p = PLACES.find((x) => x[0] === id), now = Date.now();
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (!p) { res.setHeader("Cache-Control", "public, max-age=3600"); return res.status(400).json({ error: "This place is not in the list" }); }
  let k = kept.get(id);
  if (!k || now > k.until) {
    try {
      const head = { "User-Agent": WHO, Accept: "application/json" };
      if (k && k.changed) head["If-Modified-Since"] = k.changed;
      const r = await fetch("https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=" + p[2] + "&lon=" + p[3], { headers: head, signal: AbortSignal.timeout(8000) }), until = Math.min(now + 3 * 36e5, Math.max(now + 10 * 6e4, Date.parse(r.headers.get("expires")) || 0));
      if (r.status === 304 && k) k.until = until;
      else if (r.ok) { k = { j: await r.json(), until, changed: r.headers.get("last-modified") || "" }; kept.set(id, k); }
      else throw new Error("weather " + r.status);
    } catch (e) { console.log(String(e.message || e)); if (k) k.until = now + 10 * 6e4; }
  }
  const out = k && shorten(k.j, now);
  if (!out) { res.setHeader("Cache-Control", "public, max-age=60, s-maxage=300"); return res.status(502).json({ error: "No weather now" }); }
  res.setHeader("Cache-Control", "public, max-age=600, s-maxage=1500, stale-while-revalidate=3600, stale-if-error=10800");
  return res.status(200).json(Object.assign({ place: id, at: new Date(now).toISOString() }, out));
};
module.exports.shorten = shorten;
