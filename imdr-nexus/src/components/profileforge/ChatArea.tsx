import { useState } from "react";
import { WelcomeScreen } from "./WelcomeScreen";
import { ChatMessages } from "./ChatMessages";
import { ChatInput } from "./ChatInput";
import { askNexus, NexusMessage } from "@/lib/nexusApi";
import { Loader2 } from "lucide-react";

interface ChatAreaProps { showDemo: boolean; onStartDemo: () => void; }

export const ChatArea = ({ showDemo, onStartDemo }: ChatAreaProps) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [history, setHistory] = useState<NexusMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleSendMessage = async (message: string) => {
    const nextHistory: NexusMessage[] = [...history, { role: "user", content: message }];
    setHistory(nextHistory);
    setMessages((current) => [...current, { role: "user", content: message }]);
    setBusy(true);
    setError("");
    onStartDemo();
    try {
      const answer = await askNexus(message, nextHistory.slice(-10), "profileforge");
      setHistory((current) => [...current, { role: "assistant", content: answer }]);
      setMessages((current) => [...current, { role: "assistant", content: { answer, sources: [] } }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to reach the AI service.");
    } finally { setBusy(false); }
  };

  return (
    <main className="flex-1 flex flex-col min-w-0">
      {!showDemo && messages.length === 0 ? <WelcomeScreen onSubmit={handleSendMessage} /> : (
        <>
          <ChatMessages messages={messages} />
          {busy && <div className="px-6 py-2 text-xs text-muted-foreground flex items-center gap-2"><Loader2 className="w-3 h-3 animate-spin" /> Generating response…</div>}
          {error && <div role="alert" className="mx-6 mb-2 rounded-lg bg-destructive/10 text-destructive text-sm p-3">{error}</div>}
          <ChatInput onSend={handleSendMessage} placeholder="Ask ProfileForge to improve your resume…" />
        </>
      )}
    </main>
  );
};
