import { motion } from "framer-motion";
import { FaceMeshOverlay } from "./FaceMeshOverlay";
import { RecordingStatus } from "./RecordingStatus";
import studentImage from "@/assets/student-interview.jpg";

export const VideoFrame = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative w-full h-full rounded-lg overflow-hidden bg-card border border-border shadow-2xl"
    >
      <RecordingStatus time="04:23" />
      
      {/* Video content */}
      <div className="relative w-full h-full">
        <img
          src={studentImage}
          alt="Student in interview"
          className="w-full h-full object-cover"
        />
        
        {/* Face mesh overlay */}
        <div className="absolute inset-0">
          <FaceMeshOverlay />
        </div>
        
        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
      </div>
    </motion.div>
  );
};
