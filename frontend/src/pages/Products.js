import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ShoppingCart, ArrowLeft, Tag, TrendingUp, TrendingDown, Clock, Star, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 5000 });
  const [sortBy, setSortBy] = useState('name');
  const [loading, setLoading] = useState(true);
  const { user, logout, isAuthenticated } = useAuth();
  const { cartCount } = useCart();

  const categories = ['all', 'Roses', 'Tulips', 'Lilies', 'Sunflowers', 'Orchids', 'Mixed Bouquets'];

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, searchTerm, selectedCategory, priceRange, sortBy]);

  const fetchProducts = async () => {
    try {
      const response = await getAllProducts();
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = products;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.productCategory.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product =>
        product.productCategory === selectedCategory
      );
    }

    // Price range filter
    filtered = filtered.filter(product => {
      const price = parseFloat(product.productPrice);
      return price >= priceRange.min && price <= priceRange.max;
    });

    // Sorting
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return parseFloat(a.productPrice) - parseFloat(b.productPrice);
        case 'price-high':
          return parseFloat(b.productPrice) - parseFloat(a.productPrice);
        case 'name':
          return a.productName.localeCompare(b.productName);
        case 'date-newest':
          return new Date(b.dateAdded || '2024-01-01') - new Date(a.dateAdded || '2024-01-01');
        case 'date-oldest':
          return new Date(a.dateAdded || '2024-01-01') - new Date(b.dateAdded || '2024-01-01');
        default:
          return 0;
      }
    });

    setFilteredProducts(filtered);
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-purple-100 to-purple-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-purple-100 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <ArrowLeft className="h-5 w-5 text-gray-600" />
                <span className="text-gray-600 hover:text-purple-600">Back to Home</span>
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
              
              {isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Hi, {user?.username}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-gray-600 hover:text-purple-600"
                  >
                    <span className="text-sm">Logout</span>
                  </button>
                </div>
              ) : (
                <Link to="/login" className="flex items-center space-x-1 text-gray-600 hover:text-purple-600">
                  <span className="text-sm">Login</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-300 to-purple-400 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">All Flowers</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Explore our complete collection of beautiful flowers and find the perfect arrangement for any occasion
          </p>
        </div>
      </section>

      {/* Main Content - Filters Left, Products Right */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar - Filters */}
          <aside className="lg:w-1/4 flex-shrink-0">
            <div className="lg:sticky lg:top-24 space-y-6">
              {/* Category Dropdown */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                  Category
                </h3>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                >
                  <option value="all">All Categories</option>
                  {categories.filter(cat => cat !== 'all').map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range Dropdown */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  Price Range
                </h3>
                <select
                  value={`${priceRange.min}-${priceRange.max}`}
                  onChange={(e) => {
                    const [min, max] = e.target.value.split('-').map(Number);
                    setPriceRange({min: min || 0, max: max || 5000});
                  }}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                >
                  <option value="0-5000">All Prices</option>
                  <option value="0-500">Budget (Under ₹500)</option>
                  <option value="500-1500">Standard (₹500-₹1,500)</option>
                  <option value="1500-3000">Premium (₹1,500-₹3,000)</option>
                  <option value="3000-5000">Luxury (₹3,000-₹5,000)</option>
                </select>
                <div className="mt-2 text-xs text-gray-500">
                  Selected: ₹{priceRange.min} - ₹{priceRange.max}
                </div>
              </div>

              {/* Sort Dropdown */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  Sort By
                </h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="price-low">Price (Low to High)</option>
                  <option value="price-high">Price (High to Low)</option>
                  <option value="date-newest">Newest First</option>
                  <option value="date-oldest">Oldest First</option>
                </select>
              </div>

              {/* Active Filters */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                  Active Filters
                </h3>
                <div className="space-y-2">
                  {selectedCategory !== 'all' && (
                    <div className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-purple-500 to-purple-600 text-white text-xs rounded-full shadow-sm">
                      <span>{selectedCategory}</span>
                      <button
                        onClick={() => setSelectedCategory('all')}
                        className="ml-2 text-white/80 hover:text-white"
                      >
                        ×
                      </button>
                    </div>
                  )}
                  {(priceRange.min > 0 || priceRange.max < 5000) && (
                    <div className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-green-500 to-green-600 text-white text-xs rounded-full shadow-sm">
                      <span>₹{priceRange.min} - ₹{priceRange.max}</span>
                      <button
                        onClick={() => setPriceRange({min: 0, max: 5000})}
                        className="ml-2 text-white/80 hover:text-white"
                      >
                        ×
                      </button>
                    </div>
                  )}
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setPriceRange({min: 0, max: 5000});
                      setSortBy('name');
                      setSearchTerm('');
                    }}
                    className="w-full px-3 py-2 text-xs text-purple-600 border border-purple-300 rounded-lg hover:bg-purple-50 transition-colors duration-200"
                  >
                    Reset All Filters
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Content - Products */}
          <div className="lg:w-3/4">
            {/* Results Header */}
            <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <h2 className="text-2xl font-bold text-gray-900">All Flowers</h2>
              <div className="text-sm text-gray-600">
                <span className="font-medium text-purple-600">{filteredProducts.length}</span>
                <span className="text-gray-500"> flowers found</span>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🌸</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No flowers found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your filters or search terms
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setPriceRange({min: 0, max: 5000});
                    setSortBy('name');
                    setSearchTerm('');
                  }}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Products;
