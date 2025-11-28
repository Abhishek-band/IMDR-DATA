import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Instagram } from "lucide-react";

export function InstagramCard() {
  return (
    <Card className="p-5 border-border bg-card">
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-3">
          <Instagram className="h-5 w-5 text-primary" />
          <h3 className="font-bold text-lg">Instagram Post</h3>
          <Badge variant="outline" className="ml-auto text-xs">
            1080x1080
          </Badge>
        </div>

        {/* Mock Image Preview */}
        <div className="aspect-square bg-gradient-to-br from-primary/20 to-destructive/20 rounded-lg flex items-center justify-center border-2 border-border">
          <div className="text-center p-6 space-y-3">
            <div className="text-6xl">🎓</div>
            <p className="font-bold text-xl">IMDR</p>
            <p className="text-sm text-muted-foreground">Last 3 Days!</p>
          </div>
        </div>

        {/* Caption */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Caption:</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Don't miss out! 🎓 The IMDR application window closes in 3 days. Secure your future in management excellence. Apply now!
            <span className="text-primary"> #IMDR #MBA #FutureLeaders #ApplyNow</span>
          </p>
        </div>

        <Button className="w-full bg-primary hover:bg-primary/90">
          Schedule Post
        </Button>
      </div>
    </Card>
  );
}
