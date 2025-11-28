import { motion } from "framer-motion";

export const VoiceWaveform = () => {
  const bars = Array.from({ length: 20 }, (_, i) => i);
  
  return (
    <div className="flex items-center justify-center gap-1 h-16 px-4">
      {bars.map((i) => (
        <motion.div
          key={i}
          className="w-1 bg-accent rounded-full"
          animate={{
            height: ["20%", "80%", "40%", "60%", "20%"],
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            delay: i * 0.05,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
