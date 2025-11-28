import { motion } from "framer-motion";
import { Bot } from "lucide-react";
import aiInterviewerImage from "@/assets/ai-interviewer.jpg";

export const AIInterviewer = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="absolute bottom-24 right-8 w-64 h-48 rounded-lg overflow-hidden bg-card border-2 border-accent/50 shadow-2xl"
    >
      <div className="relative w-full h-full">
        <img
          src={aiInterviewerImage}
          alt="AI Interviewer"
          className="w-full h-full object-cover"
        />
        
        {/* Label */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-3">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-foreground">HR Bot: Sarah</span>
          </div>
        </div>
        
        {/* Active indicator */}
        <motion.div
          className="absolute top-3 right-3 w-2 h-2 rounded-full bg-success"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
};
