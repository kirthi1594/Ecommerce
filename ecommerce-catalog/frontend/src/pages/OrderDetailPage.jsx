import { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { fetchOrderById } from '../api/orderApi';
import Spinner from '../components/ui/Spinner';

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default function OrderDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const isSuccess = location.state?.success;

  useEffect(() => {
    fetchOrderById(id)
      .then(({ data }) => setOrder(data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (!order) return <div className="text-center py-20 text-gray-500">Order not found.</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {isSuccess && (
        <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 mb-6 flex items-center gap-3">
          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="font-medium">Order placed successfully! Thank you for your purchase.</p>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Order Details</h1>
        <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-800'}`}>
          {order.status}
        </span>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-6">
        <div>
          <p className="text-xs text-gray-500 mb-1">Order ID</p>
          <p className="font-mono text-sm text-gray-700">{order._id}</p>
          <p className="text-xs text-gray-500 mt-1">Placed on {new Date(order.createdAt).toLocaleString()}</p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Items</h3>
          {order.orderItems.map((item) => (
            <div key={item._id} className="flex items-center gap-3 py-2 border-b border-gray-100">
              <img
                src={item.image || 'https://via.placeholder.com/48?text=img'}
                alt={item.name}
                className="w-12 h-12 object-cover rounded-lg"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/48?text=img'; }}
              />
              <div className="flex-1">
                <p className="font-medium text-gray-900">{item.name}</p>
                <p className="text-xs text-gray-500">Qty: {item.qty} × ${item.price.toFixed(2)}</p>
              </div>
              <p className="font-semibold text-gray-900">${(item.price * item.qty).toFixed(2)}</p>
            </div>
          ))}
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-2">Shipping Address</h3>
          <p className="text-sm text-gray-700">
            {order.shippingAddress.address}, {order.shippingAddress.city},{' '}
            {order.shippingAddress.postalCode}, {order.shippingAddress.country}
          </p>
        </div>

        <div className="space-y-1 text-sm text-gray-700">
          <div className="flex justify-between"><span>Subtotal</span><span>${order.itemsPrice.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Tax</span><span>${order.taxPrice.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'Free' : `$${order.shippingPrice.toFixed(2)}`}</span></div>
          <hr className="my-2" />
          <div className="flex justify-between font-bold text-base text-gray-900">
            <span>Total</span><span>${order.totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
