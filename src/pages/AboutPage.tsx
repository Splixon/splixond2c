import React, { useEffect } from 'react';
import { Linkedin } from 'lucide-react';
import deric from '@/assets/Deric.png';
import kartikeya from '@/assets/Kartikeya.jpg';
import rakshit from '@/assets/Rakshit.png';
import tripathi from '@/assets/Shashwat Tripathi.png';
import shashwat from '@/assets/Shashwat.png';

const teamMembers = [
  {
    name: "Shashwat Pranav",
    role: "CEO & Co-founder",
    details: "B.Tech at IIT Bombay • Business Strategy & Product Development",
    img: shashwat,
    linkedin: "https://www.linkedin.com/in/shashwat-pranav-b5a551217",
  },
  {
    name: "Shashwat Tripathi",
    role: "CTO & Co-founder",
    details: "B.Tech at IIT Bombay • ML & Data Specialist, R&D",
    img: tripathi,
    linkedin: "https://www.linkedin.com/in/shashwat-tripathi-0b71a4287",
  },
  {
    name: "Kartikeya Shukla",
    role: "Backend & System Head & Co-founder",
    details: "B.Tech at IIT Bombay • Microservices & WebSockets",
    img: kartikeya,
    linkedin: "https://www.linkedin.com/in/kartikeya-shukla-6436672a1",
  },
  {
    name: "Rakshit Swami",
    role: "Cloud Infra Head & Co-founder",
    details: "B.Tech at IIT Bombay • DevOps & Server reliability",
    img: rakshit,
    linkedin: "https://www.linkedin.com/in/rakshit-swami-1aa535291?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  },
  {
    name: "Deric Karunesudas",
    role: "Adviser",
    details: "Director of Cyber Security, Elastic • 14+ years of Experience in Sales and Strategy, Serial StartUp Mentor",
    img: deric,
    linkedin: "https://www.linkedin.com/in/derickarunesudas",
  },
];

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-16 px-6 bg-white dark:bg-[#020817] transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
            Transforming Recruitment with <span className="text-cyan-600 dark:text-[#0ea5e9]">AI</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            We're on a mission to make hiring smarter, faster, and more efficient
            for companies and candidates alike.
          </p>
        </div>

        <section className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white underline decoration-cyan-500/30 underline-offset-8">Our Story</h2>
            <div className="space-y-4 text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              <p>
                We are 4 IIT Bombay students who were exploring Artificial Intelligence 
                with a keen intrest and we stumbled upon the current hiring process while applying for our internships. 
                That's when we discovered the critical limitations and problems plaguing the 
                current recruitment landscape.
              </p>
              <p>
                The problems were clear: Very long hiring cycles, interview 
                scheduling conflicts, lack of data-driven approaches, improper evaluation methods, 
                and zero feedback for candidates. We knew AI could solve these challenges.
              </p>
              <p>
                From that moment, there was no looking back. We made it our mission to make 
                hiring effortless for both recruiters and job seekers.
              </p>
              <p>
                Today, our advanced AI system conducts natural, conversational 
                interviews, provides comprehensive behavioral assessments, detects plagiarism and 
                fake candidates, supports 50+ languages with dynamic switching, and delivers 
                bias-free, data-driven evaluations—transforming recruitment into a seamless, 
                intelligent experience.
              </p>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <img
                src="/about-illustration.png"
                alt="About Splixon"
                className="relative w-full max-w-md rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800";
                }}
              />
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section className="py-20 px-6 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-slate-900 dark:text-white">Our Team</h2>
            
            {/* First row - 3 members */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 max-w-5xl mx-auto">
              {teamMembers.slice(0, 3).map((member, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-6 text-center shadow-md 
                             transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02]
                             border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-400"
                >
                  <div className="flex flex-col items-center">
                    {/* Profile Image */}
                    <div className="w-32 h-32 rounded-full overflow-hidden shadow-md border-4 border-cyan-100 dark:border-cyan-900 mb-4 
                                    transition-all duration-300 hover:border-cyan-400 hover:shadow-lg">
                      <img
                        src={member.img}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>

                    {/* Name + Role */}
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{member.name}</h3>
                    <p className="text-cyan-600 dark:text-cyan-400 font-semibold mb-3">{member.role}</p>

                    {/* Details */}
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                      {member.details}
                    </p>

                    {/* LinkedIn Button */}
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-10 h-10 bg-cyan-600 text-white rounded-full hover:bg-cyan-700 transition-colors shadow-md hover:shadow-lg"
                      aria-label="LinkedIn Profile"
                    >
                      <Linkedin size={20} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Second row - 2 members centered */}
            <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {teamMembers.slice(3).map((member, idx) => (
                <div
                  key={idx + 3}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-6 text-center shadow-md 
                             transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02]
                             border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-400"
                >
                  <div className="flex flex-col items-center">
                    {/* Profile Image */}
                    <div className="w-32 h-32 rounded-full overflow-hidden shadow-md border-4 border-cyan-100 dark:border-cyan-900 mb-4 
                                    transition-all duration-300 hover:border-cyan-400 hover:shadow-lg">
                      <img
                        src={member.img}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>

                    {/* Name + Role */}
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{member.name}</h3>
                    <p className="text-cyan-600 dark:text-cyan-400 font-semibold mb-3">{member.role}</p>

                    {/* Details */}
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                      {member.details}
                    </p>

                    {/* LinkedIn Button */}
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-10 h-10 bg-cyan-600 text-white rounded-full hover:bg-cyan-700 transition-colors shadow-md hover:shadow-lg"
                      aria-label="LinkedIn Profile"
                    >
                      <Linkedin size={20} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 px-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-slate-900 dark:text-white">
            Ready to find your next opportunity?
          </h2>
          <a href="/" className="inline-flex h-12 items-center justify-center rounded-xl bg-cyan-600 px-8 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:bg-cyan-700 hover:shadow-cyan-500/40 active:scale-95">
            View Open Roles
          </a>
        </section>
      </div>
    </div>
  );
}
