import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Trash2, ArrowLeft, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cart, cartTotal, removeFromCart, updateQuantity, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleQuantityChange = (productId, newQuantity) => {
    updateQuantity(productId, newQuantity);
  };

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      alert('Please login to proceed with checkout');
      navigate('/login');
      return;
    }
    // Navigate to checkout page with cart items
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-purple-100 to-purple-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="flex items-center space-x-2">
                <ArrowLeft className="h-5 w-5 text-gray-600" />
                <span className="text-gray-600 hover:text-purple-600">Back to Shop</span>
              </Link>
              
              <Link to="/" className="flex items-center space-x-2">
                <span className="text-2xl text-purple-600">
                  <Sparkles className="h-8 w-8" />
                </span>
                <span className="text-xl font-bold text-purple-600">Urban Petals</span>
              </Link>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="h-12 w-12 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">
              Looks like you haven't added any flowers to your cart yet.
            </p>
            <Link
              to="/"
              className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-200 inline-flex items-center space-x-2 shadow-lg"
            >
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-purple-100 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <ArrowLeft className="h-5 w-5 text-gray-600" />
              <span className="text-gray-600 hover:text-purple-600">Back to Shop</span>
            </Link>
            
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl">🌸</span>
              <span className="text-xl font-bold text-purple-600">Urban Petals</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-purple-100">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-500 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="h-4 w-4 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Shopping Cart ({cart.length} items)</h2>
              </div>
              
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item._id} className="flex items-center space-x-4 p-4 border border-purple-100 rounded-lg hover:bg-purple-50 transition-colors duration-200">
                    <div className="w-20 h-20 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg flex items-center justify-center">
                      <img
                        src={`/image/${item.productUrl}` || '/image/placeholder-flower.svg'}
                        alt={item.productName}
                        className="cart-image rounded-md"
                        onError={(e) => {
                          e.target.src = '/image/placeholder-flower.svg';
                        }}
                      />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {item.productName}
                      </h3>
                      <p className="text-sm text-purple-600">
                        {item.productCategory}
                      </p>
                      <p className="text-lg font-bold text-purple-600">
                        ₹{item.productPrice}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleQuantityChange(item._id, (item.quantity || 1) - 1)}
                        className="p-2 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors duration-200"
                      >
                        <Minus className="h-4 w-4 text-purple-600" />
                      </button>
                      <span className="w-12 text-center font-medium text-purple-700">
                        {item.quantity || 1}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item._id, (item.quantity || 1) + 1)}
                        className="p-2 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors duration-200"
                      >
                        <Plus className="h-4 w-4 text-purple-600" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="font-medium text-gray-900 text-lg">
                        ₹{(item.productPrice * (item.quantity || 1)).toFixed(2)}
                      </span>
                    </div>

                    <button
                      onClick={() => handleRemoveItem(item._id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 hover:scale-105"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-between items-center pt-6 border-t border-purple-100">
                <button
                  onClick={clearCart}
                  className="text-red-600 hover:text-red-700 font-medium transition-colors duration-200"
                >
                  Clear Cart
                </button>
                <Link
                  to="/"
                  className="text-purple-600 hover:text-purple-700 font-medium transition-colors duration-200"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-xl p-6 sticky top-4 border border-purple-200">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">₹</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-purple-700">₹{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium text-purple-700">₹{(cartTotal * 0.1).toFixed(2)}</span>
                </div>
                <div className="border-t border-purple-200 pt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-lg font-bold text-purple-600">
                      ₹{(cartTotal * 1.1).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-[1.02] shadow-lg"
              >
                Proceed to Checkout
              </button>

              {!isAuthenticated && (
                <div className="mt-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <p className="text-sm text-purple-800">
                    Please <Link to="/login" className="font-medium text-purple-900 hover:text-purple-700">login</Link> to proceed with checkout
                  </p>
                </div>
              )}

              <div className="mt-6 space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span className="text-green-600">✓</span>
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span className="text-green-600">✓</span>
                  <span>Free delivery on orders over ₹500</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span className="text-green-600">✓</span>
                  <span>30-day return policy</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-purple-600 mt-3">
                  <span className="text-purple-500">🇮🇳</span>
                  <span>Pan-India delivery available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Cart;
