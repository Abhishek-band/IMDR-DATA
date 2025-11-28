import { FileText, Upload, FolderOpen } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";

interface DocumentSidebarProps {
  selectedDocument: string | null;
  onSelectDocument: (doc: string) => void;
}

const documents = [
  { id: "1", name: "Marketing_Management_Kotler.pdf", pages: 856, size: "12.4 MB" },
  { id: "2", name: "IMDR_Placement_Report_2024.pdf", pages: 45, size: "3.2 MB" },
  { id: "3", name: "RBI_Financial_Stability_Report.pdf", pages: 178, size: "8.7 MB" },
];

export const DocumentSidebar = ({ selectedDocument, onSelectDocument }: DocumentSidebarProps) => {
  const handleUpload = () => {
    toast.success("Upload feature coming soon!");
  };

  return (
    <aside className="w-80 border-r border-border bg-card flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 mb-4">
          <FolderOpen className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Library</h2>
        </div>
        <Button onClick={handleUpload} className="w-full gap-2">
          <Upload className="h-4 w-4" />
          Upload Document
        </Button>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-2">
          {documents.map((doc) => (
            <Card
              key={doc.id}
              className={`p-4 cursor-pointer transition-all hover:bg-secondary/50 ${
                selectedDocument === doc.id ? "bg-secondary border-primary" : "bg-card"
              }`}
              onClick={() => onSelectDocument(doc.id)}
            >
              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-foreground truncate mb-1">
                    {doc.name}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{doc.pages} pages</span>
                    <span>•</span>
                    <span>{doc.size}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {documents.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
            <p className="text-sm text-muted-foreground">No documents yet</p>
            <p className="text-xs text-muted-foreground mt-1">Upload to get started</p>
          </div>
        )}
      </ScrollArea>

      <div className="p-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          {documents.length} document{documents.length !== 1 ? 's' : ''} in library
        </p>
      </div>
    </aside>
  );
};
