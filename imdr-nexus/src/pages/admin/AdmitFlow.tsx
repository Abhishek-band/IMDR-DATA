import { KanbanColumn } from "@/components/admitflow/KanbanColumn";
import { LeadCard } from "@/components/admitflow/LeadCard";
import { ChatMessage } from "@/components/admitflow/ChatMessage";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const AdmitFlow = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">AdmitFlow AI</h2>
        <p className="text-muted-foreground mt-1">Intelligent lead management & auto-response system</p>
      </div>

      <div className="grid grid-cols-5 gap-6 h-[calc(100vh-220px)]">
        {/* Left Panel: Kanban Board (60%) */}
        <div className="col-span-3 overflow-auto">
          <div className="flex gap-4 h-full">
            {/* New Enquiries */}
            <KanbanColumn title="New Enquiries" count={12}>
              <LeadCard
                name="Rohan Das"
                tag="WhatsApp"
                text="Asking about fees"
              />
              <LeadCard
                name="Sneha Patel"
                tag="Email"
                text="Interested in MBA program"
              />
              <LeadCard
                name="Rahul Sharma"
                tag="Website"
                text="Filled enquiry form"
              />
            </KanbanColumn>

            {/* Nurturing */}
            <KanbanColumn title="Nurturing">
              <LeadCard
                name="Priya S"
                tag="Email"
                text="Sent Brochure"
              />
              <LeadCard
                name="Vikram Kumar"
                tag="Phone"
                text="Scheduled callback"
              />
            </KanbanColumn>

            {/* Hot Leads */}
            <KanbanColumn title="Hot Leads" count={5} isHighlighted>
              <LeadCard
                name="Amit Verma"
                tag="WhatsApp"
                text="Confirmed interest"
                score={92}
                status="Ready for Call"
              />
              <LeadCard
                name="Neha Singh"
                tag="Email"
                text="Downloaded brochure 3x"
                score={88}
                status="High Intent"
              />
            </KanbanColumn>
          </div>
        </div>

        {/* Right Panel: Live Conversation Intelligence (40%) */}
        <div className="col-span-2 flex flex-col bg-card border border-border rounded-lg">
          {/* Header */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-lg">Live Conversation Intelligence</h3>
              <Badge className="bg-success text-success-foreground">
                Auto-Pilot: Active
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">Monitoring WhatsApp lead: Rohan Das</p>
          </div>

          {/* Chat Window */}
          <div className="flex-1 p-4 overflow-auto space-y-3">
            <ChatMessage
              type="incoming"
              message="What is the fee structure for PGDM?"
            />
            <ChatMessage
              type="ai"
              message="The fee is ₹12 Lakhs for 2 years. We also offer merit scholarships of up to 40% for eligible candidates. Shall I send the detailed PDF?"
            />
            <ChatMessage
              type="incoming"
              message="Yes please."
            />
            <ChatMessage
              type="ai"
              message="Sent! 📄 Check your inbox. The brochure includes complete fee breakdown, scholarship criteria, and payment plans. Can I help with anything else?"
            />
            <ChatMessage
              type="incoming"
              message="What about placements?"
            />
            <ChatMessage
              type="ai"
              message="Our placement rate is 85% with an average package of ₹8.5 LPA. Top recruiters include TCS, Infosys, and HDFC Bank. Would you like to speak with our placement team?"
            />
          </div>

          {/* Footer Action */}
          <div className="p-4 border-t border-border">
            <Button 
              variant="outline" 
              className="w-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
            >
              Take Over Conversation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdmitFlow;

