import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FeaturesNav from '@/components/FeaturesNav';
import WhatsAppChatbotIntegration from '@/assets/Whatsapp.png';
import language from '@/assets/language.png';
import behaviour from '@/assets/Behavioural.png';
import ats from '@/assets/Atss.png';
import ai from '@/assets/AI interviews.png';
import plag from '@/assets/Plag.png';
import evalu from '@/assets/eval.png';
import { Bot, Target, Brain, Globe, MessageSquare, LayoutDashboard, Shield } from 'lucide-react';

const Features = () => {
  const [activeSection, setActiveSection] = useState('ai-interview');
  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const handleScroll = () => {
      const headerHeight = 72;
      const navHeight = 76;
      const scrollPosition = window.scrollY + headerHeight + navHeight + 50; // Section activates when it reaches just below nav
      
      for (const [id, element] of Object.entries(sectionsRef.current)) {
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = sectionsRef.current[id];
    if (element) {
      const headerHeight = 72; // Header height
      const navHeight = 60; // Features nav height with border
      const offset = headerHeight + navHeight + 16; // Extra padding
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 py-8 sm:py-12 md:py-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6">
              Powerful Features for Modern Hiring
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600">
              Everything you need to revolutionize your recruitment process with AI-powered tools
            </p>
          </div>
        </div>

        <FeaturesNav activeSection={activeSection} onSectionClick={scrollToSection} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-12">
          {/* AI Interview Feature */}
          <section
            ref={(el) => (sectionsRef.current['ai-interview'] = el)}
            id="ai-interview"
            className="mb-12 sm:mb-16 md:mb-24 scroll-mt-32"
          >
            <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 text-white">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
                <div>
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-6">
                    <Bot className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">AI-Powered Interviews</h2>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-5 md:mb-6 text-white/90">
                    Our AI conducts natural, conversational interviews tailored to each candidate's profile and the specific role requirements.
                  </p>
                  <ul className="space-y-2 sm:space-y-3 md:space-y-4">
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Personalized for Every Candidate</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Each interview adapts to the candidate's responses, experience level, and role requirements</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Natural Conversation Flow</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Our AI maintains context and asks follow-up questions just like a human interviewer</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">24/7 Availability</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Conduct unlimited interviews simultaneously, any time of day</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="bg-gradient-to-br from-purple-400/20 to-indigo-400/20 rounded-lg overflow-hidden">
                    <img 
                      src={ai} 
                      alt="AI-Powered Interviews" 
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Behavioral Assessment */}
          <section
            ref={(el) => (sectionsRef.current['behavioral'] = el)}
            id="behavioral"
            className="mb-12 sm:mb-16 md:mb-24 scroll-mt-32"
          >
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 text-white">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
                <div className="order-2 md:order-1">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                    <div className="bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-lg overflow-hidden">
                      <img 
                        src={behaviour} 
                        alt="Detailed Behavioral Assessment" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>
                <div className="order-1 md:order-2">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-6">
                    <Brain className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Detailed Behavioral Assessment</h2>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-5 md:mb-6 text-white/90">
                    Go beyond technical skills with comprehensive behavioral analysis that predicts candidate success and cultural fit.
                  </p>
                  <ul className="space-y-2 sm:space-y-3 md:space-y-4">
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Personality Profiling</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Deep analysis of communication style, problem-solving approach, and work preferences</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Cultural Fit Analysis</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Evaluate alignment with your company values and team dynamics</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Soft Skills Evaluation</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Assess communication, leadership, teamwork, and adaptability</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* AI Evaluation */}
          <section
            ref={(el) => (sectionsRef.current['evaluation'] = el)}
            id="evaluation"
            className="mb-12 sm:mb-16 md:mb-24 scroll-mt-32"
          >
            <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 text-white">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
                <div>
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-6">
                    <Target className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">State-of-the-Art AI Evaluation</h2>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-5 md:mb-6 text-white/90">
                    Leverage cutting-edge AI technology to get objective, data-driven insights about every candidate.
                  </p>
                  <ul className="space-y-2 sm:space-y-3 md:space-y-4">
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Bias-Free Assessment</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Completely objective evaluation based on skills and qualifications, not demographics</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Comprehensive Scoring</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Multi-dimensional scoring across technical, behavioral, and role-specific criteria</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Predictive Analytics</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">AI-powered predictions on job performance and retention likelihood</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/20">
                  <div className="bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-lg overflow-hidden">
                    <img 
                      src= {evalu}
                      alt="State-of-the-Art AI Evaluation" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Dynamic Language */}
          <section
            ref={(el) => (sectionsRef.current['language'] = el)}
            id="language"
            className="mb-12 sm:mb-16 md:mb-24 scroll-mt-32"
          >
            <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 text-white">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
                <div className="order-2 md:order-1">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-lg overflow-hidden">
                      <img 
                        src= {language} 
                        alt="Dynamic Language Switching" 
                        className="w-full h-auto object-contain"
                      />
                    </div>
                  </div>
                </div>
                <div className="order-1 md:order-2">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-6">
                    <Globe className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Dynamic Language Switching</h2>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-5 md:mb-6 text-white/90">
                    Seamlessly switch between languages during interviews to ensure candidates can express themselves clearly.
                  </p>
                  <ul className="space-y-2 sm:space-y-3 md:space-y-4">
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Real-Time Language Detection</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">AI automatically detects when a candidate switches languages and adapts instantly</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">50+ Languages Supported</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Interview candidates in their preferred language from a vast selection</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Contextual Understanding</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Maintains conversation context across language switches</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* WhatsApp Chatbot */}
          <section
            ref={(el) => (sectionsRef.current['chatbot'] = el)}
            id="chatbot"
            className="mb-12 sm:mb-16 md:mb-24 scroll-mt-32"
          >
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 text-white">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
                <div>
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-6">
                    <MessageSquare className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">WhatsApp Chatbot Integration</h2>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-5 md:mb-6 text-white/90">
                    Engage with candidates on their favorite platform. Our WhatsApp chatbot keeps candidates informed and engaged throughout the process.
                  </p>
                  <ul className="space-y-2 sm:space-y-3 md:space-y-4">
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Automated Updates</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Send application status, interview reminders, and next steps automatically</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Instant Query Resolution</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">AI-powered responses to common candidate questions 24/7</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Scheduling Made Easy</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Candidates can schedule interviews directly through WhatsApp</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-lg overflow-hidden">
                    <img 
                      src={WhatsAppChatbotIntegration}
                      alt="WhatsApp Chatbot Integration" 
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Advanced Proctoring */}
          <section
            ref={(el) => (sectionsRef.current['proctoring'] = el)}
            id="proctoring"
            className="mb-12 sm:mb-16 md:mb-24 scroll-mt-32"
          >
            <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 text-white">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
                <div>
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-6">
                    <Shield className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Advanced Proctoring</h2>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-5 md:mb-6 text-white/90">
                    Ensure interview integrity with our comprehensive AI-powered proctoring system that monitors and validates candidate authenticity.
                  </p>
                  <ul className="space-y-2 sm:space-y-3 md:space-y-4">
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Fake Candidate Detection</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Advanced AI algorithms identify proxy candidates and impersonation attempts in real-time</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Plagiarism Detection</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Detect copied or pre-written answers to ensure authentic candidate responses</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Eye Monitoring</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Track eye movements and attention patterns to ensure focused participation</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-1 border border-white/20">
                  <div className="bg-gradient-to-br from-rose-400/20 to-pink-400/20 rounded-lg overflow-hidden">
                    <img 
                      src={plag} 
                      alt="Advanced Proctoring" 
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Free ATS Dashboard */}
          <section
            ref={(el) => (sectionsRef.current['dashboard'] = el)}
            id="dashboard"
            className="mb-12 sm:mb-16 md:mb-24 scroll-mt-32"
          >
            <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 text-white">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
                <div className="order-2 md:order-1">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                    <div className="bg-gradient-to-br from-violet-400/20 to-purple-400/20 rounded-lg overflow-hidden">
                      <img 
                        src={ats} 
                        alt="Advanced ATS" 
                        className="w-full h-auto object-contain"
                      />
                    </div>
                  </div>
                </div>
                <div className="order-1 md:order-2">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-6">
                    <LayoutDashboard className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Universal ATS</h2>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-5 md:mb-6 text-white/90">
                    Manage your entire recruitment pipeline with our powerful, intuitive Applicant Tracking System.
                  </p>
                  <ul className="space-y-2 sm:space-y-3 md:space-y-4">
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Access to all sourcing portals</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Source candidates from all the job portals and social media channels at one go!</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Streamlined Candidate Management</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Effortlessly fetch your applicants from different sourcing portals at one click</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                        <span className="text-[10px] sm:text-xs">✓</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base md:text-lg">Team Collaboration</h3>
                        <p className="text-xs sm:text-sm md:text-base text-white/80">Share reports, shortlist candidates, and collaborate seamlessly with your team</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-center text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Ready to Transform Your Hiring?</h2>
            <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-white/90">
              Join hundreds of companies already using Splixon to hire better, faster.
            </p>
            <Link to="/request-demo">
              <button className="bg-white text-indigo-600 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform">
                Start Free Trial
              </button>
            </Link>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Features;
