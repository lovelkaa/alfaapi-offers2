"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  id: number;
  image: string;
  category: string;
  brand: string;
  name: string;
  oldPrice?: number;
  newPrice: number;
  discount?: number;
  isHit?: boolean;
  sizes?: string[];
}

export default function ProductCard({
  id,
  image,
  category,
  brand,
  name,
  oldPrice,
  newPrice,
  discount,
  isHit,
  sizes,
}: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [selectedSize, setSelectedSize] = useState(sizes?.[0]);

  const formatPrice = (price: number) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽";
  };

  return (
    <div className="product-card group relative bg-white cursor-pointer w-full flex flex-col h-full">
      {/* Image container */}
      <div className="relative aspect-square bg-gray-50 overflow-hidden mb-3 w-full rounded-md">
        {/* Badges */}
        <div className="absolute top-2 left-2 flex items-center gap-1 z-10">
          {discount && (
            <span className="bg-[#DCFF00] text-black text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded-sm">
              -{discount}%
            </span>
          )}
          {isHit && (
            <span className="bg-black text-white text-[10px] sm:text-xs font-bold px-1.5 py-0.5 uppercase rounded-sm">
              Hit
            </span>
          )}
        </div>

        {/* Heart button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute top-2 right-2 z-10 p-1.5 heart-icon bg-white/50 backdrop-blur-sm rounded-full sm:bg-transparent sm:backdrop-blur-none"
        >
          <Heart
            size={18}
            className={`transition-all ${
              isLiked ? "fill-red-500 text-red-500" : "text-gray-400 hover:text-black"
            }`}
            strokeWidth={1.5}
          />
        </button>

        {/* Product image */}
        <div className="w-full h-full flex items-center justify-center p-4 sm:p-6">
          <img
            src={image}
            alt={name}
            className="product-image max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      </div>

      <div className="flex flex-col flex-grow">
        {/* Size options */}
        {sizes && sizes.length > 0 && (
          <div className="flex items-center justify-center gap-1.5 mb-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(size);
                }}
                className={`text-[10px] px-2 py-0.5 rounded-full border transition-all ${
                  selectedSize === size
                    ? "border-black bg-black text-white"
                    : "border-gray-300 text-gray-500 hover:border-black hover:text-black"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}

        {/* Category */}
        <p className="text-[9px] sm:text-[10px] text-gray-400 uppercase tracking-wide mb-1 text-center line-clamp-1">
          {category}
        </p>

        {/* Brand & Name */}
        <h3 className="text-[11px] sm:text-xs text-center mb-2 line-clamp-2 leading-tight">
          <span className="font-bold text-black uppercase">{brand}</span>{" "}
          <span className="text-gray-700">{name}</span>
        </h3>

        {/* Price */}
        <div className="flex items-center justify-center gap-2 mt-auto pt-1">
          <span className="text-sm sm:text-base font-bold text-black">
            {formatPrice(newPrice)}
          </span>
          {oldPrice && (
            <span className="text-[11px] sm:text-[12px] text-gray-400 line-through">
              {formatPrice(oldPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}