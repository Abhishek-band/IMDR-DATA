import { Brain, Sparkles } from "lucide-react";
import { ChatInput } from "./ChatInput";

interface WelcomeScreenProps {
  onSubmit: (message: string) => void;
}

export const WelcomeScreen = ({ onSubmit }: WelcomeScreenProps) => {
  const suggestions = [
    "Summarize the key risks from the RBI report...",
    "What are the main findings in the placement report?",
    "Explain the marketing mix framework",
    "Compare the financial stability across quarters",
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8">
      <div className="max-w-3xl w-full space-y-8 mb-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-2xl mb-4">
            <Brain className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground">DocuMind</h1>
          <p className="text-xl text-muted-foreground">
            What are we researching today?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSubmit(suggestion)}
              className="group p-4 bg-card border border-border rounded-lg hover:border-primary/50 hover:bg-secondary/30 transition-all text-left"
            >
              <div className="flex items-start gap-3">
                <Sparkles className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {suggestion}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="w-full max-w-3xl">
        <ChatInput onSend={onSubmit} placeholder="Ask anything about your documents..." />
      </div>
    </div>
  );
};
