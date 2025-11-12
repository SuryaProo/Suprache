// Cards.jsx
import { useState } from "react";

const Card = ({
  title,
  description,
  image,
  onViewDetails = () => {},
  onAddToCart = () => {},
}) => {
  const [loaded, setLoaded] = useState(false);
  const imgSrc = typeof image === "string" ? image : image?.src || "";

  return (
    <div className="mx-auto max-w-6xl px-4">
      <div className="rounded-2xl sm:rounded-3xl border border-neutral-200 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="grid gap-4 sm:gap-8 md:gap-10 md:grid-cols-12 p-4 sm:p-6 md:p-10">
          {/* Image first on mobile */}
          <div className="md:col-span-5 order-first md:order-last">
            <div className="w-full overflow-hidden rounded-xl bg-neutral-100 aspect-[4/3] sm:aspect-square">
              {imgSrc && (
                <img
                  src={imgSrc}
                  alt={title}
                  onLoad={() => setLoaded(true)}
                  className={`h-full w-full object-cover transition-opacity duration-500 ${
                    loaded ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}
            </div>
          </div>

          {/* Text */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-display text-neutral-900">
              {title}
            </h3>
            <p className="mt-2 sm:mt-3 text-sm sm:text-base text-neutral-600">
              {description}
            </p>

            <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onViewDetails}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-5 py-2.5 bg-[#cbb79c] text-neutral-900 font-medium shadow-sm hover:shadow"
              >
                View Product
              </button>

              <button
                type="button"
                onClick={onAddToCart}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-5 py-2.5 border border-neutral-300 text-neutral-800 bg-white hover:bg-neutral-50"
              >
                <span className="mr-2">🛒</span>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;