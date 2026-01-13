import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import GlassCard from "../../components/GlassCard";
import LiquidButton from "../../components/LiquidButton";

// Fallback image for orders
const FALLBACK_IMAGE = "https://picsum.photos/seed/order/100/100";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handlePayNow = async (orderId) => {
    try {
      // Check if user is authenticated by making a lightweight API call
      await api.get("/user/me");

      // Find the order to pass data to checkout
      const order = orders.find((o) => o._id === orderId);

      // User is authenticated, navigate to checkout with order data
      navigate("/checkout", {
        state: {
          orderId: orderId,
          amount: order?.totalAmount,
          items: order?.items,
        },
      });
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        // User is not authenticated, redirect to login with return URL
        navigate("/login", {
          state: { returnUrl: `/orders` },
        });
      } else {
        alert("Something went wrong. Please try again.");
      }
    }
  };

  useEffect(() => {
    api
      .get("/order/my")
      .then((res) => {
        setOrders(res.data.orders);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
        if (err.response?.status === 401) {
          navigate("/login");
        }
      });
  }, [navigate]);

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
          <span className="ml-1">Loading orders...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Page Header */}
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-1 tracking-tight">
          My Orders
        </h1>
        <p className="text-secondary text-sm">
          {orders.length} {orders.length === 1 ? "order" : "orders"} placed
        </p>
      </header>

      {orders.length === 0 ? (
        <GlassCard className="text-center py-16">
          <div className="text-5xl mb-4">📦</div>
          <h2 className="text-lg font-semibold text-white mb-2">
            No orders yet
          </h2>
          <p className="text-secondary text-sm mb-6">
            Start shopping to see your orders here.
          </p>
          <LiquidButton onClick={() => navigate("/")} variant="primary">
            Start Shopping
          </LiquidButton>
        </GlassCard>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <GlassCard key={order._id} className="!p-0 overflow-hidden">
              {/* Order Header */}
              <div className="p-4 bg-glass-200 border-b border-glass-border flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-secondary uppercase tracking-wider">
                    Order ID
                  </span>
                  <p className="text-white font-mono text-xs mt-0.5">
                    {order._id}
                  </p>
                </div>
                <div
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                    order.paymentStatus === "paid"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {order.paymentStatus === "paid" ? "✓ Paid" : "⏳ Pending"}
                </div>
              </div>

              {/* Order Items - CSS Grid for perfect alignment */}
              <div className="p-4 space-y-3">
                {order.items.map((item, idx) => (
                  <div
                    key={item.product || idx}
                    className="grid grid-cols-[56px_1fr_auto] gap-3 items-center"
                  >
                    {/* Fixed-width image column */}
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-charcoal">
                      <img
                        src={item.image || FALLBACK_IMAGE}
                        alt={item.title}
                        onError={(e) => {
                          e.target.src = FALLBACK_IMAGE;
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info column */}
                    <div className="min-w-0">
                      <h3 className="text-white font-medium text-[13px] leading-snug truncate">
                        {item.title}
                      </h3>
                      <p className="text-secondary text-[12px]">
                        ₹{item.price} × {item.quantity}
                      </p>
                    </div>

                    {/* Price column */}
                    <div className="text-right">
                      <span className="text-white font-semibold text-sm">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Footer */}
              <div className="p-4 bg-glass-200 border-t border-glass-border grid grid-cols-2 gap-4 items-center">
                <div>
                  <span className="text-[11px] text-secondary uppercase tracking-wider">
                    Total
                  </span>
                  <p className="text-lg font-bold text-white mt-0.5">
                    ₹{order.totalAmount?.toLocaleString()}
                  </p>
                </div>

                <div className="text-right">
                  {order.paymentStatus === "pending" && (
                    <LiquidButton
                      onClick={() => handlePayNow(order._id)}
                      variant="primary"
                    >
                      Pay Now
                    </LiquidButton>
                  )}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
