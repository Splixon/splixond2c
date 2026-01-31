import React from "react";

const OrbitFeatures = () => {
  return (
    <section className="py-10 sm:py-14 md:py-20 px-4 sm:px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto bg-[#2F6BF3] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 relative overflow-hidden flex flex-col">
        {/* Heading */}
        <div className="pb-4 sm:pb-6 mb-4 sm:mb-6 md:mb-8">
          <h2
            className="text-white font-extrabold tracking-tight text-2xl sm:text-3xl md:text-[42px] lg:text-[50px] xl:text-[60px] leading-[1.3] max-w-3xl"
            style={{ textShadow: "0 6px 18px rgba(0,0,0,.18)" }}
          >
            <span className="block mb-3 sm:mb-4 md:mb-6">From </span>
            <span className="block mb-3 sm:mb-4 md:mb-6">Sourcing to Screening</span>
            <span className="block opacity-95">we do it all for you!</span>
          </h2>
        </div>

        {/* Stars scattered throughout the entire background */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Left side stars */}
          <span className="orbit-star small s1" style={{ left: "5%", top: "15%" }} />
          <span className="orbit-star med s2" style={{ left: "12%", top: "8%" }} />
          <span className="orbit-star small s3" style={{ left: "8%", top: "35%" }} />
          <span className="orbit-star med s5" style={{ left: "3%", top: "45%" }} />
          <span className="orbit-star small s6" style={{ left: "10%", top: "60%" }} />
          <span className="orbit-star med s1" style={{ left: "18%", top: "52%" }} />
          <span className="orbit-star small s2" style={{ left: "6%", top: "75%" }} />
          <span className="orbit-star large s3" style={{ left: "14%", top: "82%" }} />
          <span className="orbit-star small s4" style={{ left: "4%", top: "92%" }} />
          
          {/* Center-left stars */}
          <span className="orbit-star med s5" style={{ left: "25%", top: "12%" }} />
          <span className="orbit-star small s6" style={{ left: "30%", top: "25%" }} />
          <span className="orbit-star small s1" style={{ left: "22%", top: "70%" }} />
          <span className="orbit-star med s2" style={{ left: "28%", top: "85%" }} />
          
          {/* Center stars */}
          <span className="orbit-star small s3" style={{ left: "45%", top: "8%" }} />
          <span className="orbit-star med s4" style={{ left: "48%", top: "18%" }} />
          <span className="orbit-star small s5" style={{ left: "42%", top: "90%" }} />
          <span className="orbit-star large s6" style={{ left: "50%", top: "95%" }} />
          
          {/* Top edge stars */}
          <span className="orbit-star small s1" style={{ left: "35%", top: "3%" }} />
          <span className="orbit-star med s2" style={{ left: "55%", top: "5%" }} />
          <span className="orbit-star small s3" style={{ left: "65%", top: "2%" }} />
          <span className="orbit-star small s4" style={{ left: "78%", top: "4%" }} />
          
          {/* Bottom edge stars */}
          <span className="orbit-star med s5" style={{ left: "38%", top: "96%" }} />
          <span className="orbit-star small s6" style={{ left: "58%", top: "94%" }} />
          <span className="orbit-star small s1" style={{ left: "72%", top: "97%" }} />
        </div>

        {/* Mobile simplified cards - shown only on mobile */}
        <div className="md:hidden space-y-3 mt-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <h3 className="text-white font-bold text-base mb-2">Talent Sourcing</h3>
            <p className="text-white/80 text-sm leading-relaxed">Access a vast pool of pre-vetted candidates matched to your requirements using AI-powered algorithms.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <h3 className="text-white font-bold text-base mb-2">AI Interviews</h3>
            <p className="text-white/80 text-sm leading-relaxed">Automated interview scheduling and evaluation powered by advanced AI to save time and ensure quality.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <h3 className="text-white font-bold text-base mb-2">Candidate Engagement</h3>
            <p className="text-white/80 text-sm leading-relaxed">Keep candidates engaged throughout the hiring process with personalized communication and updates.</p>
          </div>
        </div>

        {/* Orbit arcs & labels - hidden on mobile */}
        <div className="hidden md:flex relative h-[200px] lg:h-[220px] items-center justify-end pr-12">
          {/* Arcs */}
          <div className="orbit-arc arc1"></div>
          <div className="orbit-arc arc2"></div>
          <div className="orbit-arc arc3"></div>

          {/* Stars around orbit area */}
          <span className="orbit-star small s1" style={{ right: "10%", top: "-30%" }} />
          <span className="orbit-star med  s2" style={{ right: "15%", top: "-65%" }} />
          <span className="orbit-star med  s2" style={{ right: "20%", top: "50%" }} />
          <span className="orbit-star small s3" style={{ right: "20%", top: "115%" }} />
          <span className="orbit-star large s4" style={{ right: "1%", top: "55%" }} />
          <span className="orbit-star small s5" style={{ right: "0%", top: "-70%" }} />
          <span className="orbit-star med  s6" style={{ right: "28%", top: "34%" }} />
          <span className="orbit-star small s1" style={{ right: "5%", top: "-10%" }} />
          <span className="orbit-star med s3" style={{ right: "32%", top: "-40%" }} />
          <span className="orbit-star small s4" style={{ right: "8%", top: "85%" }} />

          {/* Labels with descriptions */}
          <div className="orbit-label label1">
            <span className="label-title">Talent Sourcing</span>
            <span className="label-description">Access a vast pool of pre-vetted candidates matched to your requirements using AI-powered algorithms.</span>
          </div>
          <div className="orbit-label label2">
            <span className="label-title">AI Interviews</span>
            <span className="label-description">Automated interview scheduling and evaluation powered by advanced AI to save time and ensure quality.</span>
          </div>
          <div className="orbit-label label3">
            <span className="label-title">Candidate Engagement</span>
            <span className="label-description">Keep candidates engaged throughout the hiring process with personalized communication and updates.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrbitFeatures;
