import React, { useState, useEffect } from "react";

const Hero = ({ products }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [products.length]);

  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden bg-[#1A1A1A]">
      {products.map((product, index) => (
        <div
          key={product.id}
          className="absolute inset-0 w-full transition-all duration-1000 ease-out"
          style={{
            transform: `translateX(${100 * (index - currentIndex)}%)`,
          }}
        >
          
          <div className="absolute right-0 top-0 w-[60%] h-full">
            <img 
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent"></div>

          <div className="absolute top-1/2 -translate-y-1/2 left-8 md:left-16 text-white p-6 max-w-lg">
            <div className="overflow-hidden mb-2">
              <span className="text-[rgb(239,149,15)] text-sm tracking-wider font-medium">PREMIUM COLLECTION</span>
            </div>
            <div className="overflow-hidden">
              <h2 className="text-4xl md:text-6xl font-bold mb-4 animate-slideRight">
                <span className="text-white">{product.title}</span>
              </h2>
            </div>
            <p className="text-sm md:text-base mb-6 text-gray-300 line-clamp-3 animate-fadeIn">
              {product.description}
            </p>
            <p className="text-2xl font-semibold mb-8 animate-fadeIn">
              <span className="text-[rgb(240,154,5)]">₹{product.price}</span>
            </p>
            <button className="px-8 py-3 bg-[rgb(224,138,26)] text-white font-semibold rounded-full 
              shadow-lg hover:bg-[rgba(238,119,14,0.83)] transition-all duration-300 
              transform hover:scale-105 animate-fadeIn">
              Explore Now
            </button>
          </div>
        </div>
      ))}

      {/* Enhanced Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 
              ${index === currentIndex 
                ? "w-8 bg-[#b63c08]" 
                : "bg-gray-400 hover:bg-[#C6A355]/60"}`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Hero;