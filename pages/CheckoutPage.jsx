import { useCart } from "../src/cart/CartContext";

const formatINR = (n) => `₹ ${Number(n).toLocaleString("en-IN")}`;

const CheckoutPage = () => {
  const { items, subtotal, delivery, total } = useCart();

  return (
    <main className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl md:text-3xl font-display font-semibold text-neutral-900">Checkout</h1>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-4">
            {items.length === 0 ? (
              <div className="rounded-2xl border border-neutral-200 p-8 text-center text-neutral-600">
                Your cart is empty.
              </div>
            ) : (
              items.map((p) => (
                <div key={p.id} className="flex items-center gap-4 rounded-xl border border-neutral-200 p-4">
                  <div className="h-16 w-16 overflow-hidden rounded-md bg-neutral-100">
                    {p.image ? <img src={p.image} alt={p.name} className="h-full w-full object-cover" /> : null}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-neutral-900">{p.name}</div>
                    <div className="text-xs text-neutral-500">Qty: {p.qty}</div>
                  </div>
                  <div className="text-sm font-semibold">{formatINR(p.price * p.qty)}</div>
                </div>
              ))
            )}
          </div>

          <aside className="rounded-2xl border border-neutral-200 p-6 h-fit">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-600">Subtotal</span>
              <span className="font-semibold">{formatINR(subtotal)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-neutral-600">
                Delivery {subtotal > 0 && subtotal < 300 ? "(applied)" : "(free)"}
              </span>
              <span className="font-semibold">{delivery ? formatINR(delivery) : "₹ 0"}</span>
            </div>
            <div className="mt-4 flex justify-between text-base">
              <span className="font-semibold">Total</span>
              <span className="font-semibold">{formatINR(total)}</span>
            </div>

            <button className="mt-6 w-full rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-900">
              Place order
            </button>

            <p className="mt-3 text-xs text-neutral-500">
              Free delivery on orders ₹300+. ₹30 delivery applies below ₹300.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;