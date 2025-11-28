import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface ResumePreviewProps {
  workExperience: string;
}

export const ResumePreview = ({ workExperience }: ResumePreviewProps) => {
  const highlightWeakWords = (text: string) => {
    const weakWords = ["Managed", "Responsible for", "Helped", "Assisted"];
    let result = text;
    
    weakWords.forEach(word => {
      if (text.includes(word)) {
        result = result.replace(
          word,
          `<span class="highlight-weak">${word}</span>`
        );
      }
    });
    
    return result;
  };

  const hasWeakWord = workExperience.includes("Managed");

  return (
    <Card className="p-6 bg-card border-border">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-foreground">Live Preview</h2>
        <p className="text-sm text-muted-foreground">Real-time resume rendering</p>
      </div>

      <div className="bg-preview rounded-lg shadow-2xl p-8 min-h-[600px] relative overflow-hidden">
        {/* A4 Paper Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-lg"></div>
        
        <div className="relative z-10 space-y-6 text-gray-900">
          {/* Header */}
          <div className="border-b-2 border-gray-300 pb-4">
            <h1 className="text-3xl font-bold text-gray-900">Aryan Kumar</h1>
            <p className="text-gray-600">Software Engineer</p>
            <p className="text-sm text-gray-500">aryan@email.com | +91 98765 43210</p>
          </div>

          {/* Work Experience Section */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">
              Work Experience
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-gray-800">Event Coordinator</h3>
                <span className="text-sm text-gray-600">2023-2024</span>
              </div>
              
              <TooltipProvider>
                <div className="text-gray-700 leading-relaxed">
                  {hasWeakWord ? (
                    <>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="bg-destructive/20 border-b-2 border-destructive cursor-help px-1 rounded">
                            Managed
                          </span>
                        </TooltipTrigger>
                        <TooltipContent className="bg-card border-border">
                          <p className="text-sm font-medium text-destructive">Weak Action Verb</p>
                          <p className="text-xs text-muted-foreground">Consider: Led, Orchestrated, Directed</p>
                        </TooltipContent>
                      </Tooltip>
                      <span>{workExperience.replace("Managed", "")}</span>
                    </>
                  ) : (
                    <span>{workExperience}</span>
                  )}
                </div>
              </TooltipProvider>
            </div>
          </div>

          {/* Education Section */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">
              Education
            </h2>
            <div className="space-y-1">
              <h3 className="font-semibold text-gray-800">Bachelor of Technology</h3>
              <p className="text-gray-600">Computer Science Engineering</p>
              <p className="text-sm text-gray-500">XYZ University, 2020-2024</p>
            </div>
          </div>

          {/* Skills Section */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {["Leadership", "Team Management", "Event Planning", "Communication"].map(skill => (
                <span 
                  key={skill}
                  className="px-3 py-1 bg-gray-200 text-gray-800 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
