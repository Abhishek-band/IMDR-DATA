import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { cn } from "@/lib/utils";

const frameworks = ["SWOT", "PESTLE", "Porter's 5", "4Ps", "Value Chain", "BCG Matrix"];

export const FrameworkSelector = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="px-8 py-4 border-b border-border">
      <p className="text-sm text-muted-foreground mb-3">Select a framework to structure your analysis</p>
      <div className="flex flex-wrap gap-2">
        {frameworks.map((framework, index) => (
          <motion.div
            key={framework}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Badge
              variant="outline"
              className={cn(
                "cursor-pointer transition-all hover:border-primary hover:text-primary px-4 py-2 text-sm",
                selected === framework && "bg-primary text-primary-foreground border-primary"
              )}
              onClick={() => setSelected(framework)}
            >
              {framework}
            </Badge>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
