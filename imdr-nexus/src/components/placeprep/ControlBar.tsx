import { motion } from "framer-motion";
import { Mic, MicOff, Video, VideoOff, PhoneOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const ControlBar = () => {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="absolute bottom-0 left-0 right-0 h-20 bg-card/95 backdrop-blur-glass border-t border-border"
    >
      <div className="flex items-center justify-center h-full gap-4 px-8">
        {/* Mic Toggle */}
        <Button
          variant="secondary"
          size="lg"
          className="rounded-full w-14 h-14"
          onClick={() => setIsMicOn(!isMicOn)}
        >
          {isMicOn ? (
            <Mic className="w-5 h-5" />
          ) : (
            <MicOff className="w-5 h-5" />
          )}
        </Button>

        {/* Video Toggle */}
        <Button
          variant="secondary"
          size="lg"
          className="rounded-full w-14 h-14"
          onClick={() => setIsVideoOn(!isVideoOn)}
        >
          {isVideoOn ? (
            <Video className="w-5 h-5" />
          ) : (
            <VideoOff className="w-5 h-5" />
          )}
        </Button>

        {/* End Interview */}
        <Button
          variant="destructive"
          size="lg"
          className="rounded-full w-14 h-14 bg-recording hover:bg-recording/90"
        >
          <PhoneOff className="w-5 h-5" />
        </Button>
      </div>
    </motion.div>
  );
};
