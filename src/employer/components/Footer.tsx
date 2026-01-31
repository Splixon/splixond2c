const Footer = () => {
  return (
    <footer className="bg-[#5CA5F5] text-black py-10 sm:py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top tagline */}
        <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mb-6 sm:mb-8 leading-snug">
          Splixon isn't just hiring faster 🚀 <br />
          it's hiring smarter, 💡 <br />
          fairer, and for the future.
        </div>

        <hr className="border-black/40 mb-6 sm:mb-8 md:mb-10" />

        {/* Footer grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr,0.5fr,0.5fr,0.5fr] gap-6 sm:gap-8 text-sm">
          {/* About Splixon */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-bold mb-2 sm:mb-3 text-base sm:text-sm">About Splixon</h3>
            <p className="text-black/80 leading-relaxed text-sm">
              Splixon is revolutionizing the hiring process with cutting-edge
              machine learning and AI technology. Our innovative software not only
              automates recruitment but also features AI-powered interviews as a
              core component. By leveraging advanced algorithms, we streamline
              candidate selection, making the process faster, more efficient, and
              cost-effective.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold mb-2 sm:mb-3 text-base sm:text-sm">Company</h3>
            <ul className="space-y-1.5 sm:space-y-2 text-black/80 text-sm">
              <li><a href="#" className="hover:underline">About</a></li>
              <li><a href="#" className="hover:underline">Pricing</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-bold mb-2 sm:mb-3 text-base sm:text-sm">Help</h3>
            <ul className="space-y-1.5 sm:space-y-2 text-black/80 text-sm">
              <li><a href="#" className="hover:underline">Customer Support</a></li>
              <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
              <li><a href="#" className="hover:underline">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-2 sm:mb-3 text-base sm:text-sm">Contact</h3>
            <ul className="space-y-1.5 sm:space-y-2 text-black/80 text-sm">
              <li>Email us:</li>
              <li>
                <a href="mailto:contact@splixon.com" className="underline hover:text-black">
                  contact@splixon.com
                </a>
              </li>
              <li>Connect with us:</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;