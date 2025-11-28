import { X, AlertTriangle, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface SuggestionCardProps {
  onClose: () => void;
}

export const SuggestionCard = ({ onClose }: SuggestionCardProps) => {
  const handleApply = () => {
    toast.success("Suggestion applied! Your ATS score increased by 5%");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <Card className="bg-card border-2 border-primary/50 p-6 max-w-md w-full relative shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
        <Button
          size="icon"
          variant="ghost"
          onClick={onClose}
          className="absolute top-4 right-4 h-8 w-8"
        >
          <X className="h-4 w-4" />
        </Button>

        <div className="flex items-start gap-3 mb-4">
          <div className="p-2 bg-primary/10 rounded-lg">
            <AlertTriangle className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-1">
              AI Improvement Detected
            </h3>
            <p className="text-sm text-muted-foreground">
              We found an opportunity to boost your ATS score
            </p>
          </div>
        </div>

        <div className="bg-secondary/50 border border-border rounded-lg p-4 mb-4">
          <div className="flex items-start gap-2 mb-2">
            <Sparkles className="h-4 w-4 text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground mb-2">
                Replace 'Managed' with stronger action verbs
              </p>
              <p className="text-sm text-muted-foreground">
                Action verbs like <span className="font-semibold text-success">'Orchestrated'</span> or{" "}
                <span className="font-semibold text-success">'Led'</span> carry more impact and are 
                preferred by ATS systems.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Potential Score Increase</span>
            <span className="text-lg font-bold text-success">+5%</span>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Dismiss
          </Button>
          <Button onClick={handleApply} className="flex-1 gap-2">
            <Sparkles className="h-4 w-4" />
            Apply Suggestion
          </Button>
        </div>
      </Card>
    </div>
  );
};
