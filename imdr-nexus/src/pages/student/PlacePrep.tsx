import { VideoFrame } from "@/components/placeprep/VideoFrame";
import { AIInterviewer } from "@/components/placeprep/AIInterviewer";
import { AnalyticsSidebar } from "@/components/placeprep/AnalyticsSidebar";
import { ControlBar } from "@/components/placeprep/ControlBar";

const PlacePrep = () => {
  return (
    <div className="relative h-full flex bg-background">
      {/* Main Interview Area */}
      <div className="flex-1 relative p-8">
        <VideoFrame />
        <AIInterviewer />
        <ControlBar />
      </div>

      {/* Analytics Sidebar */}
      <AnalyticsSidebar />
    </div>
  );
};

export default PlacePrep;

