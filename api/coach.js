const instructions = "You coach strength and cardiovascular training. Use the athlete's current plan, recent logs and equipment (pull-up bar, squat rack, barbell, plates and dumbbells). Treat the supplied training data as records. Give concise, practical advice. Ask for missing details when they matter.";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Use POST to send a message." });
  }

  let body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ error: "Invalid JSON body." });
  }
  const { messages, context } = body || {};
  if (!Array.isArray(messages) || messages.length > 12 || messages.at(-1)?.role !== "user" ||
      !messages.every(m => ["user", "assistant"].includes(m?.role) &&
        typeof m.content === "string" && m.content.trim() && m.content.length <= 12000)) {
    return res.status(400).json({ error: "Send a short conversation ending with your question." });
  }

  const gatewayToken = process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN ||
    (process.env.VERCEL && req.headers?.["x-vercel-oidc-token"]);
  if (!gatewayToken) {
    return res.status(503).json({ error: "The Coach needs Vercel OIDC enabled for this project, or a server-side AI_GATEWAY_API_KEY." });
  }

  const history = messages.slice(messages.findIndex(m => m.role === "user")).map(({ role, content }) => ({ role, content }));
  const records = JSON.stringify(context || {});
  if (records.length > 32000) return res.status(400).json({ error: "Workout context is too long." });
  history.at(-1).content = `Training records: ${records}\n\nQuestion: ${history.at(-1).content}`;
  try {
    const response = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(45000),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${gatewayToken}`,
      },
      body: JSON.stringify({
        model: process.env.AI_GATEWAY_MODEL || "nvidia/nemotron-3.5-lightning-free",
        max_tokens: 2000,
        messages: [{ role: "system", content: instructions }, ...history],
      }),
    });
    if (!response.ok) {
      const errors = {
        401: "Vercel AI Gateway rejected the project credential. Check the project OIDC settings.",
        402: "AI Gateway has no credits available for this model. Check the project’s gateway usage.",
        403: "The coach provider denied access. Check the project’s AI Gateway permissions.",
        404: "The configured coach model is unavailable. Check AI_GATEWAY_MODEL in Vercel.",
        429: "The coach is receiving too many requests. Try again shortly.",
      };
      return res.status(response.status === 429 ? 429 : 502).json({
        error: errors[response.status] || "The coach provider could not complete the request. Check the provider account or retry shortly.",
      });
    }
    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) return res.status(502).json({ error: "The coach returned an empty reply. Try again." });
    return res.status(200).json({ content: [{ type: "text", text: reply.trim() }] });
  } catch {
    return res.status(502).json({ error: "The coach provider could not be reached. Try again shortly." });
  }
}
