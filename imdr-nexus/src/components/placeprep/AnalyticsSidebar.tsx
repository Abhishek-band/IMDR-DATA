import { motion } from "framer-motion";
import { Eye, Volume2, MessageSquare } from "lucide-react";
import { MetricCard } from "./MetricCard";
import { VoiceWaveform } from "./VoiceWaveform";
import { LiveTranscript } from "./LiveTranscript";

export const AnalyticsSidebar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="w-96 h-full bg-background/95 backdrop-blur-glass border-l border-border p-6 overflow-y-auto"
    >
      <h2 className="text-xl font-bold text-foreground mb-6">Live Feedback</h2>
      
      <div className="space-y-4">
        {/* Eye Contact Metric */}
        <MetricCard
          icon={Eye}
          label="Eye Contact"
          value={85}
          delay={0.2}
        />
        
        {/* Voice Confidence */}
        <MetricCard
          icon={Volume2}
          label="Voice Confidence"
          delay={0.3}
        >
          <VoiceWaveform />
        </MetricCard>
        
        {/* Filler Words */}
        <MetricCard
          icon={MessageSquare}
          label="Filler Words"
          delay={0.4}
        >
          <div className="text-center py-2">
            <div className="text-3xl font-bold text-warning">3</div>
            <p className="text-xs text-muted-foreground mt-1">"Umm's" detected</p>
          </div>
        </MetricCard>
        
        {/* Live Transcript */}
        <LiveTranscript />
      </div>
    </motion.div>
  );
};
