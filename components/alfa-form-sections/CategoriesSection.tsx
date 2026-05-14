"use client";

import { useEffect, useRef, useState } from "react";
import { Baby, Truck, Users, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const promoIdeas = [
  {
    campaign: "«Мир красоты»",
    offer: "Скидка 10%*",
    target: "на детскую косметику",
    action: "Оформи детскую карту",
    icon: Baby,
    iconBg: "bg-[#DCFF00]/20 border border-[#DCFF00]/50 text-black",
  },
  {
    campaign: "«С красотой по пути»",
    offer: "Доставка 0 ₽*",
    target: "на следующий заказ",
    action: "Закажи платежный стикер",
    icon: Truck,
    iconBg: "bg-neutral-100 border border-neutral-200 text-black",
  },
  {
    campaign: "«Семейный кэшбэк»",
    offer: "Х2 Бонусов*",
    target: "на общий счет",
    action: "Тратьте по обеим картам",
    icon: Users,
    iconBg: "bg-[#EF3124]/10 border border-[#EF3124]/20 text-[#EF3124]",
  }
];

export function CategoriesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-white relative overflow-hidden">

      {/* Деликатное фоновое свечение секции */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-gradient-to-b from-[#EF3124]/5 to-transparent blur-[100px] pointer-events-none" />

      {/* ИСПОЛЬЗУЕМ СТАНДАРТНЫЙ КОНТЕЙНЕР БЕЗ ЖЕСТКИХ ОГРАНИЧЕНИЙ ШИРИНЫ */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">

        {/* Section header */}
        <div className={cn(
          "text-center space-y-4 mb-16 md:mb-24 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-black uppercase tracking-tight mb-4 leading-[1.1]">
            В каких категориях можно<br className="hidden lg:block" /> получить кэшбэк
          </h2>
          <p className="text-lg md:text-xl text-neutral-500 font-normal max-w-2xl mx-auto leading-relaxed">
            Получайте повышенный кэшбэк на популярные категории товаров в Золотом Яблоке
          </p>
        </div>

        {/* Карточки акций */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 relative z-10">
          {promoIdeas.map((promo, i) => (
            <div
              key={i}
              className={cn(
                "group bg-white rounded-none p-8 md:p-10 border border-neutral-200 hover:border-black transition-colors duration-500 flex flex-col h-full shadow-sm hover:shadow-xl",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${200 + i * 150}ms` }}
            >
              <div className="space-y-6 flex-1">
                {/* Иконка */}
                <div className={cn("w-14 h-14 rounded-none flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110", promo.iconBg)}>
                  <promo.icon className="w-7 h-7" />
                </div>

                {/* Текстовый контент */}
                <div className="space-y-4">
                  <div className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                    {promo.campaign}
                  </div>
                  <h4 className="text-3xl md:text-4xl font-extrabold text-black uppercase tracking-tight leading-none">
                    {promo.offer}
                  </h4>
                  <p className="text-neutral-500 leading-relaxed font-medium text-base">
                    {promo.target}
                  </p>
                </div>
              </div>

              {/* Действие (кнопка внизу) */}
              <div className="mt-10">
                <div className="flex items-center gap-3 px-6 h-14 bg-neutral-50 border border-neutral-200 rounded-none w-full justify-center transition-all duration-300 group-hover:bg-black group-hover:text-white group-hover:border-black text-black cursor-default">
                  <Sparkles className="w-5 h-5 opacity-70" />
                  <span className="font-bold text-xs uppercase tracking-widest text-center">{promo.action}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Сноска */}
        <div
          className={cn(
            "mt-8 text-center md:text-right text-xs md:text-sm text-neutral-400 uppercase tracking-wider font-medium transition-all duration-700 px-4 md:px-0",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
          style={{ transitionDelay: '700ms' }}
        >
          * Представленные условия акций приведены в качестве примера
        </div>

        {/* Bottom banner */}
        <div className={cn(
          "mt-16 p-8 md:p-10 rounded-none bg-neutral-50 border border-neutral-200 transition-all duration-700 delay-500",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
            <div className="w-16 h-16 rounded-none bg-white border border-neutral-200 flex items-center justify-center shadow-sm flex-shrink-0">
              <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-black font-extrabold uppercase tracking-tight text-xl mb-1">И ещё больше категорий</p>
              <p className="text-neutral-500 text-sm font-medium">Стандартный кэшбэк 1% на все покупки</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}