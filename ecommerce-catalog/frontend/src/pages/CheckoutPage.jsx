import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { createOrder } from '../api/orderApi';

export default function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    address: '', city: '', postalCode: '', country: '', paymentMethod: 'Mock Payment',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const tax = totalPrice * 0.1;
  const shipping = totalPrice > 100 ? 0 : 10;
  const grand = totalPrice + tax + shipping;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.address || !form.city || !form.postalCode || !form.country) {
      setError('Please fill in all shipping fields');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const orderItems = cartItems.map((i) => ({ product: i._id, qty: i.qty }));
      const { data } = await createOrder({
        orderItems,
        shippingAddress: { address: form.address, city: form.city, postalCode: form.postalCode, country: form.country },
        paymentMethod: form.paymentMethod,
      });
      clearCart();
      navigate(`/orders/${data._id}`, { state: { success: true } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Shipping form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Shipping Address</h2>
          {error && <div className="text-red-600 text-sm mb-4 p-3 bg-red-50 rounded-lg">{error}</div>}

          {[
            { name: 'address', label: 'Street Address', placeholder: '123 Main St' },
            { name: 'city', label: 'City', placeholder: 'New York' },
            { name: 'postalCode', label: 'Postal Code', placeholder: '10001' },
            { name: 'country', label: 'Country', placeholder: 'United States' },
          ].map(({ name, label, placeholder }) => (
            <div key={name} className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input
                name={name}
                value={form[name]}
                onChange={handleChange}
                placeholder={placeholder}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
            <div className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
              <span className="text-green-600">✓</span>
              <span className="text-sm text-gray-700">Mock Payment (Demo — no real charge)</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-60 transition-colors"
          >
            {loading ? 'Placing Order...' : `Place Order — $${grand.toFixed(2)}`}
          </button>
        </form>

        {/* Order summary */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            {cartItems.map((item) => (
              <div key={item._id} className="flex items-center gap-3">
                <img
                  src={item.images?.[0] || 'https://via.placeholder.com/48?text=img'}
                  alt={item.name}
                  className="w-12 h-12 object-cover rounded-lg"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/48?text=img'; }}
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.name}</p>
                  <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                </div>
                <span className="text-sm font-semibold">${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <hr className="mb-4" />
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex justify-between"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Tax (10%)</span><span>${tax.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
            <hr />
            <div className="flex justify-between font-bold text-base text-gray-900">
              <span>Total</span><span>${grand.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
