import { X, MapPin, Clock, DollarSign, Check, Zap } from 'lucide-react';
import { type Job } from '../data/jobs';
import { useEffect } from 'react';

interface JobModalProps {
    job: Job | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function JobModal({ job, isOpen, onClose }: JobModalProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen || !job) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-[#020817]/80 backdrop-blur-modal" />

            {/* Modal */}
            <div
                className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-[#0f1729] border border-slate-200 dark:border-[#1e293b] rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-slate-500 dark:text-[#64748b] hover:text-slate-900 dark:hover:text-white transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-[#1e293b]/50"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="p-8">
                    {/* Title */}
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 pr-8">{job.title}</h2>

                    {/* Meta Tags */}
                    <div className="flex flex-wrap gap-3 mb-8">
                        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#1e293b]/50 text-slate-600 dark:text-[#94a3b8] text-sm">
                            <MapPin className="w-4 h-4" />
                            {job.locationType}
                        </span>
                        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#1e293b]/50 text-slate-600 dark:text-[#94a3b8] text-sm">
                            <Clock className="w-4 h-4" />
                            {job.experience}
                        </span>
                        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#1e293b]/50 text-slate-600 dark:text-[#94a3b8] text-sm">
                            <DollarSign className="w-4 h-4" />
                            ${job.salaryMin / 1000}k - ${job.salaryMax / 1000}k
                        </span>
                    </div>

                    {/* About This Role */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">About This Role</h3>
                        <p className="text-slate-600 dark:text-[#94a3b8] leading-relaxed">{job.description}</p>
                    </div>

                    {/* Requirements */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Requirements</h3>
                        <ul className="space-y-2">
                            {job.requirements.map((req, index) => (
                                <li key={index} className="flex items-start gap-3 text-slate-600 dark:text-[#94a3b8]">
                                    <Check className="w-5 h-5 text-cyan-500 dark:text-[#0ea5e9] shrink-0 mt-0.5" />
                                    <span>{req}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Responsibilities */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Responsibilities</h3>
                        <ul className="space-y-2">
                            {job.responsibilities.map((resp, index) => (
                                <li key={index} className="flex items-start gap-3 text-slate-600 dark:text-[#94a3b8]">
                                    <Check className="w-5 h-5 text-cyan-500 dark:text-[#0ea5e9] shrink-0 mt-0.5" />
                                    <span>{resp}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Benefits */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Benefits</h3>
                        <ul className="space-y-2">
                            {job.benefits.map((benefit, index) => (
                                <li key={index} className="flex items-start gap-3 text-slate-600 dark:text-[#94a3b8]">
                                    <Check className="w-5 h-5 text-purple-500 dark:text-[#8b5cf6] shrink-0 mt-0.5" />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Apply Button */}
                    <button className="w-full gradient-bg text-white py-4 rounded-xl font-semibold btn-scale text-lg flex items-center justify-center gap-2">
                        <Zap className="w-5 h-5 fill-current" />
                        Start Interview Session
                    </button>
                </div>
            </div>
        </div>
    );
}
