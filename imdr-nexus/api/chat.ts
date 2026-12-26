type RequestBody = { message?: string; history?: Array<{ role: "user" | "assistant"; content: string }>; module?: string };
type ApiResponse = { status: (code: number) => ApiResponse; json: (body: unknown) => void };

export default async function handler(req: { method?: string; body?: RequestBody }, res: ApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "AI service is not configured. Add GEMINI_API_KEY to the Vercel project environment variables." });

  const message = req.body?.message?.trim();
  if (!message) return res.status(400).json({ error: "A message is required." });

  const moduleName = String(req.body?.module || "copilot").slice(0, 40);
  const systemGuidance = `You are Nexus, an educational and career assistant for IMDR Pune students. You support the ${moduleName} module. Be accurate, practical, supportive and structured. Explain concepts clearly. Never claim to have analysed webcam video, eye contact, voice emotion, or documents unless actual supplied data supports it. If unsure, say so. Do not fabricate citations, placement statistics, or institutional policies.`;
  const history = Array.isArray(req.body?.history) ? req.body.history.slice(-10) : [];
  const safeHistory = history
    .filter((item) => item && (item.role === "user" || item.role === "assistant") && typeof item.content === "string")
    .filter((item, index, list) => !(index === list.length - 1 && item.role === "user" && item.content.trim() === message))
    .map((item) => ({ role: item.role === "assistant" ? "model" : "user", parts: [{ text: item.content.slice(0, 12000) }] }));
  const contents = [...safeHistory, { role: "user", parts: [{ text: message.slice(0, 20000) }] }];

  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: systemGuidance }] }, contents, generationConfig: { temperature: 0.4, maxOutputTokens: 1200 } }),
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status >= 500 ? 502 : response.status).json({ error: data?.error?.message || "The AI provider could not complete the request." });
    const answer = data?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
    if (!answer) return res.status(502).json({ error: "The AI provider returned an empty response." });
    return res.status(200).json({ answer });
  } catch {
    return res.status(502).json({ error: "Unable to connect to the AI provider. Please try again." });
  }
}
