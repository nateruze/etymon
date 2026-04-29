import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LandingPage } from "./pages/LandingPage";
import { TreePage } from "./pages/TreePage";

export default function App() {
  const [selectedWord, setSelectedWord] = useState<string | null>(null);

  return (
    <div className="size-full" style={{ backgroundColor: '#9AB973' }}>
      <AnimatePresence mode="wait">
        {selectedWord === null ? (
          <motion.div
            key="landing"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="size-full"
          >
            <LandingPage onWordSelect={setSelectedWord} />
          </motion.div>
        ) : (
          <motion.div
            key="tree"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="size-full"
          >
            <TreePage selectedWord={selectedWord} onBack={() => setSelectedWord(null)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}