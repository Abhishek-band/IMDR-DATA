import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail } from "lucide-react";

export function EmailCard() {
  return (
    <Card className="p-5 border-border bg-card">
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-3">
          <Mail className="h-5 w-5 text-primary" />
          <h3 className="font-bold text-lg">Email Draft</h3>
          <Badge variant="outline" className="ml-auto text-xs">
            HTML
          </Badge>
        </div>

        {/* Email Preview */}
        <div className="bg-secondary rounded-lg p-4 space-y-3 border border-border">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Subject:</p>
            <p className="font-semibold">🚨 Urgent: Complete Your IMDR Application</p>
          </div>

          <div className="h-px bg-border" />

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">Preview:</p>
            <div className="space-y-2 text-sm">
              <p>Dear Candidate,</p>
              <p className="text-muted-foreground leading-relaxed">
                Time is running out! The application deadline for IMDR's prestigious PGDM program is 
                <span className="font-bold text-foreground"> January 31st</span>. 
                Don't let this opportunity slip away.
              </p>
              <p className="text-muted-foreground">
                Complete your application today and take the first step toward a transformative career in management.
              </p>
              <p className="text-muted-foreground">
                Best regards,<br />
                <span className="font-semibold text-foreground">IMDR Admissions Team</span>
              </p>
            </div>
          </div>
        </div>

        <Button className="w-full bg-primary hover:bg-primary/90">
          Send to Mailing List
        </Button>
      </div>
    </Card>
  );
}
