import { motion, AnimatePresence, useDragControls } from "motion/react";
import { useState, useRef, useEffect } from "react";
import { ScrabbleLetter } from "../components/ScrabbleLetter";
import { EnvelopeRibbon } from "../components/EnvelopeRibbon";
import { PollinationPath } from "../components/PollinationPath";
import { BerryCluster } from "../components/BerryCluster";

interface Cognate {
  word: string;
  language: string;
  meaning: string;
}

interface TreeNode {
  word: string;
  language: string;
  meaning: string;
  year?: string;
  siblings?: TreeNode[];
  cognates?: Cognate[];
  usageExample?: string;
}

interface TreePageProps {
  selectedWord: string;
  onBack: () => void;
}

// Mock etymology data - in production this would come from an API
const etymologyData: { [key: string]: TreeNode[] } = {
  "origin": [
    { word: "origo", language: "Latin", meaning: "beginning, source", year: "1400s" },
    {
      word: "originem",
      language: "Latin",
      meaning: "rise, beginning",
      year: "1500s",
      siblings: [
        { word: "aboriginal", language: "Latin", meaning: "from the beginning", year: "1500s" },
        { word: "originate", language: "Latin", meaning: "to bring into being", year: "1500s" }
      ]
    },
    {
      word: "origin",
      language: "English",
      meaning: "point of derivation",
      year: "1600s",
      cognates: [
        { word: "origine", language: "French", meaning: "source" },
        { word: "origen", language: "Spanish", meaning: "beginning" },
        { word: "origine", language: "Italian", meaning: "origin" },
        { word: "Ursprung", language: "German", meaning: "origin" },
      ],
      usageExample: "The origin of the universe remains one of humanity's greatest mysteries."
    },
  ],
  "word": [
    { word: "wer-", language: "PIE", meaning: "to speak", year: "~3000 BCE" },
    {
      word: "verbum",
      language: "Latin",
      meaning: "word",
      year: "~100 BCE",
      siblings: [
        { word: "verb", language: "Latin", meaning: "action word", year: "~100 BCE" },
        { word: "verbal", language: "Latin", meaning: "relating to words", year: "~100 BCE" }
      ]
    },
    { word: "word", language: "Old English", meaning: "speech, talk", year: "~900 CE" },
  ],
  "etymology": [
    { word: "etymon", language: "Greek", meaning: "true sense", year: "~400 BCE" },
    {
      word: "etymologia",
      language: "Latin",
      meaning: "study of words",
      year: "~1500s",
      siblings: [
        { word: "etymon", language: "Greek", meaning: "true meaning", year: "~1500s" },
        { word: "etymological", language: "Latin", meaning: "relating to word origins", year: "~1500s" }
      ]
    },
    { word: "etymology", language: "English", meaning: "origin of words", year: "~1600s" },
  ],
};

