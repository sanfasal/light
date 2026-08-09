import React, { useState } from "react";
import { PHONE_NUMBERS } from "../constants";
import { formatPhoneNumber } from "../utils/formatPhoneNumber";
import { useParams, useNavigate } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
import { LiaPhoneVolumeSolid } from "react-icons/lia";
import { ProductDetailProps } from "../types";

const ProductDetail: React.FC<ProductDetailProps> = ({ products }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === Number(id));

  // only use product.image for main image
  const subImages = product?.subImage ? product.subImage.slice(0, 3) : [];
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState(""); // separate state for fullscreen

  if (!product) return <p className="p-6 text-foreground">Product not found</p>;

  return (
    <div className="mx-auto max-w-[1024px] w-full relative">
      {/* Back Button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center absolute top-0 p-3 mt-2 ml-2 bg-accent hover:bg-accent/80 rounded-full shadow-lg cursor-pointer active:scale-95 transition-transform duration-200 ease-in-out"
        >
          <IoMdArrowBack className="text-xl text-foreground" />
        </button>
      </div>

      <div className="bg-background min-h-screen pb-4 md:pt-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Main Image */}
          <div className="flex flex-col gap-4 md:w-1/2">
            <div className="w-full h-72 flex justify-center items-center mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain cursor-pointer"
                onClick={() => {
                  setPreviewImage(product.image); // open fullscreen with main image
                  setPreviewOpen(true);
                }}
              />
            </div>

            {/* Thumbnails (subImages only) */}
            {subImages.length > 0 && (
              <div className="flex justify-center gap-4 mb-4">
                {subImages.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    className="w-24 h-24 object-cover rounded cursor-pointer border-2 border-border"
                    onClick={() => {
                      setPreviewImage(img); // open fullscreen with selected subimage
                      setPreviewOpen(true);
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col mt-6 md:mt-0 px-4 md:w-1/2">
            <h1 className="text-2xl font-semibold text-foreground">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-3">
              <p className="text-2xl font-bold text-foreground">
                <span className="font-normal">តម្លៃ:</span> ${product.price.toFixed(2)}
              </p>
              {product.oldPrice && (
                <p className="text-destructive line-through">
                  ${product.oldPrice.toFixed(2)}
                </p>
              )}
            </div>

            <div className="mt-3">
              <div className="text-lg flex items-center gap-3 text-foreground">
                <LiaPhoneVolumeSolid className="text-3xl text-green-600" />
                <span>
                  {PHONE_NUMBERS.map((num, index) => (
                    <span key={index}>
                      <a
                        href={`tel:${num}`}
                        className="text-inherit hover:underline"
                      >
                        {formatPhoneNumber(num)}
                      </a>
                      {index < PHONE_NUMBERS.length - 1 ? "/ " : ""}
                    </span>
                  ))}
                </span>
              </div>
            </div>

            <div className="mt-3 text-muted-foreground">
              {product.description && (
                <p className="mt-2 text-muted-foreground">
                  {product.description}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Preview */}
      {previewOpen && (
        <div
          className="fixed inset-0 bg-black/90 flex flex-col justify-center items-center z-50 p-4"
          onClick={() => setPreviewOpen(false)}
        >
          {/* Close Icon */}
          <button
            className="absolute top-4 right-4 text-white text-3xl font-bold"
            onClick={() => setPreviewOpen(false)}
          >
            &times;
          </button>

          {/* Main Preview Image */}
          <img
            src={previewImage}
            alt={product.name}
            className="max-w-full max-h-[80vh] object-contain mb-4"
          />

          {/* Thumbnails in Preview (main + subImages) */}
          <div className="flex gap-4 overflow-x-auto scrollbar-hide">
            {[product.image, ...subImages].map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${product.name} ${idx + 1}`}
                className={`w-24 h-24 object-contain rounded cursor-pointer border-2 ${
                  previewImage === img ? "border-primary" : "border-border"
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  setPreviewImage(img);
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
