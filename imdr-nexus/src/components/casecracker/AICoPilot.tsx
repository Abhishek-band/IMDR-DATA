import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lightbulb, Send, Sparkles } from "lucide-react";

export const AICoPilot = () => {
  return (
    <div className="border-t border-border bg-card/50 backdrop-blur-sm">
      {/* AI Hint Bubble */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="px-8 py-4 border-b border-border"
      >
        <div className="flex items-start gap-3 bg-primary/10 rounded-lg p-4 border border-primary/20">
          <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground mb-1">💡 AI Hint</p>
            <p className="text-sm text-foreground/90 leading-relaxed">
              Consider using the <span className="font-semibold text-primary">PESTLE framework</span> to 
              analyze regulatory challenges in Tier-3 cities first. This will help you identify 
              potential barriers to entry.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Chat Input */}
      <div className="px-8 py-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 flex-1">
            <Sparkles className="w-5 h-5 text-primary" />
            <Input
              placeholder="Ask the AI for guidance or hints..."
              className="flex-1 border-border focus-visible:ring-primary"
            />
          </div>
          <Button size="icon" variant="default" className="bg-primary hover:bg-primary/90">
            <Send className="w-4 h-4" />
          </Button>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            Get Hint
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          The AI can help you structure your thoughts, suggest frameworks, or provide industry insights.
        </p>
      </div>
    </div>
  );
};
