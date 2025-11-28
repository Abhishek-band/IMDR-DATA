import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BrainCircuit } from "lucide-react";

const ActiveToolWidget = () => {
  return (
    <div className="glass-effect rounded-2xl p-6 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <BrainCircuit className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-lg font-semibold">PlacePrep AI</h3>
      </div>

      <div className="flex-1 mb-4">
        <p className="text-foreground font-medium mb-2">Mock Interview: Deloitte HR Round</p>
        <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-500 border-yellow-500/30">
          Pending Feedback
        </Badge>
      </div>

      <Button className="w-full bg-primary hover:bg-primary/90">
        View Analysis
      </Button>
    </div>
  );
};

export default ActiveToolWidget;
