import { createContext, useContext, useMemo, useState } from "react";
import { products } from "../data/Products";

// simple normalization helper
const norm = (s = "") =>
  s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

const filterProducts = (query) => {
  const q = norm(query.trim());
  if (!q) return [];
  return products.filter(
    (p) =>
      norm(p.name).includes(q) ||
      norm(p.subtitle || "").includes(q)
  );
};

const SearchCtx = createContext(null);

export const SearchProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  // TODO: replace filterProducts with your backend search endpoint
  // Example: call /api/search?query=q and return results
  const results = useMemo(() => filterProducts(query), [query]);

  const suggestions = ["Cleanser", "Serum", "Moisturizer", "Sunscreen", "Lip Balm"];

  const value = {
    open,
    setOpen,
    openSearch: () => setOpen(true),
    closeSearch: () => setOpen(false),
    query,
    setQuery,
    results,
    suggestions,
  };

  return <SearchCtx.Provider value={value}>{children}</SearchCtx.Provider>;
};

export const useSearch = () => useContext(SearchCtx);