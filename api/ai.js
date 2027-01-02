/* ==========================================================
   THE AI ASSISTANT, new in version 2.9. This runs on the server at /api/ai and passes one question on to the free AI
   that the person chose in Settings (Groq, Gemini or OpenRouter), with the key that the person typed there.
   The key comes with each question, is used once, and is never kept or written down. There is no key of Trexark here,
   so nobody can use up anybody else's. Only the three addresses in _relay.mjs can be reached.
   Amounts, phone numbers and mail addresses are taken out in the browser before anything is sent (js/kit.js).
   ========================================================== */
const seen = new Map();
/* at most 20 questions a minute from one place */
function often(ip, now) {
  const l = (seen.get(ip) || []).filter((t) => now - t < 6e4);
  l.push(now); seen.set(ip, l);
  if (seen.size > 5000) seen.clear();
  return l.length > 20;
}
module.exports = async function (req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "POST only" }); }
  let from = "";
  try { from = new URL(req.headers.origin || "").host; } catch (e) { /* no origin */ }
  if (req.headers["x-desk"] !== "1" || !from || from !== req.headers.host) return res.status(403).json({ error: "from" });
  if (Number(req.headers["content-length"] || 0) > 200000) return res.status(413).json({ error: "long" });
  if (often(String(req.headers["x-forwarded-for"] || "").split(",")[0], Date.now())) return res.status(429).json({ error: "often" });
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = null; } }
  const { relay } = await import("./_relay.mjs"), a = await relay(b || {}, String(req.headers["x-ai-key"] || ""), module.exports.go || fetch);
  return res.status(a[0]).json(a[1]);
};
