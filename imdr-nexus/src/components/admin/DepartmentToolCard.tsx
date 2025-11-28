import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface DepartmentToolCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  isLive?: boolean;
  onClick?: () => void;
}

export function DepartmentToolCard({ title, description, icon: Icon, isLive, onClick }: DepartmentToolCardProps) {
  return (
    <Card 
      className={`p-6 cursor-pointer transition-all hover:scale-105 hover:shadow-lg ${
        isLive ? "border-2 border-primary bg-primary/5" : "border-border hover:bg-secondary/50"
      }`}
      onClick={onClick}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="rounded-lg bg-primary/10 p-3">
            <Icon className="h-8 w-8 text-primary" />
          </div>
          {isLive && (
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-live animate-pulse" />
              <span className="text-xs font-semibold text-success">LIVE</span>
            </div>
          )}
        </div>
        <div className="space-y-1">
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </Card>
  );
}
