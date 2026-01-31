import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname === "/") {
      // Already on home → scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-200/50 z-50 shadow-sm">
      <nav className="flex items-center justify-between py-3 md:py-4 px-4 sm:px-6 md:px-10 lg:px-20">

        {/* Logo + Brand */}
        <a
          href="/"
          onClick={handleLogoClick}
          className="flex items-center space-x-2 text-xl md:text-2xl font-bold text-foreground cursor-pointer hover:opacity-80 transition-opacity z-50"
        >
          <img src={logo} alt="Splixon Logo" className="h-7 w-auto md:h-8" />
          <span>Splixon</span>
        </a>

        {/* Center Nav Links */}
        <div className="flex-1 flex justify-center">
          <div className="hidden md:flex items-center space-x-1">
            <Link
              to="/"
              className={`text-gray-700 hover:text-gray-900 hover:bg-gray-100 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium relative group${location.pathname === '/' ? ' bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 font-bold' : ''}`}
            >
              Home
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
            </Link>
            <Link
              to="/features"
              className={`text-gray-700 hover:text-gray-900 hover:bg-gray-100 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium relative group${location.pathname === '/features' ? ' bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 font-bold' : ''}`}
            >
              Features
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
            </Link>
            <Link
              to="/about"
              className={`text-gray-700 hover:text-gray-900 hover:bg-gray-100 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium relative group${location.pathname === '/about' ? ' bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 font-bold' : ''}`}
            >
              About
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
            </Link>
          </div>
        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center space-x-3">
          {/* Candidate View Toggle (Highlighted Employer Button replacement) */}
          <a
            href="/"
            className="hidden lg:inline-flex items-center text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors mr-2"
          >
            For Job Seekers
          </a>

          {/* Login Button */}
          <a
            href="https://app.splixon.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-indigo-600 font-medium text-sm transition-colors"
          >
            Login
          </a>

          {/* Sign Up / Talk to Us */}
          <Button
            onClick={() => navigate("/request-demo")}
            className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 px-5 py-2 text-sm font-semibold transition-all duration-300 rounded-full overflow-hidden group shadow-md hover:shadow-lg transform hover:scale-105"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shine"></span>
            <span className="relative z-10 flex items-center space-x-1">
              <span>Talk to us</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Header;