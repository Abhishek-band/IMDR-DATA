export type NexusMessage = { role: "user" | "assistant"; content: string };

const API_BASE = (import.meta.env.VITE_NEXUS_API_URL || "").replace(/\/$/, "");

export function isNexusApiConfigured() {
  return Boolean(API_BASE);
}

export async function askNexus(message: string, history: NexusMessage[] = [], module = "copilot") {
  if (!API_BASE) {
    throw new Error("AI service is not connected yet. Configure VITE_NEXUS_API_URL with your secure backend endpoint to enable AI responses. Your message has not been sent to an AI provider.");
  }

  const response = await fetch(`${API_BASE}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history, module }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(detail || `AI service error (${response.status}). Please try again.`);
  }

  const data = await response.json();
  const answer = data.answer || data.message || data.response;
  if (typeof answer !== "string" || !answer.trim()) {
    throw new Error("The AI service returned an empty response.");
  }
  return answer;
}
