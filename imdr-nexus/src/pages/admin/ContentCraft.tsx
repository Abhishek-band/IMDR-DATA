import { CampaignSettings } from "@/components/contentcraft/CampaignSettings";
import { InstagramCard } from "@/components/contentcraft/InstagramCard";
import { EmailCard } from "@/components/contentcraft/EmailCard";

const ContentCraft = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">ContentCraft</h2>
        <p className="text-muted-foreground mt-1">AI-powered marketing asset generator</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Left Panel: Campaign Settings */}
        <div className="bg-card border border-border rounded-lg p-6">
          <CampaignSettings />
        </div>

        {/* Right Panel: Live Preview */}
        <div className="space-y-4">
          <div className="mb-4">
            <h3 className="text-xl font-bold mb-1">Live Preview</h3>
            <p className="text-sm text-muted-foreground">Generated assets ready to deploy</p>
          </div>

          <InstagramCard />
          <EmailCard />
        </div>
      </div>
    </div>
  );
};

export default ContentCraft;

