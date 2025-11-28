import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Sparkles } from "lucide-react";

export function CampaignSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Generate Marketing Assets</h2>
        <p className="text-sm text-muted-foreground">Create compelling content for your campaigns</p>
      </div>

      <div className="space-y-4">
        {/* Objective Dropdown */}
        <div className="space-y-2">
          <Label htmlFor="objective" className="text-sm font-semibold">
            Campaign Objective
          </Label>
          <Select defaultValue="admission">
            <SelectTrigger id="objective" className="bg-secondary border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border z-50">
              <SelectItem value="admission">Admission Deadline</SelectItem>
              <SelectItem value="event">Event Promotion</SelectItem>
              <SelectItem value="placement">Placement Highlight</SelectItem>
              <SelectItem value="scholarship">Scholarship Announcement</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Key Highlight Input */}
        <div className="space-y-2">
          <Label htmlFor="highlight" className="text-sm font-semibold">
            Key Highlight
          </Label>
          <Input
            id="highlight"
            defaultValue="Last date to apply is Jan 31st"
            className="bg-secondary border-border"
            placeholder="Enter the main message..."
          />
        </div>

        {/* Tone Slider */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Tone</Label>
          <div className="space-y-2">
            <Slider
              defaultValue={[75]}
              max={100}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Professional</span>
              <span className="text-primary font-semibold">Enthusiastic</span>
              <span>Urgent</span>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <Button
          className="w-full h-14 bg-gradient-to-r from-primary to-destructive hover:from-primary/90 hover:to-destructive/90 text-white font-bold text-lg shadow-[0_0_30px_rgba(185,28,28,0.5)] hover:shadow-[0_0_40px_rgba(185,28,28,0.7)] transition-all"
        >
          <Sparkles className="mr-2 h-5 w-5" />
          Generate Campaign
        </Button>
      </div>
    </div>
  );
}
