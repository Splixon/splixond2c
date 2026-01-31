import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Clock, DollarSign, Target, Infinity, User, Brain, Code, BarChart3 } from "lucide-react";
import { useState, useEffect } from "react";

const AnimatedCounter = ({ end, duration = 600, prefix = "", suffix = "", slideKey = "" }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  useEffect(() => {
    // Reset counter when slide changes
    setCount(0);
    setIsVisible(false);
    
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [slideKey]);

  return (
    <span className="text-2xl sm:text-3xl font-bold">
      {prefix}{count}{suffix}
    </span>
  );
};

const AnimatedProgressBar = ({ width, color, delay = 0, slideKey = "", segmented = false }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Force reset
    setAnimate(false);
    
    // Start animation after a brief delay
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 50);
    
    return () => clearTimeout(timer);
  }, [slideKey]);

  if (segmented) {
    const segments = 30;
    const fillPercentage = parseInt(width);
    const filledSegments = Math.floor((fillPercentage / 100) * segments);

    return (
      <div className="flex gap-1 items-center justify-center">
        {Array.from({ length: segments }).map((_, index) => (
          <div
            key={index}
            className={`w-1 h-8 rounded-sm transition-all duration-100 ${
              animate && index < filledSegments ? color : 'bg-white/20'
            }`}
            style={{
              transitionDelay: animate ? `${index * 30}ms` : '0ms'
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
      <div 
        className={`h-full rounded-full ${color}`}
        style={{
          width: animate ? width : '0%',
          transition: animate ? 'width 2000ms cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
          willChange: 'width'
        }}
      ></div>
    </div>
  );
};

const StatsSection = () => {
  const [activeSlideKey, setActiveSlideKey] = useState('time');
  const [slideCounter, setSlideCounter] = useState(0);

  // Trigger initial animation on mount
  useEffect(() => {
    setSlideCounter(1);
  }, []);

  return (
    <section className="py-10 sm:py-14 md:py-20 px-4 sm:px-6 bg-gradient-to-br from-slate-100/50 to-gray-200/50">
      <style>{`
        .swiper-pagination-bullet {
          background: white !important;
          opacity: 0.5 !important;
        }
        .swiper-pagination-bullet-active {
          background: black !important;
          opacity: 1 !important;
        }
      `}</style>
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
           See how Splixon transforms your hiring process
        </h2>
        <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-8 sm:mb-10 md:mb-12 px-4">
          Optimize your company TAT, Hiring Cost, and Candidate Experience with Splixon AI
        </p>

        {/* Category Label
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-8 font-medium">
          <Target className="w-4 h-4" />
          <span className="text-sm font-semibold">COMPARISON</span>
        </div> */}

        {/* Swiper Carousel */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          pagination={{ 
            clickable: true,
            dynamicBullets: false
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          onSlideChange={(swiper) => {
            const slideKeys = ['time', 'cost', 'quality'];
            const realIndex = swiper.realIndex;
            setActiveSlideKey(slideKeys[realIndex] || 'time');
            setSlideCounter(prev => prev + 1);
          }}
          className="rounded-3xl shadow-2xl overflow-hidden !pb-0"
        >
          {/* Time Comparison Slide */}
          <SwiperSlide>
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-4 sm:p-6 md:p-8 lg:p-12 pb-4 sm:pb-6 md:pb-10 lg:pb-12 min-h-[440px] sm:min-h-[460px] md:min-h-[420px] lg:min-h-[462px]">  
              {/* Main Heading */}
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-2 sm:mb-3 md:mb-6 lg:mb-8 text-center">10x Faster</h3>
              
              <div className="flex flex-col md:flex-row justify-center items-center gap-2 sm:gap-3 md:gap-6 lg:gap-8 max-w-5xl mx-auto">
                {/* Manual Process */}
                <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl md:rounded-2xl p-2.5 sm:p-3 md:p-6 lg:p-8 border border-white/20 flex-1 w-full">
                  <h4 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-1.5 sm:mb-2 md:mb-4 lg:mb-6 text-center text-white/90">Human</h4>
                  <div className="space-y-1.5 sm:space-y-2 md:space-y-4 lg:space-y-6">
                    <AnimatedProgressBar 
                      width="10%" 
                      color="bg-gray-300" 
                      slideKey={`${activeSlideKey}-${slideCounter}`}
                      segmented={true}
                    />
                    <div className="text-center">
                      <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-1 sm:mb-2 text-yellow-300">1</div>
                      <div className="text-xs sm:text-sm md:text-base text-white/80">Concurrent interview</div>
                      <p className="text-[10px] sm:text-xs md:text-sm text-white/50 text-center">Takes multiple weeks to close</p>
                    </div>
                  </div>
                </div>

                {/* Separator - horizontal on mobile, vertical on desktop */}
                <div className="flex justify-center w-full md:w-auto">
                  <div className="h-px w-3/4 md:w-px md:h-36 lg:h-48 bg-white/30"></div>
                </div>

                {/* AI Process */}
                <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-lg sm:rounded-xl md:rounded-2xl p-2.5 sm:p-3 md:p-6 lg:p-8 border border-white/30 flex-1 w-full">
                  <h4 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-1.5 sm:mb-2 md:mb-4 lg:mb-6 text-center">Splixon AI</h4>
                  <div className="space-y-1.5 sm:space-y-2 md:space-y-4 lg:space-y-6">
                    <AnimatedProgressBar 
                      width="100%" 
                      color="bg-emerald-400" 
                      slideKey={`${activeSlideKey}-${slideCounter}`}
                      segmented={true}
                    />
                    <div className="text-center">
                      <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-1 sm:mb-2">
                        <Infinity className="w-10 h-9 sm:w-12 sm:h-10 md:w-14 md:h-12 lg:w-16 lg:h-14 mx-auto" />
                      </div>
                      <div className="text-xs sm:text-sm md:text-base text-white/80">Concurrent interviews</div>
                      <p className="text-[10px] sm:text-xs md:text-sm text-white/50 text-center">Reduce TAT to 2 days</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Cost Comparison Slide */}
          <SwiperSlide>
            <div className="bg-gradient-to-br from-teal-600 to-emerald-700 text-white p-4 sm:p-6 md:p-8 lg:p-12 pb-4 sm:pb-6 md:pb-14 lg:pb-16 min-h-[440px] sm:min-h-[460px] md:min-h-[420px] lg:min-h-[462px]">
              {/* Main Heading */}
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-2 sm:mb-3 md:mb-6 lg:mb-8 text-center">80% Reduction in Cost</h3>
              
              <div className="flex flex-col md:flex-row justify-center items-center gap-2 sm:gap-3 md:gap-6 lg:gap-8 max-w-5xl mx-auto">
                {/* Manual Process */}
                <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 lg:p-8 border border-white/20 flex-1 w-full">
                  <h4 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-2 sm:mb-3 md:mb-4 lg:mb-6 text-center text-white/90">Traditional Hiring</h4>
                  <div className="space-y-2 sm:space-y-3 md:space-y-4 lg:space-y-6">
                    <div className="flex items-center justify-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/20 rounded-lg flex items-center justify-center">
                        <span className="text-sm sm:text-base md:text-lg font-bold">₹</span>
                      </div>
                      <div className="text-center">
                        <AnimatedCounter end={250} prefix="₹" suffix="" slideKey={`${activeSlideKey}-${slideCounter}`} />
                        <div className="text-xs sm:text-sm md:text-base text-white/80">Per interview</div>
                      </div>
                    </div>
                    <AnimatedProgressBar 
                      width="80%" 
                      color="bg-red-400" 
                      slideKey={`${activeSlideKey}-${slideCounter}`}
                    />
                    <p className="text-[10px] sm:text-xs md:text-sm text-white/80 text-center">Based on recruiter salaries</p>
                  </div>
                </div>

                {/* Separator - horizontal on mobile, vertical on desktop */}
                <div className="flex justify-center w-full md:w-auto">
                  <div className="h-px w-full md:w-px md:h-28 lg:h-32 bg-white/30"></div>
                </div>

                {/* AI Process */}
                <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-lg sm:rounded-xl md:rounded-2xl p-2.5 sm:p-3 md:p-6 lg:p-8 border border-orange-400/30 transform hover:scale-105 transition-transform duration-300 shadow-lg flex-1 w-full">
                  <h4 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-1.5 sm:mb-2 md:mb-4 lg:mb-6 text-center">Splixon AI</h4>
                  <div className="space-y-1.5 sm:space-y-2 md:space-y-4 lg:space-y-7">
                    <div className="flex items-center justify-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/20 rounded-lg flex items-center justify-center">
                        <span className="text-sm sm:text-base md:text-lg font-bold">₹</span>
                      </div>
                      <div className="text-center">
                        <AnimatedCounter end={50} prefix="₹" suffix="" slideKey={`${activeSlideKey}-${slideCounter}`} />
                        <div className="text-xs sm:text-sm md:text-base text-white/80">Per interview</div>
                      </div>
                    </div>
                    <AnimatedProgressBar 
                      width="20%" 
                      color="bg-white" 
                      slideKey={`${activeSlideKey}-${slideCounter}`}
                    />
                    <p className="text-[10px] sm:text-xs md:text-sm text-white/80 text-center">80% cost reduction</p>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Quality Comparison Slide */}
          <SwiperSlide>
            <div className="bg-gradient-to-br from-pink-500 to-orange-400 text-white p-4 sm:p-6 md:p-8 lg:p-12 pb-4 sm:pb-6 md:pb-14 lg:pb-16 min-h-[440px] sm:min-h-[460px] md:min-h-[420px] lg:min-h-[462px]">
              {/* Main Heading */}
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-2 sm:mb-3 md:mb-6 lg:mb-8 text-center">Improves Hiring Quality</h3>
              
              <div className="flex flex-col md:flex-row justify-center items-center gap-2 sm:gap-3 md:gap-6 lg:gap-8 max-w-5xl mx-auto">
                {/* Manual Process */}
                <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 lg:p-8 border border-white/20 flex-1 w-full">
                  <h4 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-2 sm:mb-3 md:mb-4 lg:mb-6 text-center text-white/90">Human Recruiter</h4>
                  <div className="space-y-2 sm:space-y-3 md:space-y-4 lg:space-y-6">
                    <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div className="text-left flex-1">
                        <div className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold text-white-300">No Technical Expertise</div>
                      </div>
                    </div>
                    {/* <AnimatedProgressBar 
                      width="40%" 
                      color="bg-red-400" 
                      delay={0}
                      slideKey="quality"
                    /> */}
                    <div className="space-y-1.5 sm:space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-400 rounded-full flex-shrink-0"></div>
                        <span className="text-[10px] sm:text-xs md:text-sm text-white/80">Evaluation may be biased</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-400 rounded-full flex-shrink-0"></div>
                        <span className="text-[10px] sm:text-xs md:text-sm text-white/80">Not data driven</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-400 rounded-full flex-shrink-0"></div>
                        <span className="text-[10px] sm:text-xs md:text-sm text-white/80">Inconsistent assessment</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Separator - horizontal on mobile, vertical on desktop */}
                <div className="flex justify-center w-full md:w-auto">
                  <div className="h-px w-full md:w-px md:h-28 lg:h-32 bg-white/30"></div>
                </div>

                {/* AI Process */}
                <div className="bg-gradient-to-br from-red-600 to-red-600 rounded-lg sm:rounded-xl md:rounded-2xl p-2.5 sm:p-3 md:p-6 lg:p-8 border border-indigo-400/30 transform hover:scale-105 transition-transform duration-300 shadow-lg flex-1 w-full">
                  <h4 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-1.5 sm:mb-2 md:mb-4 lg:mb-6 text-center">Splixon AI Assessment</h4>
                  <div className="space-y-1.5 sm:space-y-2 md:space-y-4 lg:space-y-6">
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Code className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span className="text-[10px] sm:text-xs md:text-sm font-medium">Technical</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Brain className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span className="text-[10px] sm:text-xs md:text-sm font-medium">Behavioral</span>
                      </div>
                    </div>
                    {/* <AnimatedProgressBar 
                      width="95%" 
                      color="bg-emerald-400" 
                      delay={500}
                      slideKey="quality"
                    /> */}
                    <div className="space-y-1.5 sm:space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full flex-shrink-0"></div>
                        <span className="text-[10px] sm:text-xs md:text-sm text-white/80">Bias-free evaluation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full flex-shrink-0"></div>
                        <span className="text-[10px] sm:text-xs md:text-sm text-white/80">Data-driven insights</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full flex-shrink-0"></div>
                        <span className="text-[10px] sm:text-xs md:text-sm text-white/80">Consistent assessment</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default StatsSection;
