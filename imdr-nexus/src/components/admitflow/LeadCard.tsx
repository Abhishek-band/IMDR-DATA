import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface LeadCardProps {
  name: string;
  tag: string;
  text: string;
  score?: number;
  status?: string;
}

export function LeadCard({ name, tag, text, score, status }: LeadCardProps) {
  return (
    <Card className="p-4 mb-3 cursor-pointer hover:bg-secondary/70 transition-all border-border">
      <div className="space-y-2">
        <div className="flex items-start justify-between">
          <h4 className="font-semibold text-sm">{name}</h4>
          <Badge variant="outline" className="text-xs">
            {tag}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">{text}</p>
        {score && (
          <Badge className="bg-success text-success-foreground text-xs">
            Score: {score}/100
          </Badge>
        )}
        {status && (
          <p className="text-xs font-medium text-success">{status}</p>
        )}
      </div>
    </Card>
  );
}
