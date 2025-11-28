import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Briefcase } from "lucide-react";

export const CaseHeader = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-16 border-b border-border bg-card/50 backdrop-blur-sm px-6 flex items-center justify-between"
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-primary" />
          <h1 className="text-lg font-semibold text-foreground">
            Case #42: The Zomato Expansion
          </h1>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <Badge variant="destructive" className="bg-difficulty-hard">
          Hard
        </Badge>
        <Badge variant="outline" className="border-primary text-primary">
          Strategy Consultant
        </Badge>
      </div>
    </motion.header>
  );
};
