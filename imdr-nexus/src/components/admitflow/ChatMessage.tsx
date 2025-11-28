interface ChatMessageProps {
  type: "incoming" | "ai";
  message: string;
}

export function ChatMessage({ type, message }: ChatMessageProps) {
  const isAI = type === "ai";
  
  return (
    <div className={`flex ${isAI ? "justify-start" : "justify-end"} mb-3`}>
      <div
        className={`max-w-[80%] rounded-lg px-4 py-2 ${
          isAI
            ? "bg-primary/20 text-foreground border border-primary/30"
            : "bg-secondary text-foreground"
        }`}
      >
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
}
