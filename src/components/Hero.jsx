import React from 'react';
import { ArrowRight, Leaf } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-green-50 to-green-100 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10">
          <Leaf className="h-32 w-32 text-green-600 rotate-12" />
        </div>
        <div className="absolute top-32 right-20">
          <Leaf className="h-24 w-24 text-green-600 -rotate-45" />
        </div>
        <div className="absolute bottom-20 left-1/4">
          <Leaf className="h-40 w-40 text-green-600 rotate-90" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center px-4 py-2 bg-green-200/50 rounded-full text-green-800 text-sm font-medium">
              <Leaf className="h-4 w-4 mr-2" />
              100% Organic & Fresh
            </div>
            
            <h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
              style={{ fontFamily: 'Lora, serif' }}
            >
              Pure Organic
              <span className="text-green-700 block">Goodness</span>
              <span className="text-green-600">For Life</span>
            </h1>
            
            <p 
              className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-lg"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Discover nature's finest organic products, carefully sourced from sustainable farms. 
              Fresh, healthy, and delivered straight to your doorstep.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center hover:shadow-lg hover:scale-105">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
              <button className="border-2 border-green-700 text-green-700 hover:bg-green-700 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-700" style={{ fontFamily: 'Lora, serif' }}>500+</div>
                <div className="text-sm text-gray-600">Products</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-700" style={{ fontFamily: 'Lora, serif' }}>10k+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-700" style={{ fontFamily: 'Lora, serif' }}>100%</div>
                <div className="text-sm text-gray-600">Organic</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                alt="Fresh Organic Vegetables"
                className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-2xl"
                loading="lazy"
              />
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border border-green-100 max-w-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Leaf className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Farm Fresh</div>
                    <div className="text-sm text-gray-600">Delivered Daily</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;