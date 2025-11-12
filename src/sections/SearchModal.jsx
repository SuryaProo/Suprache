// src/components/SearchModal.jsx
import { useEffect, useRef } from "react";
import { useNavigate, createSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import { useSearch } from "../search/SearchContext";

const SearchModal = () => {
  const { open, closeSearch, query, setQuery, results, suggestions } = useSearch();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const wrapRef = useRef(null);

  // focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => (document.body.style.overflow = "");
  }, [open]);

  // close on ESC / click outside
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeSearch();
    const onClick = (e) => {
      if (open && wrapRef.current && !wrapRef.current.contains(e.target)) closeSearch();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open, closeSearch]);

  if (!open) return null;

  const submit = (e) => {
    e?.preventDefault?.();
    const q = query.trim();
    navigate({
      pathname: "/products",
      search: createSearchParams({ search: q }).toString(),
    });
    closeSearch();
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-black/40 backdrop-blur-sm flex items-start justify-center pt-24 px-4">
      <div
        ref={wrapRef}
        className="w-full max-w-2xl rounded-2xl bg-white p-4 sm:p-6 shadow-xl ring-1 ring-neutral-200"
      >
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
            <form onSubmit={submit}>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products (e.g., cleanser, serum)..."
                className="w-full h-12 pl-10 pr-4 rounded-lg border border-neutral-200 outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </form>
          </div>
          <button
            onClick={closeSearch}
            aria-label="Close search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-neutral-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Suggestions */}
        {!query && (
          <div className="mt-4 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => setQuery(s)}
                className="rounded-full border border-neutral-200 px-3 py-1.5 text-sm hover:bg-neutral-50"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        {query && (
          <div className="mt-4 max-h-[50vh] overflow-y-auto divide-y divide-neutral-100">
            {results.length === 0 ? (
              <div className="p-6 text-sm text-neutral-500">
                No products found for “{query}”.
              </div>
            ) : (
              results.map((p) => {
                const img = typeof p.image === "string" ? p.image : p.image?.src || "";
                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      navigate({
                        pathname: "/products",
                        search: createSearchParams({ search: p.name }).toString(),
                      });
                      closeSearch();
                    }}
                    className="w-full flex items-center gap-4 p-3 hover:bg-neutral-50 text-left"
                  >
                    <div className="h-12 w-12 rounded-md bg-neutral-100 overflow-hidden">
                      {img ? (
                        <img src={img} alt={p.name} className="h-full w-full object-cover" />
                      ) : null}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-neutral-900">{p.name}</div>
                      <div className="text-xs text-neutral-500">{p.subtitle}</div>
                    </div>
                    <div className="text-sm font-semibold text-neutral-900">₹ {p.price}</div>
                  </button>
                );
              })
            )}
          </div>
        )}

        {/* Submit footer */}
        <div className="mt-4 flex justify-end">
          <button
            onClick={submit}
            className="rounded-full bg-yellow-400 px-5 py-2 text-sm font-semibold text-black hover:bg-yellow-500"
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;