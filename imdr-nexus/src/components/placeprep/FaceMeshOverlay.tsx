import { motion } from "framer-motion";

export const FaceMeshOverlay = () => {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="meshGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--recording))" stopOpacity="0.3" />
          <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      
      {/* Face outline mesh */}
      <motion.ellipse
        cx="50"
        cy="45"
        rx="18"
        ry="24"
        fill="none"
        stroke="url(#meshGradient)"
        strokeWidth="0.3"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      
      {/* Facial feature points */}
      {[
        { cx: 42, cy: 38 }, // Left eye
        { cx: 58, cy: 38 }, // Right eye
        { cx: 50, cy: 48 }, // Nose
        { cx: 50, cy: 55 }, // Mouth
        { cx: 35, cy: 35 }, // Left cheek
        { cx: 65, cy: 35 }, // Right cheek
      ].map((point, i) => (
        <motion.circle
          key={i}
          cx={point.cx}
          cy={point.cy}
          r="0.8"
          fill="url(#meshGradient)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
        />
      ))}
      
      {/* Connecting lines */}
      <motion.path
        d="M42,38 L50,48 M58,38 L50,48 M50,48 L50,55"
        stroke="url(#meshGradient)"
        strokeWidth="0.2"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ delay: 1, duration: 1.5 }}
      />
    </svg>
  );
};
