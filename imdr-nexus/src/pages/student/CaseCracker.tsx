import { CaseHeader } from "@/components/casecracker/CaseHeader";
import { CaseDossier } from "@/components/casecracker/CaseDossier";
import { SolutionWorkspace } from "@/components/casecracker/SolutionWorkspace";

const CaseCracker = () => {
  return (
    <div className="h-full flex flex-col bg-background">
      <CaseHeader />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Case Dossier */}
        <div className="w-[45%]">
          <CaseDossier />
        </div>

        {/* Right Panel - Solution Workspace */}
        <div className="flex-1">
          <SolutionWorkspace />
        </div>
      </div>
    </div>
  );
};

export default CaseCracker;

