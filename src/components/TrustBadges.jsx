import React from 'react';
import { Leaf, Shield, Truck, Heart } from 'lucide-react';
import { trustBadges } from '../mock';

const TrustBadges = () => {
  const iconMap = {
    Leaf,
    Shield,
    Truck,
    Heart
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 
            className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Lora, serif' }}
          >
            Why Choose AgroCare Organic?
          </h2>
          <p 
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            We're committed to bringing you the finest organic products with complete transparency and care.
          </p>
        </div>

        {/* Trust Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustBadges.map((badge, index) => {
            const IconComponent = iconMap[badge.icon];
            
            return (
              <div 
                key={index}
                className="group text-center p-6 rounded-xl bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 text-white rounded-full mb-4 group-hover:bg-green-700 transition-colors duration-300">
                  <IconComponent className="h-8 w-8" />
                </div>

                {/* Title */}
                <h3 
                  className="text-xl font-semibold text-gray-900 mb-2"
                  style={{ fontFamily: 'Lora, serif' }}
                >
                  {badge.title}
                </h3>

                {/* Description */}
                <p 
                  className="text-gray-600"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Trust Elements */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Farm to Table */}
          <div className="text-center p-6">
            <div className="text-4xl font-bold text-green-600 mb-2" style={{ fontFamily: 'Lora, serif' }}>
              24-48hrs
            </div>
            <div className="text-gray-900 font-semibold mb-1">Farm to Table</div>
            <div className="text-gray-600 text-sm">Ultra-fresh delivery guaranteed</div>
          </div>

          {/* Zero Pesticides */}
          <div className="text-center p-6">
            <div className="text-4xl font-bold text-green-600 mb-2" style={{ fontFamily: 'Lora, serif' }}>
              0%
            </div>
            <div className="text-gray-900 font-semibold mb-1">Pesticides</div>
            <div className="text-gray-600 text-sm">Completely chemical-free products</div>
          </div>

          {/* Customer Satisfaction */}
          <div className="text-center p-6">
            <div className="text-4xl font-bold text-green-600 mb-2" style={{ fontFamily: 'Lora, serif' }}>
              98%
            </div>
            <div className="text-gray-900 font-semibold mb-1">Satisfaction Rate</div>
            <div className="text-gray-600 text-sm">Happy customers love our quality</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;