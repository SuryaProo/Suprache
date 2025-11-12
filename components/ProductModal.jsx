import { useEffect, useState } from "react";
import { X, Star } from "lucide-react";
import { useCart } from "../src/cart/CartContext";

const formatINR = (n) => `₹ ${Number(n || 0).toLocaleString("en-IN")}`;

const Stars = ({ value = 0 }) => {
  const rounded = Math.round(value);
  return (
    <div className="flex items-center gap-[2px]">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rounded ? "text-yellow-500 fill-yellow-500" : "text-neutral-300"}`}
        />
      ))}
    </div>
  );
};

const ProductModal = ({ open, product, onClose }) => {
  const { addToCart, openCart } = useCart();
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [onClose]);

  if (!open || !product) return null;

  const imgSrc =
    typeof product.image === "string" ? product.image : product.image?.src || "";

  const handleAdd = () => {
    addToCart(product, 1);
    onClose?.();
    openCart?.();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-[1000] bg-black/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="fixed inset-0 z-[1001] flex items-start justify-center p-4 sm:p-6 md:p-8">
        <div
          className="relative w-full max-w-3xl rounded-2xl bg-white shadow-2xl ring-1 ring-neutral-200 overflow-hidden"
          role="dialog"
        >
          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 rounded-md p-2 hover:bg-neutral-100"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid md:grid-cols-12 gap-4 sm:gap-6 p-4 sm:p-6 md:p-8">
            {/* Image */}
            <div className="md:col-span-5">
              <div className="w-full overflow-hidden rounded-xl bg-neutral-100 aspect-[4/3] sm:aspect-square">
                {!imgLoaded && <div className="h-full w-full animate-pulse bg-neutral-200" />}
                {imgSrc && (
                  <img
                    src={imgSrc}
                    alt={product.name}
                    onLoad={() => setImgLoaded(true)}
                    className={`h-full w-full object-cover transition-opacity duration-500 ${
                      imgLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />
                )}
              </div>
            </div>

            {/* Content */}
            <div className="md:col-span-7">
              <h3 className="text-2xl sm:text-3xl font-semibold text-neutral-900">
                {product.name}
              </h3>
              {product.subtitle && (
                <p className="mt-2 text-sm sm:text-base text-neutral-600">{product.subtitle}</p>
              )}

              <div className="mt-3 flex items-center gap-3">
                {product.rating ? <Stars value={product.rating} /> : null}
                {product.reviews ? (
                  <span className="text-xs text-neutral-500">({product.reviews})</span>
                ) : null}
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span className="text-lg font-semibold text-neutral-900">
                  {formatINR(product.price)}
                </span>
                {product.mrp > product.price && (
                  <span className="text-sm text-neutral-500 line-through">
                    {formatINR(product.mrp)}
                  </span>
                )}
              </div>

              {/* Optional details if present */}
              {product.details && product.details.length > 0 && (
                <ul className="mt-4 list-disc pl-5 text-sm text-neutral-600 space-y-1">
                  {product.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              )}

              {/* Actions */}
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAdd}
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-neutral-900"
                >
                  Add to Cart
                </button>
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-2.5 text-sm font-semibold text-neutral-800 hover:bg-neutral-50"
                >
                  Close
                </button>
              </div>

              {/* Shipping rule hint */}
              <p className="mt-3 text-xs text-neutral-500">
                Free delivery on orders ₹300+. ₹30 delivery applies below ₹300.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductModal;