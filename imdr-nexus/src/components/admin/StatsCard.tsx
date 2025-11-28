import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  trend?: string;
  icon: LucideIcon;
}

export function StatsCard({ title, value, trend, icon: Icon }: StatsCardProps) {
  return (
    <Card className="p-6 hover:bg-secondary/50 transition-colors border-border">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-3xl font-bold tracking-tight">{value}</p>
          {trend && (
            <div className="flex items-center gap-1 text-success text-sm font-semibold">
              <ArrowUpRight className="h-4 w-4" />
              <span>{trend}</span>
            </div>
          )}
        </div>
        <div className="rounded-lg bg-primary/10 p-3">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      </div>
    </Card>
  );
}
