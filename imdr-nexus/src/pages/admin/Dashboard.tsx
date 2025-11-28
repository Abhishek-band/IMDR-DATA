import { StatsCard } from "@/components/admin/StatsCard";
import { DepartmentToolCard } from "@/components/admin/DepartmentToolCard";
import { MessageSquare, Calendar, TrendingUp, Award, Bot, FileText, ClipboardCheck, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      {/* Stats Row */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Open Enquiries"
          value={142}
          trend="+12%"
          icon={MessageSquare}
        />
        <StatsCard
          title="Interviews Today"
          value={8}
          icon={Calendar}
        />
        <StatsCard
          title="Content Reach"
          value="4.2k"
          icon={TrendingUp}
        />
        <StatsCard
          title="Placement Rate"
          value="85%"
          icon={Award}
        />
      </div>

      {/* Department Tools Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Department Tools</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          <DepartmentToolCard
            title="AdmitFlow AI"
            description="Auto-response & CRM Bot"
            icon={Bot}
            isLive={true}
            onClick={() => navigate('/admin/admitflow')}
          />
          <DepartmentToolCard
            title="ContentCraft"
            description="Marketing Asset Generator"
            icon={FileText}
            onClick={() => navigate('/admin/contentcraft')}
          />
          <DepartmentToolCard
            title="GradeAssist"
            description="Paper correction & Rubrics"
            icon={ClipboardCheck}
          />
          <DepartmentToolCard
            title="MentorBridge"
            description="Student allocation"
            icon={Users}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

