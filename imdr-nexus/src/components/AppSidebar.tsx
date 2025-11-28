import {
  LayoutDashboard,
  BrainCircuit,
  FileSearch,
  UserCircle,
  BookOpen
} from "lucide-react";
import { NavLink } from "@/components/NavLink";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard", url: "/student", icon: LayoutDashboard },
  { title: "PlacePrep AI", url: "/student/placeprep", icon: BrainCircuit },
  { title: "CaseCracker", url: "/student/casecracker", icon: FileSearch },
  { title: "ProfileForge", url: "/student/profileforge", icon: UserCircle },
  { title: "DocuMind", url: "/student/documind", icon: BookOpen },
];

export function AppSidebar() {
  const { open } = useSidebar();

  return (
    <Sidebar className="border-r border-border/30 glass-effect">
      <SidebarContent className="pt-6">
        {/* Logo Section */}
        <div className="px-6 mb-8">
          <h2 className="text-xl font-bold">
            IMDR <span className="text-primary">Nexus</span>
          </h2>
        </div>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className="flex items-center gap-3 px-6 py-3 text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-all rounded-lg mx-2"
                      activeClassName="text-primary bg-primary/10 font-medium"
                    >
                      <item.icon className="h-5 w-5" />
                      {open && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
