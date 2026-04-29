import { useState, useMemo } from "react";
import { ScrabbleLetter } from "../components/ScrabbleLetter";
import { FloatingSeed } from "../components/FloatingSeed";
import { poissonDiskSampling } from "../utils/poissonDisk";

const words = [
  "origin", "root", "source", "beginning", "genesis", "etymology",
  "history", "ancient", "derive", "language", "word", "meaning",
  "lexicon", "evolve", "trace", "semantic", "lineage", "prefix",
  "morph", "cognate", "inherit", "transform", "ancestor", "symbol"
];

interface LandingPageProps {
  onWordSelect: (word: string) => void;
}

export function LandingPage({ onWordSelect }: LandingPageProps) {
  const [hoveredSeed, setHoveredSeed] = useState<number | null>(null);
  const appName = "ETYMON";

  const seeds = useMemo(() => {
    const positions = poissonDiskSampling(100, 85, 18, 30);
    return words.slice(0, Math.min(words.length, positions.length)).map((word, index) => ({
      word,
      x: Math.max(8, Math.min(92, positions[index].x)),
      y: Math.max(12, Math.min(88, positions[index].y)),
      delay: index * 0.15,
    }));
  }, []);

  return (
    <div
      className="size-full flex flex-col items-center justify-between py-12 px-8 overflow-hidden"
      style={{ backgroundColor: '#9AB973' }}
    >
      <header className="flex mt-8">
        {appName.split("").map((letter, index) => (
          <div key={index} style={{ marginLeft: index === 0 ? 0 : '-4px' }}>
            <ScrabbleLetter letter={letter} index={index} />
          </div>
        ))}
      </header>

      <div className="relative w-full max-w-6xl flex-1 flex items-center justify-center">
        {seeds.map((seed, index) => (
          <FloatingSeed
            key={index}
            word={seed.word}
            x={seed.x}
            y={seed.y}
            delay={seed.delay}
            onHover={(isHovered) => setHoveredSeed(isHovered ? index : null)}
            isDimmed={hoveredSeed !== null && hoveredSeed !== index}
            onSelect={onWordSelect}
          />
        ))}
      </div>

      <footer className="mb-8">
        <p className="text-center" style={{ color: '#F5F5DC', fontSize: '22px', fontFamily: "'EB Garamond', serif", fontStyle: 'italic' }}>
          enter a seed word to explore its tree
        </p>
      </footer>
    </div>
  );
}
