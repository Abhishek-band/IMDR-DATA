import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lightbulb, Send, Sparkles, Loader2 } from "lucide-react";
import { askNexus } from "@/lib/nexusApi";

export const AICoPilot = () => {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("Ask for a framework, clarify an assumption, or request feedback on your case recommendation. AI guidance will appear here.");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event?: FormEvent) => {
    event?.preventDefault();
    if (!prompt.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await askNexus(prompt.trim(), [], "casecracker");
      setAnswer(result);
      setPrompt("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to contact AI service.");
    } finally { setBusy(false); }
  };

  return (
    <div className="border-t border-border bg-card/50 backdrop-blur-sm">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="px-8 py-4 border-b border-border">
        <div className="flex items-start gap-3 bg-primary/10 rounded-lg p-4 border border-primary/20">
          <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0"><p className="text-sm font-medium mb-1">AI Case Coach</p><p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">{answer}</p>{error && <p role="alert" className="text-xs text-destructive mt-2">{error}</p>}</div>
        </div>
      </motion.div>
      <form onSubmit={submit} className="px-8 py-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-primary shrink-0" />
          <Input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask the AI for guidance or hints…" className="flex-1" disabled={busy} />
          <Button type="submit" size="icon" disabled={busy || !prompt.trim()}>{busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}</Button>
          <Button type="button" variant="outline" disabled={busy || !prompt.trim()} onClick={() => submit()}>Get Hint</Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">Connect a secure Nexus AI backend to receive case-specific guidance and industry insights.</p>
      </form>
    </div>
  );
};
