import { Link, useLocation, useNavigate } from "react-router-dom";
import img1 from "../pages/assets/images/image01.png";
import { useState, useEffect } from "react";
import { useSearch } from "../src/search/SearchContext";
import { useCart } from "../src/cart/CartContext";
import { useAuth } from "../src/auth/AuthContext";
import AccountDrawer from "./AccountDrawer";
import { FaShoppingCart, FaUser, FaSearch, FaHeart, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const { openSearch } = useSearch();
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const { openCart, count } = useCart(); 
  // Account drawer local state
  const [accountOpen, setAccountOpen] = useState(false);

  const useSolidNav = !isHome || isScrolled;

  useEffect(() => {
    if (!isHome) {
      setIsScrolled(false);
      return;
    }
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        useSolidNav
          ? "bg-white/80 backdrop-blur-md text-black shadow-md"
          : "bg-transparent text-white"
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-12 py-4">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => {
            scrollToTop();
            setMenuOpen(false);
          }}
        >
          <img
            src={img1}
            alt="Suprache Logo"
            className="w-32 md:w-40 lg:w-48 cursor-pointer object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg font-medium">
          <li>
            <Link
              to="/"
              onClick={scrollToTop}
              className={`transition-colors duration-300 ${
                useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"
              }`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className={`transition-colors duration-300 ${
                useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"
              }`}
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={`transition-colors duration-300 ${
                useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"
              }`}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={`transition-colors duration-300 ${
                useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"
              }`}
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Right Side Icons (Desktop) */}
        <div className="hidden md:flex items-center gap-6 text-xl">
          <button
            onClick={openSearch}
            aria-label="Search"
            className={`transition-transform hover:scale-110 ${
              useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"
            }`}
          >
            <FaSearch />
          </button>
          <button
            aria-label="Wishlist"
            className={`transition-transform hover:scale-110 ${
              useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"
            }`}
          >
            <FaHeart />
          </button>

          <button
            aria-label="Cart"
            onClick={openCart}                               // <-- open slider
            className={`relative transition-transform hover:scale-110 ${useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"}`}
          >
            <FaShoppingCart />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] rounded-full bg-yellow-400 text-black text-[10px] font-bold flex items-center justify-center px-1">
                {count}
              </span>
            )}
          </button>

          {/* User: opens login if not authenticated, else opens account drawer */}
          <button
            aria-label="Account"
            onClick={() => (isAuthenticated ? setAccountOpen(true) : navigate("/login"))}
            className={`transition-transform hover:scale-110 ${
              useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"
            }`}
          >
            <FaUser />
          </button>
        </div>

        {/* Mobile: Search + Menu Toggle */}
        <div className="md:hidden flex items-center gap-4 text-2xl">
          <button
            onClick={openSearch}
            aria-label="Search"
            className={`transition-transform hover:scale-110 ${
              useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"
            }`}
          >
            <FaSearch />
          </button>
          <button
            className="cursor-pointer"
            onClick={() => setMenuOpen((m) => !m)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <ul
          className={`md:hidden flex flex-col items-center gap-6 py-6 text-lg font-medium transition-all duration-500 ${
            useSolidNav ? "bg-white/90 text-black" : "bg-black/80 text-white"
          }`}
        >
          {/* Mobile: Account/Login quick action */}
          <li>
            <button
              onClick={() => {
                setMenuOpen(false);
                isAuthenticated ? setAccountOpen(true) : navigate("/login");
              }}
              className={`rounded-full px-4 py-2 text-sm font-semibold border ${
                useSolidNav
                  ? "border-neutral-900 hover:bg-neutral-900 hover:text-white"
                  : "border-white hover:bg-white hover:text-black"
              }`}
            >
              {isAuthenticated ? "Account" : "Sign in"}
            </button>
          </li>

          <li>
            <Link
              to="/"
              onClick={() => {
                setMenuOpen(false);
                scrollToTop();
              }}
              className={`transition-colors duration-300 ${
                useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"
              }`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              onClick={() => setMenuOpen(false)}
              className={`transition-colors duration-300 ${
                useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"
              }`}
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
              className={`transition-colors duration-300 ${
                useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"
              }`}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className={`transition-colors duration-300 ${
                useSolidNav ? "hover:text-yellow-500" : "hover:text-sky-400"
              }`}
            >
              Contact
            </Link>
          </li>
        </ul>
      )}

      {/* Mount the Account Drawer here */}
      <AccountDrawer open={accountOpen} onClose={() => setAccountOpen(false)} />
    </nav>
  );
}

export default Navbar;