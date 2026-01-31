import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface JobCard {
  title: string;
  description: string;
  interviewLink: string;
}

const jobCards: JobCard[] = [
  {
    title: "Sales Executive",
    description:
      "Identifying and contacting potential customers, presenting and demonstrating products or services, negotiating and closing deals, and maintaining relationships with new and existing clients.",
    interviewLink: "http://app.splixon.com/interview-lobby/4d3366e6-b2cc-44ee-98fe-ea3a1c50524e",
  },
  {
    title: "Backend Developer",
    description:
      "Build scalable APIs with Node.js, Express, and MongoDB. Handle data and authentication.",
    interviewLink: "http://app.splixon.com/interview-lobby/857d3253-4050-4a29-ac41-60376d75b729",
  },
  {
    title: "Corporate Finance Associate",
    description:  
      "Support financial planning, analysis, and decision-making by preparing financial reports, analyzing data, and managing budgets.",
    interviewLink: "http://app.splixon.com/interview-lobby/c6ffbb33-e3c6-4903-bdbd-f25f81a93395",
  },
  {
    title: "Inventory Manager",
    description:
      "Maintain optimal stock levels by monitoring inventory, accurately tracking it, and managing the ordering and replenishment processes to meet demand while minimizing costs.",
    interviewLink: "http://app.splixon.com/interview-lobby/1f9e7e61-6d1c-4a30-acaf-a6b61de8f821",
  },
  {
    title: "Senior Recruiter",
    description:
      "Leading the end-to-end recruitment process, developing and executing strategic hiring plans, and partnering with senior leadership and hiring managers.",
    interviewLink: "http://app.splixon.com/interview-lobby/a30f2c81-d830-40c1-9b15-b454dde04d8a",
  },
];

const TestInterview: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        <h1 className="text-4xl font-bold text-center mb-10">
          Choose a Role & Test the Interview
        </h1>

        {/* Job Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobCards.map((job, index) => (
            <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 shadow-md border border-gray-100 
                            rounded-2xl p-6 flex flex-col justify-between 
                            hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] 
                            transition-transform transition-shadow duration-300 ease-out"
            >

              <div>
                <h2 className="text-xl font-semibold mb-3">{job.title}</h2>
                <p className="text-gray-600 mb-4">{job.description}</p>
              </div>

              <a
                href={job.interviewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg 
                            transition-colors duration-200 hover:shadow-md text-center block"
                >
                Give Interview
                </a>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TestInterview;