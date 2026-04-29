import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, useRef } from "react";

interface Cognate {
  word: string;
  language: string;
  meaning: string;
}

interface PollinationPathProps {
  cognates: Cognate[];
}

export function PollinationPath({ cognates }: PollinationPathProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const cognatesSectionRef = useRef<HTMLDivElement>(null);
  const scrollPositionRef = useRef<number>(0);

  useEffect(() => {
    if (isExpanded) {
      // Save current scroll position
      scrollPositionRef.current = window.scrollY;

      // Scroll to cognates section after a brief delay for animation
      setTimeout(() => {
        if (cognatesSectionRef.current) {
          cognatesSectionRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }
      }, 200);

      const handleClick = () => {
        setIsExpanded(false);
        // Scroll back to original position
        window.scrollTo({
          top: scrollPositionRef.current,
          behavior: 'smooth',
        });
      };

      document.addEventListener('click', handleClick);
      return () => {
        document.removeEventListener('click', handleClick);
      };
    }
  }, [isExpanded]);

  return (
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2" style={{ marginBottom: '-60px' }}>
      {/* Pollination indicator - bee/pollen */}
      <AnimatePresence>
        {!isExpanded && (
          <motion.div
            className="cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(true);
            }}
            whileHover={{ scale: 1.1 }}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
          >
        <svg width="40" height="40" viewBox="0 0 40 40">
          {/* Simple bee/pollen icon - outline only */}
          <circle cx="20" cy="20" r="8" fill="none" stroke="#F5F5DC" strokeWidth="1.5" />
          <path
            d="M 15 15 Q 12 12, 10 10 M 25 15 Q 28 12, 30 10"
            stroke="#F5F5DC"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="18" cy="18" r="2" fill="none" stroke="#F5F5DC" strokeWidth="1" opacity="0.6" />
          <circle cx="22" cy="18" r="2" fill="none" stroke="#F5F5DC" strokeWidth="1" opacity="0.6" />
        </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cognates paths */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            ref={cognatesSectionRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute top-0 left-1/2 -translate-x-1/2"
            style={{ marginTop: '60px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}
          >
            {/* Header text */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4 }}
            >
              <p
                style={{
                  color: '#F5F5DC',
                  fontSize: '16px',
                  fontFamily: "'Caveat', cursive",
                  fontWeight: 500,
                  textAlign: 'center',
                }}
              >
                this word has pollinated
              </p>
            </motion.div>

            {/* Cognate boxes in a horizontal row */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '700px' }}>
              {cognates.map((cognate, index) => (
                <motion.div
                  key={index}
                  className="px-4 py-3 rounded-lg"
                  style={{
                    backgroundColor: 'transparent',
                    border: '1.5px solid #F5F5DC',
                    minWidth: '140px',
                  }}
                  initial={{ scale: 0, opacity: 0, y: -20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0, opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="text-center">
                    <p
                      style={{
                        color: '#F5F5DC',
                        fontSize: '12px',
                        fontFamily: "'EB Garamond', serif",
                        opacity: 0.8,
                        marginBottom: '2px',
                      }}
                    >
                      {cognate.language}
                    </p>
                    <h4
                      style={{
                        color: '#F5F5DC',
                        fontSize: '18px',
                        fontFamily: "'Caveat', cursive",
                        fontWeight: 600,
                        marginBottom: '2px',
                      }}
                    >
                      {cognate.word}
                    </h4>
                    <p
                      style={{
                        color: '#F5F5DC',
                        fontSize: '11px',
                        fontFamily: "'EB Garamond', serif",
                        fontStyle: 'italic',
                      }}
                    >
                      "{cognate.meaning}"
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
