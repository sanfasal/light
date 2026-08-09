import React, { useEffect, useRef, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import AOS from "aos";

import ProductCard from "../components/ProductCard";
import CategoryNavigation from "../components/CategoryNavigation";
import Header from "../components/Header";
import PromoBanner from "../components/PromoBanner";
import TelegramButton from "../components/TelegramButton";
import { ProductListProps } from "../types";

const ProductList: React.FC<ProductListProps> = ({ products }) => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const selectedCategory = params.get("category") || "ទាំងអស់";

  const [atTop, setAtTop] = useState(false);

  const productGridRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const isFirstMount = useRef(true);

  // Filter products using useMemo for immediate updates
  const filteredProducts = useMemo(() => {
    return selectedCategory === "ទាំងអស់"
      ? products
      : products.filter((p) => p.category === selectedCategory);
  }, [selectedCategory, products]);

  // Handle scrolling on first mount
  useEffect(() => {
    // On first mount (page load/refresh), scroll to top to show header
    if (isFirstMount.current) {
      isFirstMount.current = false;
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [selectedCategory]);

  // Re-scan for newly rendered cards when the category filter changes
  useEffect(() => {
    AOS.refresh();
  }, [filteredProducts]);

  // Sticky bar shadow when scrolled
  useEffect(() => {
    const handleScroll = () => {
      if (stickyRef.current) {
        const { top } = stickyRef.current.getBoundingClientRect();
        setAtTop(top <= 5);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative bg-background w-full h-full min-w-md">
      <div className="max-w-5xl mx-auto">
        {/* Header + Banner - Sticky */}
        <div className="z-20 bg-background">
          <Header />
          <PromoBanner />
        </div>

        {/* Category Bar */}
        <div
          ref={stickyRef}
          className={`my-4 sticky top-0 z-20 transition-all duration-300 ${atTop ? "rounded-b-xl shadow-lg " : "bg-transparent"
            }`}
        >
          <CategoryNavigation />
        </div>

        {/* Product Grid */}
        <div
          ref={productGridRef}
          className="
              scroll-mt-32
              grid 
              grid-cols-2 
              sm:grid-cols-2 
              md:grid-cols-3 
              lg:grid-cols-4 
              gap-2
              justify-items-center 
              px-3 
              pb-10
            "
        >
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="w-full flex justify-center"
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 60}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* Telegram Button */}
      <div>
        <TelegramButton />
      </div>
    </div>
  );
};

export default ProductList;
