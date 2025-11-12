import { useState } from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", msg: "" });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setStatus({ type: "", msg: "" });

    const valid = /^\S+@\S+\.\S+$/.test(email);
    if (!valid) {
      setStatus({ type: "error", msg: "Please enter a valid email." });
      return;
    }

    try {
      // TODO: Connect to your backend newsletter endpoint
      // Example:
      // const res = await fetch("/api/newsletter/subscribe", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email }),
      // });
      // if (!res.ok) throw new Error("Failed to subscribe");
      await new Promise((r) => setTimeout(r, 600)); // mock
      setStatus({ type: "success", msg: "Subscribed! Check your inbox." });
      setEmail("");
    } catch (err) {
      setStatus({ type: "error", msg: "Something went wrong. Please try again." });
    }
  };

  return (
    <footer className="w-full bg-[#0b0b0b] text-neutral-300">
      {/* Top shadow/gradient edge (optional) */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Top grid: brand + nav */}
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand + social */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              {/* Logo circle placeholder */}
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white font-semibold">
                S
              </div>
              <div className="text-xl font-semibold tracking-wide text-white">
                Suprache
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
              Where science meets silk. High‑performance skincare with a sensorial finish.
            </p>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-neutral-200 hover:text-white hover:border-white/20 transition"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-neutral-200 hover:text-white hover:border-white/20 transition"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-neutral-200 hover:text-white hover:border-white/20 transition"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-neutral-200 hover:text-white hover:border-white/20 transition"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Nav columns */}
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            <nav aria-label="Shop" className="space-y-3">
              <h4 className="text-xs font-semibold tracking-widest text-neutral-400">SHOP</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/products" className="hover:text-white">All Products</Link></li>
                <li><Link to="/products?cat=cleanse" className="hover:text-white">Cleanse</Link></li>
                <li><Link to="/products?cat=treat" className="hover:text-white">Treat</Link></li>
                <li><Link to="/products?cat=moisturize" className="hover:text-white">Moisturize</Link></li>
                <li><Link to="/products?cat=protect" className="hover:text-white">Protect</Link></li>
              </ul>
            </nav>

            <nav aria-label="Learn" className="space-y-3">
              <h4 className="text-xs font-semibold tracking-widest text-neutral-400">LEARN</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/ingredients" className="hover:text-white">Ingredients</Link></li>
                <li><Link to="/science" className="hover:text-white">The Science</Link></li>
                <li><Link to="/journal" className="hover:text-white">Journal</Link></li>
                <li><Link to="/about" className="hover:text-white">About</Link></li>
                <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
              </ul>
            </nav>

            <nav aria-label="Support" className="space-y-3">
              <h4 className="text-xs font-semibold tracking-widest text-neutral-400">SUPPORT</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
                <li><Link to="/shipping" className="hover:text-white">Shipping</Link></li>
                <li><Link to="/returns" className="hover:text-white">Returns</Link></li>
                <li><Link to="/account" className="hover:text-white">Account</Link></li>
                <li><Link to="/track-order" className="hover:text-white">Track Order</Link></li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-white/10" />

        {/* Newsletter */}
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <h3 className="text-xl md:text-2xl font-semibold text-white">
              Join the Suprache Society
            </h3>
            <p className="mt-2 text-sm text-neutral-400">
              Early access, clinical notes, and limited drops.
            </p>
          </div>

          <div className="md:col-span-7">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-neutral-400 outline-none focus:border-white/30"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-[#cbb79c] px-6 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-[#bca88b]"
              >
                Subscribe
              </button>
            </form>

            {/* Status message */}
            {status.msg && (
              <p
                className={`mt-2 text-sm ${
                  status.type === "success" ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {status.msg}
              </p>
            )}

            <p className="mt-3 text-xs text-neutral-500">
              BY SUBSCRIBING, YOU AGREE TO OUR{" "}
              <Link to="/privacy" className="underline underline-offset-4 hover:text-neutral-300">
                PRIVACY POLICY
              </Link>{" "}
              AND CONSENT TO RECEIVE UPDATES.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 h-px w-full bg-white/10" />

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-xs">
          <div className="flex flex-wrap items-center gap-4 text-neutral-400">
            <Link to="/privacy" className="hover:text-white">PRIVACY POLICY</Link>
            <span className="opacity-30">|</span>
            <Link to="/terms" className="hover:text-white">TERMS OF SERVICE</Link>
            <span className="opacity-30">|</span>
            <Link to="/accessibility" className="hover:text-white">ACCESSIBILITY</Link>
          </div>

          <div className="text-neutral-500">
            © {new Date().getFullYear()} SUPRACHE. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-4 text-neutral-400">
            <span className="flex items-center gap-1">🌿 <span>VEGAN</span></span>
            <span className="opacity-30">•</span>
            <span className="flex items-center gap-1">🐰 <span>CRUELTY‑FREE</span></span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;