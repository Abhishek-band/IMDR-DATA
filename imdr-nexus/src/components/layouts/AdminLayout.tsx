import { Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminTopBar } from "@/components/AdminTopBar";
import { NotificationToast } from "@/components/admin/NotificationToast";

const AdminLayout = () => {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AdminSidebar />
        
        <div className="flex-1 flex flex-col">
          <AdminTopBar />
          
          <main className="flex-1 p-6 bg-background">
            <Outlet />
          </main>
        </div>

        <NotificationToast />
      </div>
    </SidebarProvider>
  );
};

export default AdminLayout;

