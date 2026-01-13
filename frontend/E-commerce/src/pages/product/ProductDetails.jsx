import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../services/api";
import GlassCard from "../../components/GlassCard";
import LiquidButton from "../../components/LiquidButton";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await api.post("/cart/add", {
        productId: product._id,
      });
      alert("Added to cart");
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login");
      } else {
        console.log(err);
      }
    }
  };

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
          Loading...
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <GlassCard className="text-center p-12">
          <div className="text-4xl mb-4">❌</div>
          <h2 className="text-xl font-semibold text-white mb-2">
            Product Not Found
          </h2>
          <LiquidButton onClick={() => navigate("/")} variant="secondary">
            Go Home
          </LiquidButton>
        </GlassCard>
      </div>
    );
  }

  return (
    <section className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div className="glass-panel rounded-3xl overflow-hidden aspect-square">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <span className="inline-block w-fit px-3 py-1 rounded-full bg-liquid-main/20 text-liquid-cyan text-xs font-medium mb-4">
            ⭐ Featured
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            {product.title}
          </h1>

          <p className="text-4xl font-bold text-liquid-cyan mb-6">
            ₹{product.price?.toLocaleString()}
          </p>

          <p className="text-secondary text-lg mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <LiquidButton onClick={handleAddToCart} variant="primary" fullWidth>
              Add to Cart
            </LiquidButton>
            <LiquidButton
              onClick={() => navigate("/checkout")}
              variant="secondary"
              fullWidth
            >
              Buy Now
            </LiquidButton>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: "🚚", label: "Free Delivery" },
              { icon: "🔒", label: "Secure Payment" },
              { icon: "↩️", label: "Easy Returns" },
            ].map((badge) => (
              <div
                key={badge.label}
                className="glass-panel rounded-xl p-4 text-center"
              >
                <div className="text-2xl mb-1">{badge.icon}</div>
                <span className="text-xs text-secondary">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
