import { useState } from "react";
import { Star, Check } from "lucide-react";
import { useCart } from "../src/cart/CartContext"; // ensure this path is correct for your project

const formatINR = (n) => `₹ ${Number(n).toLocaleString("en-IN")}`;

const Stars = ({ value = 0 }) => {
  const filled = Math.round(value);
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < filled ? "text-yellow-500 fill-yellow-500" : "text-neutral-300"}`}
        />
      ))}
    </div>
  );
};

const ProductCard = ({ product, onAddToCart }) => {
  const [loaded, setLoaded] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart(); // from CartProvider

  const imgSrc = typeof product.image === "string" ? product.image : product.image?.src || "";

  const handleAdd = () => {
    // add to global cart (increments qty if same product already exists)
    addToCart(product, 1);
    // optional: keep your external handler for analytics/logging
    onAddToCart?.(product);

    // tiny success feedback
    setJustAdded(true);
    const t = setTimeout(() => setJustAdded(false), 1200);
    // cleanup in case the component unmounts
    return () => clearTimeout(t);
  };

  return (
    <div className="group h-full flex flex-col">
      {/* Consistent image ratio */}
      <div className="relative w-full aspect-[4/5] overflow-hidden rounded-xl bg-neutral-100">
        {!loaded && <div className="absolute inset-0 animate-pulse bg-neutral-200" />}
        {imgSrc && (
          <img
            src={imgSrc}
            alt={product.name}
            onLoad={() => setLoaded(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ${
              loaded ? "scale-100" : "scale-105"
            } group-hover:scale-105`}
          />
        )}
      </div>

      {/* Details grow to fill the space */}
      <div className="mt-4 flex-1">
        <h3 className="text-[15px] font-semibold text-neutral-900 leading-snug min-h-[42px]">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-neutral-500 min-h-[36px]">
          {product.subtitle}
        </p>

        <div className="mt-2 flex items-center gap-2">
          <Stars value={product.rating} />
          <span className="text-xs text-neutral-500">({product.reviews})</span>
        </div>

        <div className="mt-2 flex items-center gap-3">
          <span className="text-[15px] font-semibold text-neutral-900">{formatINR(product.price)}</span>
          {product.mrp > product.price && (
            <span className="text-sm text-neutral-500 line-through">{formatINR(product.mrp)}</span>
          )}
        </div>
      </div>

      {/* CTA pinned at bottom */}
      <button
        onClick={handleAdd}
        className={`mt-4 w-full rounded-md px-4 py-3 text-sm font-semibold transition ${
          justAdded ? "bg-emerald-600 text-white" : "bg-black text-white hover:bg-neutral-900"
        }`}
      >
        {justAdded ? (
          <span className="inline-flex items-center gap-2">
            <Check className="h-4 w-4" /> Added
          </span>
        ) : (
          "Add to Cart"
        )}
      </button>
    </div>
  );
};

export default ProductCard;