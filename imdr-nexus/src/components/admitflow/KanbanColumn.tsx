import { Badge } from "@/components/ui/badge";
import { ReactNode } from "react";

interface KanbanColumnProps {
  title: string;
  count?: number;
  children: ReactNode;
  isHighlighted?: boolean;
}

export function KanbanColumn({ title, count, children, isHighlighted }: KanbanColumnProps) {
  return (
    <div className={`flex-1 rounded-lg p-4 ${isHighlighted ? "bg-success/5 border-2 border-success/20" : "bg-muted/30"}`}>
      <div className="flex items-center gap-2 mb-4">
        <h3 className="font-bold text-sm">{title}</h3>
        {count !== undefined && (
          <Badge variant="secondary" className="text-xs">
            {count}
          </Badge>
        )}
      </div>
      <div className="space-y-2">
        {children}
      </div>
    </div>
  );
}
