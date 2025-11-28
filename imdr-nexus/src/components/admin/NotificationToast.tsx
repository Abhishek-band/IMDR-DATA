import { Card } from "@/components/ui/card";
import { MessageCircle } from "lucide-react";

export function NotificationToast() {
  return (
    <Card className="fixed top-24 right-6 w-80 p-4 bg-secondary border-primary/50 shadow-2xl animate-in slide-in-from-top-5 z-50">
      <div className="flex items-start gap-3">
        <div className="rounded-full bg-[#25D366] p-2 shrink-0">
          <MessageCircle className="h-5 w-5 text-white" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold">AdmitFlow Update</p>
          <p className="text-xs text-muted-foreground">
            Just qualified <span className="font-bold text-primary">3 'Hot Leads'</span> from WhatsApp
          </p>
        </div>
      </div>
    </Card>
  );
}
