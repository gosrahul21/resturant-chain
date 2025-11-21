function Gallery() {
  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2070',
      title: 'Signature Mutton Biryani',
    },
    {
      url: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070',
      title: 'Crispy Chicken Kebab',
    },
    {
      url: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=2070',
      title: 'Grilled Fish Tikka',
    },
    {
      url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=2070',
      title: 'Mutton Korma',
    },
    {
      url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=2070',
      title: 'Tandoori Platter',
    },
    {
      url: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=2070',
      title: 'Seekh Kebab Roll',
    },
    {
      url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=2070',
      title: 'Traditional Kheer',
    },
    {
      url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2070',
      title: 'Butter Chicken',
    },
  ];

  return (
    <section className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-white via-stone-50 to-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-red-200 rounded-full filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-red-200 rounded-full filter blur-3xl opacity-20"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <p className="text-red-600 text-sm tracking-[0.3em] uppercase font-semibold">Visual Delights</p>
            <div className="h-px bg-gradient-to-r from-transparent via-red-400 to-transparent mt-2"></div>
          </div>
          
          <h2 className="text-6xl font-bold text-red-900 mb-4 font-serif">
            Food <span className="text-red-600">Gallery</span>
          </h2>
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-px bg-red-400"></div>
            <span className="text-red-500 text-xl">✦</span>
            <div className="w-16 h-px bg-red-400"></div>
          </div>
          
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            A visual celebration of our culinary artistry and heritage
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div 
              key={index} 
              className="group relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-red-200/50 hover:border-red-400/70"
            >
              <img 
                src={image.url} 
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-red-300/70 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="w-12 h-px bg-red-400 mb-3"></div>
                  <h3 className="text-white text-xl md:text-2xl font-bold font-serif">{image.title}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-red-400 text-xs">✦</span>
                    <p className="text-red-300 text-xs tracking-wider uppercase">Signature Recipe</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center bg-gradient-to-r from-red-50 via-white to-red-50 p-8 rounded-2xl border border-red-200 shadow-md">
          <p className="text-stone-700 text-lg mb-2">
            Follow our culinary journey on Instagram
          </p>
          <a href="#" className="inline-flex items-center gap-2 text-red-600 font-bold hover:text-red-700 transition-colors text-xl font-serif">
            <span>✦</span>
            @karimskolkata
            <span>✦</span>
          </a>
          <p className="text-stone-600 text-sm mt-2">For daily updates and special offers</p>
        </div>
      </div>
    </section>
  );
}

export default Gallery;

