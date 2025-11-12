import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { X, User, HelpCircle, LogOut } from "lucide-react";
import { useAuth } from "../src/auth/AuthContext";

const AccountDrawer = ({ open, onClose }) => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  // Lock scroll when open (optional for small panel; safe to leave)
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // ESC to close
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const go = (path) => {
    onClose?.();
    navigate(path);
  };

  const handleSignOut = async () => {
    await logout();
    onClose?.();
    navigate("/");
  };

  return (
    <>
      {/* Transparent overlay to capture outside clicks */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[980] transition-opacity ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        } bg-transparent`}
      />

      {/* Small floating panel (glassy) under the navbar, right side */}
      <div
        className={`
          fixed right-4 top-[70px] sm:top-[78px] z-[990]
          w-[92vw] max-w-[340px]
          rounded-2xl border border-white/20 ring-1 ring-white/20
          bg-white/70 backdrop-blur-xl shadow-2xl
          transition-all duration-200
          ${open ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-2 scale-95 pointer-events-none"}
        `}
        role="dialog"
        aria-label="Account menu"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/60 text-neutral-700 font-semibold">
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div>
              <div className="text-sm font-semibold text-neutral-900">
                {isAuthenticated ? user?.name || "Account" : "Guest"}
              </div>
              {isAuthenticated && (
                <div className="text-xs text-neutral-600">{user?.email}</div>
              )}
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-2 hover:bg-white/60"
          >
            <X className="h-5 w-5 text-neutral-700" />
          </button>
        </div>

        <div className="px-2 pb-3">
          {isAuthenticated ? (
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => go("/account")} // TODO: create this route
                  className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-white/60 text-neutral-800"
                >
                  <User className="h-5 w-5 text-neutral-600" />
                  <span className="text-sm font-medium">Account Settings</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => go("/help")} // TODO: create this route
                  className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-white/60 text-neutral-800"
                >
                  <HelpCircle className="h-5 w-5 text-neutral-600" />
                  <span className="text-sm font-medium">Help Center</span>
                </button>
              </li>
              <li className="pt-1">
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-white/60 text-red-600"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="text-sm font-semibold">Sign out</span>
                </button>
              </li>
            </ul>
          ) : (
            <div className="p-3">
              <button
                onClick={() => go("/login")}
                className="w-full rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-semibold text-black hover:bg-yellow-500"
              >
                Sign in / Create account
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AccountDrawer;