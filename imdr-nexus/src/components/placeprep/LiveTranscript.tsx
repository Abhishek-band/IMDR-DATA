import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

const messages = [
  {
    speaker: "ai",
    text: "Tell me about a time you showed leadership.",
    time: "04:15",
  },
  {
    speaker: "user",
    text: "Well, in my second year project, I was assigned as the team lead for developing a mobile app...",
    time: "04:18",
  },
];

export const LiveTranscript = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-glass-border"
    >
      <h3 className="text-sm font-semibold text-foreground mb-3">Live Transcript</h3>
      
      <ScrollArea className="h-48">
        <div className="space-y-3">
          {messages.map((message, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.2 }}
              className="flex gap-2"
            >
              <div className="flex-shrink-0 mt-1">
                {message.speaker === "ai" ? (
                  <Bot className="w-4 h-4 text-accent" />
                ) : (
                  <User className="w-4 h-4 text-success" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-foreground">
                    {message.speaker === "ai" ? "AI" : "You"}
                  </span>
                  <span className="text-xs text-muted-foreground">{message.time}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {message.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </ScrollArea>
    </motion.div>
  );
};
