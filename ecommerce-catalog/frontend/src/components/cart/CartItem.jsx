import { useCart } from '../../context/CartContext';

export default function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCart();

  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-200">
      <img
        src={item.images?.[0] || 'https://via.placeholder.com/80?text=No+Image'}
        alt={item.name}
        className="w-20 h-20 object-cover rounded-lg"
        onError={(e) => { e.target.src = 'https://via.placeholder.com/80?text=No+Image'; }}
      />
      <div className="flex-1">
        <p className="font-medium text-gray-900">{item.name}</p>
        <p className="text-sm text-gray-500">{item.brand}</p>
        <p className="font-bold text-blue-600">${item.price.toFixed(2)}</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQty(item._id, item.qty - 1)}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
        >
          -
        </button>
        <span className="w-8 text-center font-medium">{item.qty}</span>
        <button
          onClick={() => updateQty(item._id, item.qty + 1)}
          disabled={item.qty >= item.stock}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-40"
        >
          +
        </button>
      </div>
      <p className="w-20 text-right font-semibold text-gray-900">
        ${(item.price * item.qty).toFixed(2)}
      </p>
      <button
        onClick={() => removeFromCart(item._id)}
        className="text-red-500 hover:text-red-700"
        title="Remove item"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
