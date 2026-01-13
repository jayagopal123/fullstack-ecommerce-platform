import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import useCursorGlow from "../hooks/useCursorGlow";

// Array of placeholder images (Picsum - reliable, always available)
const PLACEHOLDER_IMAGES = [
  "https://picsum.photos/seed/prod1/400/300",
  "https://picsum.photos/seed/prod2/400/300",
  "https://picsum.photos/seed/prod3/400/300",
  "https://picsum.photos/seed/prod4/400/300",
  "https://picsum.photos/seed/prod5/400/300",
  "https://picsum.photos/seed/prod6/400/300",
  "https://picsum.photos/seed/prod7/400/300",
  "https://picsum.photos/seed/prod8/400/300",
];

const ProductCard = ({ product }) => {
  const cardRef = useRef(null);
  const { position, isHovering } = useCursorGlow(cardRef);
  const [imgError, setImgError] = useState(false);

  // Generate consistent placeholder based on product ID
  const getPlaceholderImage = () => {
    const index = product._id
      ? product._id.charCodeAt(product._id.length - 1) %
        PLACEHOLDER_IMAGES.length
      : 0;
    return PLACEHOLDER_IMAGES[index];
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Add to cart logic here
  };

  const handleImageError = () => {
    setImgError(true);
  };

  // Determine which image to show
  const imageUrl =
    imgError || !product.image ? getPlaceholderImage() : product.image;

  return (
    <Link
      ref={cardRef}
      to={`/product/${product._id}`}
      className="group relative glass-panel rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-2 hover:border-glass-400 block h-full flex flex-col"
      style={{ perspective: "1000px" }}
    >
      {/* Signature Effect: Cursor-Tracked Glow */}
      {isHovering && (
        <div
          className="absolute pointer-events-none transition-opacity duration-300"
          style={{
            width: "200px",
            height: "200px",
            left: position.x - 100,
            top: position.y - 100,
            background:
              "radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)",
            filter: "blur(20px)",
            zIndex: 1,
          }}
        />
      )}

      {/* Glass Shine Overlay */}
      <div className="absolute inset-0 bg-glass-shine opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />

      {/* Inner Highlight (Top Edge) */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-glass-highlight to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Image Container - Fixed aspect ratio for consistency */}
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal flex-shrink-0">
        <img
          src={imageUrl}
          alt={product.title}
          onError={handleImageError}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {/* Depth Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent opacity-70" />

        {/* Hover-Only Quick View Badge */}
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-glass-300/80 backdrop-blur-md border border-glass-border text-[10px] text-white font-medium tracking-wider uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          View
        </div>
      </div>

      {/* Info Section - Compact typography */}
      <div className="relative p-3.5 z-20 flex-grow flex flex-col">
        <h3 className="text-white font-medium text-[13px] leading-tight mb-1.5 line-clamp-2 group-hover:text-liquid-cyan transition-colors duration-300">
          {product.title}
        </h3>

        {/* Price Section - Anchored to bottom of info */}
        <div className="flex items-baseline gap-1.5 mt-auto">
          <span className="text-lg font-bold text-white tracking-tight leading-none">
            ₹{product.price?.toLocaleString()}
          </span>
          <span className="text-[11px] text-muted line-through">
            ₹{Math.floor((product.price || 0) * 1.2).toLocaleString()}
          </span>
        </div>
      </div>

      {/* CTA Section - Compact, anchored to bottom */}
      <div className="px-3.5 pb-3.5">
        <button
          onClick={handleAddToCart}
          className="w-full py-2.5 rounded-lg text-[12px] font-semibold tracking-wide transition-all duration-300
            bg-glass-200 border border-glass-border text-secondary
            group-hover:bg-gradient-to-r group-hover:from-liquid-main group-hover:to-liquid-cyan 
            group-hover:text-white group-hover:border-transparent group-hover:shadow-glow
            active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
