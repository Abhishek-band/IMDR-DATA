import { ExternalLink, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

interface Source {
  id: string;
  title: string;
  page: number;
  excerpt: string;
}

interface SourceCardProps {
  source: Source;
}

export const SourceCard = ({ source }: SourceCardProps) => {
  const handleClick = () => {
    toast.success(`Opening ${source.title} at page ${source.page}...`);
  };

  return (
    <Card
      onClick={handleClick}
      className="p-4 bg-secondary/50 border-border hover:border-primary/50 hover:bg-secondary/70 transition-all cursor-pointer group"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 flex-1 min-w-0">
            <FileText className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-medium text-foreground truncate">
                {source.title}
              </h4>
              <p className="text-xs text-primary font-semibold mt-1">
                Page {source.page}
              </p>
            </div>
          </div>
          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
        </div>

        <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
          {source.excerpt}
        </p>
      </div>
    </Card>
  );
};
