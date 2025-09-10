import React from 'react';
import { Leaf, Shield, Heart, Sprout, Sun, Droplets } from 'lucide-react';

const WhyOrganic = () => {
  const benefits = [
    {
      icon: Leaf,
      title: "No Harmful Chemicals",
      description: "Grown without synthetic pesticides, herbicides, or fertilizers that can harm your health and the environment.",
      color: "text-green-600"
    },
    {
      icon: Heart,
      title: "Better Nutrition",
      description: "Studies show organic foods often contain higher levels of antioxidants, vitamins, and minerals.",
      color: "text-red-500"
    },
    {
      icon: Shield,
      title: "Safe for Families",
      description: "Protect your loved ones from exposure to potentially harmful chemical residues in food.",
      color: "text-blue-600"
    },
    {
      icon: Sprout,
      title: "Supports Biodiversity",
      description: "Organic farming practices help maintain healthy ecosystems and support wildlife habitats.",
      color: "text-green-500"
    },
    {
      icon: Sun,
      title: "Climate Friendly",
      description: "Organic farming reduces carbon footprint and helps combat climate change through sustainable practices.",
      color: "text-yellow-500"
    },
    {
      icon: Droplets,
      title: "Pure & Natural",
      description: "Experience the true, unadulterated taste of food as nature intended it to be.",
      color: "text-blue-500"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-800 text-sm font-medium mb-4">
            <Leaf className="h-4 w-4 mr-2" />
            Why Choose Organic?
          </div>
          
          <h2 
            className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Lora, serif' }}
          >
            The Power of 
            <span className="text-green-600 block">Organic Living</span>
          </h2>
          
          <p 
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Discover the incredible benefits of choosing organic products for your health, 
            your family, and our planet. Every organic choice makes a difference.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            
            return (
              <div 
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-100"
              >
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 ${benefit.color} bg-gray-50 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-8 w-8" />
                </div>

                {/* Content */}
                <h3 
                  className="text-xl font-bold text-gray-900 mb-3"
                  style={{ fontFamily: 'Lora, serif' }}
                >
                  {benefit.title}
                </h3>
                
                <p 
                  className="text-gray-600 leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <h3 
            className="text-2xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Lora, serif' }}
          >
            Ready to Make the Switch?
          </h3>
          
          <p 
            className="text-gray-600 mb-6 max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Join thousands of families who have chosen organic for a healthier lifestyle. 
            Start your organic journey today with our premium selection of certified organic products.
          </p>
          
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:scale-105">
            Shop Organic Now
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2" style={{ fontFamily: 'Lora, serif' }}>
              0%
            </div>
            <div className="text-gray-600 text-sm">Synthetic Pesticides</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2" style={{ fontFamily: 'Lora, serif' }}>
              100%
            </div>
            <div className="text-gray-600 text-sm">Natural & Pure</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2" style={{ fontFamily: 'Lora, serif' }}>
              50%
            </div>
            <div className="text-gray-600 text-sm">More Antioxidants</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2" style={{ fontFamily: 'Lora, serif' }}>
              30%
            </div>
            <div className="text-gray-600 text-sm">Lower Carbon Footprint</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyOrganic;