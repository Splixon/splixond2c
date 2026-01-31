import { MapPin, Clock, DollarSign, Calendar, ArrowRight } from 'lucide-react';
import { type Job } from '../data/jobs';

interface JobCardProps {
    job: Job;
    onViewDetails: (job: Job) => void;
}

export default function JobCard({ job, onViewDetails }: JobCardProps) {
    const formatSalary = (min: number, max: number) => {
        return `$${min / 1000}k - $${max / 1000}k`;
    };

    return (
        <div className="border border-slate-200 dark:border-[#1e293b] rounded-xl p-6 bg-white dark:bg-[#0f1729]/30 hover:bg-slate-50 dark:hover:bg-[#0f1729]/50 transition-all hover:border-cyan-500/30 dark:hover:border-[#0ea5e9]/30 card-glow shadow-sm dark:shadow-none">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-cyan-500/10 dark:bg-[#0ea5e9]/10 text-cyan-600 dark:text-[#0ea5e9] border border-cyan-500/20 dark:border-[#0ea5e9]/20">
                    {job.department}
                </span>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-slate-100 dark:bg-[#0f1729] border border-slate-200 dark:border-[#1e293b] text-slate-500 dark:text-[#94a3b8]">
                    {job.type}
                </span>
            </div>

            {/* Title and Details Row */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">{job.title}</h3>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-[#64748b]">
                        <span className="flex items-center gap-1.5">
                            <MapPin className="w-4 h-4" />
                            {job.locationType}{job.locationType !== 'Remote' && ` · ${job.location}`}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4" />
                            {job.experience}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <DollarSign className="w-4 h-4" />
                            {formatSalary(job.salaryMin, job.salaryMax)}
                        </span>
                        <span className="flex items-center gap-1.5 font-medium text-cyan-600 dark:text-[#0ea5e9]">
                            <Calendar className="w-4 h-4" />
                            {job.interviewDuration} Interview
                        </span>
                    </div>
                </div>

                {/* View Details Button */}
                <button
                    onClick={() => onViewDetails(job)}
                    className="flex items-center gap-2 text-cyan-600 dark:text-[#0ea5e9] hover:text-cyan-700 dark:hover:text-[#38bdf8] transition-colors font-semibold shrink-0"
                >
                    Take AI Interview
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
