export type NexusMessage = { role: "user" | "assistant"; content: string };

const API_BASE = (import.meta.env.VITE_NEXUS_API_URL || "").replace(/\/$/, "");

export function isNexusApiConfigured() {
  return true;
}

export async function askNexus(message: string, history: NexusMessage[] = [], module = "copilot") {
  const response = await fetch(`${API_BASE}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history, module }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `AI service error (${response.status}). Check Vercel environment variables and try again.`);
  }

  const answer = data.answer || data.message || data.response;
  if (typeof answer !== "string" || !answer.trim()) {
    throw new Error("The AI service returned an empty response.");
  }
  return answer;
}
