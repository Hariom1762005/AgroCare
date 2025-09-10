import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, Clock } from 'lucide-react';
import { mockCombos } from '../mock';
import { useCart } from '../context/CartContext';
import { useToast } from '../hooks/use-toast';

const ComboCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const combos = mockCombos;

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % combos.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, combos.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + combos.length) % combos.length);
    setIsAutoPlaying(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % combos.length);
    setIsAutoPlaying(false);
  };

  const handleAddComboToCart = (combo) => {
    // Add combo as a single item to cart
    const comboItem = {
      id: combo.id,
      name: combo.name,
      price: combo.price,
      originalPrice: combo.originalPrice,
      image: combo.image,
      category: 'Combo',
      inStock: true,
      weight: 'Combo Pack',
      isCombo: true,
      items: combo.items
    };

    addToCart(comboItem);
    toast({
      title: "Combo added to cart!",
      description: `${combo.name} has been added to your cart.`,
      duration: 2000,
    });
  };

  return (
    <section className="py-16 bg-gradient-to-br from-green-50 to-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 
            className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Lora, serif' }}
          >
            Special Combo Deals
          </h2>
          <p 
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Save more with our carefully curated combo packages, 
            designed to provide maximum value and nutrition.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Main Carousel */}
          <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {combos.map((combo) => (
                <div key={combo.id} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 lg:p-12">
                    {/* Image */}
                    <div className="relative">
                      <img
                        src={combo.image}
                        alt={combo.name}
                        className="w-full h-64 lg:h-80 object-cover rounded-xl"
                      />
                      {/* Limited Time Badge */}
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Limited Time
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-center space-y-6">
                      <div>
                        <h3 
                          className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3"
                          style={{ fontFamily: 'Lora, serif' }}
                        >
                          {combo.name}
                        </h3>
                        
                        {/* Included Items */}
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">Includes:</h4>
                          <div className="flex flex-wrap gap-2">
                            {combo.items.map((item, index) => (
                              <span 
                                key={index}
                                className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Pricing */}
                        <div className="flex items-center gap-4 mb-4">
                          <span className="text-3xl font-bold text-green-700">₹{combo.price}</span>
                          <span className="text-xl text-gray-500 line-through">₹{combo.originalPrice}</span>
                          <span className="bg-green-200 text-green-800 px-2 py-1 rounded-full text-sm font-semibold">
                            {combo.discount}% OFF
                          </span>
                        </div>

                        {/* Savings */}
                        <div className="text-green-600 font-medium mb-6">
                          You save ₹{combo.savings}!
                        </div>

                        {/* CTA Button */}
                        <button
                          onClick={() => handleAddComboToCart(combo)}
                          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center gap-3"
                        >
                          <ShoppingCart className="h-5 w-5" />
                          Add Combo to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {combos.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  setIsAutoPlaying(false);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentIndex 
                    ? 'bg-green-600 scale-125' 
                    : 'bg-green-200 hover:bg-green-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComboCarousel;