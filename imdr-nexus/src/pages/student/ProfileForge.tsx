import { useState } from "react";
import { DocumentSidebar } from "@/components/profileforge/DocumentSidebar";
import { ChatArea } from "@/components/profileforge/ChatArea";

const ProfileForge = () => {
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
  const [showDemo, setShowDemo] = useState(false);

  return (
    <div className="flex h-full bg-background text-foreground">
      <DocumentSidebar 
        selectedDocument={selectedDocument}
        onSelectDocument={setSelectedDocument}
      />
      <ChatArea 
        showDemo={showDemo}
        onStartDemo={() => setShowDemo(true)}
      />
    </div>
  );
};

export default ProfileForge;

