const instructions = "You coach strength and cardiovascular training. Use the athlete's current plan, recent logs and equipment: a 45 lb Olympic bar, about 305 lb of plates, a squat rack with a pull-up bar, 20, 25 and 30 lb dumbbells, and a 14 lb medicine ball. Running and bodyweight movements are available. Use only these options. Count the bar in barbell totals and choose loads by effort and history. Treat the supplied training data as records. Give concise, practical advice. Treat the athlete’s available time as a hard ceiling for the activity they are asking about. Include warm-up, rests, transitions and cooldown in that budget. Shorten the planned work when needed. Never suggest changing pace to fit a longer duration into a shorter one. Ask for missing details when they matter.";

// Identify an explicit budget separately from durations in the prescribed workout.
function availableMinutes(question) {
  const duration = String.raw`(\d+(?:\.\d+)?)\s*[- ]?\s*(minutes?|mins?|hours?|hrs?)\b`;
  const before = String.raw`\b(?:i(?:'ve| have) got|i (?:only |just )?have|i can spare|i can fit in|i have time for|i(?:'m| am) limited to|in at most|no more than|limited to|fit (?:it|this|that) (?:in|into)|only)\s+(?:(?:just|only|about)\s+)?`;
  const after = String.raw`\s+(?:available|to spare|to (?:work out|train)|is all i have|is my limit)\b`;
  const match = question.match(new RegExp(duration + after, "i")) || question.match(new RegExp(before + duration, "i"));
  if (!match) return null;
  // A compound duration needs interpretation in full by the model.
  const rest = question.slice(match.index + match[0].length);
  if (/^\s*(?:and\s+)?\d+\s*(?:min|sec)/i.test(rest)) return null;
  return Math.floor(Number(match[1]) * (/^h/i.test(match[2]) ? 60 : 1));
}

function renderTimedReply(raw, limit) {
  let blocks;
  try { blocks = JSON.parse(raw)?.blocks; } catch { return null; }
  if (!Array.isArray(blocks) || !blocks.length || blocks.length > 8) return null;
  let total = 0;
  const steps = [];
  for (const block of blocks) {
    if (!Number.isSafeInteger(block?.minutes) || block.minutes < 1 || typeof block.activity !== "string") return null;
    const activity = block.activity.trim().replace(/[.!;]+$/, "");
    // Durations are rendered only from validated numbers, never from generated prose.
    if (!activity || activity.length > 100 || /\d|\b(?:seconds?|minutes?|hours?|repeat|rounds?|twice|until)\b/i.test(activity)) return null;
    total += block.minutes;
    if (total > limit) return null;
    steps.push(`${activity} for ${block.minutes} ${block.minutes === 1 ? "minute" : "minutes"}`);
  }
  return steps.join(", then ") + ` (${total} ${total === 1 ? "minute" : "minutes"} total).`;
}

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
  const question = messages.at(-1).content;
  const limit = availableMinutes(question);
  const usePlan = () => {
    if (limit === null) return planReply(res, question, context);
    const activity = /\bwalk(?:ing)?\b/i.test(question) ? "Walk at a comfortable pace" : "Choose one activity from your session";
    const text = limit > 0 ? `${activity} and stop within ${limit} minutes, including any warm-up, rest and cooldown.` : "Save the session for when you have more time.";
    return res.status(200).json({ mode: "plan", content: [{ type: "text", text }] });
  };
  if (limit === 0) return usePlan();
  const system = limit === null ? instructions : instructions +
    ` The available budget is ${limit} minutes. Return only JSON of the form {"blocks":[{"activity":"Walk easily","minutes":1}]}. Choose short, practical activity instructions appropriate to the question. Give each block a positive whole number of minutes. Their sum must fit the budget. Put all durations in the minutes fields. Omit timings, repetitions and extra commentary from activity labels.`;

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
        ...(limit === null ? {} : { response_format: { type: "json_object" } }),
        messages: [{ role: "system", content: system }, ...history],
      }),
    });
    if (!response.ok) {
      return usePlan();
    }
    const data = await response.json();
    const raw = data.choices?.[0]?.message?.content;
    const reply = limit === null ? raw : renderTimedReply(raw, limit);
    if (typeof reply !== "string" || !reply.trim()) return usePlan();
    return res.status(200).json({ mode: "ai", content: [{ type: "text", text: reply.trim() }] });
  } catch {
    return usePlan();
  }
}
