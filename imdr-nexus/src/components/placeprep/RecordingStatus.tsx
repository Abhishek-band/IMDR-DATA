import { motion } from "framer-motion";
import { Circle } from "lucide-react";

interface RecordingStatusProps {
  time: string;
}

export const RecordingStatus = ({ time }: RecordingStatusProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute top-6 left-1/2 -translate-x-1/2 z-20"
    >
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card/80 backdrop-blur-glass border border-glass-border">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <Circle className="w-3 h-3 fill-recording text-recording" />
        </motion.div>
        <span className="text-sm font-medium text-foreground">Recording</span>
        <span className="text-sm font-mono text-muted-foreground">{time}</span>
      </div>
    </motion.div>
  );
};
