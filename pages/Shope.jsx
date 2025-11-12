import React from "react";

import img1 from "./assets/images/img1.jpg";
import img2 from "./assets/images/img2.webp";
import img3 from "./assets/images/img3.jpg";

function Shop() {
  const products = [
    { id: 1, name: "Suprache Bloom", price: 2499, image: img1 },
    { id: 2, name: "Suprache Noir", price: 2799, image: img2 },
    { id: 3, name: "Suprache Ocean Mist", price: 2299, image: img3 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 bg-black">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
        Our Perfume Collection
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((p) => (
          <Productcard key={p.id} image={p.image} name={p.name} price={p.price} />
        ))}
      </div>
    </div>
  );
}

export default Shop;
