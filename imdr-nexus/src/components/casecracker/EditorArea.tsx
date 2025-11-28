import { motion } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export const EditorArea = () => {
  const [content, setContent] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="flex-1 px-8 py-6 overflow-y-auto"
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground mb-2">Your Solution</h3>
        <p className="text-sm text-muted-foreground">
          Structure your analysis using the framework you selected. Be clear and concise.
        </p>
      </div>
      
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start typing your analysis here...

Example structure:
1. Executive Summary
2. Market Analysis
3. Competitive Landscape
4. Financial Projections
5. Recommendations

Use bullet points, headings, and clear sections to organize your thoughts."
        className="min-h-[400px] text-base leading-relaxed resize-none focus-visible:ring-primary"
      />
      
      <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
        <span>{content.length} characters</span>
        <span className="text-xs">Last saved: Just now</span>
      </div>
    </motion.div>
  );
};
