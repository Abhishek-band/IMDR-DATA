import { useState } from "react";
import { X, Send, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const FloatingChatBot = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [message, setMessage] = useState("");

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="w-96 glass-effect rounded-2xl shadow-2xl animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border/30">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">StudySync Copilot</h4>
                <span className="text-xs text-muted-foreground">Always here to help</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="p-4 h-80 overflow-y-auto space-y-4">
            {/* User Message */}
            <div className="flex justify-end">
              <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-2 max-w-[80%]">
                <p className="text-sm">Explain Porter's 5 forces for Zomato.</p>
              </div>
            </div>

            {/* AI Response */}
            <div className="flex justify-start">
              <div className="bg-muted/50 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
                <p className="text-sm leading-relaxed">
                  Sure! Here's Porter's 5 Forces analysis for Zomato:
                </p>
                <div className="mt-2 space-y-2 text-sm">
                  <p><strong className="text-primary">1. Threat of New Entrants:</strong> Low (High capital requirements)</p>
                  <p><strong className="text-primary">2. Supplier Power:</strong> High (Restaurants have alternatives)</p>
                  <p><strong className="text-primary">3. Buyer Power:</strong> High (Low switching costs for users)</p>
                  <p><strong className="text-primary">4. Threat of Substitutes:</strong> Moderate (Direct dining, groceries)</p>
                  <p><strong className="text-primary">5. Competitive Rivalry:</strong> Very High (Swiggy, Uber Eats)</p>
                </div>
                <button className="text-xs text-primary mt-2 hover:underline">
                  Read More →
                </button>
              </div>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border/30">
            <div className="flex gap-2">
              <Input
                placeholder="Ask anything..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="bg-muted/30 border-border/50"
              />
              <Button size="icon" className="bg-primary hover:bg-primary/90">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <Button
          onClick={() => setIsOpen(true)}
          size="icon"
          className="w-14 h-14 rounded-full bg-primary hover:bg-primary/90 shadow-lg glow-effect"
        >
          <MessageSquare className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
};

export default FloatingChatBot;
