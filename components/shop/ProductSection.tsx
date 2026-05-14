"use client";

import ProductCard from "./ProductCard";

interface Product {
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

interface ProductSectionProps {
  title: string;
  products: Product[];
}

export default function ProductSection({ title, products }: ProductSectionProps) {
  return (
    <section className="py-10 bg-white w-full">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        {/* Центрированный заголовок */}
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center uppercase tracking-wide">
          {title}
        </h2>

        {/* Адаптивная сетка: 2 колонки на мобилках, 3 на планшетах, 4-6 на ПК */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-6 justify-items-center">
          {products.map((product) => (
            <div
              key={product.id}
              className="w-full max-w-[260px] flex justify-center"
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}