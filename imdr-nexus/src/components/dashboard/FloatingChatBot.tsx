import { FormEvent, useRef, useState } from "react";
import { X, Send, MessageSquare, Loader2, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { askNexus, NexusMessage } from "@/lib/nexusApi";

const FloatingChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<NexusMessage[]>([
    { role: "assistant", content: "Hi! I’m StudySync Copilot. Ask me about your IMDR subjects, concepts, assignments or interview preparation." },
  ]);
  const [error, setError] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  const sendMessage = async (event: FormEvent) => {
    event.preventDefault();
    const text = message.trim();
    if (!text || busy) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setMessage("");
    setError("");
    setBusy(true);
    try {
      const answer = await askNexus(text, next.slice(-10), "copilot");
      setMessages((current) => [...current, { role: "assistant", content: answer }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to contact the AI service.");
    } finally {
      setBusy(false);
      requestAnimationFrame(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" }));
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <section className="w-[min(24rem,calc(100vw-2rem))] glass-effect rounded-2xl shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-border/30">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center"><MessageSquare className="w-4 h-4 text-primary" /></div>
              <div><h4 className="font-semibold text-sm">StudySync Copilot</h4><span className="text-xs text-muted-foreground">{busy ? "Thinking…" : "IMDR learning assistant"}</span></div>
            </div>
            <button aria-label="Close assistant" onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
          </div>
          <div ref={listRef} className="p-4 h-80 overflow-y-auto space-y-3" aria-live="polite">
            {messages.map((item, index) => (
              <div key={index} className={`flex gap-2 ${item.role === "user" ? "justify-end" : "justify-start"}`}>
                {item.role === "assistant" && <Bot className="w-4 h-4 mt-2 text-primary shrink-0" />}
                <div className={`rounded-2xl px-4 py-2 max-w-[85%] text-sm whitespace-pre-wrap ${item.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted/50"}`}>{item.content}</div>
                {item.role === "user" && <User className="w-4 h-4 mt-2 text-muted-foreground shrink-0" />}
              </div>
            ))}
            {busy && <div className="text-xs text-muted-foreground flex items-center gap-2"><Loader2 className="w-3 h-3 animate-spin" /> Preparing your answer…</div>}
            {error && <div role="alert" className="text-xs text-destructive bg-destructive/10 rounded-lg p-3">{error}</div>}
          </div>
          <form onSubmit={sendMessage} className="p-3 border-t border-border/30 flex gap-2">
            <Input aria-label="Message StudySync Copilot" placeholder="Ask anything…" value={message} onChange={(e) => setMessage(e.target.value)} disabled={busy} />
            <Button type="submit" size="icon" disabled={busy || !message.trim()} aria-label="Send message"><Send className="w-4 h-4" /></Button>
          </form>
        </section>
      ) : (
        <Button onClick={() => setIsOpen(true)} size="icon" aria-label="Open StudySync Copilot" className="w-14 h-14 rounded-full bg-primary shadow-lg"><MessageSquare className="w-6 h-6" /></Button>
      )}
    </div>
  );
};

export default FloatingChatBot;
