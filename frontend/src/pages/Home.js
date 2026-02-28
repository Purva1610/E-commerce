import React, { useState, useEffect } from 'react';
import { Search, Filter, ShoppingCart, User, LogOut, MapPin, Phone, Mail, ArrowRight, Star, Heart, Gift, Truck, Sparkles, Flower2, Droplets, Sun, Thermometer, Clock, CheckCircle, Award, Users, Shield, Leaf } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [displayProducts, setDisplayProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { cartCount, updateCartInfo } = useCart();

  const categories = ['all', 'Roses', 'Tulips', 'Lilies', 'Sunflowers', 'Orchids', 'Mixed Bouquets'];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await getAllProducts();
      console.log('Full API Response:', response);
      console.log('Response data:', response.data);
      console.log('Response status:', response.status);
      setProducts(response.data);
      // Show only first 3 products on home page
      setDisplayProducts(response.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching products:', error);
      console.error('Error details:', error.response);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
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
      <section className="bg-gradient-to-r from-purple-300 to-purple-400 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Side - Text Content */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Fresh Beautiful Flowers from Urban Petals
              </h1>
              <p className="text-xl md:text-2xl mb-8">
                Express your emotions with our stunning collection of fresh flowers from Urban Petals
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => {
                    const productsSection = document.getElementById('products-section');
                    productsSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors duration-200"
                >
                  Shop Now
                </button>
                <button 
                  onClick={() => {
                    const productsSection = document.getElementById('products-section');
                    productsSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors duration-200"
                >
                  View Collections
                </button>
              </div>
            </div>
            
            {/* Right Side - Hero Image */}
            <div className="flex-1 flex justify-center lg:justify-end">
              <div className="relative">
                <img 
                  src="/image/hero.png"
                  alt="Beautiful fresh flowers bouquet"
                  className="relative w-full max-w-md lg:max-w-lg h-auto rounded-3xl transform hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Urban Petals?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover what makes us the preferred choice for beautiful flowers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Flower2 className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Fresh Flowers Daily</h3>
              <p className="text-gray-600">
                We source our flowers directly from local growers, ensuring maximum freshness and longer vase life.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Arrangements</h3>
              <p className="text-gray-600">
                Our skilled florists create stunning arrangements for every occasion with attention to detail.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-900 mb-2">Same-Day Delivery</h3>
              <p className="text-gray-600">
                Need flowers today? We offer same-day delivery for orders placed before 12 PM.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers Section - Redesigned */}
      <section className="py-16 bg-gradient-to-br from-purple-50 via-purple-100 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                Special Offers
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Don't miss out on our exclusive deals and seasonal promotions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Weekend Special */}
            <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-500 opacity-10 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl font-bold text-white">20%</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Weekend Special</h3>
                <p className="text-gray-600 mb-6">
                  Get 20% off on all orders placed during weekends
                </p>
                <div className="flex items-center justify-center text-sm text-purple-600 mb-4">
                  <span className="font-medium">Valid: Sat & Sun</span>
                </div>
                <button 
                  onClick={() => {
                    const productsSection = document.getElementById('products-section');
                    productsSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
                >
                  Shop Now
                </button>
              </div>
            </div>

            {/* Free Delivery */}
            <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-300 to-purple-400 opacity-10 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-300 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Truck className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Free Delivery</h3>
                <p className="text-gray-600 mb-6">
                  Free shipping on all orders above ₹999
                </p>
                <div className="flex items-center justify-center text-sm text-purple-600 mb-4">
                  <span className="font-medium">Min. Order: ₹999</span>
                </div>
                <button 
                  onClick={() => {
                    const productsSection = document.getElementById('products-section');
                    productsSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-3 bg-gradient-to-r from-purple-400 to-purple-500 text-white font-semibold rounded-lg hover:from-purple-500 hover:to-purple-600 transition-all duration-300 transform hover:scale-105"
                >
                  Shop Now
                </button>
              </div>
            </div>

            {/* New Arrivals */}
            <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-purple-600 opacity-10 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Flower2 className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">New Arrivals</h3>
                <p className="text-gray-600 mb-6">
                  Check out our latest seasonal flower collection
                </p>
                <div className="flex items-center justify-center text-sm text-purple-600 mb-4">
                  <span className="font-medium">Fresh Collection</span>
                </div>
                <button 
                  onClick={() => {
                    const productsSection = document.getElementById('products-section');
                    productsSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
                >
                  View Collection
                </button>
              </div>
            </div>
          </div>

          {/* Additional Banner */}
          <div className="mt-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-8 text-center text-white">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl font-bold mb-4">Limited Time Offer</h3>
              <p className="text-xl mb-6 opacity-90">
                Get an additional 10% off when you buy 3 or more flowers
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <div className="flex items-center space-x-2">
                  <Gift className="h-8 w-8 text-white" />
                  <span className="text-xl font-semibold">Bundle Deal</span>
                </div>
                <button 
                  onClick={() => {
                    const productsSection = document.getElementById('products-section');
                    productsSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-colors duration-300"
                >
                  Claim Offer
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Flowers</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of beautiful flowers
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md p-4 animate-pulse">
                  <div className="w-full h-48 bg-gray-200 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {displayProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {/* Show More Button */}
              <div className="text-center">
                <Link
                  to="/products"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  <span>Show More Flowers</span>
                  <span className="ml-2">→</span>
                </Link>
                <p className="mt-4 text-sm text-gray-600">
                  Explore our complete collection of {products.length} beautiful flowers
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Flower Care Tips Section - Redesigned */}
      <section className="py-16 bg-gradient-to-br from-purple-50 via-purple-100 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                Flower Care Tips
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Expert advice to keep your flowers fresh and beautiful for longer
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Watering Tips */}
            <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-300 to-purple-400 opacity-5 group-hover:opacity-10 transition-opacity duration-300"></div>
              <div className="relative p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-300 to-purple-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Droplets className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Watering Tips</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    </div>
                    <p className="text-gray-700 text-sm">Change water every 2 days</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    </div>
                    <p className="text-gray-700 text-sm">Use room temperature water</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    </div>
                    <p className="text-gray-700 text-sm">Trim stems at an angle</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    </div>
                    <p className="text-gray-700 text-sm">Remove leaves below water level</p>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-purple-50 rounded-lg text-center">
                  <p className="text-sm font-medium text-purple-700 flex items-center justify-center">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Pro Tip: Add flower food for longer life
                  </p>
                </div>
              </div>
            </div>

            {/* Placement Guide */}
            <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-500 opacity-5 group-hover:opacity-10 transition-opacity duration-300"></div>
              <div className="relative p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Sun className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Placement Guide</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    </div>
                    <p className="text-gray-700 text-sm">Keep away from direct sunlight</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    </div>
                    <p className="text-gray-700 text-sm">Avoid fruit bowls nearby</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    </div>
                    <p className="text-gray-700 text-sm">Use clean vases</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    </div>
                    <p className="text-gray-700 text-sm">Remove dead flowers promptly</p>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-purple-50 rounded-lg text-center">
                  <p className="text-sm font-medium text-purple-700 flex items-center justify-center">
                    <Thermometer className="h-4 w-4 mr-2" />
                    Ideal: 18-22°C temperature
                  </p>
                </div>
              </div>
            </div>

            {/* Longevity Secrets */}
            <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-purple-600 opacity-5 group-hover:opacity-10 transition-opacity duration-300"></div>
              <div className="relative p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Leaf className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Longevity Secrets</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    </div>
                    <p className="text-gray-700 text-sm">Add flower food to water</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    </div>
                    <p className="text-gray-700 text-sm">Mist leaves occasionally</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    </div>
                    <p className="text-gray-700 text-sm">Keep away from ethylene gas</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    </div>
                    <p className="text-gray-700 text-sm">Store in cool place</p>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-purple-50 rounded-lg text-center">
                  <p className="text-sm font-medium text-purple-700 flex items-center justify-center">
                    <Clock className="h-4 w-4 mr-2" />
                    Life: 7-10 days with proper care
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Tips Banner */}
          <div className="mt-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-8 text-white">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Expert Flower Care Service</h3>
                  <p className="opacity-90 mb-4">
                    Need personalized advice? Our flower experts are here to help you keep your arrangements looking fresh and beautiful.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white/20 rounded-full text-sm flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      Free Consultation
                    </span>
                    <span className="px-3 py-1 bg-white/20 rounded-full text-sm flex items-center">
                      <Leaf className="h-4 w-4 mr-2" />
                      Care Instructions
                    </span>
                    <span className="px-3 py-1 bg-white/20 rounded-full text-sm flex items-center">
                      <Gift className="h-4 w-4 mr-2" />
                      Arrangement Tips
                    </span>
                  </div>
                </div>
                <div className="text-center md:text-right">
                  <button className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-colors duration-300">
                    Get Expert Help
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section - Moved above footer */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real reviews from our happy customers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mr-4">
                  <Star className="h-6 w-6 text-yellow-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Priya Sharma</h4>
                  <p className="text-sm text-gray-500">Verified Customer</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "The flowers were absolutely beautiful and fresh! The arrangement was exactly as pictured. Highly recommend!"
              </p>
              <div className="flex items-center mt-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                  <Star className="h-6 w-6 text-yellow-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Rahul Verma</h4>
                  <p className="text-sm text-gray-500">Regular Customer</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Excellent service and beautiful flowers. The delivery was on time and the packaging was perfect."
              </p>
              <div className="flex items-center mt-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <Star className="h-6 w-6 text-yellow-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Anita Patel</h4>
                  <p className="text-sm text-gray-500">First Time Buyer</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Amazing quality flowers at reasonable prices. Will definitely order again!"
              </p>
              <div className="flex items-center mt-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="h-8 w-8 text-purple-400" />
                <span className="text-xl font-bold">Urban Petals</span>
              </div>
              <p className="text-gray-400">
                Your trusted source for fresh, beautiful flowers for every occasion from Urban Petals.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/category/roses" className="hover:text-white">Roses</Link></li>
                <li><Link to="/category/tulips" className="hover:text-white">Tulips</Link></li>
                <li><Link to="/category/lilies" className="hover:text-white">Lilies</Link></li>
                <li><Link to="/category/orchids" className="hover:text-white">Orchids</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 mt-1" />
                  <span>
                    <strong>Urban Petals India</strong><br />
                    Shop No. 12, Connaught Place<br />
                    New Delhi, Delhi 110001<br />
                    <span className="text-purple-400 flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      India
                    </span>
                  </span>
                </li>
                <li className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+91-98765-43210</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>info@flowershop.in</span>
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

export default Home;
