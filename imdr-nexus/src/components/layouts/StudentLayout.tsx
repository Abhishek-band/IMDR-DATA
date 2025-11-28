import { Outlet } from "react-router-dom";
import { Search, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import FloatingChatBot from "@/components/dashboard/FloatingChatBot";

const StudentLayout = () => {
  return (
    <SidebarProvider defaultOpen>
      <div className="min-h-screen w-full flex bg-background">
        <AppSidebar />
        
        <main className="flex-1 flex flex-col">
          {/* Top Bar */}
          <header className="h-16 border-b border-border/30 glass-effect flex items-center justify-between px-6 sticky top-0 z-40">
            <div className="flex items-center gap-4 flex-1 max-w-2xl">
              <SidebarTrigger />
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Ask Nexus anything..."
                  className="pl-10 bg-muted/30 border-border/50"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-muted/30 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
              </button>
              <Avatar className="w-9 h-9 cursor-pointer ring-2 ring-primary/20 hover:ring-primary/40 transition-all">
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                  AR
                </AvatarFallback>
              </Avatar>
            </div>
          </header>

          {/* Main Content - Outlet for child routes */}
          <div className="flex-1 p-6 overflow-auto">
            <div className="max-w-7xl mx-auto">
              <Outlet />
            </div>
          </div>
        </main>

        {/* Floating Chat - Persistent across all student pages */}
        <FloatingChatBot />
      </div>
    </SidebarProvider>
  );
};

export default StudentLayout;

