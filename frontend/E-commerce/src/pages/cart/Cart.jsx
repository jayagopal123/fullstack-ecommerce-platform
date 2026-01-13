import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import GlassCard from "../../components/GlassCard";
import LiquidButton from "../../components/LiquidButton";

// Fallback image for cart items
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop&q=80";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/cart")
      .then((res) => {
        setCart(res.data.cart || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleRemove = async (productId) => {
    try {
      const res = await api.delete(`/cart/remove/${productId}`);
      setCart(res.data.cart);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        navigate("/login");
      }
    }
  };

  const handleCheckout = () => {
    // Pass total amount and items to Checkout page using navigation state
    navigate("/checkout", { state: { amount: totalPrice, items: cart } });
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex items-center gap-2 text-liquid-cyan">
          <span
            className="w-2 h-2 rounded-full bg-liquid-cyan animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="w-2 h-2 rounded-full bg-liquid-cyan animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="w-2 h-2 rounded-full bg-liquid-cyan animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
          <span className="ml-1">Loading cart...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Page Header */}
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-1 tracking-tight">
          Your Cart
        </h1>
        <p className="text-secondary text-sm">
          {cart.length} {cart.length === 1 ? "item" : "items"} in your cart
        </p>
      </header>

      {cart.length === 0 ? (
        <GlassCard className="text-center py-16">
          <div className="text-5xl mb-4">🛒</div>
          <h2 className="text-lg font-semibold text-white mb-2">
            Your cart is empty
          </h2>
          <p className="text-secondary text-sm mb-6">
            Looks like you haven't added anything yet.
          </p>
          <LiquidButton onClick={() => navigate("/")} variant="primary">
            Start Shopping
          </LiquidButton>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3">
            {cart.map((item) => (
              <div
                key={item.product._id}
                className="glass-panel rounded-xl p-3 sm:p-4 grid grid-cols-[72px_1fr_auto] sm:grid-cols-[88px_1fr_auto] gap-3 sm:gap-4 items-center group hover:border-glass-300 transition-all duration-300"
              >
                {/* Product Image - Fixed size grid column */}
                <div className="w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] rounded-lg overflow-hidden bg-charcoal">
                  <img
                    src={item.product.image || FALLBACK_IMAGE}
                    alt={item.product.title}
                    onError={(e) => {
                      e.target.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Info - Middle column */}
                <div className="min-w-0">
                  <h3 className="text-white font-medium text-[14px] leading-snug truncate mb-0.5">
                    {item.product.title}
                  </h3>
                  <p className="text-secondary text-[12px] mb-1">
                    Qty: <span className="text-white">{item.quantity}</span>
                  </p>
                  <p className="text-liquid-cyan font-bold text-base leading-none">
                    ₹{item.product.price?.toLocaleString()}
                  </p>
                </div>

                {/* Remove Button - Fixed size grid column */}
                <button
                  onClick={() => handleRemove(item.product._id)}
                  className="w-10 h-10 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all duration-300 flex items-center justify-center text-base"
                  aria-label="Remove item"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <GlassCard className="sticky top-24 p-5">
              <h2 className="text-base font-semibold text-white mb-5 pb-3 border-b border-glass-border">
                Order Summary
              </h2>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between items-center text-[14px]">
                  <span className="text-secondary">Subtotal</span>
                  <span className="text-white font-medium">
                    ₹{totalPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[14px]">
                  <span className="text-secondary">Shipping</span>
                  <span className="text-green-400 font-medium">Free</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-white font-bold text-lg mb-5 pt-3 border-t border-glass-border">
                <span>Total</span>
                <span className="text-xl">₹{totalPrice.toLocaleString()}</span>
              </div>

              <LiquidButton
                onClick={handleCheckout}
                fullWidth
                variant="primary"
              >
                Checkout
              </LiquidButton>
            </GlassCard>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
