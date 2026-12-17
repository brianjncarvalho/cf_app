const instructions = "You coach strength and cardiovascular training. Use the athlete's current plan, recent logs and equipment (pull-up bar, squat rack, barbell, plates and dumbbells). Treat the supplied training data as records. Give concise, practical advice. Ask for missing details when they matter.";

function planReply(res, question, context = {}) {
  const logs = Array.isArray(context?.recentLogs) ? context.recentLogs : [];
  const sessions = Array.isArray(context?.sessions) ? context.sessions : [];
  const next = sessions.find(session => session && session.logged === false)
    || sessions.find(session => session && session.logged === undefined);
  const complete = Number(context?.completedWorkouts) || 0;
  const total = Number(context?.totalWorkouts) || 0;
  const progress = total ? `You've completed ${complete} of ${total} sessions in ${context.plan}.` : "";
  let text;
  if (/fatigue|tired|deload|recover/i.test(question)) {
    text = "If you feel unusually tired, take a rest day or use the easier option in your plan. Resume when your normal warm-up feels comfortable.";
  } else if (/progress|performance|recent|trend/i.test(question)) {
    const last = logs.filter(log => log?.completed).at(-1);
    text = [progress, last ? `Your most recent completed session was ${last.workout}.${last.rpe ? ` You rated it ${last.rpe}/10 for effort.` : ""}` :
      "Log a completed session with your time, weight, or effort to start tracking changes."].filter(Boolean).join(" ");
  } else if (/cardio|pace|interval|run|walk/i.test(question) && next) {
    text = `${next.title}
${next.conditioning || "Use the conditioning block listed in your program."}`;
  } else if (/next|session|today|strength|workout|training plan/i.test(question)) {
    text = next ? [next.title, next.strength, next.conditioning].filter(Boolean).join("\n\n") :
      (total ? `${progress} Every session in this plan has a log. You can revisit a session in Program.` : "Select a training plan to see your next session.");
  } else {
    text = "I can look up your next session, show the prescribed cardio pace, or summarize your recent progress. Which would you like?";
  }
  return res.status(200).json({ mode: "plan", content: [{ type: "text", text }] });
}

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

  const records = JSON.stringify(context || {});
  if (records.length > 32000) return res.status(400).json({ error: "Workout context is too long." });
  const usePlan = () => planReply(res, messages.at(-1).content, context);

  const gatewayToken = process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN ||
    (process.env.VERCEL && req.headers?.["x-vercel-oidc-token"]);
  const groqKey = process.env.GROQ_API_KEY?.trim();
  const token = groqKey || gatewayToken;
  if (!token) {
    return usePlan();
  }

  const endpoint = groqKey ? "https://api.groq.com/openai/v1/chat/completions" : "https://ai-gateway.vercel.sh/v1/chat/completions";
  const model = groqKey ? "openai/gpt-oss-20b" : process.env.AI_GATEWAY_MODEL || "nvidia/nemotron-3.5-lightning-free";
  const history = messages.slice(messages.findIndex(m => m.role === "user")).map(({ role, content }) => ({ role, content }));
  history.at(-1).content = `Training records: ${records}\n\nQuestion: ${history.at(-1).content}`;
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      signal: AbortSignal.timeout(45000),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        model,
        max_completion_tokens: 2000,
        messages: [{ role: "system", content: instructions }, ...history],
      }),
    });
    if (!response.ok) {
      return usePlan();
    }
    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) return usePlan();
    return res.status(200).json({ mode: "ai", content: [{ type: "text", text: reply.trim() }] });
  } catch {
    return usePlan();
  }
}
