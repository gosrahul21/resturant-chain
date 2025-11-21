function Footer() {
    return (
      <footer className="relative bg-gradient-to-b from-red-950 to-red-900 text-white py-16 px-4 md:px-8 overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 pattern-bg opacity-10"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/image.png" alt="Karim's Logo" className="h-14 w-14 object-fill rounded-full shadow-xl ring-2 ring-red-400/50" />
                <div>
                  <h3 className="text-2xl font-bold font-serif">KARIM'S</h3>
                  <p className="text-sm text-red-300 tracking-wider">SINCE 1913</p>
                </div>
              </div>
              <p className="text-red-200">
                Experience authentic flavors and legendary hospitality at Karim's Entally, Kolkata.
              </p>
            </div>
  
            <div>
              <h4 className="text-xl font-bold mb-2 font-serif">Quick Links</h4>
              <div className="w-12 h-px bg-red-400 mb-4"></div>
              <ul className="space-y-3 text-red-200">
                <li><a href="#home" className="hover:text-white transition-colors flex items-center gap-2"><span className="text-red-500">✦</span> Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors flex items-center gap-2"><span className="text-red-500">✦</span> About</a></li>
                <li><a href="#menu" className="hover:text-white transition-colors flex items-center gap-2"><span className="text-red-500">✦</span> Menu</a></li>
                <li><a href="#reservation" className="hover:text-white transition-colors flex items-center gap-2"><span className="text-red-500">✦</span> Reservation</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors flex items-center gap-2"><span className="text-red-500">✦</span> Contact</a></li>
              </ul>
            </div>
  
            <div>
              <h4 className="text-xl font-bold mb-2 font-serif">Buffet Timings</h4>
              <div className="w-12 h-px bg-red-400 mb-4"></div>
              <p className="text-red-200 mb-4 text-lg">12:00 PM - 11:45 PM</p>
              <div className="space-y-2 bg-red-900/50 p-4 rounded-lg border border-red-700/50">
                <p className="font-semibold text-lg">Regular: <span className="text-red-300">₹499/-</span></p>
                <p className="font-semibold text-lg">Premium: <span className="text-red-300">₹699/-</span></p>
              </div>
            </div>
          </div>
  
          <div className="border-t border-red-800/50 pt-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-red-500 text-sm">✦</span>
              <p className="text-red-300 text-sm tracking-wider uppercase font-semibold">Heritage Since 1913</p>
              <span className="text-red-500 text-sm">✦</span>
            </div>
            <p className="text-red-200">&copy; {new Date().getFullYear()} Karim's Entally, Kolkata. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  }
  
  export default Footer;
  