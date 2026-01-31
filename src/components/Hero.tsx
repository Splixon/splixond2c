import { Brain, Zap, Target } from 'lucide-react';

export default function Hero() {
    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden bg-blue-50 dark:bg-[#020817] transition-colors duration-300">
            {/* Background Glow Effects */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 dark:bg-[#0ea5e9]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 dark:bg-[#8b5cf6]/10 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-4xl mx-auto text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-[#1e293b] bg-white/50 dark:bg-[#0f1729]/50 mb-8 backdrop-blur-sm">
                    <span className="w-2 h-2 rounded-full bg-cyan-500 dark:bg-[#0ea5e9] animate-pulse" />
                    <span className="text-sm text-slate-600 dark:text-[#94a3b8]">AI-Powered Recruitment</span>
                </div>

                {/* Headline */}
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-slate-900 dark:text-white">
                    Your Dream Job is Just{' '}
                    <span className="gradient-text">One AI Interview Away</span>
                </h1>

                {/* Subheadline */}
                <p className="text-lg md:text-xl text-slate-600 dark:text-[#94a3b8] max-w-2xl mx-auto mb-10">
                    Skip the resume black hole. Take a 15-minute AI interview and get matched with leading companies instantly.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                    <button
                        onClick={() => scrollTo('careers')}
                        className="gradient-bg text-white px-8 py-3.5 rounded-lg font-medium btn-scale flex items-center gap-2 w-full sm:w-auto justify-center"
                    >
                        Start AI Interview Now
                        <span className="text-lg">→</span>
                    </button>
                </div>

                {/* Feature Icons */}
                <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-14 h-14 rounded-xl border border-slate-200 dark:border-[#1e293b] bg-white dark:bg-[#0f1729]/50 flex items-center justify-center shadow-sm dark:shadow-none">
                            <Brain className="w-6 h-6 text-slate-600 dark:text-[#94a3b8]" />
                        </div>
                        <span className="text-sm text-slate-500 dark:text-[#64748b]">Smart Analysis</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-14 h-14 rounded-xl border border-slate-200 dark:border-[#1e293b] bg-white dark:bg-[#0f1729]/50 flex items-center justify-center shadow-sm dark:shadow-none">
                            <Zap className="w-6 h-6 text-slate-600 dark:text-[#94a3b8]" />
                        </div>
                        <span className="text-sm text-slate-500 dark:text-[#64748b]">Instant Feedback</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-14 h-14 rounded-xl border border-slate-200 dark:border-[#1e293b] bg-white dark:bg-[#0f1729]/50 flex items-center justify-center shadow-sm dark:shadow-none">
                            <Target className="w-6 h-6 text-slate-600 dark:text-[#94a3b8]" />
                        </div>
                        <span className="text-sm text-slate-500 dark:text-[#64748b]">Precision Match</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
