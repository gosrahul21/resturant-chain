import { Award, Crown, Users, Clock } from 'lucide-react';

function Heritage() {
  const achievements = [
    {
      icon: Clock,
      number: '110+',
      label: 'Years of Excellence',
      description: 'Since 1913',
    },
    {
      icon: Crown,
      number: '1000+',
      label: 'Daily Guests',
      description: 'Served with love',
    },
    {
      icon: Award,
      number: '50+',
      label: 'Awards Won',
      description: 'Industry recognition',
    },
    {
      icon: Users,
      number: '4',
      label: 'Generations',
      description: 'Family legacy',
    },
  ];

  return (
    <section className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-red-950 to-red-900 text-white overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 pattern-bg opacity-10"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main heritage section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          {/* Left - Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-red-400 to-red-600 rounded-2xl opacity-20 blur-xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-red-400/30">
              <img 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070" 
                alt="Karim's Heritage"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-red-400 text-sm tracking-widest uppercase mb-2">Established</p>
                <p className="text-5xl font-bold font-serif text-red-400">1913</p>
              </div>
            </div>
            {/* Decorative corner */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-red-400 rounded-tl-3xl"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-red-400 rounded-br-3xl"></div>
          </div>

          {/* Right - Content */}
          <div>
            <div className="inline-block mb-4">
              <p className="text-red-400 text-sm tracking-[0.3em] uppercase font-semibold">Our Heritage</p>
              <div className="h-px bg-gradient-to-r from-red-400 to-transparent mt-2"></div>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold mb-6 font-serif text-red-400">
              A Legacy of<br />Culinary Excellence
            </h2>
            
            <div className="w-20 h-1 bg-red-400 mb-6"></div>
            
            <p className="text-lg text-stone-300 leading-relaxed mb-6">
              From the heart of <span className="text-red-400 font-semibold">Jama Masjid, Delhi</span> to the vibrant streets of Kolkata, 
              Karim's has been serving authentic Mughlai cuisine for over a century. Founded in 1913, our recipes 
              have been passed down through generations, preserving the royal flavors of the Mughal era.
            </p>
            
            <p className="text-lg text-stone-300 leading-relaxed mb-8">
              Every dish at Karim's tells a story—a story of tradition, passion, and an unwavering commitment 
              to culinary perfection. Our chefs continue to honor the age-old cooking techniques while delighting 
              modern palates.
            </p>

            <div className="flex items-center gap-4">
              <div className="w-16 h-px bg-red-400"></div>
              <span className="text-red-400 text-xl">✦</span>
              <p className="text-red-400 font-serif italic text-lg">"Taste the royal legacy"</p>
            </div>
          </div>
        </div>

        {/* Stats section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index}
                className="relative bg-gradient-to-br from-red-900/30 to-red-900/30 backdrop-blur-sm p-8 rounded-xl border border-red-400/20 text-center hover:border-red-400/50 transition-all hover:transform hover:scale-105 group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-400/0 to-red-400/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-400/10 flex items-center justify-center border border-red-400/30 group-hover:bg-red-400/20 transition-colors">
                    <Icon className="text-red-400" size={28} strokeWidth={1.5} />
                  </div>
                  <p className="text-4xl font-bold text-red-400 mb-2 font-serif">{item.number}</p>
                  <p className="text-white font-semibold mb-1">{item.label}</p>
                  <p className="text-stone-400 text-sm">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Heritage;

