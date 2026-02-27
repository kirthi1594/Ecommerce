import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProductById } from '../api/productApi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import ReviewCard from '../components/reviews/ReviewCard';
import ReviewForm from '../components/reviews/ReviewForm';
import Spinner from '../components/ui/Spinner';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const { addToCart } = useCart();
  const { user } = useAuth();

  const loadProduct = useCallback(() => {
    setLoading(true);
    fetchProductById(id)
      .then(({ data }) => setProduct(data))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => { loadProduct(); }, [loadProduct]);

  if (loading) return <Spinner size="lg" />;
  if (!product) return <div className="text-center py-20 text-gray-500">Product not found.</div>;

  const hasReviewed = user && product.reviews?.some((r) => r.user?._id === user._id || r.user === user._id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex gap-2">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-blue-600">Products</Link>
        <span>/</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
        {/* Images */}
        <div>
          <img
            src={product.images?.[activeImg] || 'https://via.placeholder.com/500?text=No+Image'}
            alt={product.name}
            className="w-full h-80 object-cover rounded-2xl shadow-sm"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/500?text=No+Image'; }}
          />
          {product.images?.length > 1 && (
            <div className="flex gap-2 mt-3">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  onClick={() => setActiveImg(i)}
                  className={`w-16 h-16 object-cover rounded-lg cursor-pointer border-2 ${i === activeImg ? 'border-blue-600' : 'border-transparent'}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <span className="text-sm text-blue-600 font-medium uppercase tracking-wide">{product.category}</span>
          <h1 className="text-3xl font-bold text-gray-900 mt-1 mb-2">{product.name}</h1>
          <p className="text-gray-500 text-sm mb-3">{product.brand}</p>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[1,2,3,4,5].map((s) => (
                <svg key={s} className={`w-5 h-5 ${s <= Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-500">({product.numReviews} reviews)</span>
          </div>

          <p className="text-4xl font-bold text-gray-900 mb-4">${product.price.toFixed(2)}</p>

          <p className="text-gray-700 mb-6">{product.description}</p>

          <div className="mb-4">
            {product.stock > 0 ? (
              <span className="text-green-600 font-medium text-sm">
                In Stock ({product.stock} available)
              </span>
            ) : (
              <span className="text-red-600 font-medium text-sm">Out of Stock</span>
            )}
          </div>

          {product.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 text-gray-700 hover:bg-gray-100">-</button>
                <span className="px-4 py-2 border-x border-gray-300 font-medium">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="px-3 py-2 text-gray-700 hover:bg-gray-100">+</button>
              </div>
              <button
                onClick={() => addToCart(product, qty)}
                className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Reviews section */}
      <div className="max-w-2xl">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Customer Reviews ({product.numReviews})
        </h2>
        {product.reviews?.length === 0 && (
          <p className="text-gray-500 mb-6">No reviews yet. Be the first!</p>
        )}
        {product.reviews?.map((r) => <ReviewCard key={r._id} review={r} />)}

        <div className="mt-8">
          {user ? (
            hasReviewed ? (
              <p className="text-gray-500 text-sm">You have already reviewed this product.</p>
            ) : (
              <ReviewForm productId={id} onSuccess={loadProduct} />
            )
          ) : (
            <p className="text-gray-500 text-sm">
              <Link to="/login" className="text-blue-600 hover:underline">Login</Link> to write a review.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
