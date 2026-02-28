import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, MapPin, Phone, Mail, Sparkles, Flower2, Clock, Users, Award, Heart, CheckCircle, LogOut, User, Calendar, Star, Shield, Truck, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const About = () => {
  const [activeTab, setActiveTab] = useState('story');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    // Check authentication status
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }

    // Get cart count
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartCount(cart.length);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
      {/* Header - Same as Home */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <span className="text-2xl text-purple-600">
                  <Sparkles className="h-8 w-8" />
                </span>
                <span className="text-xl font-bold text-purple-600">Urban Petals</span>
              </Link>
            </div>

            <div className="flex-1 max-w-lg mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search flowers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link to="/cart" className="relative p-2 text-gray-600 hover:text-purple-600">
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              
              {/* Navigation Links - Only show on home page */}
              <div className="hidden md:flex items-center space-x-6">
                <Link to="/about" className="text-gray-600 hover:text-purple-600 transition-colors duration-200">
                  About
                </Link>
                <Link to="/contact" className="text-gray-600 hover:text-purple-600 transition-colors duration-200">
                  Contact
                </Link>
              </div>
              
              {isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Hi, {user?.username}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-gray-600 hover:text-purple-600"
                  >
                    <LogOut className="h-5 w-5" />
                    <span className="text-sm">Logout</span>
                  </button>
                </div>
              ) : (
                <Link to="/login" className="flex items-center space-x-1 text-gray-600 hover:text-purple-600">
                  <User className="h-5 w-5" />
                  <span className="text-sm">Login</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-purple-800 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Flower2 className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-purple-200">Urban Petals</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 text-purple-100">
              Where every bloom tells a story and every arrangement creates memories
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Shop Collection
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-purple-400/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-300/20 rounded-full blur-3xl"></div>
      </section>

      {/* Navigation Tabs */}
      <section className="sticky top-0 z-30 bg-white shadow-md border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto py-4">
            {['story', 'mission', 'team', 'stats'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium rounded-lg transition-all duration-200 whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      {activeTab === 'story' && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-purple-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Our Journey</h2>
                </div>
                <div className="space-y-4 text-gray-600">
                  <p className="text-lg leading-relaxed">
                    Founded in 2020 with a simple dream: to bring the beauty of fresh flowers to every home and celebration. What began as a small neighborhood flower shop has blossomed into Urban Petals, a trusted name in the floral industry.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Our founder, Jane Doe, combined her passion for horticulture with her artistic vision to create arrangements that don't just look beautiful—they tell stories and create lasting memories.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Today, we work with over 50 local growers and international suppliers to ensure that every flower we deliver meets our exacting standards of quality and freshness.
                  </p>
                </div>
                <div className="flex items-center space-x-4 pt-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="text-gray-600 font-medium">4.9/5 Customer Rating</span>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-w-1 aspect-h-1 w-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-purple-200 rounded-3xl overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Flower2 className="h-32 w-32 text-purple-600 mx-auto mb-4" />
                        <div className="text-2xl font-bold text-purple-700">Since 2020</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Mission Section */}
      {activeTab === 'mission' && (
        <section className="py-20 bg-gradient-to-br from-purple-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission & Values</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                The principles that guide every arrangement we create
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-purple-100">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Passion</h3>
                <p className="text-gray-600">
                  Every arrangement is crafted with love and attention to detail, ensuring each flower tells its unique story.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-purple-100">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Quality</h3>
                <p className="text-gray-600">
                  We source only the finest flowers, ensuring freshness and longevity in every bouquet we deliver.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-purple-100">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Service</h3>
                <p className="text-gray-600">
                  Your satisfaction is our priority. We go above and beyond to make every experience exceptional.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-purple-100">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation</h3>
                <p className="text-gray-600">
                  We blend traditional floristry with modern design to create unique, memorable arrangements.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Team Section */}
      {activeTab === 'team' && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                The talented artists behind your beautiful flowers
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="group text-center">
                <div className="relative mb-6">
                  <div className="w-40 h-40 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <span className="text-3xl font-bold text-white">JD</span>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-3 py-1 rounded-full text-sm">
                    Founder
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Jane Doe</h3>
                <p className="text-purple-600 font-medium mb-2">Head Florist</p>
                <p className="text-gray-600 text-sm mb-4">15+ years experience</p>
                <div className="flex justify-center space-x-2">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Mail className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Phone className="h-4 w-4 text-purple-600" />
                  </div>
                </div>
              </div>
              
              <div className="group text-center">
                <div className="relative mb-6">
                  <div className="w-40 h-40 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full mx-auto flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <span className="text-3xl font-bold text-white">JS</span>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-3 py-1 rounded-full text-sm">
                    Operations
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">John Smith</h3>
                <p className="text-purple-600 font-medium mb-2">Operations Manager</p>
                <p className="text-gray-600 text-sm mb-4">10+ years experience</p>
                <div className="flex justify-center space-x-2">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Mail className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Phone className="h-4 w-4 text-purple-600" />
                  </div>
                </div>
              </div>
              
              <div className="group text-center">
                <div className="relative mb-6">
                  <div className="w-40 h-40 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <span className="text-3xl font-bold text-white">EJ</span>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-3 py-1 rounded-full text-sm">
                    Design
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Emily Johnson</h3>
                <p className="text-purple-600 font-medium mb-2">Senior Designer</p>
                <p className="text-gray-600 text-sm mb-4">8+ years experience</p>
                <div className="flex justify-center space-x-2">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Mail className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Phone className="h-4 w-4 text-purple-600" />
                  </div>
                </div>
              </div>
              
              <div className="group text-center">
                <div className="relative mb-6">
                  <div className="w-40 h-40 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full mx-auto flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <span className="text-3xl font-bold text-white">MR</span>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-3 py-1 rounded-full text-sm">
                    Support
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Michael Roberts</h3>
                <p className="text-purple-600 font-medium mb-2">Customer Success</p>
                <p className="text-gray-600 text-sm mb-4">5+ years experience</p>
                <div className="flex justify-center space-x-2">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Mail className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Phone className="h-4 w-4 text-purple-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Stats Section */}
      {activeTab === 'stats' && (
        <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Our Impact</h2>
              <p className="text-xl text-purple-100 max-w-3xl mx-auto">
                Numbers that reflect our commitment to excellence
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">75,000+</div>
                <div className="text-purple-100 text-lg">Happy Customers</div>
                <div className="mt-4 flex justify-center">
                  <CheckCircle className="h-6 w-6 text-purple-200" />
                </div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">150+</div>
                <div className="text-purple-100 text-lg">Flower Varieties</div>
                <div className="mt-4 flex justify-center">
                  <Flower2 className="h-6 w-6 text-purple-200" />
                </div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">24/7</div>
                <div className="text-purple-100 text-lg">Customer Support</div>
                <div className="mt-4 flex justify-center">
                  <Clock className="h-6 w-6 text-purple-200" />
                </div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">99.9%</div>
                <div className="text-purple-100 text-lg">On-Time Delivery</div>
                <div className="mt-4 flex justify-center">
                  <Truck className="h-6 w-6 text-purple-200" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-3xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Experience Our Flowers?</h2>
            <p className="text-xl mb-8 text-purple-100">
              Join thousands of happy customers who trust us for their special moments
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition-all duration-300"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Flower2 className="h-8 w-8 text-purple-400" />
                <span className="text-xl font-bold">Urban Petals</span>
              </div>
              <p className="text-gray-400">
                Your trusted partner for beautiful flowers and unforgettable moments.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link to="/cart" className="hover:text-white transition-colors">Cart</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/category/roses" className="hover:text-white transition-colors">Roses</Link></li>
                <li><Link to="/category/tulips" className="hover:text-white transition-colors">Tulips</Link></li>
                <li><Link to="/category/lilies" className="hover:text-white transition-colors">Lilies</Link></li>
                <li><Link to="/category/orchids" className="hover:text-white transition-colors">Orchids</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>Shop No. 12, Connaught Place, New Delhi</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+91-98765-43210</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>info@flowershop.in</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="h-4 w-4 mt-0.5">🇮🇳</span>
                  <span>India</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Urban Petals. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
