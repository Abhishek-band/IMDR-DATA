import { motion } from "framer-motion";
import { StepTracker } from "./StepTracker";
import { FrameworkSelector } from "./FrameworkSelector";
import { EditorArea } from "./EditorArea";
import { AICoPilot } from "./AICoPilot";

export const SolutionWorkspace = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="h-full flex flex-col bg-background"
    >
      <StepTracker />
      <FrameworkSelector />
      <EditorArea />
      <AICoPilot />
    </motion.div>
  );
};
