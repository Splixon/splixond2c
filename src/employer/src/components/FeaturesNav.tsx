import { useState, useEffect } from 'react';
import { Bot, Target, Brain, Globe, MessageSquare, LayoutDashboard, Shield } from 'lucide-react';

interface FeaturesNavProps {
  activeSection: string;
  onSectionClick: (section: string) => void;
}

const features = [
  { id: 'ai-interview', label: 'AI Interview', icon: Bot },
  { id: 'behavioral', label: 'Behavioral Assessment', icon: Brain },
  { id: 'evaluation', label: 'Expert Evaluation', icon: Target },
  { id: 'language', label: 'Dynamic Language', icon: Globe },
  { id: 'chatbot', label: 'WhatsApp Chatbot', icon: MessageSquare },
  { id: 'proctoring', label: 'Advanced Proctoring', icon: Shield },
  { id: 'dashboard', label: 'Universal ATS', icon: LayoutDashboard },
];

const FeaturesNav = ({ activeSection, onSectionClick }: FeaturesNavProps) => {
  const [isSticky, setIsSticky] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsSticky(y > 350);
      const idx = features.findIndex(f => f.id === activeSection);
      setScrollProgress((idx / (features.length - 1)) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  return (
    <nav
      className={`hidden md:block w-full bg-white/95 backdrop-blur-md border-b border-gray-200 transition-all duration-300 z-50 ${
        isSticky ? 'fixed top-[72px] shadow-lg' : 'relative'
      }`}
    >
      {/* Progress line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-200">
        <div
          className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-500 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 py-3 sm:py-4 overflow-x-auto overflow-y-hidden scrollbar-hide">
        <div className="flex items-center justify-start md:justify-center gap-2 min-w-max md:min-w-0">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isActive = activeSection === feature.id;
            const activeIndex = features.findIndex(f => f.id === activeSection);
            const isPassed = activeIndex > index;

            // Shared base
            const base =
              'relative inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 pr-6 sm:pr-7 rounded-lg sm:rounded-xl whitespace-nowrap transition-all duration-300';

            const inactive =
              'bg-white border border-gray-200 text-gray-800 hover:bg-gray-50';

            const filled =
              'text-white shadow-lg';

            return (
              <button
                key={feature.id}
                onClick={() => onSectionClick(feature.id)}
                className={`${base} ${isActive || isPassed ? filled : inactive}`}
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                {/* Gradient fill layer (no translate, just fade/scale) */}
                <span
                  aria-hidden
                  className={`absolute inset-0 rounded-lg sm:rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600
                              transition-all duration-300 ease-out
                              ${isActive || isPassed ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                />

                {/* Checkmark for passed sections */}
                {isPassed && !isActive && (
                  <span
                    className="absolute -top-0.5 sm:-top-1 -right-0.5 sm:-right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-500
                               text-white text-[9px] sm:text-[10px] leading-[16px] sm:leading-[20px] text-center font-bold
                               ring-2 ring-white z-20 pointer-events-none"
                  >
                    ✓
                  </span>
                )}

                {/* Foreground content */}
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 relative z-10" />
                <span className="text-xs sm:text-sm font-medium relative z-10">{feature.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default FeaturesNav;
