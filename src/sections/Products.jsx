import { Link } from "react-router-dom";
import ProductCard from "../../components/Productcard";
import { products } from "../data/Products";

const Products = ({ title = "Bestsellers" }) => {
  const featured = products.slice(0, 4); // first 4 items

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-6 sm:mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-neutral-900">{title}</h2>
          <p className="mt-1 text-neutral-600">Curated picks loved by our community.</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featured.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={(prod) => console.log("Add to cart:", prod.id)}
            />
          ))}
        </div>

        {/* View all products - styled to match your yellow accent */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/products"
            className="inline-flex items-center justify-center rounded-full bg-yellow-400 px-6 py-3 text-sm font-semibold text-black shadow-sm transition hover:bg-yellow-500"
          >
            View all products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;