import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Star, Heart, ArrowLeft, Plus, Minus, Clock, Package, Sparkles } from 'lucide-react';
import { getAllProducts, addComment, addRating } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submittingComment, setSubmittingComment] = useState(false);
  const [submittingRating, setSubmittingRating] = useState(false);
  
  const { user, isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProduct();
  }, [id, fetchProduct]);

  const fetchProduct = async () => {
    try {
      const response = await getAllProducts();
      const allProducts = response.data;
      const foundProduct = allProducts.find(p => p._id === id);
      
      if (foundProduct) {
        setProduct(foundProduct);
        
        // Get related products (same category)
        const related = allProducts.filter(
          p => p.productCategory === foundProduct.productCategory && p._id !== id
        ).slice(0, 4);
        setRelatedProducts(related);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    const productToAdd = { ...product, quantity };
    addToCart(productToAdd);
  };

  const handleBuyNow = () => {
    // Store the product with selected quantity in localStorage for checkout
    localStorage.setItem('buyNowItem', JSON.stringify({...product, quantity}));
    navigate('/checkout');
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated || !comment.trim()) return;

    setSubmittingComment(true);
    try {
      const response = await addComment({
        comment: comment.trim(),
        uid: user.email,
        pid: product._id
      });
      
      if (response.data) {
        // Refresh product data to show new comment
        await fetchProduct();
        setComment('');
      }
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleRatingSubmit = async (newRating) => {
    if (!isAuthenticated) return;

    setSubmittingRating(true);
    try {
      const response = await addRating({
        rating: newRating,
        pid: product._id
      });
      
      if (response.data) {
        // Refresh product data to show new rating
        await fetchProduct();
      }
    } catch (error) {
      console.error('Error adding rating:', error);
    } finally {
      setSubmittingRating(false);
    }
  };

  const renderStars = (rating, interactive = false) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => interactive && handleRatingSubmit(star)}
            disabled={!interactive || submittingRating}
            className={`${
              interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'
            } transition-transform duration-200`}
          >
            <Star
              className={`h-5 w-5 ${
                star <= rating
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl mb-4 block">🌸</span>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product not found</h2>
          <Link to="/" className="text-pink-600 hover:text-pink-700">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <ArrowLeft className="h-5 w-5 text-gray-600" />
              <span className="text-gray-600 hover:text-pink-600">Back to Shop</span>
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="w-full bg-gray-50 rounded-lg flex items-center justify-center" style={{ height: '500px' }}>
              <img
                src={`/image/${product.productUrl}` || '/image/placeholder-flower.svg'}
                alt={product.productName}
                className="product-detail-image"
                onError={(e) => {
                  e.target.src = '/image/placeholder-flower.svg';
                }}
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.productName}
              </h1>
              <p className="text-lg text-gray-600">
                {product.productCategory}
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                {renderStars(product.rating || 0)}
              </div>
              <span className="text-gray-600">
                ({product.rating || 0} / 5.0)
              </span>
              {isAuthenticated && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Rate:</span>
                  {renderStars(0, true)}
                </div>
              )}
            </div>

            <div className="text-3xl font-bold text-pink-600">
              ₹{product.productPrice}
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Quantity:</span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 border border-gray-300 rounded hover:bg-gray-100"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 border border-gray-300 rounded hover:bg-gray-100"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>Add to Cart</span>
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 border-2 border-purple-500 text-purple-600 py-3 px-6 rounded-lg font-semibold hover:bg-purple-50 transition-all duration-200 transform hover:scale-105"
                >
                  Buy Now
                </button>
                <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-100">
                  <Heart className="h-5 w-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-2">Product Description</h3>
              <p className="text-gray-600">
                Beautiful {product.productName} that will brighten anyone's day. 
                Perfect for special occasions, anniversaries, or just to show someone you care. 
                Our flowers are freshly picked and arranged with love.
              </p>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-12">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
          
          {/* Add Comment Form */}
          {isAuthenticated ? (
            <form onSubmit={handleCommentSubmit} className="mb-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Share your thoughts
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  placeholder="Write your review here..."
                />
              </div>
              <button
                type="submit"
                disabled={submittingComment || !comment.trim()}
                className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 disabled:opacity-50"
              >
                {submittingComment ? 'Posting...' : 'Post Review'}
              </button>
            </form>
          ) : (
            <div className="mb-6 p-4 bg-gray-50 rounded-md">
              <p className="text-gray-600">
                Please <Link to="/login" className="text-pink-600 hover:text-pink-700">login</Link> to leave a review.
              </p>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-4">
            {product.comments && product.comments.length > 0 ? (
              product.comments.map((comment) => (
                <div key={comment._id} className="border-b pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold">{comment.username}</span>
                      <span className="text-sm text-gray-500">
                        {new Date(comment.date).toLocaleDateString()}
                      </span>
                    </div>
                    {comment.sentiment === 1 && (
                      <span className="text-green-600 text-sm">😊 Positive</span>
                    )}
                  </div>
                  <p className="text-gray-700">{comment.comment}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-8">
                No reviews yet. Be the first to review this product!
              </p>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <div key={relatedProduct._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <Link to={`/product/${relatedProduct._id}`}>
                    <div className="w-full bg-gray-50 rounded-t-lg flex items-center justify-center" style={{ height: '192px' }}>
                    <img
                      src={`/image/${relatedProduct.productUrl}` || '/image/placeholder-flower.svg'}
                      alt={relatedProduct.productName}
                      className="related-product-image"
                      onError={(e) => {
                        e.target.src = '/image/placeholder-flower.svg';
                      }}
                    />
                  </div>
                  </Link>
                  <div className="p-4">
                    <Link to={`/product/${relatedProduct._id}`}>
                      <h3 className="font-semibold text-gray-900 hover:text-pink-600">
                        {relatedProduct.productName}
                      </h3>
                    </Link>
                    <p className="text-pink-600 font-bold mt-2">
                      ₹{relatedProduct.productPrice}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProductDetail;
