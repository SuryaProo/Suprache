import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import video1 from "./assets/videos/home.mp4";
import { FaShieldAlt, FaLeaf, FaPaw, FaWind, FaBoxOpen } from "react-icons/fa";
import { Droplet, Shield, Leaf, Sparkles, Star } from "lucide-react";

import img1 from "./assets/images/cleanser.jpg";
import img2 from "./assets/images/serum.jpg";
import img3 from "./assets/images/moisturizer.jpg";
import img4 from "./assets/images/sunscreen.jpg";
import img5 from "./assets/images/lipbalm.jpg";

import RitualButtons from "./RitualBtn";
import Card from "./Cards";
import Products from "../src/sections/Products";
import SmartSkincare from "../src/sections/SmartSkincare";
import Reviews from "../src/sections/Reviews";
import Footer from "../components/Footer";
import ProductModal from "../components/ProductModal";

import { useCart } from "../src/cart/CartContext";    // Cart context (add/open cart)
import { products } from "../src/data/Products";      // Full catalog

function Home() {

  const features = [
    { icon: <FaShieldAlt className="text-yellow-500" />, label: "Dermatologist Tested" },
    { icon: <FaLeaf className="text-green-600" />, label: "Vegan" },
    { icon: <FaPaw className="text-pink-500" />, label: "Cruelty‑Free" },
    { icon: <FaWind className="text-sky-500" />, label: "Fragrance‑Conscious" },
    { icon: <FaBoxOpen className="text-amber-600" />, label: "Sustainable Packaging" },
  ];

  // Map rituals to actual catalog product ids
  const rituals = [
    { productId: "cleanser-01", name: "Cleanser", icon: <Droplet />, description: "Gently purifies your skin removing impurities.", image: img1 },
    { productId: "serum-01", name: "Treat", icon: <Leaf />, description: "Infused with botanicals to treat and balance.", image: img2 },
    { productId: "moist-01", name: "Restore", icon: <Sparkles />, description: "Restores your natural radiance and smoothness.", image: img3 },
    { productId: "spf-01", name: "Protect", icon: <Shield />, description: "Shields skin from pollution and harsh environments.", image: img4 },
    { productId: "lip-01", name: "Indulge", icon: <Star />, description: "Luxurious nourishment for glowing skin.", image: img5 },
  ];

  const [selected, setSelected] = useState(rituals[0]);
  const [modalProduct, setModalProduct] = useState(null);
  const { addToCart, openCart } = useCart();

  // Find the real product for the selected ritual
  const selectedProduct = useMemo(() => {
    const byId = products.find((p) => p.id === selected.productId);
    if (byId) return byId;

    // Fallback: try match by name if productId not found
    const byName = products.find((p) =>
      p.name.toLowerCase().includes(selected.name.toLowerCase())
    );
    return (
      byName || {
        id: selected.name.toLowerCase(),
        name: selected.name,
        subtitle: selected.description,
        image: selected.image,
        price: 0,
        mrp: 0,
        rating: 0,
        reviews: 0,
      }
    );
  }, [selected]);

  // Hook up Card buttons
  const handleViewDetails = () => setModalProduct(selectedProduct);
  const handleAddToCart = () => {
    addToCart(selectedProduct, 1);
    openCart?.(); // opens the slider drawer
  };


  return (
    <>
      {/* HERO */}
      <section className="relative w-full min-h-[70vh] sm:min-h-[85vh] md:min-h-screen flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden
        >
          <source src={video1} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 text-center text-white px-4 sm:px-8 md:px-16">
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-wide drop-shadow-lg">
            Welcome to <span className="text-yellow-400">Suprache</span>
          </h2>

          <p className="text-sm sm:text-lg md:text-xl mt-3 sm:mt-4 text-gray-200 max-w-xl sm:max-w-2xl mx-auto leading-relaxed">
            Discover luxury perfumes crafted to define your essence.
          </p>

          <h1 className="text-lg sm:text-2xl md:text-3xl font-semibold mt-4 sm:mt-6 tracking-wider">
            Suprache
            <span className="block text-xs sm:text-sm md:text-base font-light text-gray-300 mt-1">
              Luxury Fragrances
            </span>
          </h1>

          <div className="mt-10 sm:mt-16">
            <Link
              to="/products"
              className="inline-block px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base bg-yellow-400 text-black font-semibold rounded-full shadow-md hover:bg-yellow-500 transition-all duration-300"
            >
              Explore Collection
            </Link>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-white">
          <div className="h-8 sm:h-12 w-[1px] bg-gray-300 animate-pulse" />
          <p className="mt-2 text-xs sm:text-sm tracking-widest uppercase animate-pulse">Scroll</p>
        </div>
      </section>

      {/* FEATURES STRIP (mobile: seamless marquee, desktop: centered static) */}
      <section className="relative w-full">
        {/* Full-bleed background bar */}
        <div className="relative left-1/2 -translate-x-1/2 w-screen bg-gradient-to-r from-transparent via-gray-300 to-transparent">
          {/* Mobile marquee: edge-to-edge, no inner padding */}
          <div className="relative md:hidden overflow-hidden py-3">
            {/* edge fades for a clean look */}
            <div className="pointer-events-none absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-gray-300/90 to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-gray-300/90 to-transparent" />

            {/* Animated track (duplicate content for seamless loop) */}
            <div className="marquee-track">
              <ul className="flex items-center gap-8 shrink-0 pr-8">
                <li className="flex items-center gap-2 whitespace-nowrap">
                  <FaShieldAlt className="text-yellow-500 text-lg" />
                  <span className="text-sm text-gray-700">Dermatologist Tested</span>
                </li>
                <li className="flex items-center gap-2 whitespace-nowrap">
                  <FaLeaf className="text-green-600 text-lg" />
                  <span className="text-sm text-gray-700">Vegan</span>
                </li>
                <li className="flex items-center gap-2 whitespace-nowrap">
                  <FaPaw className="text-pink-500 text-lg" />
                  <span className="text-sm text-gray-700">Cruelty‑Free</span>
                </li>
                <li className="flex items-center gap-2 whitespace-nowrap">
                  <FaWind className="text-sky-500 text-lg" />
                  <span className="text-sm text-gray-700">Fragrance‑Conscious</span>
                </li>
                <li className="flex items-center gap-2 whitespace-nowrap">
                  <FaBoxOpen className="text-amber-600 text-lg" />
                  <span className="text-sm text-gray-700">Sustainable Packaging</span>
                </li>
              </ul>

              {/* Duplicate once for a seamless scroll */}
              <ul className="flex items-center gap-8 shrink-0 pr-8" aria-hidden="true">
                <li className="flex items-center gap-2 whitespace-nowrap">
                  <FaShieldAlt className="text-yellow-500 text-lg" />
                  <span className="text-sm text-gray-700">Dermatologist Tested</span>
                </li>
                <li className="flex items-center gap-2 whitespace-nowrap">
                  <FaLeaf className="text-green-600 text-lg" />
                  <span className="text-sm text-gray-700">Vegan</span>
                </li>
                <li className="flex items-center gap-2 whitespace-nowrap">
                  <FaPaw className="text-pink-500 text-lg" />
                  <span className="text-sm text-gray-700">Cruelty‑Free</span>
                </li>
                <li className="flex items-center gap-2 whitespace-nowrap">
                  <FaWind className="text-sky-500 text-lg" />
                  <span className="text-sm text-gray-700">Fragrance‑Conscious</span>
                </li>
                <li className="flex items-center gap-2 whitespace-nowrap">
                  <FaBoxOpen className="text-amber-600 text-lg" />
                  <span className="text-sm text-gray-700">Sustainable Packaging</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Desktop: centered, static */}
          <div className="hidden md:block">
            <div className="mx-auto max-w-6xl px-4">
              <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-3 text-gray-700">
                <li className="flex items-center gap-2">
                  <FaShieldAlt className="text-yellow-500 text-lg" />
                  <span className="text-base">Dermatologist Tested</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaLeaf className="text-green-600 text-lg" />
                  <span className="text-base">Vegan</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaPaw className="text-pink-500 text-lg" />
                  <span className="text-base">Cruelty‑Free</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaWind className="text-sky-500 text-lg" />
                  <span className="text-base">Fragrance‑Conscious</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaBoxOpen className="text-amber-600 text-lg" />
                  <span className="text-base">Sustainable Packaging</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* RITUALS */}
      <section className="w-full bg-sky-200 py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 text-black">
          <div className="text-center font-display">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold">
              THE Suprache Ritual
            </h2>
            <p className="mt-2 sm:mt-4 text-sm sm:text-lg text-gray-700">
              Five steps to luminous, protected skin. Every product works in harmony.
            </p>
          </div>

          {/* Chips */}
          <div className="mt-6 sm:mt-10">
            <RitualButtons rituals={rituals} onSelect={setSelected} />
          </div>

          {/* Banner card with working buttons */}
          <div className="mt-8 sm:mt-12">
            <Card
              title={selected.name}
              description={selected.description}
              image={selected.image}
              onViewDetails={handleViewDetails} // opens modal
              onAddToCart={handleAddToCart}     // adds to cart + opens drawer
            />
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="w-full bg-white">
        <Products />
      </section>

      {/* SMART SKINCARE */}
      <section className="w-full bg-sky-200 py-14 sm:py-20">
        <SmartSkincare />
      </section>

      {/* REVIEWS */}
      <section className="w-full bg-white">
        <Reviews />
      </section>

      {/* FOOTER */}
      <Footer />

      {/* Product details popup */}
      <ProductModal
        open={!!modalProduct}
        product={modalProduct}
        onClose={() => setModalProduct(null)}
      />
    </>
  );
}

export default Home;