import { Star } from 'lucide-react';

function Featured() {
  const featuredDishes = [
    {
      name: 'Signature Mutton Biryani',
      description: 'Aromatic basmati rice layered with tender mutton, infused with saffron and traditional spices',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2070',
      price: '₹399',
      rating: 4.9,
      badge: 'Signature',
    },
    {
      name: 'Chicken Fried Kebab',
      description: 'Crispy golden-fried chicken pieces marinated in secret spices, served with tangy chutney',
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070',
      price: '₹299',
      rating: 4.8,
      badge: 'Popular',
    },
    {
      name: 'Tandoori Fish Tikka',
      description: 'Fresh fish marinated in aromatic spices, char-grilled to perfection with mint chutney',
      image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=2070',
      price: '₹349',
      rating: 4.7,
      badge: "Chef's Special",
    },
  ];

  return (
    <section className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-stone-50 via-white to-stone-50 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-red-200 rounded-full filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-red-200 rounded-full filter blur-3xl opacity-20"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <p className="text-red-600 text-sm tracking-[0.3em] uppercase font-semibold">Our Specialties</p>
            <div className="h-px bg-gradient-to-r from-transparent via-red-400 to-transparent mt-2"></div>
          </div>
          
          <h2 className="text-6xl font-bold text-red-900 mb-4 font-serif">
            Featured <span className="text-red-600">Delicacies</span>
          </h2>
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-px bg-red-400"></div>
            <span className="text-red-500 text-xl">✦</span>
            <div className="w-16 h-px bg-red-400"></div>
          </div>
          
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Handpicked dishes that embody our century-old culinary heritage
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {featuredDishes.map((dish, index) => (
            <div 
              key={index} 
              className="group relative bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-red-200/50"
            >
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-red-300/50 rounded-tr-2xl z-10"></div>
              
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={dish.image} 
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                {/* Badge */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-red-600 to-red-700 px-4 py-1 rounded-full shadow-lg">
                  <span className="text-white text-xs font-bold tracking-wider uppercase">{dish.badge}</span>
                </div>
                
                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                  <Star className="text-red-500 fill-red-500" size={16} />
                  <span className="font-bold text-sm text-red-900">{dish.rating}</span>
                </div>
              </div>
              
              <div className="p-6 relative">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-bold text-red-900 font-serif pr-2">{dish.name}</h3>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-red-600 font-serif">{dish.price}</span>
                  </div>
                </div>
                
                <div className="w-12 h-px bg-red-400 mb-3"></div>
                
                <p className="text-stone-600 mb-5 leading-relaxed text-sm">
                  {dish.description}
                </p>
                
                <button className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-semibold hover:from-red-500 hover:to-red-600 transition-all shadow-md hover:shadow-lg uppercase tracking-wider text-sm">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="#menu"
            className="inline-block bg-gradient-to-r from-red-600 to-red-700 text-white px-10 py-4 rounded-full font-bold text-lg hover:from-red-500 hover:to-red-600 transition-all transform hover:scale-105 shadow-xl uppercase tracking-wider"
          >
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}

export default Featured;

