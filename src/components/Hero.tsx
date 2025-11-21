import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

function Hero({}: HeroProps) {
  return (
    <section className="relative h-screen bg-gradient-to-br from-red-900 via-red-800 to-red-950 text-white overflow-hidden">
      {/* Decorative pattern overlay */}
      <div className="absolute inset-0 pattern-bg opacity-30"></div>
      
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2070)',
          opacity: 0.2
        }}
      ></div>
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>

      {/* Decorative red corner ornaments */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-red-400 opacity-40"></div>
      <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-red-400 opacity-40"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-red-400 opacity-40"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-red-400 opacity-40"></div>

      <nav className="relative z-10 flex justify-between items-center px-8 py-6 backdrop-blur-sm bg-black/20">
        <div className="flex items-center gap-4">
          <img src="/image.png" alt="Karim's Logo" className="h-20 w-20 object-fill rounded-full shadow-2xl ring-2 ring-red-500/50" />
          <div>
            <h1 className="text-3xl font-bold font-serif tracking-wider text-red-500">KARIM'S</h1>
            <p className="text-xs text-red-300 tracking-widest">SINCE 1913 • HERITAGE</p>
          </div>
        </div>

        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
          <a href="#home" className="hover:text-red-400 transition-colors uppercase">Home</a>
          <a href="#about" className="hover:text-red-400 transition-colors uppercase">About</a>
          <a href="#menu" className="hover:text-red-400 transition-colors uppercase">Menu</a>
          <a href="#reservation" className="hover:text-red-400 transition-colors uppercase">Reservation</a>
          <a href="#contact" className="hover:text-red-400 transition-colors uppercase">Contact</a>
        </div>
      </nav>

      <div className="relative z-10 flex flex-col items-center justify-center h-[calc(100vh-120px)] text-center px-4">
        {/* Decorative line */}
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent mb-6"></div>
        
        <p className="text-red-400 text-sm tracking-[0.3em] uppercase mb-4 font-serif">Original From Jama Masjid Delhi-6</p>
        
        <h2 className="text-7xl md:text-9xl font-bold mb-4 tracking-tight font-serif">
          <span className="text-red-500">KARIM'S</span>
        </h2>
        
        {/* Decorative flourish */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-red-500"></div>
          <span className="text-red-500 text-2xl">✦</span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-red-500"></div>
        </div>
        
        <p className="text-2xl md:text-3xl mb-2 font-serif text-red-200">Entally, Kolkata</p>
        <p className="text-lg md:text-xl mb-12 text-stone-200 max-w-3xl font-light leading-relaxed">
          Experience over a century of culinary excellence<br/>
          <span className="text-red-400">Authentic Mughlai Cuisine • Traditional Recipes</span>
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <a
            href="#reservation"
            className="bg-red-600 text-white px-10 py-4 rounded-full font-bold hover:bg-red-500 transition-all transform hover:scale-105 shadow-xl uppercase tracking-wider text-sm"
          >
            Reserve Your Table
          </a>
          <a
            href="#menu"
            className="bg-transparent border-2 border-red-500 text-red-400 px-10 py-4 rounded-full font-bold hover:bg-red-500/10 transition-all uppercase tracking-wider text-sm"
          >
            Explore Menu
          </a>
        </div>

        <div className="absolute bottom-8 animate-bounce">
          <ChevronDown size={32} className="text-red-500" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
