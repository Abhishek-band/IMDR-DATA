import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, label: "Understand", completed: true },
  { id: 2, label: "Structure", active: true },
  { id: 3, label: "Analyze", completed: false },
  { id: 4, label: "Conclude", completed: false },
];

export const StepTracker = () => {
  return (
    <div className="flex items-center justify-between px-8 py-6 border-b border-border">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center flex-1">
          <div className="flex items-center gap-3">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all",
                step.completed
                  ? "bg-success text-success-foreground"
                  : step.active
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {step.completed ? (
                <Check className="w-5 h-5" />
              ) : (
                <span>{step.id}</span>
              )}
            </motion.div>
            <div>
              <p
                className={cn(
                  "font-medium",
                  step.active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {step.label}
              </p>
            </div>
          </div>
          
          {index < steps.length - 1 && (
            <div className="flex-1 h-0.5 bg-border mx-4" />
          )}
        </div>
      ))}
    </div>
  );
};
