import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Linkedin } from "lucide-react";
import deric from "@/assets/Deric.png";
import kartikeya from "@/assets/Kartikeya.jpg";
import rakshit from "@/assets/Rakshit.png";
import tripathi from "@/assets/Shashwat Tripathi.png";
import shashwat from "@/assets/Shashwat.png";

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
    details:
      "Director of Cyber Security, Elastic • 14+ years of Experience in Sales and Strategy, Serial StartUp Mentor",
    img: deric,
    linkedin: "https://www.linkedin.com/in/derickarunesudas",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* ✅ Global Header */}
      <Header />

      <main className="pt-24"> {/* add top padding to offset fixed header */}
        {/* Hero */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Transforming Recruitment with <span className="text-blue-600">AI</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're on a mission to make hiring smarter, faster, and more efficient
              for companies of all sizes.
            </p>
          </div>
        </section>

        {/* About Splixon */}
        <section className="py-12 px-6 bg-white">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Story</h2>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                We are 4 IIT Bombay students who were exploring Artificial Intelligence 
                with a keen intrest and we stumbled upon the current hiring process while applying for our internships. 
                That's when we discovered the critical limitations and problems plaguing the 
                current recruitment landscape.
                <br />
                <br />
                The problems were clear: Very long hiring cycles, interview 
                scheduling conflicts, lack of data-driven approaches, improper evaluation methods, 
                and zero feedback for candidates. We knew AI could solve these challenges.
                <br />
                From that moment, there was no looking back. We made it our mission to make 
                hiring effortless for both recruiters and job seekers.
                <br />
                <br />
                Today, our advanced AI system conducts natural, conversational 
                interviews, provides comprehensive behavioral assessments, detects plagiarism and 
                fake candidates, supports 50+ languages with dynamic switching, and delivers 
                bias-free, data-driven evaluations—transforming recruitment into a seamless, 
                intelligent experience.
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src="/about-illustration.png"
                alt="About Splixon"
                className="w-full max-w-400 rounded-xl shadow-lg"
              />
            </div>
          </div>
        </section>

{/* Our Team */}
<section className="py-20 px-6 bg-background">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-12">Our Team</h2>
    
    {/* First row - 3 members */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 max-w-5xl mx-auto">
      {teamMembers.slice(0, 3).map((member, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl p-6 text-center shadow-md 
                     transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02]
                     border border-gray-100 hover:border-blue-200"
        >
          <div className="flex flex-col items-center">
            {/* Profile Image */}
            <div className="w-32 h-32 rounded-full overflow-hidden shadow-md border-4 border-blue-100 mb-4 
                            transition-all duration-300 hover:border-blue-400 hover:shadow-lg">
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>

            {/* Name + Role */}
            <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
            <p className="text-blue-600 font-semibold mb-3">{member.role}</p>

            {/* Details */}
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              {member.details}
            </p>

            {/* LinkedIn Button */}
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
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
          className="bg-white rounded-2xl p-6 text-center shadow-md 
                     transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02]
                     border border-gray-100 hover:border-blue-200"
        >
          <div className="flex flex-col items-center">
            {/* Profile Image */}
            <div className="w-32 h-32 rounded-full overflow-hidden shadow-md border-4 border-blue-100 mb-4 
                            transition-all duration-300 hover:border-blue-400 hover:shadow-lg">
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>

            {/* Name + Role */}
            <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
            <p className="text-blue-600 font-semibold mb-3">{member.role}</p>

            {/* Details */}
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              {member.details}
            </p>

            {/* LinkedIn Button */}
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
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

        {/* Call to Action */}
        <section className="py-16 px-6 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              Ready to transform your hiring process?
            </h2>
            <Link to="/request-demo">
                <button className="px-8 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">
                Get Started
                </button>
            </Link>
          </div>
        </section>
      </main>

      {/* ✅ Global Footer */}
      <Footer />
    </div>
  );
};

export default About;