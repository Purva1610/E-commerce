import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Trash2, ArrowLeft, Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    // Store the product in localStorage for checkout
    localStorage.setItem('buyNowItem', JSON.stringify({...product, quantity: 1}));
    navigate('/checkout');
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" className="h-4 w-4 fill-yellow-200 text-yellow-400" />);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />);
    }

    return stars;
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      <div className="relative">
        <Link to={`/product/${product._id}`}>
          <div className="w-full h-64 bg-gray-50 rounded-t-lg flex items-center justify-center">
            <img
              src={`/image/${product.productUrl}` || '/image/placeholder-flower.svg'}
              alt={product.productName}
              className="h-64 w-full object-cover object-center group-hover:scale-105 transition-transform duration-200"
              onError={(e) => {
                e.target.src = '/image/placeholder-flower.svg';
              }}
            />
          </div>
        </Link>
        <button
          className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-purple-50 transition-colors duration-200"
          onClick={(e) => {
            e.preventDefault();
            // Add to wishlist functionality
          }}
        >
          <Heart className="h-4 w-4 text-gray-400 hover:text-red-500" />
        </button>
      </div>
      
      <div className="p-4">
        <Link to={`/product/${product._id}`}>
          <h3 className="text-lg font-semibold text-gray-900 mb-1 hover:text-pink-600 transition-colors duration-200">
            {product.productName}
          </h3>
        </Link>
        
        <p className="text-sm text-gray-500 mb-2">
          {product.productCategory}
        </p>
        
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {renderStars(product.rating || 0)}
          </div>
          <span className="ml-2 text-sm text-gray-600">
            ({product.rating || 0})
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-purple-600">
              ₹{product.productPrice}
            </span>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={handleAddToCart}
              className="flex items-center space-x-1 bg-purple-600 text-white px-3 py-2 rounded-md hover:bg-purple-700 transition-colors duration-200"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="text-sm font-medium">Add</span>
            </button>
            <button
              onClick={handleBuyNow}
              className="flex items-center space-x-1 border-2 border-purple-500 text-purple-600 px-3 py-2 rounded-md hover:bg-purple-50 transition-all duration-200 transform hover:scale-105 font-medium"
            >
              <span className="text-sm font-medium">Buy Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
