import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ReviewCard from "./ReviewCard";

// Fallback sample data (UI works even before backend)
// TODO: You can delete this after you connect your API
const fallbackReviews = [
  {
    id: "r1",
    user: { name: "Ruchi K.", verified: true },
    rating: 5,
    title: "Must buy product",
    body:
      "My hairs were very frizzy and damaged. A friend recommended this range and it really changed my routine. The texture feels luxurious and the results speak for themselves. I’ve noticed less breakage and smoother finish.",
    date: "2025-10-08",
    product: {
      name: "Moleic Bond Repair Complex 5% Hair Mask",
      image: "/assets/images/moisturizer.jpg", // or import if in src
    },
  },
  {
    id: "r2",
    user: { name: "Sanjay P.", verified: true },
    rating: 5,
    title: "Best product acne ke liye",
    body:
      "I tried many products earlier but this is the only one that kept my skin calm in humidity. Breakouts reduced and marks faded faster than expected.",
    date: "2025-10-08",
    product: {
      name: "Anti-Acne Skin Care Kit",
      image: "/assets/images/serum.jpg",
    },
  },
  {
    id: "r3",
    user: { name: "Diamond J.", verified: true },
    rating: 5,
    title: "Works well",
    body:
      "First time with this product and I would say it is very effective without irritation. Texture is elegant and sinks in quickly.",
    date: "2025-10-08",
    product: {
      name: "AHA PHA BHA 32% Face Peel",
      image: "/assets/images/cleanser.jpg",
    },
  },
  {
    id: "r4",
    user: { name: "Preeti B.", verified: true },
    rating: 4,
    title: "The face wash is really",
    body:
      "The face wash is really good, non-drying but effective. I’ve been using it for a month and it worked for my acne under humid conditions.",
    date: "2025-10-08",
    product: {
      name: "Salicylic Acid + LHA 2% Cleanser",
      image: "/assets/images/cleanser.jpg",
    },
  },
];

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  // Slider ref
  const rowRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      setErr(null);
      try {
        // TODO: Replace with your backend endpoint
        // Example: const res = await fetch("/api/reviews?limit=12");
        // const data = await res.json();
        // Expected shape: { items: Review[] }
        // Review shape: { id, user:{name, verified}, rating, title, body, date, product:{name, image, variant?} }
        // if (mounted) setReviews(data.items);
        await new Promise((r) => setTimeout(r, 300)); // mock delay
        if (mounted) setReviews(fallbackReviews);
      } catch (e) {
        console.error(e);
        setErr("Failed to load reviews");
        // Fall back to sample data so UI renders
        setReviews(fallbackReviews);
      } finally {
        setLoading(false);
      }
    }
    load();

    return () => {
      mounted = false;
    };
  }, []);

  const scrollBy = (dir = 1) => {
    const el = rowRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.9;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  const skeletons = useMemo(() => Array.from({ length: 4 }), []);

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-6 sm:mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-neutral-900">
            What Our Customers Say
          </h2>
        </div>

        {/* Slider container */}
        <div className="relative">
          {/* Left arrow */}
          <button
            aria-label="Previous reviews"
            onClick={() => scrollBy(-1)}
            className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-neutral-200 hover:shadow-lg"
          >
            <ChevronLeft className="h-5 w-5 text-neutral-700" />
          </button>

          {/* Row */}
          <div
            ref={rowRef}
            className="flex gap-4 md:gap-6 overflow-x-auto scroll-smooth pr-2 md:pr-0"
            style={{ scrollbarWidth: "thin" }} // firefox slim scrollbar
          >
            {loading
              ? skeletons.map((_, i) => (
                  <div
                    key={i}
                    className="min-w-[280px] sm:min-w-[360px] md:min-w-[420px] max-w-[480px] shrink-0 rounded-2xl border border-neutral-200 bg-white p-5"
                  >
                    <div className="h-4 w-40 bg-neutral-200 rounded animate-pulse" />
                    <div className="mt-2 h-4 w-28 bg-neutral-200 rounded animate-pulse" />
                    <div className="mt-4 h-5 w-48 bg-neutral-200 rounded animate-pulse" />
                    <div className="mt-2 h-16 w-full bg-neutral-200 rounded animate-pulse" />
                    <div className="mt-4 h-10 w-48 bg-neutral-200 rounded animate-pulse" />
                  </div>
                ))
              : reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
          </div>

          {/* Right arrow */}
          <button
            aria-label="Next reviews"
            onClick={() => scrollBy(1)}
            className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-neutral-200 hover:shadow-lg"
          >
            <ChevronRight className="h-5 w-5 text-neutral-700" />
          </button>
        </div>

        {/* Error note (optional) */}
        {err && (
          <p className="mt-4 text-sm text-red-600">
            {err} — showing recent reviews.
          </p>
        )}
      </div>
    </section>
  );
};

export default Reviews;