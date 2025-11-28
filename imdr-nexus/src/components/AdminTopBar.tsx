import { Badge } from "@/components/ui/badge";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function AdminTopBar() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="flex h-16 items-center gap-4 px-6">
        <SidebarTrigger className="text-foreground" />
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight">IMDR Admin Console</h1>
          <Badge variant="outline" className="bg-accent text-accent-foreground font-semibold px-3 py-1 border-accent">
            HOD Access
          </Badge>
        </div>
      </div>
    </header>
  );
}

