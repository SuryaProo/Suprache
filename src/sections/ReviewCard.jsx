import { useState } from "react";
import { Star, BadgeCheck } from "lucide-react";

const Stars = ({ value = 0 }) => {
  const filled = Math.round(value);
  return (
    <div className="flex items-center gap-[2px]">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < filled ? "text-yellow-500 fill-yellow-500" : "text-neutral-300"}`}
        />
      ))}
    </div>
  );
};

const formatDate = (iso) => {
  try {
    const d = new Date(iso);
    const dd = d.getDate().toString().padStart(2, "0");
    const mm = (d.getMonth() + 1).toString().padStart(2, "0");
    const yy = d.getFullYear().toString().slice(-2);
    return `${dd}/${mm}/${yy}`;
  } catch {
    return iso;
  }
};

const ReviewCard = ({ review }) => {
  const [expanded, setExpanded] = useState(false);
  const imgSrc =
    typeof review?.product?.image === "string"
      ? review.product.image
      : review?.product?.image?.src || "";

  return (
    <article className="min-w-[280px] sm:min-w-[360px] md:min-w-[420px] max-w-[480px] shrink-0 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-neutral-700">
          <span className="font-medium">{review.user?.name}</span>
          {review.user?.verified && (
            <span className="flex items-center gap-1 text-xs text-neutral-500">
              <BadgeCheck className="h-4 w-4 text-emerald-600" />
              Verified Buyer
            </span>
          )}
        </div>
        <span className="text-xs text-neutral-400">{formatDate(review.date)}</span>
      </div>

      {/* Rating */}
      <div className="mt-2">
        <Stars value={review.rating} />
      </div>

      {/* Title */}
      <h4 className="mt-3 text-[15px] font-semibold text-neutral-900">
        {review.title}
      </h4>

      {/* Body (collapsible) */}
      <p className={`mt-2 text-sm text-neutral-600 leading-relaxed ${expanded ? "" : "max-h-16 overflow-hidden"}`}>
        {review.body}
      </p>
      {review.body && review.body.length > 120 && (
        <button
          onClick={() => setExpanded((s) => !s)}
          className="mt-2 text-sm font-medium text-neutral-900 underline underline-offset-4 hover:opacity-80"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}

      {/* Product chip */}
      {review.product && (
        <div className="mt-4 flex items-center gap-3">
          <div className="h-10 w-10 overflow-hidden rounded-md bg-neutral-100">
            {imgSrc ? (
              <img src={imgSrc} alt={review.product.name} className="h-full w-full object-cover" />
            ) : null}
          </div>
          <div className="text-xs">
            <div className="font-medium text-neutral-800">{review.product.name}</div>
            {review.product.variant && (
              <div className="text-neutral-500">{review.product.variant}</div>
            )}
          </div>
        </div>
      )}
    </article>
  );
};

export default ReviewCard;