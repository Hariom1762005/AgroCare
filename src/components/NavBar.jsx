import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { mockCategories } from '../mock';

const NavBar = ({ onCartToggle, onCategorySelect, selectedCategory }) => {
  const { totalItems } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleCategoryClick = (category) => {
    onCategorySelect(category);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-green-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button 
              onClick={() => handleCategoryClick('All')}
              className="text-2xl font-bold text-green-800 hover:text-green-900 transition-colors duration-200" 
              style={{ fontFamily: 'Lora, serif' }}
            >
              AgroCare Organic
            </button>
          </div>

          {/* Desktop Categories */}
          <div className="hidden md:flex items-center space-x-8">
            {mockCategories.slice(0, 6).map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`font-medium transition-colors duration-200 hover:underline underline-offset-4 ${
                  selectedCategory === category 
                    ? 'text-green-700 underline' 
                    : 'text-gray-700 hover:text-green-700'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Right side - Search, Cart, Mobile menu */}
          <div className="flex items-center space-x-4">
            {/* Search Icon */}
            <button className="p-2 text-gray-600 hover:text-green-700 transition-colors duration-200">
              <Search className="h-5 w-5" />
            </button>

            {/* Cart */}
            <button
              onClick={onCartToggle}
              className="relative p-2 text-gray-600 hover:text-green-700 transition-colors duration-200"
            >
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-green-700 transition-colors duration-200"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Categories Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 bg-white border-t border-green-100">
            {mockCategories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`block w-full text-left px-4 py-2 transition-colors duration-200 ${
                  selectedCategory === category
                    ? 'text-green-700 bg-green-50 font-medium'
                    : 'text-gray-700 hover:text-green-700 hover:bg-green-50'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {category}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;