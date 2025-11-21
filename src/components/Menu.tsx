import { Utensils, Flame, Fish } from 'lucide-react';

function Menu() {
  const menuCategories = [
    {
      name: 'Mutton',
      icon: Flame,
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=2070',
      items: [
        'Mutton Biryani',
        'Mutton Korma',
        'Mutton Rogan Josh',
        'Mutton Seekh Kabab',
        'Mutton Reshmi Kabab',
        'Mutton Kathi Roll',
        'Mutton Curry',
        'Mutton Keema',
      ],
    },
    {
      name: 'Chicken',
      icon: Utensils,
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2070',
      items: [
        'Chicken Biryani',
        'Butter Chicken',
        'Chicken Tikka Masala',
        'Tandoori Chicken',
        'Chicken Seekh Kabab',
        'Chicken Reshmi Kabab',
        'Chicken Kathi Roll',
        'Chicken Curry',
      ],
    },
    {
      name: 'Fish',
      icon: Fish,
      image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=2070',
      items: [
        'Fish Fry',
        'Fish Curry',
        'Fish Biryani',
        'Fish Tikka',
        'Prawn Masala',
        'Fish Kalia',
        'Bhetki Paturi',
        'Chingri Malai Curry',
      ],
    },
  ];

  return (
    <section id="menu" className="relative py-24 px-4 md:px-8 bg-gradient-to-br from-stone-100 via-white to-stone-100 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pattern-bg opacity-30"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <p className="text-red-600 text-sm tracking-[0.3em] uppercase font-semibold">Authentic Mughlai</p>
            <div className="h-px bg-gradient-to-r from-transparent via-red-400 to-transparent mt-2"></div>
          </div>
          
          <h2 className="text-6xl font-bold text-red-900 mb-4 font-serif">
            Our Buffet <span className="text-red-600">Collection</span>
          </h2>
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-px bg-red-400"></div>
            <span className="text-red-500 text-xl">✦</span>
            <div className="w-16 h-px bg-red-400"></div>
          </div>
          
          <p className="text-xl text-stone-600 max-w-2xl mx-auto mb-8">
            Over 30 exquisite dishes prepared with time-honored recipes
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {menuCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <div key={idx} className="group relative bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 border-red-200/50">
                {/* Decorative corner ornaments */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-red-300/50 rounded-tl-2xl z-10"></div>
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-red-300/50 rounded-br-2xl z-10"></div>
                
                <div className="relative h-52 overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  
                  {/* Icon and title */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center shadow-xl border-2 border-white/50">
                      <Icon className="text-white" size={26} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-white font-serif">{category.name}</h3>
                      <p className="text-red-200 text-xs tracking-wider uppercase">Delicacies</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-7 bg-gradient-to-b from-white to-stone-50">
                  <ul className="space-y-3">
                    {category.items.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 group/item">
                        <span className="text-red-600 mt-1 font-bold">✦</span>
                        <span className="text-stone-700 group-hover/item:text-red-900 transition-colors">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {/* Buffet pricing - less prominent */}
          <div className="bg-gradient-to-br from-red-50 to-stone-50 p-6 rounded-xl border border-red-200 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-red-500 text-sm">✦</span>
              <p className="text-red-900 font-bold tracking-wider uppercase text-sm">Buffet Options</p>
            </div>
            <div className="flex justify-around items-center">
              <div className="text-center">
                <p className="text-xs text-stone-600 mb-1 uppercase tracking-wide">Regular</p>
                <p className="text-2xl font-bold text-red-900 font-serif">₹499</p>
              </div>
              <div className="w-px h-12 bg-red-300"></div>
              <div className="text-center">
                <p className="text-xs text-stone-600 mb-1 uppercase tracking-wide">Premium</p>
                <p className="text-2xl font-bold text-red-600 font-serif">₹699</p>
              </div>
            </div>
          </div>
          
          {/* Important note */}
          <div className="bg-gradient-to-br from-stone-50 to-red-50 p-6 rounded-xl border border-red-200 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-red-500 text-sm">✦</span>
              <p className="text-red-900 font-bold tracking-wider uppercase text-sm">What's Included</p>
            </div>
            <p className="text-stone-700">
              Complimentary <span className="font-semibold text-red-900">Naan, Rice & Traditional Desserts</span> with all buffets. Menu items may vary by season.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Menu;
