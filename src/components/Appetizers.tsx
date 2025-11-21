import { Flame } from 'lucide-react';

function Appetizers() {
  const appetizers = [
    {
      name: 'Chicken Fried Kebab',
      description: 'Crispy golden-fried chicken pieces with aromatic spices',
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070',
      price: '₹249',
      spicy: 'Medium',
    },
    {
      name: 'Tandoori Fish Tikka',
      description: 'Charcoal-grilled fish marinated in yogurt and spices',
      image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=2070',
      price: '₹299',
      spicy: 'Mild',
    },
    {
      name: 'Mutton Seekh Kebab',
      description: 'Minced mutton skewers with herbs and spices',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=2070',
      price: '₹279',
      spicy: 'Hot',
    },
    {
      name: 'Chicken Reshmi Kebab',
      description: 'Tender chicken chunks in creamy marinade',
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2070',
      price: '₹229',
      spicy: 'Mild',
    },
  ];

  return (
    <section className="relative py-24 px-4 md:px-8 bg-gradient-to-br from-red-50 via-stone-50 to-stone-50 overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 pattern-bg opacity-20"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-3 rounded-full mb-6 shadow-lg">
            <Flame size={20} className="text-white" />
            <span className="font-bold tracking-wider uppercase text-sm">Hot & Fresh</span>
          </div>
          
          <h2 className="text-6xl font-bold text-red-900 mb-4 font-serif">
            Signature <span className="text-red-600">Starters</span>
          </h2>
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-px bg-red-400"></div>
            <span className="text-red-500 text-xl">✦</span>
            <div className="w-16 h-px bg-red-400"></div>
          </div>
          
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Begin your culinary journey with our legendary kebabs and traditional appetizers
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {appetizers.map((item, index) => (
            <div 
              key={index} 
              className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-red-200/50"
            >
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-red-300/50 rounded-tr-2xl z-10"></div>
              
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Spice level badge */}
                <div className="absolute top-3 right-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm border ${
                    item.spicy === 'Hot' ? 'bg-red-600/90 text-white border-red-400' :
                    item.spicy === 'Medium' ? 'bg-orange-500/90 text-white border-orange-300' :
                    'bg-green-500/90 text-white border-green-300'
                  }`}>
                    {item.spicy}
                  </span>
                </div>
              </div>
              
              <div className="p-5 bg-gradient-to-b from-white to-stone-50">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-red-900 font-serif pr-2">{item.name}</h3>
                  <span className="text-xl font-bold text-red-600 font-serif whitespace-nowrap">{item.price}</span>
                </div>
                
                <div className="w-8 h-px bg-red-400 mb-3"></div>
                
                <p className="text-stone-600 text-sm mb-4 leading-relaxed">
                  {item.description}
                </p>
                
                <button className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-2.5 rounded-lg font-bold hover:from-red-500 hover:to-red-600 transition-all text-sm uppercase tracking-wider shadow-md">
                  Add to Order
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-gradient-to-r from-red-100 via-red-50 to-red-100 p-8 rounded-2xl shadow-xl border-2 border-red-300">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-red-600 text-xl">✦</span>
            <p className="text-red-900 font-bold tracking-wider uppercase">Special Combo Offer</p>
            <span className="text-red-600 text-xl">✦</span>
          </div>
          <p className="text-stone-700 text-lg">
            Get any <span className="font-bold text-red-900">2 Appetizers + 1 Main Course</span> for just 
          </p>
          <p className="text-4xl font-bold text-red-600 font-serif mt-2">₹599<span className="text-2xl">/-</span></p>
        </div>
      </div>
    </section>
  );
}

export default Appetizers;

