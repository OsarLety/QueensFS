import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

import { SiteConfigProvider } from "./context/SiteConfigContext";
import { AuthProvider } from "./context/AuthContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { CartProvider } from "./context/CartContext";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import CategoryProducts from "./pages/CategoryProducts";
import Search from "./pages/Search";
import Trends from "./pages/Trends";
import ShipTracking from "./pages/ShipTracking";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Purchases from "./pages/Purchases";
import Favorites from "./pages/Favorites";
import Orders from "./pages/Orders";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Settings from "./pages/Settings";
import AdminRoutes from "./pages/admin/AdminRoutes";

const App: React.FC = () => {
  return (
    <Router>
      <SiteConfigProvider>
        <AuthProvider>
          <CartProvider>
            <FavoritesProvider>
              <Routes>
                {/* Admin panel */}
                <Route path="/admin/*" element={<AdminRoutes />} />

                {/* Auth pages */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* Public site */}
                <Route
                  path="/*"
                  element={
                    <>
                      <Header />
                      <main>
                        <Routes>
                          <Route path="/" element={<Home />} />
                          <Route path="/categories" element={<Categories />} />
                          <Route
                            path="/categoria/:categoryId"
                            element={<CategoryProducts />}
                          />
                          <Route path="/search" element={<Search />} />
                          <Route path="/trends" element={<Trends />} />
                          <Route path="/tracking" element={<ShipTracking />} />
                          <Route path="/about" element={<About />} />
                          <Route path="/contact" element={<Contact />} />
                          <Route path="/purchases" element={<Purchases />} />
                          <Route path="/favorites" element={<Favorites />} />
                          <Route path="/orders" element={<Orders />} />
                          <Route path="/cart" element={<Cart />} />
                          <Route path="/checkout" element={<Checkout />} />
                          <Route path="/settings" element={<Settings />} />
                          <Route
                            path="*"
                            element={<Navigate to="/" replace />}
                          />
                        </Routes>
                      </main>
                      <Footer />
                    </>
                  }
                />
              </Routes>
            </FavoritesProvider>
          </CartProvider>
        </AuthProvider>
      </SiteConfigProvider>
    </Router>
  );
};

export default App;
