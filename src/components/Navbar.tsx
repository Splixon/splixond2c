import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeProvider';
import { Link } from 'react-router-dom';

export default function Navbar() {
    const { theme, setTheme } = useTheme();

    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-6 bg-white/80 dark:bg-[#020817]/80 backdrop-blur-modal border-b border-slate-200 dark:border-[#1e293b] transition-colors duration-300">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Left Side: Logo */}
                <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <img src="/src/assets/logo.png" alt="Splixon" className="w-8 h-8 md:w-9 md:h-9 object-contain dark:brightness-0 dark:invert transition-all duration-300" />
                    <span className="text-xl font-bold text-slate-900 dark:text-white">Splixon</span>
                </Link>

                {/* Right Side Buttons */}
                <div className="flex items-center gap-4">
                    {/* Theme Toggle */}
                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-[#1e293b] text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-[#1e293b]/80 transition-colors"
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? (
                            <Sun className="w-5 h-5" />
                        ) : (
                            <Moon className="w-5 h-5" />
                        )}
                    </button>

                    {/* Login Link */}
                    <a
                        href="https://app.splixon.com/login"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden sm:inline-block text-sm font-medium text-slate-600 dark:text-[#94a3b8] hover:text-cyan-600 dark:hover:text-[#0ea5e9] transition-colors"
                    >
                        Login
                    </a>

                    {/* Register Button - positioned near Login */}
                    <button
                        onClick={() => window.open('https://app.splixon.com/signup', '_blank')}
                        className="relative gradient-bg text-white px-5 py-2.5 rounded-lg font-medium btn-scale overflow-hidden group"
                    >
                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine"></span>
                        <span className="relative z-10">Register</span>
                    </button>

                    {/* Employer View Highlighted Button */}
                    <a
                        href="/employer"
                        className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition-colors rounded-lg border border-slate-200 dark:border-[#1e293b] text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-[#1e293b] hover:text-cyan-600 dark:hover:text-[#0ea5e9]"
                    >
                        For Employers
                    </a>

                    {/* Original View Open Roles - keeping as it's the main "product" action */}
                    {/* Wait, user said "align start ai interview button". In Hero it is aligned. In Nav? */}
                    {/* "put buttons of login and signup". Register = Signup. */}
                    {/* I'll replace "View Open Roles" with "Register" if "View Open Roles" is redundant? */}
                    {/* But "View Open Roles" scrolls to jobs. Register goes to App. */}
                    {/* I will add Register next to it. */}
                    <button
                        onClick={() => scrollTo('careers')}
                        className="hidden md:inline-block border border-slate-200 dark:border-[#1e293b] text-slate-700 dark:text-white bg-slate-50 dark:bg-[#1e293b]/50 px-5 py-2.5 rounded-lg font-medium hover:bg-slate-100 dark:hover:bg-[#1e293b]"
                    >
                        View Open Roles
                    </button>
                </div>
            </div>
        </nav>
    );
}
