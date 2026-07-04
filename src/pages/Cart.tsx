import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, Plus, Minus, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { cartItems, cartTotal, cartCount, isLoading, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();

  const shipping = cartTotal > 50 ? 0 : 4.99;
  const tax = +(cartTotal * 0.08).toFixed(2);
  const grandTotal = +(cartTotal + shipping + tax).toFixed(2);

  // ── Not logged in ──────────────────────────────────────────────────────────
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-24 flex flex-col items-center text-center">
          <ShoppingBag className="w-20 h-20 text-gray-300 mb-6" strokeWidth={1.2} />
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Please log in to view your cart</h2>
          <p className="text-gray-500 mb-8">Sign in with Google to access your saved cart items.</p>
          <Link
            to="/"
            className="bg-[#10564F] hover:bg-[#0c403a] text-white px-8 py-3 rounded-md font-medium transition"
          >
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  // ── Empty cart ─────────────────────────────────────────────────────────────
  if (!isLoading && cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-24 flex flex-col items-center text-center">
          <div className="relative mb-6">
            <ShoppingBag className="w-24 h-24 text-gray-200" strokeWidth={1} />
            <span className="absolute inset-0 flex items-center justify-center text-4xl">🛒</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Your cart is empty</h2>
          <p className="text-gray-500 mb-8 max-w-sm">
            Looks like you haven't added anything yet. Start shopping and discover great products!
          </p>
          <Link
            to="/"
            className="bg-[#10564F] hover:bg-[#0c403a] text-white px-8 py-3 rounded-md font-medium transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
            <p className="text-sm text-gray-500 mt-1">{cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart</p>
          </div>
          {cartItems.length > 0 && (
            <button
              onClick={clearCart}
              disabled={isLoading}
              className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 border border-red-200 hover:border-red-400 px-4 py-2 rounded-md transition disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4" />
              Clear Cart
            </button>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* ── Cart Items ───────────────────────────────────────────────── */}
          <div className="flex-1 space-y-4">
            {isLoading && cartItems.length === 0 ? (
              /* skeleton */
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-5 animate-pulse flex gap-5">
                  <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0" />
                  <div className="flex-1 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/3" />
                    <div className="h-8 bg-gray-200 rounded w-32 mt-4" />
                  </div>
                </div>
              ))
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.productId}
                  className="bg-white rounded-xl p-5 flex items-center gap-5 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Product Image */}
                  <div className="w-24 h-24 flex-shrink-0 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden border border-gray-100">
                    {item.productImage ? (
                      <img
                        src={item.productImage}
                        alt={item.productTitle}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80';
                        }}
                      />
                    ) : (
                      <ShoppingBag className="w-10 h-10 text-gray-300" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2">
                      {item.productTitle}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">ID: {item.productId}</p>
                    <p className="text-lg font-bold text-gray-900 mt-2">
                      ${(item.productPrice * item.quantity).toFixed(2)}
                      {item.quantity > 1 && (
                        <span className="text-xs text-gray-400 font-normal ml-1">
                          (${item.productPrice.toFixed(2)} each)
                        </span>
                      )}
                    </p>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      disabled={isLoading || item.quantity <= 1}
                      className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white transition disabled:opacity-40"
                    >
                      <Minus className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-gray-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      disabled={isLoading}
                      className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white transition disabled:opacity-40"
                    >
                      <Plus className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    disabled={isLoading}
                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition disabled:opacity-40 flex-shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* ── Order Summary ────────────────────────────────────────────── */}
          <div className="lg:w-80 xl:w-96">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-20">
              <h2 className="text-lg font-bold text-gray-900 mb-5">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cartCount} items)</span>
                  <span className="font-medium text-gray-900">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  {shipping === 0 ? (
                    <span className="text-green-600 font-medium">Free</span>
                  ) : (
                    <span className="font-medium text-gray-900">${shipping.toFixed(2)}</span>
                  )}
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (8%)</span>
                  <span className="font-medium text-gray-900">${tax}</span>
                </div>
              </div>

              {shipping > 0 && (
                <div className="mt-4 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 text-xs text-amber-700">
                  🚚 Add <span className="font-bold">${(50 - cartTotal).toFixed(2)}</span> more for free shipping!
                </div>
              )}

              <div className="border-t border-gray-100 mt-5 pt-4 flex justify-between font-bold text-gray-900">
                <span>Total</span>
                <span className="text-xl">${grandTotal}</span>
              </div>

              <button
                disabled={isLoading || cartItems.length === 0}
                className="mt-6 w-full bg-[#10564F] hover:bg-[#0c403a] disabled:opacity-50 text-white font-semibold py-3.5 rounded-lg transition text-sm"
              >
                Proceed to Checkout
              </button>

              <Link
                to="/"
                className="mt-3 w-full flex justify-center text-sm text-[#10564F] hover:underline font-medium"
              >
                ← Continue Shopping
              </Link>

              {/* Trust badges */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex justify-around text-center">
                {[
                  { icon: '🔒', label: 'Secure\nCheckout' },
                  { icon: '↩', label: '30-Day\nReturns' },
                  { icon: '🚚', label: 'Fast\nDelivery' },
                ].map((b) => (
                  <div key={b.label} className="flex flex-col items-center gap-1">
                    <span className="text-xl">{b.icon}</span>
                    <span className="text-[10px] text-gray-400 font-medium whitespace-pre-line leading-tight">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
