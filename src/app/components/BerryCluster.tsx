import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

interface BerryClusterProps {
  usageExample: string;
}

export function BerryCluster({ usageExample }: BerryClusterProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className="absolute top-0 right-0 flex items-center"
      style={{ marginTop: '-15px', marginRight: '-15px', zIndex: 10 }}
      animate={{
        x: isExpanded ? 300 : 0,
      }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Berry cluster */}
      <motion.button
        onClick={(e) => {
          e.stopPropagation();
          setIsExpanded(!isExpanded);
        }}
        className="cursor-pointer relative"
        style={{
          backgroundColor: 'transparent',
          border: 'none',
          padding: 0,
          zIndex: 1,
        }}
        whileHover={{ scale: 1.05 }}
        animate={!isExpanded ? { rotate: [0, -3, 0] } : {}}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60">
          {/* Berry leaves - swirling out */}
          <path
            d="M 25 18 Q 15 15, 8 20 Q 5 28, 12 32 Q 20 30, 25 25"
            fill="none"
            stroke="#F5F5DC"
            strokeWidth="1.2"
          />
          <path d="M 25 25 Q 18 26, 13 28" fill="none" stroke="#F5F5DC" strokeWidth="0.6" opacity="0.5" />
          <path d="M 23 22 Q 16 22, 11 24" fill="none" stroke="#F5F5DC" strokeWidth="0.6" opacity="0.5" />

          <path
            d="M 32 15 Q 42 12, 48 18 Q 52 26, 45 30 Q 37 28, 32 23"
            fill="none"
            stroke="#F5F5DC"
            strokeWidth="1.2"
          />
          <path d="M 32 23 Q 39 24, 44 26" fill="none" stroke="#F5F5DC" strokeWidth="0.6" opacity="0.5" />
          <path d="M 34 20 Q 41 20, 46 22" fill="none" stroke="#F5F5DC" strokeWidth="0.6" opacity="0.5" />

          {/* Berries - larger with details */}
          <circle cx="28" cy="35" r="5.5" fill="none" stroke="#F5F5DC" strokeWidth="1.2" />
          <circle cx="28" cy="33" r="1.5" fill="none" stroke="#F5F5DC" strokeWidth="0.7" opacity="0.4" />
          <circle cx="26" cy="36" r="1" fill="none" stroke="#F5F5DC" strokeWidth="0.6" opacity="0.3" />

          <circle cx="37" cy="37" r="5" fill="none" stroke="#F5F5DC" strokeWidth="1.2" />
          <circle cx="37" cy="35.5" r="1.5" fill="none" stroke="#F5F5DC" strokeWidth="0.7" opacity="0.4" />
          <circle cx="35.5" cy="38" r="1" fill="none" stroke="#F5F5DC" strokeWidth="0.6" opacity="0.3" />

          <circle cx="20" cy="37" r="5" fill="none" stroke="#F5F5DC" strokeWidth="1.2" />
          <circle cx="20" cy="35.5" r="1.5" fill="none" stroke="#F5F5DC" strokeWidth="0.7" opacity="0.4" />
          <circle cx="21.5" cy="38" r="1" fill="none" stroke="#F5F5DC" strokeWidth="0.6" opacity="0.3" />

          {/* Tiny stems */}
          <line x1="28" y1="29.5" x2="28" y2="25" stroke="#F5F5DC" strokeWidth="0.9" />
          <line x1="37" y1="32" x2="33" y2="27" stroke="#F5F5DC" strokeWidth="0.9" />
          <line x1="20" y1="32" x2="24" y2="27" stroke="#F5F5DC" strokeWidth="0.9" />
        </svg>
      </motion.button>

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
          transformOrigin: 'left',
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
          {/* Right border */}
          <path
            d="M 299 0 Q 298 30, 299 60 Q 300 90, 299 120"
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
            {usageExample}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
