import { Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 dark:border-[#1e293b] py-10 px-6 mt-auto bg-slate-50 dark:bg-[#020817] transition-colors duration-300">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Logo */}
                <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
                    <div className="flex items-center gap-2">
                        <img src="/src/assets/logo.png" alt="Splixon" className="w-8 h-8 md:w-9 md:h-9 object-contain opacity-90 hover:opacity-100 transition-all dark:brightness-0 dark:invert dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]" />
                        <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Splixon</span>
                    </div>
                </div>

                {/* Company Section */}
                <div className="flex flex-col gap-3">
                    <span className="font-semibold text-slate-900 dark:text-white text-sm uppercase tracking-wider">Company</span>
                    <div className="flex flex-col gap-2">
                        <Link to="/about" className="text-slate-500 dark:text-[#94a3b8] hover:text-cyan-600 dark:hover:text-[#0ea5e9] transition-colors text-sm font-medium">
                            About Us
                        </Link>
                    </div>
                </div>

                {/* Contact Section */}
                <div className="flex flex-col gap-3 text-sm text-slate-500 dark:text-[#94a3b8]">
                    <span className="font-semibold text-slate-900 dark:text-white uppercase tracking-wider">Contact</span>
                    <div className="flex flex-col gap-1">
                        <span>Email us:</span>
                        <a href="mailto:contact@splixon.com" className="hover:text-cyan-600 dark:hover:text-[#0ea5e9] transition-colors font-medium">
                            contact@splixon.com
                        </a>
                    </div>
                </div>

                {/* Social Icons - Connect with us */}
                <div className="flex flex-col items-center md:items-end gap-2">
                    <span className="text-xs text-slate-400 font-medium">Connect with us:</span>
                    <div className="flex items-center gap-4">
                        <a
                            href="https://www.instagram.com/splixon.ai?igsh=aDNwYTlwM283ODRi"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full border border-slate-200 dark:border-[#1e293b] bg-white dark:bg-[#0f1729] flex items-center justify-center text-slate-500 dark:text-[#64748b] hover:text-pink-600 dark:hover:text-pink-500 hover:border-pink-500/30 dark:hover:border-pink-500/30 transition-all shadow-sm hover:shadow-md"
                        >
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a
                            href="https://www.linkedin.com/company/splixonai/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full border border-slate-200 dark:border-[#1e293b] bg-white dark:bg-[#0f1729] flex items-center justify-center text-slate-500 dark:text-[#64748b] hover:text-blue-600 dark:hover:text-blue-500 hover:border-blue-500/30 dark:hover:border-blue-500/30 transition-all shadow-sm hover:shadow-md"
                        >
                            <Linkedin className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
