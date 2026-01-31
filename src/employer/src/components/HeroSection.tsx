import { Button } from "@/components/ui/button";
import AnimatedText from "./AnimatedText";
import { Bot, Crosshair, Search, Brain} from 'lucide-react';
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullseye } from "@fortawesome/free-solid-svg-icons";
import Grad from "@/assets/Grad.png";
import IESTEY from "@/assets/IESTEY.png";
import Dreadco from "@/assets/Dreadco.png";
import RashiPeri from "@/assets/Rashi Peri.png";
import Hiringpanda from "@/assets/Hiringpanda.png";
import Websonix from "@/assets/Websonix.png";
import abc from "@/assets/abc.png";
import dhruva from "@/assets/Dhruva.jpg";

const HeroSection = () => {
  return (
    <section className="pt-20 sm:pt-24 md:pt-32 pb-8 md:pb-12 px-4 sm:px-6 bg-background">
      <div className="max-w-8xl mx-auto text-center">
        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-4 sm:mb-6 md:mb-8 leading-tight">
          Hire top talent, Effortlessly.
        </h1>

        {/* Subheading */}
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-6 sm:mb-8 md:mb-10 max-w-4xl mx-auto px-2">
             Get the best candidates 10x faster at a fraction of the cost<span className="hidden sm:inline"><br/></span><span className="sm:hidden"> </span>with AI-powered recruitment.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 md:mb-16 px-4">
          <Link to="/request-demo" className="w-full sm:w-auto">
            <Button 
              size="lg"
              className="bg-indigo-600 text-white hover:bg-indigo-700 px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg rounded-lg font-medium transition-colors w-full sm:w-auto"
            >
              Start free trial
            </Button>
          </Link>
          <Link to="/test-interview" className="w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-gray-300 text-foreground px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg rounded-lg hover:bg-gray-300 font-medium w-full sm:w-auto"
            >
              Try AI Interview
            </Button>
          </Link>
        </div>
          {/* Feature Labels */}
        <div className="max-w-6xl mx-auto mb-8 sm:mb-12 md:mb-16 px-2">
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-4">
            {/* AI Interviews */}
            <Link to="/features#ai-interview">
              <div className="flex items-center gap-1.5 sm:gap-2 bg-gray-50/80 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-200/50 hover:bg-gray-100 hover:border-gray-300 transition-all cursor-pointer">
                <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-500 flex-shrink-0" />
                <span className="text-gray-700 text-xs sm:text-sm font-medium whitespace-nowrap">AI Interviews</span>
              </div>
            </Link>

            {/* State of the art evaluation */}
            <Link to="/features#evaluation">
              <div className="flex items-center gap-1.5 sm:gap-2 bg-gray-50/80 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-200/50 hover:bg-gray-100 hover:border-gray-300 transition-all cursor-pointer">
                <FontAwesomeIcon icon={faBullseye} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500 flex-shrink-0" />
                <span className="text-gray-700 text-xs sm:text-sm font-medium whitespace-nowrap">State of the art evaluation</span>
              </div>
            </Link>

            {/* Detailed behavioural assessment */}
            <Link to="/features#behavioral">
              <div className="flex items-center gap-1.5 sm:gap-2 bg-gray-50/80 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-200/50 hover:bg-gray-100 hover:border-gray-300 transition-all cursor-pointer">
                <Brain className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 flex-shrink-0" />
                <span className="text-gray-700 text-xs sm:text-sm font-medium whitespace-nowrap">Detailed behavioural assessment</span>
              </div>
            </Link>

            {/* AI powered sourcing */}
            <Link to="/features#dashboard">
              <div className="flex items-center gap-1.5 sm:gap-2 bg-gray-50/80 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-200/50 hover:bg-gray-100 hover:border-gray-300 transition-all cursor-pointer">
                <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500 flex-shrink-0" />
                <span className="text-gray-700 text-xs sm:text-sm font-medium whitespace-nowrap">AI powered sourcing</span>
              </div>
            </Link>
          </div>
        </div>

      </div>
      <div className="overflow-hidden relative mt-10 sm:mt-14 md:mt-20 w-full">
        <div className="logo-carousel">
          {/* Track 1 */}
          <div className="logo-track flex gap-10 sm:gap-16 md:gap-20 pr-10 sm:pr-16 md:pr-20">
            <img src={Grad} alt="Grad" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={IESTEY} alt="IESTEY" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={Dreadco} alt="Dreadco" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={RashiPeri} alt="Rashi Peripherals" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={Hiringpanda} alt="Hiring Panda" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={Websonix} alt="Websonix" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            {/* <img src={abc} alt="ABC" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" /> */}
            <img src={dhruva} alt="Dhruva" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
          </div>

          {/* Track 2 (duplicate for seamless loop) */}
          <div className="logo-track flex gap-10 sm:gap-16 md:gap-20 pr-10 sm:pr-16 md:pr-20">
            <img src={Grad} alt="Grad" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={IESTEY} alt="IESTEY" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={Dreadco} alt="Dreadco" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={RashiPeri} alt="Rashi Peripherals" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={Hiringpanda} alt="Hiring Panda" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={Websonix} alt="Websonix" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            {/* <img src={abc} alt="ABC" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" /> */}
            <img src={dhruva} alt="Dhruva" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
          </div>

          {/* Track 3 (additional duplicate) */}
          <div className="logo-track flex gap-10 sm:gap-16 md:gap-20 pr-10 sm:pr-16 md:pr-20">
            <img src={Grad} alt="Grad" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={IESTEY} alt="IESTEY" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={Dreadco} alt="Dreadco" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={RashiPeri} alt="Rashi Peripherals" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={Hiringpanda} alt="Hiring Panda" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={Websonix} alt="Websonix" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            {/* <img src={abc} alt="ABC" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" /> */}
            <img src={dhruva} alt="Dhruva" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
          </div>

          {/* Track 4 (additional duplicate) */}
          <div className="logo-track flex gap-10 sm:gap-16 md:gap-20 pr-10 sm:pr-16 md:pr-20">
            <img src={Grad} alt="Grad" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={IESTEY} alt="IESTEY" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={Dreadco} alt="Dreadco" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={RashiPeri} alt="Rashi Peripherals" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={Hiringpanda} alt="Hiring Panda" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            <img src={Websonix} alt="Websonix" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
            {/* <img src={abc} alt="ABC" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" /> */}
            <img src={dhruva} alt="Dhruva" className="h-10 sm:h-12 md:h-16 w-auto flex-shrink-0" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;