export function TreePage({ selectedWord, onBack }: TreePageProps) {
  const [expandedNodeIndex, setExpandedNodeIndex] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const nodeRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  const etymologyPath = etymologyData[selectedWord] || [
    { word: selectedWord, language: "Modern", meaning: "current form", year: "present" },
  ];

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (expandedNodeIndex !== null) {
        const nodeElement = nodeRefs.current[expandedNodeIndex];
        if (nodeElement && !nodeElement.contains(event.target as Node)) {
          setExpandedNodeIndex(null);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [expandedNodeIndex]);

  return (
    <motion.div
      className="size-full flex flex-col items-center py-12 px-8 overflow-auto"
      style={{ backgroundColor: '#9AB973', userSelect: 'none' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.header
        className="flex items-center gap-8 mb-16"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <button
          onClick={onBack}
          className="px-4 py-2 rounded"
          style={{
            backgroundColor: 'transparent',
            border: '1px solid #F5F5DC',
            color: '#F5F5DC',
            fontFamily: "'Caveat', cursive",
            fontSize: '18px',
            cursor: 'pointer',
          }}
        >
          ← back
        </button>
        <div className="flex">
          {"ETYMON".split("").map((letter, index) => (
            <div key={index} style={{ marginLeft: index === 0 ? 0 : '-4px' }}>
              <ScrabbleLetter letter={letter} index={index} />
            </div>
          ))}
        </div>
      </motion.header>

      {/* Tree Visualization */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-4xl w-full">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p style={{ color: '#F5F5DC', fontSize: '20px', fontFamily: "'Caveat', cursive" }}>
            Etymology Tree
          </p>
        </motion.div>

        {/* Root and branches */}
        <div className="relative flex flex-col items-center w-full">
          {etymologyPath.map((node, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.3 }}
            >
              {/* Connecting line/branch */}
              {index > 0 && (
                <motion.svg
                  width="4"
                  height="60"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.3 }}
                  style={{ originY: 0 }}
                >
                  <line
                    x1="2"
                    y1="0"
                    x2="2"
                    y2="60"
                    stroke="#F5F5DC"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                  />
                </motion.svg>
              )}

              {/* Node container with siblings */}
              <div
                className="flex items-center gap-4 mb-2"
                ref={(el) => {
                  nodeRefs.current[index] = el;
                }}
              >
                {/* Left sibling */}
                <AnimatePresence>
                  {expandedNodeIndex === index && node.siblings && node.siblings[0] && (
                    <motion.div
                      key={`left-sibling-${index}`}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      transition={{ duration: 0.4 }}
                      className="px-6 py-4 rounded-lg"
                      style={{
                        backgroundColor: '#E5A96E',
                        border: '2px solid #F5F5DC',
                        minWidth: '200px',
                        zIndex: 5,
                        position: 'relative',
                      }}
                    >
                      <div className="text-center">
                        <h3
                          style={{
                            color: '#F5F5DC',
                            fontSize: '22px',
                            fontFamily: "'Caveat', cursive",
                            fontWeight: 600,
                            marginBottom: '6px',
                          }}
                        >
                          {node.siblings[0].word}
                        </h3>
                        <p
                          style={{
                            color: '#F5F5DC',
                            fontSize: '14px',
                            fontFamily: "'EB Garamond', serif",
                            fontStyle: 'italic',
                          }}
                        >
                          "{node.siblings[0].meaning}"
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Main Node */}
                <div
                  className="relative px-8 py-6 rounded-lg"
                  style={{
                    backgroundColor: index === 0 ? '#AF6E4D' : index === etymologyPath.length - 1 ? '#6B8B4E' : '#D99058',
                    border: '2px solid #F5F5DC',
                    minWidth: '300px',
                    cursor: 'default',
                    zIndex: 10,
                    position: 'relative',
                  }}
                >
                  {/* Draggable branch indicators */}
                  {index !== 0 && index !== etymologyPath.length - 1 && node.siblings && expandedNodeIndex !== index && (
                    <>
                      {/* Left branch - drag to reveal */}
                      <motion.svg
                        className="absolute left-0 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing"
                        width="30"
                        height="40"
                        viewBox="0 0 30 40"
                        style={{ marginLeft: '-28px' }}
                        drag="x"
                        dragConstraints={{ left: -100, right: 0 }}
                        dragElastic={0.2}
                        onDrag={(event, info) => {
                          if (info.offset.x < -40) {
                            setExpandedNodeIndex(index);
                          }
                        }}
                        onDragEnd={() => setDragOffset(0)}
                        whileHover={{ scale: 1.1 }}
                        animate={{ x: [0, -3, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <path
                          d="M 28 20 Q 18 18, 10 15 Q 12 20, 10 25"
                          fill="none"
                          stroke="#F5F5DC"
                          strokeWidth="1.5"
                          opacity="0.6"
                        />
                        <circle cx="8" cy="14" r="2.5" fill="none" stroke="#F5F5DC" strokeWidth="1" opacity="0.6" />
                      </motion.svg>

                      {/* Right branch - drag to reveal */}
                      <motion.svg
                        className="absolute right-0 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing"
                        width="30"
                        height="40"
                        viewBox="0 0 30 40"
                        style={{ marginRight: '-28px' }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 100 }}
                        dragElastic={0.2}
                        onDrag={(event, info) => {
                          if (info.offset.x > 40) {
                            setExpandedNodeIndex(index);
                          }
                        }}
                        onDragEnd={() => setDragOffset(0)}
                        whileHover={{ scale: 1.1 }}
                        animate={{ x: [0, 3, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      >
                        <path
                          d="M 2 20 Q 12 18, 20 15 Q 18 20, 20 25"
                          fill="none"
                          stroke="#F5F5DC"
                          strokeWidth="1.5"
                          opacity="0.6"
                        />
                        <circle cx="22" cy="14" r="2.5" fill="none" stroke="#F5F5DC" strokeWidth="1" opacity="0.6" />
                      </motion.svg>
                    </>
                  )}

                {/* Envelope ribbon for root word */}
                {index === 0 && (
                  <EnvelopeRibbon
                    funFact="Did you know? The study of word origins dates back to ancient Greece, where philosophers believed understanding a word's true meaning required knowing its etymon."
                  />
                )}

                {/* Final node decorations */}
                {index === etymologyPath.length - 1 && (
                  <>
                    {/* Berry cluster for usage example */}
                    {node.usageExample && <BerryCluster usageExample={node.usageExample} />}

                    {/* Pollination paths for cognates */}
                    {node.cognates && <PollinationPath cognates={node.cognates} />}
                  </>
                )}

                <div className="text-center">
                  <h2
                    style={{
                      color: '#F5F5DC',
                      fontSize: '28px',
                      fontFamily: "'Caveat', cursive",
                      fontWeight: 600,
                      marginBottom: '8px',
                    }}
                  >
                    {node.word}
                  </h2>
                  <p
                    style={{
                      color: '#F5F5DC',
                      fontSize: '15px',
                      fontFamily: "'EB Garamond', serif",
                      opacity: 0.8,
                      marginBottom: '4px',
                    }}
                  >
                    {node.language} • {node.year}
                  </p>
                  <p
                    style={{
                      color: '#F5F5DC',
                      fontSize: '16px',
                      fontFamily: "'EB Garamond', serif",
                      fontStyle: 'italic',
                    }}
                  >
                    "{node.meaning}"
                  </p>
                </div>
              </div>

              {/* Right sibling */}
              <AnimatePresence>
                {expandedNodeIndex === index && node.siblings && node.siblings[1] && (
                  <motion.div
                    key={`right-sibling-${index}`}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                    className="px-6 py-4 rounded-lg"
                    style={{
                      backgroundColor: '#E5A96E',
                      border: '2px solid #F5F5DC',
                      minWidth: '200px',
                      zIndex: 5,
                      position: 'relative',
                    }}
                  >
                    <div className="text-center">
                      <h3
                        style={{
                          color: '#F5F5DC',
                          fontSize: '22px',
                          fontFamily: "'Caveat', cursive",
                          fontWeight: 600,
                          marginBottom: '6px',
                        }}
                      >
                        {node.siblings[1].word}
                      </h3>
                      <p
                        style={{
                          color: '#F5F5DC',
                          fontSize: '14px',
                          fontFamily: "'EB Garamond', serif",
                          fontStyle: 'italic',
                        }}
                      >
                        "{node.siblings[1].meaning}"
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
