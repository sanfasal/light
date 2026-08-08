import React from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { ProductCardProps } from "../types";

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const category = params.get("category") || "ទាំងអស់";

  const handleViewDetail = (): void => {
    navigate(`/products/${product.id}?category=${category}`);
  };

  return (
    <Card
      className="relative isolate overflow-hidden flex flex-col justify-end w-full min-w-[160px] aspect-[3/5] duration-300 ease-in-out group rounded-2xl border border-[#c9a227]/40 shadow-md hover:shadow-lg hover:shadow-emerald-950/50"
    >
      {/* Full-height background image */}
      <img
        src={product.image}
        alt={product.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
      />

      {/* Dark green gradient overlay for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#08170f]/0 to-[#04100a]/60" />

      {/* Price badge */}
      <div className="absolute top-0 left-0 z-10 rounded-r-full border border-[#c9a227]/50 bg-red-500 backdrop-blur-sm px-2.5 py-1 text-sm font-semibold text-white">
      តម្លៃ  ${product.price.toFixed(2)}
      </div>

      <CardContent className="relative z-10 p-2 pt-0">
        {/* Info */}
        <div className="text-left flex flex-col gap-1 mb-2">
          <p className="font-medium truncate text-white">
            {product.name}
          </p>
        </div>

        {/* Button */}
        <Button
          onClick={handleViewDetail}
          className="w-full rounded-full border border-blue-500/60 bg-blue-600 text-white hover:bg-blue-700 flex items-center justify-center gap-1.5 hover:gap-3 transition-all duration-200"
          size="sm"
        >
          មើលលម្អិត
          <ArrowRight className="w-4 h-4" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
