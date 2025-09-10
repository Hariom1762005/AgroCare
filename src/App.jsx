import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { Toaster } from "./components/ui/toaster";

// Components
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import WhyOrganic from "./components/WhyOrganic";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";

const Home = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    // Scroll to products section
    const productsSection = document.getElementById('products-section');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <NavBar 
        onCartToggle={toggleCart} 
        onCategorySelect={handleCategorySelect}
        selectedCategory={selectedCategory}
      />
      <Hero />
      <ProductGrid 
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <WhyOrganic />
      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </CartProvider>
    </div>
  );
}

export default App;
