interface ScrabbleLetterProps {
    letter: string;
    index: number;
  }
  
  export function ScrabbleLetter({ letter, index }: ScrabbleLetterProps) {
    const getLetterValue = (char: string): number => {
      const values: { [key: string]: number } = {
        'a': 1, 'e': 1, 'i': 1, 'o': 1, 'n': 1, 't': 1,
        'd': 2, 'g': 2, 'l': 2, 's': 2, 'u': 2,
        'b': 3, 'c': 3, 'm': 3, 'p': 3,
        'f': 4, 'h': 4, 'v': 4, 'w': 4, 'y': 4,
        'k': 5,
        'j': 8, 'x': 8,
        'q': 10, 'z': 10
      };
      return values[char.toLowerCase()] || 1;
    };
  
    const rotations = [1.5, -2, 0.5, -1, 1, -1.5, 0.8];
    const rotation = rotations[index % rotations.length];
  
    const wigglePaths = [
      "M 3,2 Q 28,1, 53,3 Q 54,28, 53,53 Q 28,54, 3,53 Q 2,28, 3,2 Z",
      "M 2,3 Q 27,2, 54,2 Q 53,27, 54,54 Q 28,53, 2,54 Q 3,28, 2,3 Z",
      "M 2,2 Q 28,3, 54,3 Q 54,28, 53,54 Q 27,53, 3,53 Q 2,27, 2,2 Z",
      "M 3,3 Q 28,2, 54,2 Q 53,28, 54,53 Q 28,54, 2,53 Q 3,27, 3,3 Z",
      "M 2,3 Q 28,2, 53,2 Q 54,27, 53,53 Q 27,54, 3,54 Q 2,28, 2,3 Z",
      "M 3,2 Q 27,3, 54,3 Q 53,28, 54,54 Q 28,53, 2,54 Q 3,27, 3,2 Z",
      "M 2,2 Q 28,3, 53,3 Q 54,27, 53,53 Q 28,54, 3,53 Q 2,28, 2,2 Z",
    ];
  
    return (
      <div
        className="relative w-16 h-16"
        style={{
          transform: `rotate(${rotation}deg)`,
        }}
      >
        <svg className="absolute inset-0" width="64" height="64" viewBox="0 0 56 56">
          <path
            d={wigglePaths[index % wigglePaths.length]}
            fill="none"
            stroke="#F5F5DC"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="relative flex flex-col items-center justify-center w-full h-full">
          <span
            className="text-4xl lowercase tracking-tight"
            style={{ color: '#F5F5DC', fontFamily: "'Caveat', cursive", fontWeight: 500 }}
          >
            {letter}
          </span>
          <span
            className="absolute bottom-1.5 right-2 text-sm"
            style={{ color: '#F5F5DC', fontFamily: "'Caveat', cursive", opacity: 0.7 }}
          >
            {getLetterValue(letter)}
          </span>
        </div>
      </div>
    );
  }
  