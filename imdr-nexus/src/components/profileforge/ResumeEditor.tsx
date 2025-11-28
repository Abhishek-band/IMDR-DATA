import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ResumeEditorProps {
  workExperience: string;
  setWorkExperience: (value: string) => void;
}

export const ResumeEditor = ({ workExperience, setWorkExperience }: ResumeEditorProps) => {
  const handleRewrite = () => {
    const improved = "Orchestrated and led a cross-functional team of 15+ members to execute the annual college festival, delivering a successful event with 2000+ attendees and achieving a 95% satisfaction rate.";
    setWorkExperience(improved);
    toast.success("Experience rewritten for maximum impact!");
  };

  return (
    <Card className="p-6 bg-card border-border space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4 text-foreground">Resume Editor</h2>
        <p className="text-sm text-muted-foreground">
          Edit your resume details. Click the AI button to optimize any section.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <Label htmlFor="work-experience" className="text-foreground">
              Work Experience 1
            </Label>
            <Button 
              size="sm" 
              onClick={handleRewrite}
              className="gap-2 bg-primary hover:bg-primary/90"
            >
              <Sparkles className="h-3 w-3" />
              Rewrite for Impact
            </Button>
          </div>
          <Textarea
            id="work-experience"
            value={workExperience}
            onChange={(e) => setWorkExperience(e.target.value)}
            placeholder="Describe your work experience..."
            className="min-h-[120px] bg-secondary border-border text-foreground resize-none"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Use strong action verbs and quantify your achievements
          </p>
        </div>

        <div>
          <Label htmlFor="education" className="text-foreground mb-2 block">
            Education
          </Label>
          <Textarea
            id="education"
            placeholder="Your educational background..."
            className="min-h-[100px] bg-secondary border-border text-foreground resize-none"
            defaultValue="Bachelor of Technology in Computer Science"
          />
        </div>

        <div>
          <Label htmlFor="skills" className="text-foreground mb-2 block">
            Skills
          </Label>
          <Textarea
            id="skills"
            placeholder="List your key skills..."
            className="min-h-[80px] bg-secondary border-border text-foreground resize-none"
            defaultValue="Leadership, Team Management, Event Planning"
          />
        </div>
      </div>
    </Card>
  );
};
