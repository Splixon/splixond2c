import { useEffect, useState } from "react";

const GlowingHeading = () => {
  const words = ["Faster", "Fairer", "Smarter"];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <h1 className="text-5xl md:text-6xl font-bold text-center leading-tight">
      {words.map((word, i) => (
        <span
          key={i}
          className={`inline-block mx-2 transition-all duration-700 ${
            i === currentIndex
              ? "scale-110 text-black glow-text"
              : "text-gray-400 opacity-50"
          }`}
        >
          {word}
          {i < words.length - 1 && <span>{i === words.length - 2 ? " & " : ", "}</span>}
        </span>
      ))}
    </h1>
  );
};

export default GlowingHeading;