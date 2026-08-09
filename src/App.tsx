import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import Data from "./api/Product";

// Component to scroll to top on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 500,
      easing: "ease-out",
      once: false,
      offset: 40,
    });
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<ProductList products={Data} />} />
        <Route path="/products/:id" element={<ProductDetail products={Data} />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
