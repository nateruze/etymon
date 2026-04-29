import { motion } from "motion/react";
import { useState } from "react";

interface FloatingSeedProps {
  word: string;
  x: number;
  y: number;
  delay: number;
  onHover: (isHovered: boolean) => void;
  isDimmed: boolean;
  onSelect: (word: string) => void;
}

export function FloatingSeed({ word, x, y, delay, onHover, isDimmed, onSelect }: FloatingSeedProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleHover = (hovered: boolean) => {
    setIsHovered(hovered);
    onHover(hovered);
  };

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: isDimmed ? 0.3 : 1,
        scale: isDimmed ? 0.8 : 1,
        y: isHovered ? 0 : [0, -10, 0],
      }}
      transition={{
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 },
        y: isHovered ? { duration: 0 } : {
          duration: 3 + delay,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay,
        },
      }}
      onMouseEnter={() => handleHover(true)}
      onMouseLeave={() => handleHover(false)}
      onClick={() => {
        if (isHovered) {
          onSelect(word);
        }
      }}
    >
      {isHovered ? (
        <motion.div
          key="seedling"
          className="flex flex-col items-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1.15, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <svg width="90" height="110" viewBox="0 0 90 110">
            {/* Left leaf - pointed oval */}
            <path
              d="M 45 18 Q 30 15, 25 25 Q 28 35, 45 30 Z"
              fill="none"
              stroke="#F5F5DC"
              strokeWidth="1.4"
            />
            <path d="M 45 30 L 32 27" fill="none" stroke="#F5F5DC" strokeWidth="0.7" opacity="0.4" />

            {/* Right leaf - pointed oval */}
            <path
              d="M 45 18 Q 60 15, 65 25 Q 62 35, 45 30 Z"
              fill="none"
              stroke="#F5F5DC"
              strokeWidth="1.4"
            />
            <path d="M 45 30 L 58 27" fill="none" stroke="#F5F5DC" strokeWidth="0.7" opacity="0.4" />

            {/* Curved stem */}
            <path
              d="M 45 30 Q 42 40, 45 50"
              fill="none"
              stroke="#F5F5DC"
              strokeWidth="1.5"
            />

            {/* Left seed shell half */}
            <path
              d="M 35 50 Q 28 52, 25 60 Q 28 70, 35 72 Q 40 72, 45 70"
              fill="none"
              stroke="#F5F5DC"
              strokeWidth="1.5"
            />
            <path d="M 32 58 Q 30 62, 32 66" fill="none" stroke="#F5F5DC" strokeWidth="0.8" opacity="0.4" />

            {/* Right seed shell half */}
            <path
              d="M 55 50 Q 62 52, 65 60 Q 62 70, 55 72 Q 50 72, 45 70"
              fill="none"
              stroke="#F5F5DC"
              strokeWidth="1.5"
            />
            <path d="M 58 58 Q 60 62, 58 66" fill="none" stroke="#F5F5DC" strokeWidth="0.8" opacity="0.4" />

            {/* Roots */}
            <path d="M 35 72 Q 30 78, 25 85 Q 22 88, 18 90" fill="none" stroke="#F5F5DC" strokeWidth="1.1" />
            <path d="M 40 72 Q 38 80, 35 88" fill="none" stroke="#F5F5DC" strokeWidth="1.1" />
            <path d="M 45 72 Q 45 82, 45 92" fill="none" stroke="#F5F5DC" strokeWidth="1.1" />
            <path d="M 50 72 Q 52 80, 55 88" fill="none" stroke="#F5F5DC" strokeWidth="1.1" />
            <path d="M 55 72 Q 60 78, 65 85 Q 68 88, 72 90" fill="none" stroke="#F5F5DC" strokeWidth="1.1" />
          </svg>
          <motion.span
            className="px-4 py-1.5 rounded"
            style={{
              backgroundColor: '#9AB973',
              color: '#F5F5DC',
              fontSize: '22px',
              fontFamily: "'Caveat', cursive",
              fontWeight: 500,
              marginTop: '4px',
            }}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.1 }}
          >
            {word}
          </motion.span>
        </motion.div>
      ) : (
        <motion.svg
          key="seed"
          width="60"
          height="80"
          viewBox="0 0 60 80"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <path
            d="M 30 5 Q 45 10, 50 30 Q 52 45, 48 55 Q 42 68, 30 72 Q 18 68, 12 55 Q 8 45, 10 30 Q 15 10, 30 5 Z"
            fill="none"
            stroke="#F5F5DC"
            strokeWidth="1.5"
          />
          <path d="M 22 18 Q 23 35, 24 58" fill="none" stroke="#F5F5DC" strokeWidth="1.2" />
          <path d="M 26 15 Q 26 32, 26 60" fill="none" stroke="#F5F5DC" strokeWidth="1.2" />
          <path d="M 30 12 Q 30 30, 30 62" fill="none" stroke="#F5F5DC" strokeWidth="1.2" />
          <path d="M 34 15 Q 34 32, 34 60" fill="none" stroke="#F5F5DC" strokeWidth="1.2" />
          <path d="M 38 18 Q 37 35, 36 58" fill="none" stroke="#F5F5DC" strokeWidth="1.2" />
          <line x1="10" y1="73" x2="50" y2="73" stroke="#F5F5DC" strokeWidth="1" opacity="0.5" />
        </motion.svg>
      )}
    </motion.div>
  );
}
