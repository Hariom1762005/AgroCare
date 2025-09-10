import React, { useState } from 'react';
import { 
  Leaf, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  ArrowRight
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Footer = () => {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Subscribed successfully!",
        description: "Thank you for subscribing to our newsletter.",
        duration: 3000,
      });
      setEmail('');
    }
  };

  const footerLinks = {
    'Shop': [
      'Vegetables',
      'Fruits',
      'Grains & Cereals',
      'Nuts & Seeds',
      'Oils & Spices',
      'Dairy Products',
      'Combo Deals',
      'New Arrivals'
    ],
    'About': [
      'Our Story',
      'Organic Farming',
      'Sustainability',
      'Certifications',
      'Partners',
      'Careers',
      'Press',
      'Blog'
    ],
    'Support': [
      'Help Center',
      'Track Your Order',
      'Shipping Info',
      'Returns',
      'Contact Us',
      'Live Chat',
      'FAQs',
      'Size Guide'
    ]
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-green-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 
                className="text-2xl sm:text-3xl font-bold mb-2"
                style={{ fontFamily: 'Lora, serif' }}
              >
                Stay Fresh with Our Newsletter
              </h3>
              <p 
                className="text-green-100 text-lg"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Get the latest updates on organic products, health tips, and exclusive offers.
              </p>
            </div>
            
            <form onSubmit={handleNewsletterSubmit} className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-300"
                required
              />
              <button
                type="submit"
                className="bg-green-800 hover:bg-green-900 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center gap-2"
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-green-500" />
              <h2 
                className="text-2xl font-bold"
                style={{ fontFamily: 'Lora, serif' }}
              >
                AgroCare Organic
              </h2>
            </div>
            
            <p 
              className="text-gray-300 text-lg leading-relaxed max-w-md"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Your trusted partner for premium organic products. We're committed to bringing 
              you nature's finest, directly from certified organic farms to your table.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="h-5 w-5 text-green-500" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="h-5 w-5 text-green-500" />
                <span>hello@agrocare.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="h-5 w-5 text-green-500" />
                <span>123 Organic Street, Green Valley, GV 560001</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex gap-4 pt-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                <button
                  key={index}
                  className="bg-gray-800 hover:bg-green-600 text-gray-300 hover:text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
                >
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 
                className="text-lg font-semibold mb-4"
                style={{ fontFamily: 'Lora, serif' }}
              >
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <button className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-left">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="text-center mb-6">
            <h4 
              className="text-lg font-semibold mb-4"
              style={{ fontFamily: 'Lora, serif' }}
            >
              Our Certifications
            </h4>
            <div className="flex justify-center gap-8 grayscale hover:grayscale-0 transition-all duration-300">
              {['USDA Organic', 'Fair Trade', 'Non-GMO', 'ISO Certified'].map((cert) => (
                <div key={cert} className="text-center">
                  <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-2 mx-auto">
                    <Leaf className="h-8 w-8 text-green-500" />
                  </div>
                  <div className="text-xs text-gray-400">{cert}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm">
            © 2024 AgroCare Organic. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm text-gray-400">
            <button className="hover:text-green-400 transition-colors duration-200">Privacy Policy</button>
            <button className="hover:text-green-400 transition-colors duration-200">Terms of Service</button>
            <button className="hover:text-green-400 transition-colors duration-200">Cookie Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;