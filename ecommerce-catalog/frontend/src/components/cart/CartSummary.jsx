import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function CartSummary() {
  const { totalPrice } = useCart();
  const navigate = useNavigate();

  const tax = totalPrice * 0.1;
  const shipping = totalPrice > 100 ? 0 : 10;
  const grand = totalPrice + tax + shipping;

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
      <div className="space-y-2 text-sm text-gray-700">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax (10%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>{shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping.toFixed(2)}`}</span>
        </div>
        <hr className="my-2" />
        <div className="flex justify-between font-bold text-base text-gray-900">
          <span>Total</span>
          <span>${grand.toFixed(2)}</span>
        </div>
      </div>
      <button
        onClick={() => navigate('/checkout')}
        className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
      >
        Proceed to Checkout
      </button>
      {totalPrice < 100 && (
        <p className="text-xs text-gray-500 mt-2 text-center">
          Add ${(100 - totalPrice).toFixed(2)} more for free shipping!
        </p>
      )}
    </div>
  );
}
