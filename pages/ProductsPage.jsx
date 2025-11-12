// src/pages/ProductsPage.jsx
import ProductCard from "../components/Productcard";
import { products } from "../src/data/Products";

const ProductsPage = () => {
  return (
    <main className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8 md:mb-10">
          <h1 className="text-2xl md:text-3xl font-display font-semibold text-neutral-900">All Products</h1>
          <p className="mt-1 text-neutral-600">Explore the full range of our skincare essentials.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={(prod) => console.log("Add to cart:", prod.id)}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default ProductsPage;