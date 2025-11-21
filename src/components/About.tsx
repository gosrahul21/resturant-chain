import { Clock, MapPin, Award } from 'lucide-react';

function About() {
  return (
    <section id="about" className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-stone-50 to-white overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 pattern-bg opacity-20"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <p className="text-red-600 text-sm tracking-[0.3em] uppercase font-semibold">Our Legacy</p>
            <div className="h-px bg-gradient-to-r from-transparent via-red-400 to-transparent mt-2"></div>
          </div>
          
          <h2 className="text-6xl font-bold text-red-900 mb-4 font-serif">About <span className="text-red-600">Karim's</span></h2>
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-px bg-red-400"></div>
            <span className="text-red-500 text-xl">✦</span>
            <div className="w-16 h-px bg-red-400"></div>
          </div>
          
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            A legendary culinary experience serving authentic flavors since 1913
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="group bg-white p-8 rounded-2xl shadow-xl text-center hover:shadow-2xl transition-all hover:-translate-y-1 border border-red-200/50">
            <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Clock className="text-red-900" size={32} />
            </div>
            <h3 className="text-xl font-bold text-red-900 mb-2 font-serif">Opening Hours</h3>
            <div className="w-8 h-px bg-red-400 mx-auto mb-3"></div>
            <p className="text-stone-700 font-semibold">12:00 PM - 11:45 PM</p>
            <p className="text-sm text-stone-500 mt-2">Open All Days</p>
          </div>

          <div className="group bg-white p-8 rounded-2xl shadow-xl text-center hover:shadow-2xl transition-all hover:-translate-y-1 border border-red-200/50">
            <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <MapPin className="text-red-900" size={32} />
            </div>
            <h3 className="text-xl font-bold text-red-900 mb-2 font-serif">Location</h3>
            <div className="w-8 h-px bg-red-400 mx-auto mb-3"></div>
            <p className="text-stone-700 font-semibold">Entally</p>
            <p className="text-sm text-stone-500 mt-2">Kolkata, West Bengal</p>
          </div>

          <div className="group bg-white p-8 rounded-2xl shadow-xl text-center hover:shadow-2xl transition-all hover:-translate-y-1 border border-red-200/50">
            <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Award className="text-red-900" size={32} />
            </div>
            <h3 className="text-xl font-bold text-red-900 mb-2 font-serif">Legacy</h3>
            <div className="w-8 h-px bg-red-400 mx-auto mb-3"></div>
            <p className="text-stone-700 font-semibold">Since 1913</p>
            <p className="text-sm text-stone-500 mt-2">110+ Years of Excellence</p>
          </div>
        </div>

        <div className="relative bg-gradient-to-br from-red-900 via-red-800 to-red-950 text-white p-12 rounded-2xl shadow-2xl border border-red-700/50 overflow-hidden">
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-red-400/30 rounded-tl-2xl"></div>
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-red-400/30 rounded-br-2xl"></div>
          
          <div className="relative z-10">
            <h3 className="text-4xl font-bold mb-2 font-serif">Our Story</h3>
            <div className="w-16 h-1 bg-red-400 mb-6"></div>
            <p className="text-lg leading-relaxed mb-4 text-red-50">
              Karim's has been a cornerstone of authentic cuisine for over a century. Our Entally location brings
              the same legendary quality and taste that has made Karim's a household name across India.
            </p>
            <p className="text-lg leading-relaxed text-red-50">
              Experience our famous buffet featuring over 30 delicious items including succulent mutton, tender
              chicken, and fresh fish preparations. Each dish is crafted with traditional recipes passed down
              through generations, using the finest ingredients and authentic spices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
