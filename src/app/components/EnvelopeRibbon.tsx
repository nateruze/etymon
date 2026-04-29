import { motion } from "motion/react";
import { useState, useMemo } from "react";

interface EnvelopeRibbonProps {
  funFact: string;
  tabLabel?: string;
}

export function EnvelopeRibbon({ funFact, tabLabel }: EnvelopeRibbonProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const randomLabel = useMemo(() => {
    const labels = ["tell me a story", "write me a poem", "a fun fact"];
    return labels[Math.floor(Math.random() * labels.length)];
  }, []);

  const displayLabel = tabLabel || randomLabel;

  return (
    <motion.div
      className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center flex-row-reverse"
      style={{ zIndex: 10, marginLeft: '-50px' }}
      animate={{
        x: isExpanded ? -300 : 0,
      }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Expanded ribbon content */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{
          width: isExpanded ? "300px" : "0px",
          opacity: isExpanded ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="overflow-hidden relative"
        style={{
          backgroundColor: 'transparent',
          height: '120px',
          transformOrigin: 'right',
        }}
      >
        {/* Squiggly border overlay */}
        <svg
          className="absolute inset-0 pointer-events-none"
          width="300"
          height="120"
          viewBox="0 0 300 120"
          style={{ overflow: 'visible' }}
        >
          {/* Top border */}
          <path
            d="M 0 1 Q 50 2, 100 1 Q 150 0, 200 1 Q 250 2, 300 1"
            fill="none"
            stroke="#F5F5DC"
            strokeWidth="1"
            strokeLinecap="round"
          />
          {/* Bottom border */}
          <path
            d="M 0 119 Q 50 118, 100 119 Q 150 120, 200 119 Q 250 118, 300 119"
            fill="none"
            stroke="#F5F5DC"
            strokeWidth="1"
            strokeLinecap="round"
          />
          {/* Left border */}
          <path
            d="M 1 0 Q 2 30, 1 60 Q 0 90, 1 120"
            fill="none"
            stroke="#F5F5DC"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
        <div className="px-4 py-3 h-full flex items-center justify-start">
          <p
            style={{
              color: '#F5F5DC',
              fontSize: '14px',
              fontFamily: "'EB Garamond', serif",
              lineHeight: '1.5',
              textAlign: 'left',
              fontStyle: 'italic',
            }}
          >
            {funFact}
          </p>
        </div>
      </motion.div>

      {/* Envelope tab/mouth */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className="relative cursor-pointer"
        style={{
          backgroundColor: 'transparent',
          border: 'none',
          padding: 0,
          zIndex: 1,
        }}
        animate={{
          x: isExpanded ? 0 : [0, -8, 0],
        }}
        transition={{
          x: {
            duration: isExpanded ? 0 : 2,
            repeat: isExpanded ? 0 : Infinity,
            repeatDelay: 1,
            ease: "easeInOut",
          },
        }}
        whileHover={{ scale: 1.05 }}
      >
        <svg width="60" height="80" viewBox="0 0 60 80">
          {/* Envelope flap triangle - flipped with squiggly outline (larger) */}
          <path
            d="M 50 10 Q 50.5 20, 50 30 Q 49.5 40, 50 50 Q 50.5 60, 50 70 L 25 55 Q 15 50, 8 45 Q 4 42.5, 0 40 L 8 35 Q 15 30, 25 25 Z"
            fill="transparent"
            stroke="#F5F5DC"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Center fold line */}
          <path
            d="M 50 40 Q 35 39.5, 20 40 Q 10 40.5, 0 40"
            fill="none"
            stroke="#F5F5DC"
            strokeWidth="0.6"
            opacity="0.5"
          />
          {/* Decorative lines */}
          <path
            d="M 42 25 Q 28 30, 15 35"
            fill="none"
            stroke="#F5F5DC"
            strokeWidth="0.5"
            opacity="0.4"
          />
          <path
            d="M 42 55 Q 28 50, 15 45"
            fill="none"
            stroke="#F5F5DC"
            strokeWidth="0.5"
            opacity="0.4"
          />
        </svg>
      </motion.button>
    </motion.div>
  );
}
