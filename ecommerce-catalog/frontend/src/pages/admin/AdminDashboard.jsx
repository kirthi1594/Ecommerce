import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllOrders } from '../../api/orderApi';
import { fetchProducts } from '../../api/productApi';
import Spinner from '../../components/ui/Spinner';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchAllOrders(), fetchProducts({ limit: 1 })])
      .then(([ordersRes, productsRes]) => {
        const orders = ordersRes.data;
        setRecentOrders(orders.slice(0, 5));
        setStats({
          totalOrders: orders.length,
          totalRevenue: orders.reduce((sum, o) => sum + o.totalPrice, 0),
          totalProducts: productsRes.data.total,
          pendingOrders: orders.filter((o) => o.status === 'pending').length,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  const statCards = [
    { label: 'Total Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Total Orders', value: stats.totalOrders, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Products', value: stats.totalProducts, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Pending Orders', value: stats.pendingOrders, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((s) => (
          <div key={s.label} className={`${s.bg} rounded-xl p-5`}>
            <p className="text-sm text-gray-600 mb-1">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Link to="/admin/products" className="bg-blue-600 text-white rounded-xl p-6 hover:bg-blue-700 transition-colors">
          <h3 className="text-lg font-semibold mb-1">Manage Products</h3>
          <p className="text-blue-100 text-sm">Create, edit, and delete products</p>
        </Link>
        <Link to="/admin/orders" className="bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Manage Orders</h3>
          <p className="text-gray-500 text-sm">View and update order statuses</p>
        </Link>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Orders</h2>
        {recentOrders.length === 0 ? (
          <p className="text-gray-500 text-sm">No orders yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="pb-2">Order ID</th>
                  <th className="pb-2">Customer</th>
                  <th className="pb-2">Total</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order._id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-2 font-mono text-xs text-gray-600">{order._id.slice(-8)}</td>
                    <td className="py-2">{order.user?.name || 'N/A'}</td>
                    <td className="py-2 font-medium">${order.totalPrice.toFixed(2)}</td>
                    <td className="py-2 capitalize">{order.status}</td>
                    <td className="py-2 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
