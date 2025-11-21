import { useState } from 'react';
import { Calendar, Clock, Users, Phone, User, Mail } from 'lucide-react';
// import { supabase } from '../lib/supabase';

function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    buffetType: 'regular',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
    //   const { error } = await supabase.from('reservations').insert([
    //     {
    //       name: formData.name,
    //       email: formData.email,
    //       phone: formData.phone,
    //       reservation_date: formData.date,
    //       reservation_time: formData.time,
    //       guests: parseInt(formData.guests),
    //       buffet_type: formData.buffetType,
    //     },
    //   ]);

    //   if (error) throw error;

      setMessage({
        type: 'success',
        text: 'Reservation submitted successfully! We will confirm shortly.',
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        buffetType: 'regular',
      });
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'Failed to submit reservation. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="reservation" className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-stone-50 to-white overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 pattern-bg opacity-20"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <p className="text-red-600 text-sm tracking-[0.3em] uppercase font-semibold">Book A Table</p>
            <div className="h-px bg-gradient-to-r from-transparent via-red-400 to-transparent mt-2"></div>
          </div>
          
          <h2 className="text-6xl font-bold text-red-900 mb-4 font-serif">Reserve Your <span className="text-red-600">Table</span></h2>
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-px bg-red-400"></div>
            <span className="text-red-500 text-xl">✦</span>
            <div className="w-16 h-px bg-red-400"></div>
          </div>
          
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Book your dining experience at Karim's Entally
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border border-red-200/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  <div className="flex items-center gap-2">
                    <User size={18} />
                    Full Name
                  </div>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-red-900 focus:border-transparent outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  <div className="flex items-center gap-2">
                    <Mail size={18} />
                    Email
                  </div>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-red-900 focus:border-transparent outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  <div className="flex items-center gap-2">
                    <Phone size={18} />
                    Phone Number
                  </div>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-red-900 focus:border-transparent outline-none transition-all"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  <div className="flex items-center gap-2">
                    <Users size={18} />
                    Number of Guests
                  </div>
                </label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-red-900 focus:border-transparent outline-none transition-all"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  <div className="flex items-center gap-2">
                    <Calendar size={18} />
                    Date
                  </div>
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-red-900 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  <div className="flex items-center gap-2">
                    <Clock size={18} />
                    Time
                  </div>
                </label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  min="12:00"
                  max="23:45"
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-red-900 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-3">Buffet Type</label>
              <div className="grid md:grid-cols-2 gap-4">
                <label
                  className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    formData.buffetType === 'regular'
                      ? 'border-red-900 bg-red-50'
                      : 'border-stone-300 hover:border-red-300'
                  }`}
                >
                  <div>
                    <p className="font-semibold text-stone-900">Regular Buffet</p>
                    <p className="text-2xl font-bold text-red-900">₹499/-</p>
                  </div>
                  <input
                    type="radio"
                    name="buffetType"
                    value="regular"
                    checked={formData.buffetType === 'regular'}
                    onChange={handleChange}
                    className="w-5 h-5 text-red-900"
                  />
                </label>

                <label
                  className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    formData.buffetType === 'premium'
                      ? 'border-red-900 bg-red-50'
                      : 'border-stone-300 hover:border-red-300'
                  }`}
                >
                  <div>
                    <p className="font-semibold text-stone-900">Premium Buffet</p>
                    <p className="text-2xl font-bold text-red-900">₹699/-</p>
                  </div>
                  <input
                    type="radio"
                    name="buffetType"
                    value="premium"
                    checked={formData.buffetType === 'premium'}
                    onChange={handleChange}
                    className="w-5 h-5 text-red-900"
                  />
                </label>
              </div>
            </div>

            {message && (
              <div
                className={`p-4 rounded-lg ${
                  message.type === 'success'
                    ? 'bg-green-50 text-green-800 border border-green-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                {message.text}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-4 rounded-lg font-bold hover:from-red-500 hover:to-red-600 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg uppercase tracking-wider"
            >
              {loading ? 'Submitting...' : 'Reserve Table'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Reservation;
