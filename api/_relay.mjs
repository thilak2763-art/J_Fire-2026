/* Passes one question on to the free AI that the person chose, with the person's own key.
   The key comes with the question, is used once, and is never kept or written down. Only these three addresses can be reached. */
const TO = {
  groq: (key, system, input) => ['https://api.groq.com/openai/v1/chat/completions', {authorization: 'Bearer ' + key}, {model: 'openai/gpt-oss-120b', max_completion_tokens: 2500, reasoning_effort: 'low', messages: [{role: 'system', content: system}, {role: 'user', content: input}]}],
  openrouter: (key, system, input) => ['https://openrouter.ai/api/v1/chat/completions', {authorization: 'Bearer ' + key}, {model: 'openrouter/free', max_tokens: 2500, messages: [{role: 'system', content: system}, {role: 'user', content: input}]}],
  gemini: (key, system, input) => ['https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent', {'x-goog-api-key': key}, {systemInstruction: {parts: [{text: system}]}, contents: [{role: 'user', parts: [{text: input}]}], generationConfig: {maxOutputTokens: 4000}}]
};
const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, n);
// Gives [status, answer]
export const relay = async (b, key, go = fetch) => {
  const to = Object.hasOwn(TO, b?.by) && TO[b.by], input = clean(b?.input, 40000), system = clean(b?.system, 12000);
  if (!to || !input) return [400, {error: 'question'}]; if (!/^[\w.-]{20,300}$/.test(key || '')) return [401, {error: 'key'}];
  const [url, head, body] = to(key, system, input), c = new AbortController(), t = setTimeout(() => c.abort(), 25000);
  try {
    const r = await go(url, {method: 'POST', signal: c.signal, redirect: 'error', headers: {'content-type': 'application/json', ...head}, body: JSON.stringify(body)});
    if (!r.ok) { const e = r.status === 400 && b.by === 'gemini' && /API key/i.test(await r.text().catch(() => '')) ? 401 : r.status; return [[401, 403, 429].includes(e) ? e : 502, {error: 'ai'}]; }
    const d = await r.json(), text = b.by === 'gemini' ? (d.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('') : d.choices?.[0]?.message?.content;
    return text ? [200, {text: String(text).slice(0, 20000)}] : [502, {error: 'empty'}];
  } catch (e) { return [502, {error: 'ai'}]; } finally { clearTimeout(t); }
};
