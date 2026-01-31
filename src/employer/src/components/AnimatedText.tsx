import React, { useState, useEffect } from "react";

interface AnimatedTextProps {
  words: string[];
  className?: string;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({ words, className = "" }) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % words.length);
    }, 2000); // every 2s
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <span className={`inline-flex items-center gap-10 text-inherit ${className}`}>
      {words.map((word, i) => {
        const isActive = i === active;
        return (
          <span key={i} className="relative inline-flex items-center">
            {/* Static color blob behind each word */}
            <span
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 
                         w-[160%] h-[120%] rounded-full 
                         bg-gradient-to-br from-pink-300/40 via-purple-300/30 to-blue-300/40 
                         blur-[40px] opacity-60"
              style={{ zIndex: 0 }}
            ></span>

            {/* Glow for active word */}
            <span
              className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 
                          w-[180%] h-[90%] rounded-full 
                          bg-gradient-to-r from-pink-400 to-blue-400 
                          blur-[60px] transition-all duration-500
                          ${isActive ? "opacity-80 scale-100" : "opacity-0 scale-90"}`}
              style={{ zIndex: 1 }}
            ></span>

            {/* Word */}
            <span
              className={`relative z-10 font-black text-black transition-all duration-500 tracking-tight ${
                isActive 
                  ? "-translate-y-3 scale-105" 
                  : ""
              }`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </span>
  );
};

export default AnimatedText;