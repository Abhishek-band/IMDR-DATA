import HeroWidget from "@/components/dashboard/HeroWidget";
import ActiveToolWidget from "@/components/dashboard/ActiveToolWidget";
import QuickActionsWidget from "@/components/dashboard/QuickActionsWidget";
import MarketWatchWidget from "@/components/dashboard/MarketWatchWidget";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Top Row - Hero & Active Tool */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="min-h-[320px]">
          <HeroWidget />
        </div>
        <div className="min-h-[320px]">
          <ActiveToolWidget />
        </div>
      </div>

      {/* Quick Actions */}
      <QuickActionsWidget />

      {/* Market Watch */}
      <MarketWatchWidget />
    </div>
  );
};

export default Dashboard;

