// src/components/CartDrawer.jsx
import { useEffect } from "react";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../src/auth/AuthContext";
import { useCart } from "../src/cart/CartContext";
import gpay from "../pages/assets/icons/gpay.svg";      // TODO: add these icons
import phonepe from "../pages/assets/icons/phonepe.svg"; // TODO: add these icons

const formatINR = (n) => `₹ ${Number(n).toLocaleString("en-IN")}`;

const CartDrawer = () => {
  const { open, closeCart, items, updateQty, removeItem, subtotal, delivery, total, clearCart } = useCart();

  // lock scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // ESC to close
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();


  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-[999] bg-black/40 backdrop-blur-[1px] transition-opacity ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />
      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 z-[1000] h-screen w-full sm:w-[420px] bg-white shadow-2xl ring-1 ring-neutral-200 transform transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        role="dialog"
        aria-label="Cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h3 className="text-lg font-semibold">Your Cart</h3>
          <button onClick={closeCart} aria-label="Close cart" className="rounded-md p-2 hover:bg-neutral-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items list */}
        <div className="h-[calc(100vh-240px)] overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="mt-20 text-center text-neutral-500">Your cart is empty.</div>
          ) : (
            <ul className="space-y-4">
              {items.map((p) => (
                <li key={p.id} className="flex gap-3">
                  <div className="h-16 w-16 rounded-md bg-neutral-100 overflow-hidden shrink-0">
                    {p.image ? <img src={p.image} alt={p.name} className="h-full w-full object-cover" /> : null}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-medium text-neutral-900 line-clamp-2">{p.name}</div>
                        <div className="mt-1 text-sm font-semibold">{formatINR(p.price)}</div>
                      </div>
                      <button onClick={() => removeItem(p.id)} className="text-neutral-500 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Qty controls */}
                    <div className="mt-3 inline-flex items-center rounded-full border border-neutral-200">
                      <button
                        onClick={() => updateQty(p.id, p.qty - 1)}
                        className="p-2 hover:bg-neutral-100 rounded-l-full"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-4 text-sm font-medium">{p.qty}</span>
                      <button
                        onClick={() => updateQty(p.id, p.qty + 1)}
                        className="p-2 hover:bg-neutral-100 rounded-r-full"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary + Checkout (sticky bottom) */}
        <div className="absolute bottom-0 left-0 right-0 border-t bg-white p-5 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-neutral-600">Subtotal</span>
            <span className="font-semibold">{formatINR(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-neutral-600">
              Delivery {subtotal > 0 && subtotal < 300 ? "(applied)" : "(free)"}
            </span>
            <span className="font-semibold">{delivery ? formatINR(delivery) : "₹ 0"}</span>
          </div>
          <div className="flex items-center justify-between text-base">
            <span className="font-semibold">Total</span>
            <span className="font-semibold">{formatINR(total)}</span>
          </div>

          <button
            disabled={items.length === 0}
            className={`mt-2 inline-flex w-full items-center justify-center gap-3 rounded-xl px-5 py-3 text-sm font-semibold transition
              ${items.length === 0 ? "bg-neutral-200 text-neutral-500 cursor-not-allowed" : "bg-black text-white hover:bg-neutral-900"}
            `}
            onClick={() => {
              if (items.length === 0) return;
              // Close the drawer visually (optional if route change handles it)
              // closeCart(); // if you have it available here, you can call it
              if (!isAuthenticated) {
                navigate("/login", { state: { from: "/checkout" } });
              } else {
                navigate("/checkout");
              }
            }}
          >
            {/* Payment icons */}
            <span className="inline-flex items-center gap-2">
              {/* If you don't have icons yet, keep these placeholders */}
              <img src={gpay} alt="GPay" className="h-5 w-auto" onError={(e) => { e.currentTarget.style.display = 'none' }} />
              <img src={phonepe} alt="PhonePe" className="h-5 w-auto" onError={(e) => { e.currentTarget.style.display = 'none' }} />
            </span>
            Checkout
          </button>

          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="w-full text-xs text-neutral-500 hover:text-neutral-700 underline underline-offset-4"
            >
              Clear cart
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default CartDrawer;