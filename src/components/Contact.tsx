import { MapPin, Phone, Clock, Instagram, MessageCircle } from 'lucide-react';

function Contact() {
  return (
    <section id="contact" className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-white to-stone-50 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-200 rounded-full filter blur-3xl opacity-20"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <p className="text-red-600 text-sm tracking-[0.3em] uppercase font-semibold">Get In Touch</p>
            <div className="h-px bg-gradient-to-r from-transparent via-red-400 to-transparent mt-2"></div>
          </div>
          
          <h2 className="text-6xl font-bold text-red-900 mb-4 font-serif">Visit <span className="text-red-600">Us</span></h2>
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-px bg-red-400"></div>
            <span className="text-red-500 text-xl">✦</span>
            <div className="w-16 h-px bg-red-400"></div>
          </div>
          
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Come experience the legendary taste of Karim's
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-red-200/50 hover:shadow-2xl transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-red-900" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-900 mb-1 font-serif">Address</h3>
                  <div className="w-8 h-px bg-red-400 mb-3"></div>
                  <p className="text-stone-700">
                    Karim's Entally<br />
                    Entally, Kolkata<br />
                    West Bengal, India
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-xl border border-red-200/50 hover:shadow-2xl transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="text-red-900" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-900 mb-1 font-serif">Hours</h3>
                  <div className="w-8 h-px bg-red-400 mb-3"></div>
                  <p className="text-stone-700">
                    Open Daily<br />
                    12:00 PM - 11:45 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-xl border border-red-200/50 hover:shadow-2xl transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-red-900" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-900 mb-1 font-serif">Contact</h3>
                  <div className="w-8 h-px bg-red-400 mb-3"></div>
                  <p className="text-stone-700">
                    For reservations and inquiries<br />
                    Please use the reservation form
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative bg-gradient-to-br from-red-900 via-red-800 to-red-950 text-white p-8 rounded-2xl shadow-2xl border border-red-700/50 overflow-hidden">
            {/* Decorative corners */}
            <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-red-400/30 rounded-tr-2xl"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-red-400/30 rounded-bl-2xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-4xl font-bold mb-2 font-serif">Follow Us</h3>
              <div className="w-16 h-1 bg-red-400 mb-6"></div>
            <p className="text-lg mb-8">
              Stay updated with our latest offerings, special events, and delicious updates on social media.
            </p>

            <div className="space-y-4">
              <a
                href="https://www.instagram.com/karims_restro_kolkata_entally"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-4 rounded-lg transition-all transform hover:scale-105"
              >
                <Instagram size={32} />
                <div>
                  <p className="font-semibold">Instagram</p>
                  <p className="text-sm text-red-200">@karims_restro_kolkata_entally</p>
                  <p className="text-xs text-red-300">16.4K followers</p>
                </div>
              </a>

              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                <MessageCircle size={32} />
                <div>
                  <p className="font-semibold">Hashtag</p>
                  <p className="text-sm text-red-200">#karimsbuffet</p>
                </div>
              </div>
            </div>

              <div className="mt-8 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-red-400/20">
                <p className="text-sm text-red-100">
                  Join our community of 16,400+ food lovers and never miss an update about our famous buffet!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
