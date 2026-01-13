import { useEffect, useState } from "react";
import api from "../../services/api";
import ProductCard from "../../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch products", err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <section className="mb-12">
        <div className="glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-liquid-main/20 via-transparent to-liquid-purple/10 pointer-events-none" />

          <div className="relative z-10">
            <span className="inline-block px-3 py-1 rounded-full bg-liquid-main/20 text-liquid-cyan text-xs font-medium mb-4">
              ✨ New Arrivals
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              Premium
              <span className="liquid-text"> Products</span>
            </h1>
            <p className="text-secondary max-w-xl mb-6">
              Discover our curated collection of high-quality products with a
              seamless shopping experience.
            </p>
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-liquid-main to-liquid-cyan text-white font-medium shadow-lg shadow-blue-500/30 hover:shadow-glow transition-all duration-300">
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">All Products</h2>
          <span className="text-secondary text-sm">
            {products.length} items
          </span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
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
              Loading products...
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="glass-panel rounded-2xl p-12 text-center">
            <div className="text-4xl mb-4">📦</div>
            <p className="text-secondary">
              No products available at the moment.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;
