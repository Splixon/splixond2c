const ConversationSection = () => {
  return (
    <section className="bg-[#E6F1FB] py-10 sm:py-14 md:py-20 px-4 sm:px-6 mb-12 sm:mb-16 md:mb-24">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-2 sm:mb-3 px-2">
            Where Conversations Create Careers
          </h2>
          <p className="text-base sm:text-lg text-gray-600 px-4">
            Through conversational, empathetic & adaptive AI by Splixon
          </p>
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
          {/* Left side - features */}
          <div className="space-y-6 sm:space-y-8 md:space-y-10">
            {/* Feature 1 */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold mb-1.5 sm:mb-2">Adaptive Candidate Engagement</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Our adaptive AI tailors conversations in real time, creating engaging and insightful interactions that bring out each candidate's true potential.
              </p>
              <hr className="mt-3 sm:mt-4 border-gray-300" />
            </div>

            {/* Feature 2 */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold mb-1.5 sm:mb-2">Complete Skill Evaluation</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Splixon's AI evaluates past experiences, technical skills, communication, availability and expectations — all in one platform.
              </p>
              <hr className="mt-3 sm:mt-4 border-gray-300" />
            </div>

            {/* Feature 3 */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold mb-1.5 sm:mb-2">Stress-Free Hiring Journey</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                A seamless and professional experience ensuring fairness, consistency and unbiased evaluation for every candidate.
              </p>
            </div>
          </div>

          {/* Right side - image */}
          <div className="flex justify-center mt-6 md:mt-0">
            <img
              src="/illustrations/conversation-ai.png"
              alt="AI Hiring Assistant"
              className="max-w-full rounded-lg shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConversationSection;