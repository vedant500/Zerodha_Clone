import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import HomePage from "./landing-page/home/HomePage";
import Signup from "./landing-page/signup/Signup";
import Login from "./landing-page/login/Login";
import AboutPage from "./landing-page/about/AboutPage";
import ProductsPage from "./landing-page/products/ProductsPage";
import PricingPage from "./landing-page/pricing/PricingPage";
import SupportPage from "./landing-page/support/SupportPage";
import NotFound from "./landing-page/NotFound";

import Navbar from "./landing-page/Navbar";
import Footer from "./landing-page/Footer";

const root = ReactDOM.createRoot(document.getElementById("root"));

/* Layout Component */
const AppLayout = () => {
  const location = useLocation();

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
       <Route path="/login" element={<Login />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Hide footer only on signup page */}
      {location.pathname !== "/signup" && location.pathname !== "/login" && <Footer />}
    </>
  );
};

root.render(
  <BrowserRouter>
    <AppLayout />
  </BrowserRouter>
);