import { useState } from "react";
import { WelcomeScreen } from "./WelcomeScreen";
import { ChatMessages } from "./ChatMessages";
import { ChatInput } from "./ChatInput";

interface ChatAreaProps {
  showDemo: boolean;
  onStartDemo: () => void;
}

export const ChatArea = ({ showDemo, onStartDemo }: ChatAreaProps) => {
  const [messages, setMessages] = useState<any[]>([]);

  const handleSendMessage = (message: string) => {
    // For demo, show the predefined response
    setMessages([
      {
        role: "user",
        content: message,
      },
      {
        role: "assistant",
        content: {
          answer: `The 4 Ps of Marketing, also known as the Marketing Mix, are fundamental concepts in marketing management:

**Product**: The goods or services offered to meet customer needs. This includes product design, features, quality, branding, and packaging. Kotler emphasizes that the product must provide value and solve a problem for the target market.

**Price**: The amount customers pay for the product. Pricing strategies must consider production costs, competitor pricing, perceived value, and market positioning. Price directly affects both demand and profitability.

**Place**: Distribution channels and locations where the product is made available to customers. This includes logistics, inventory management, retail locations, and increasingly, digital distribution channels.

**Promotion**: Communication strategies used to inform, persuade, and remind customers about the product. This encompasses advertising, public relations, sales promotions, and digital marketing efforts.

These four elements work together to create a comprehensive marketing strategy. Kotler argues that successful marketing requires careful coordination and optimization of all four Ps to achieve business objectives.`,
          sources: [
            {
              id: "1",
              title: "Marketing Management - Kotler",
              page: 42,
              excerpt: "The marketing mix consists of the set of controllable, tactical marketing tools that the firm blends to produce the response it wants in the target market. These tools are classified into four broad groups: Product, Price, Place, and Promotion...",
            },
            {
              id: "2",
              title: "Marketing Management - Kotler",
              page: 15,
              excerpt: "Marketing management is the art and science of choosing target markets and getting, keeping, and growing customers through creating, delivering, and communicating superior customer value...",
            },
            {
              id: "3",
              title: "Class Notes - Marketing Fundamentals",
              page: 3,
              excerpt: "The 4 Ps framework provides a structured approach to marketing decisions. Each element must be carefully considered and aligned with overall business strategy...",
            },
          ],
        },
      },
    ]);
    onStartDemo();
  };

  return (
    <main className="flex-1 flex flex-col">
      {!showDemo && messages.length === 0 ? (
        <WelcomeScreen onSubmit={handleSendMessage} />
      ) : (
        <>
          <ChatMessages messages={messages} />
          <ChatInput onSend={handleSendMessage} />
        </>
      )}
    </main>
  );
};
