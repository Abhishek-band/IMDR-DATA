import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, Search, Sparkles, BookOpen, Trash2, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { askNexus } from "@/lib/nexusApi";

type LocalDocument = { id: string; name: string; size: number; text: string };
const DocuMind = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [documents, setDocuments] = useState<LocalDocument[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = documents.find((doc) => doc.id === selectedId);
  const filtered = useMemo(() => documents.filter((doc) => doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || doc.text.toLowerCase().includes(searchQuery.toLowerCase())), [documents, searchQuery]);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    for (const file of files) {
      if (!/\.(txt|md|csv)$/i.test(file.name)) {
        setError("For now, DocuMind can read TXT, Markdown and CSV files in your browser. PDF/DOCX extraction needs a document-processing backend.");
        continue;
      }
      const text = await file.text();
      const doc = { id: `${Date.now()}-${file.name}`, name: file.name, size: file.size, text };
      setDocuments((current) => [...current, doc]);
      setSelectedId(doc.id);
      setError("");
    }
    event.target.value = "";
  };

  const askAboutDocs = async (question: string) => {
    if (!question.trim()) return;
    if (!documents.length) { setError("Upload a TXT, MD or CSV file first."); return; }
    setBusy(true); setError(""); setAnswer("");
    const context = documents.map((doc) => `DOCUMENT: ${doc.name}\n${doc.text.slice(0, 12000)}`).join("\n\n");
    try {
      const result = await askNexus(`Answer using the supplied documents only. If the documents do not contain the answer, say so. Cite the document filename where possible.\n\nDOCUMENTS:\n${context}\n\nQUESTION: ${question}`, [], "documind");
      setAnswer(result);
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to reach AI service."); }
    finally { setBusy(false); }
  };

  return (
    <div className="h-full min-h-[calc(100vh-8rem)] flex flex-col bg-background p-2 md:p-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-3"><BookOpen className="h-8 w-8 text-primary" /><div><h1 className="text-3xl font-bold">DocuMind</h1><p className="text-sm text-muted-foreground">Upload and ask questions about your study documents.</p></div></div>
          <input ref={inputRef} type="file" accept=".txt,.md,.csv" multiple className="hidden" onChange={handleUpload} />
          <Button onClick={() => inputRef.current?.click()} className="gap-2"><Upload className="h-4 w-4" />Upload files</Button>
        </div>
        <div className="flex gap-2">
          <div className="flex-1 relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Ask a question about your uploaded documents…" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && askAboutDocs(searchQuery)} className="pl-10" /></div>
          <Button onClick={() => askAboutDocs(searchQuery)} disabled={busy || !searchQuery.trim()} variant="secondary" className="gap-2">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}Ask AI</Button>
        </div>
      </motion.div>
      {error && <div role="alert" className="mb-4 rounded-lg bg-destructive/10 text-destructive text-sm p-3">{error}</div>}
      {answer && <Card className="p-5 mb-4"><h2 className="font-semibold flex items-center gap-2 mb-2"><Sparkles className="w-4 h-4 text-primary" />DocuMind answer</h2><p className="text-sm whitespace-pre-wrap leading-relaxed">{answer}</p></Card>}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-4 min-h-72">
        <Card className="p-4 min-h-64">
          <div className="flex items-center justify-between mb-4"><h2 className="font-semibold">Document Library</h2><Badge variant="secondary">{documents.length} files</Badge></div>
          <ScrollArea className="h-[calc(100%-2rem)]"><div className="space-y-2">{filtered.length === 0 ? <p className="text-sm text-muted-foreground">{documents.length ? "No matching documents." : "No documents yet. Upload a TXT, MD or CSV file to begin."}</p> : filtered.map((doc) => <button key={doc.id} onClick={() => setSelectedId(doc.id)} className={`w-full text-left p-3 rounded-lg border transition-colors ${selectedId === doc.id ? "border-primary bg-primary/5" : "border-border hover:bg-muted/40"}`}><div className="flex items-center gap-2"><FileText className="w-4 h-4 text-primary shrink-0" /><span className="text-sm font-medium truncate">{doc.name}</span></div><p className="text-xs text-muted-foreground mt-1">{(doc.size / 1024).toFixed(1)} KB · Browser session only</p></button>)}</div></ScrollArea>
        </Card>
        <Card className="p-5 min-h-64">
          <div className="flex items-center justify-between gap-2 mb-3"><h2 className="font-semibold">{selected ? selected.name : "Document preview"}</h2>{selected && <Button size="sm" variant="ghost" onClick={() => { setDocuments((current) => current.filter((doc) => doc.id !== selected.id)); setSelectedId(""); }}><Trash2 className="w-4 h-4 mr-1" />Remove</Button>}</div>
          {selected ? <pre className="text-sm whitespace-pre-wrap break-words text-muted-foreground max-h-[26rem] overflow-auto">{selected.text.slice(0, 15000)}{selected.text.length > 15000 ? "\n\n[Preview limited to 15,000 characters]" : ""}</pre> : <p className="text-sm text-muted-foreground">Select a document to preview its content. Files are held in this browser session and are not uploaded to a server unless you ask DocuMind to query them through your configured AI backend.</p>}
        </Card>
      </div>
      <p className="text-xs text-muted-foreground mt-3">Current browser reader supports TXT, MD and CSV. PDF/DOCX parsing, persistent storage and source-page citations require a document-processing backend.</p>
    </div>
  );
};
export default DocuMind;
