import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, Search, Sparkles, BookOpen, Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";

const DocuMind = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const documents = [
    { id: 1, name: "Marketing_Management_Kotler.pdf", pages: 856, size: "12.4 MB", uploadedAt: "2024-01-15" },
    { id: 2, name: "IMDR_Placement_Report_2024.pdf", pages: 45, size: "3.2 MB", uploadedAt: "2024-02-20" },
    { id: 3, name: "RBI_Financial_Stability_Report.pdf", pages: 178, size: "8.7 MB", uploadedAt: "2024-03-10" },
    { id: 4, name: "Strategic_Management_Porter.pdf", pages: 624, size: "9.8 MB", uploadedAt: "2024-03-15" },
  ];

  const handleUpload = () => {
    toast.success("Upload feature coming soon!");
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      toast.info(`Searching for: ${searchQuery}`);
    }
  };

  return (
    <div className="h-full flex flex-col bg-background p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold text-foreground">DocuMind</h1>
              <p className="text-sm text-muted-foreground">AI-Powered Document Research Assistant</p>
            </div>
          </div>
          <Button onClick={handleUpload} className="gap-2">
            <Upload className="h-4 w-4" />
            Upload Document
          </Button>
        </div>

        {/* Search Bar */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Ask a question about your documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="pl-10"
            />
          </div>
          <Button onClick={handleSearch} variant="secondary" className="gap-2">
            <Sparkles className="h-4 w-4" />
            Ask AI
          </Button>
        </div>
      </motion.div>

      {/* Document Library */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex-1"
      >
        <Card className="h-full p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground">Document Library</h2>
            <Badge variant="secondary">{documents.length} documents</Badge>
          </div>

          <ScrollArea className="h-[calc(100%-3rem)]">
            <div className="space-y-3">
              {documents.map((doc, index) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Card className="p-4 hover:bg-accent/50 transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <FileText className="h-5 w-5 text-primary mt-1" />
                        <div className="flex-1">
                          <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {doc.name}
                          </h3>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span>{doc.pages} pages</span>
                            <span>•</span>
                            <span>{doc.size}</span>
                            <span>•</span>
                            <span>Uploaded {doc.uploadedAt}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 grid grid-cols-3 gap-4"
      >
        <Card className="p-4 hover:bg-accent/50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-primary" />
            <div>
              <h3 className="font-medium text-foreground">Summarize</h3>
              <p className="text-xs text-muted-foreground">Get key insights</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 hover:bg-accent/50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <Search className="h-5 w-5 text-primary" />
            <div>
              <h3 className="font-medium text-foreground">Find References</h3>
              <p className="text-xs text-muted-foreground">Locate citations</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 hover:bg-accent/50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <FileText className="h-5 w-5 text-primary" />
            <div>
              <h3 className="font-medium text-foreground">Compare Docs</h3>
              <p className="text-xs text-muted-foreground">Analyze differences</p>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default DocuMind;

