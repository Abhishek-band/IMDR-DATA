import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { User, Bot } from "lucide-react";
import { SourceCard } from "./SourceCard";

interface ChatMessagesProps {
  messages: any[];
}

export const ChatMessages = ({ messages }: ChatMessagesProps) => {
  return (
    <ScrollArea className="flex-1 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {messages.map((message, index) => (
          <div key={index}>
            {message.role === "user" ? (
              <div className="flex items-start gap-4 justify-end">
                <Card className="bg-secondary border-border p-4 max-w-2xl">
                  <p className="text-foreground">{message.content}</p>
                </Card>
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="h-4 w-4 text-primary" />
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 space-y-4">
                  <Card className="bg-card border-border p-6">
                    <div className="prose prose-invert max-w-none">
                      <div className="text-foreground whitespace-pre-line leading-relaxed">
                        {message.content.answer}
                      </div>
                    </div>
                  </Card>

                  {message.content.sources && message.content.sources.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                        Sources
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {message.content.sources.map((source: any) => (
                          <SourceCard key={source.id} source={source} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
};
