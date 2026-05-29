"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { step2Products } from "./step2-products";

interface Step2ProductsSectionProps {
  selected: Record<string, boolean>;
  onToggle: (productId: string) => void;
}

export function Step2ProductsSection({ selected, onToggle }: Step2ProductsSectionProps) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Добавьте к заказу:</h3>
      <div className="flex flex-col gap-3">
        {step2Products.map((product) => {
          const isSelected = Boolean(selected[product.id]);

          return (
            <button
              type="button"
              key={product.id}
              onClick={() => onToggle(product.id)}
              aria-pressed={isSelected}
              className={`relative flex min-h-[88px] items-start rounded-2xl bg-white p-4 text-left transition-all duration-300 ${
                isSelected
                  ? "border-2 border-[#55b95a] shadow-[0_8px_24px_rgba(85,185,90,0.18)]"
                  : "border border-neutral-200 hover:border-[#55b95a]/60"
              }`}
            >
              <div className="flex w-full items-start gap-3 pr-8">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#f4f5f7]">
                  <Image src={product.icon} alt="" width={32} height={32} className="h-8 w-8 object-contain" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-extrabold uppercase leading-tight tracking-tight text-[#1a1a1a]">
                    {product.title}
                  </div>
                  <p className="mt-1 text-[12px] leading-snug text-neutral-500">{product.description}</p>
                </div>
              </div>
              {isSelected && (
                <div className="absolute right-4 top-4 grid h-6 w-6 place-items-center rounded-full bg-[#55b95a] text-white shadow-sm">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
