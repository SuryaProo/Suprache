import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Home from "../pages/Home";
import SearchModal from "./sections/SearchModal";
import { SearchProvider } from "./search/SearchContext";
import { CartProvider } from "./cart/CartContext";
import CartDrawer from "../components/CartDrawer"
import ProductsPage from "../pages/ProductsPage";
import { AuthProvider } from "./auth/AuthContext";
import RequireAuth from "./auth/RequireAuth";
import LoginPage from "../pages/LoginPage";
import CheckoutPage from "../pages/CheckoutPage";


const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <SearchProvider>
        <CartProvider>
          <Navbar />
          <SearchModal />
          <CartDrawer />
          <Routes>
            <Route index element={<Home />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/checkout" element={
              <RequireAuth><CheckoutPage /></RequireAuth>
            } />
          </Routes>
        </CartProvider>
      </SearchProvider>
    </AuthProvider>
  </BrowserRouter>
);

export default App;