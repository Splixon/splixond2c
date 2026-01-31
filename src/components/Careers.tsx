import { useState } from 'react';
import { Briefcase } from 'lucide-react';
import { jobs, type Job } from '../data/jobs';
import JobCard from './JobCard';
import JobModal from './JobModal';

export default function Careers() {
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [visibleJobsCount, setVisibleJobsCount] = useState(4);

    const handleViewDetails = (job: Job) => {
        setSelectedJob(job);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedJob(null);
    };

    const handleShowMore = () => {
        setVisibleJobsCount(prev => prev + 4);
    };

    const visibleJobs = jobs.slice(0, visibleJobsCount);
    const hasMoreJobs = visibleJobsCount < jobs.length;

    return (
        <section id="careers" className="py-24 px-6 bg-white dark:bg-[#020817] transition-colors duration-300">
            <div className="max-w-5xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-[#1e293b] bg-slate-50 dark:bg-[#0f1729]/50 mb-6">
                        <Briefcase className="w-4 h-4 text-[#0ea5e9]" />
                        <span className="text-sm text-slate-600 dark:text-[#94a3b8]">Live AI Challenges</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
                        Available Roles for <span className="gradient-text">Immediate Interview</span>
                    </h2>
                    <p className="text-slate-600 dark:text-[#94a3b8] text-lg max-w-xl mx-auto">
                        Select a role below to start your AI-led technical assessment. Get instantaneous feedback and job offers.
                    </p>
                </div>

                {/* Job Listings */}
                <div className="space-y-4">
                    {visibleJobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            onViewDetails={handleViewDetails}
                        />
                    ))}
                </div>

                {/* Show More Button */}
                {hasMoreJobs && (
                    <div className="flex justify-center mt-8">
                        <button
                            onClick={handleShowMore}
                            className="px-8 py-3 rounded-lg border border-slate-200 dark:border-[#1e293b] text-slate-700 dark:text-white bg-slate-50 dark:bg-[#1e293b]/50 hover:bg-slate-100 dark:hover:bg-[#1e293b] font-medium transition-all btn-scale"
                        >
                            Show More Jobs
                        </button>
                    </div>
                )}

                {jobs.length === 0 && (
                    <div className="text-center py-12 text-slate-500 dark:text-[#64748b]">
                        No positions available at the moment.
                    </div>
                )}
            </div>

            {/* Job Modal */}
            <JobModal
                job={selectedJob}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
            />
        </section>
    );
}
