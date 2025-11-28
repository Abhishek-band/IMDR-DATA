import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value?: number;
  children?: React.ReactNode;
  delay?: number;
}

export const MetricCard = ({ icon: Icon, label, value, children, delay = 0 }: MetricCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-glass-border"
    >
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-accent" />
        <span className="text-sm font-medium text-foreground">{label}</span>
      </div>
      
      {value !== undefined && (
        <div className="space-y-2">
          <Progress value={value} className="h-2" />
          <span className="text-xs text-muted-foreground">{value}%</span>
        </div>
      )}
      
      {children}
    </motion.div>
  );
};
