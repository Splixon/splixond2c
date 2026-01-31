import { useState, useEffect } from "react";
import language from '@/assets/language.png';
import behaviour from '@/assets/Behavioural.png';
import ats from '@/assets/Atss.png';
import ai from '@/assets/AI interviews.png';
import plag from '@/assets/Plag.png';
import evalu from '@/assets/eval.png';
import WhatsAppChatbotIntegration from '@/assets/Whatsapp.png'; 

const topics: { title: string; src: string; bgColor: string }[] = [
  {
    title: "AI-Powered Interviews",
    src: ai,
    bgColor: "bg-gradient-to-br from-purple-100 to-indigo-100",
  },
  {
    title: "Detailed Behavioral Assessment",
    src: behaviour,
    bgColor: "bg-green-200",
  },
  {
    title: "State-of-the-Art AI Evaluation",
    src: evalu,
    bgColor: "bg-gradient-to-br from-blue-100 to-cyan-100",
  },
  {
    title: "Dynamic Language Switching",
    src: language,
    bgColor: "bg-orange-500",
  },
  {
    title: "WhatsApp Chatbot Integration",
    src: WhatsAppChatbotIntegration,
    bgColor: "bg-green-200",
  },
  {
    title: "Advanced Proctoring",
    src: plag,
    bgColor: "bg-rose-400",
  },
  {
    title: "ATS Integration",
    src: ats,
    bgColor: "bg-gradient-to-br from-violet-400 to-purple-400",
  },
];

const VideoStepper = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Auto-play: cycle through images every 5 seconds
  useEffect(() => {
    // Reset progress when image changes
    setProgress(0);

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % topics.length);
    }, 5000); // Change image every 5 seconds

    // Animate progress bar
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + (100 / 50); // 50 updates over 5 seconds = smooth animation
      });
    }, 100); // Update every 100ms

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [currentIndex]);

  return (
    <section className="pt-6 sm:pt-8 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 bg-background">
      <div className="max-w-6xl mx-auto grid grid-cols-[1.5fr,1fr] md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8 items-start">
        
        {/* Video area */}
        <div className="md:col-span-2 border rounded-lg md:rounded-xl overflow-hidden shadow-lg bg-white relative">
          {/* Heading */}
          <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
            <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-black">
              Key Features
            </h3>
          </div>

          {/* Image wrapper */}
          <div className={`relative w-full overflow-hidden ${topics[currentIndex].bgColor}`}>
            <img
              key={currentIndex}
              src={topics[currentIndex].src}
              alt={topics[currentIndex].title}
              className="w-full h-[200px] sm:h-[280px] md:h-[350px] lg:h-[420px] object-contain animate-subtle-zoom"
            />
            
            {/* Progress bar at bottom */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-black/10">
              <div
                className="h-full bg-blue-500 transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Topic list (right side, keep or remove as needed) */}
        <aside className="flex flex-col gap-0">
          <div className="flex flex-col rounded-lg md:rounded-xl overflow-hidden border border-transparent">
            {topics.map((topic, idx) => {
              const isActive = currentIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-full text-left px-2 sm:px-3 md:px-4 lg:px-5 py-2 sm:py-3 md:py-4 lg:py-5 transition-colors flex items-center gap-1 sm:gap-2 md:gap-3 
                    border-t border-gray-100 first:border-t-0`}
                >
                  <span
                    className={`inline-block w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 mr-1 sm:mr-2 md:mr-3 rounded-full flex-shrink-0
                      ${isActive ? "bg-emerald-700" : "bg-gray-300"}`}
                    aria-hidden
                  />
                  <span
                    className={`block text-left leading-tight transition-colors
                      ${isActive ? "text-black font-extrabold text-[10px] sm:text-xs md:text-sm lg:text-base xl:text-lg" : "text-gray-400 font-semibold text-[9px] sm:text-[10px] md:text-xs lg:text-sm xl:text-base hover:text-gray-700"}`}
                  >
                    {topic.title}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
};

export default VideoStepper;