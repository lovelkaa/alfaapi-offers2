"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Gift, Sparkles, Search, Bell, User, Menu, ChevronRight } from "lucide-react";
import { AlfaCard } from "@/components/alfa-card";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToForm = () => {
    const formSection = document.getElementById("application-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-white">
      {/* =========================================
        ШАПКА В СТИЛЕ "Х5 КЛУБ"
        =========================================
      */}
      <header className="w-full bg-white z-50 border-b border-gray-100 relative">
        {/* Опциональный красный топ-баннер для акции */}
        <div className="w-full bg-[#e32636] text-white flex items-center justify-center py-2 px-4 relative overflow-hidden">
          <div className="absolute left-0 top-0 w-full h-full opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,1) 20px, rgba(255,255,255,1) 40px)' }}></div>
          <div className="relative z-10 flex items-center gap-4 md:gap-6 text-xs md:text-sm font-bold uppercase tracking-wider">
            <span>Розыгрыш больших призов с ярмаркой вкусов</span>
            <span className="bg-white text-black px-3 py-1 rounded-full text-[10px] md:text-xs cursor-pointer hover:bg-gray-100">Подробнее</span>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Left: Logo */}
            <div className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity">
              <Menu className="w-6 h-6 md:hidden text-neutral-800" />
              <Image src="/logo-x5.svg" alt="Х5 Клуб" width={70} height={25} className="object-contain" />
            </div>

            {/* Center: Navigation Links */}
            <nav className="hidden md:flex items-center justify-center gap-8 text-[14px] font-semibold text-neutral-500">
              <a href="#" className="text-black transition-colors">Главная</a>
              <a href="#" className="hover:text-black transition-colors">История</a>
              <a href="#" className="hover:text-black transition-colors">Партнёры</a>
            </nav>

            {/* Right: Icons & Profile */}
            <div className="flex items-center gap-4 md:gap-6">
              <button className="hover:text-[#3bb34a] transition-colors hidden sm:block relative group">
                <Bell className="w-5 h-5 text-neutral-800" />
                <span className="absolute -top-1 -right-1 bg-[#EF3124] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">10</span>
              </button>

              <div className="flex items-center gap-2 cursor-pointer group">
                <span className="text-sm font-medium text-neutral-800 hidden sm:block group-hover:text-[#3bb34a] transition-colors">Никита</span>
                <div className="w-8 h-8 bg-[#e8f5e9] rounded-full flex items-center justify-center text-[#3bb34a] group-hover:bg-[#c8e6c9] transition-colors">
                  <User className="w-4 h-4" />
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 rotate-90 hidden sm:block" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================
        ГЛАВНЫЙ БЛОК (СВЕТЛАЯ ТЕМА)
        =========================================
      */}
      <div className="flex-1 flex items-center justify-center relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Свечения в цветах Альфы и Х5 */}
          <div className="absolute -top-1/2 -left-1/2 w-[150%] h-[150%] bg-gradient-to-br from-[#EF3124]/5 via-transparent to-transparent rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-1/2 -right-1/2 w-[150%] h-[150%] bg-gradient-to-tl from-[#3bb34a]/10 via-transparent to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.2) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(0,0,0,0.2) 1px, transparent 1px)`,
              backgroundSize: "50px 50px"
            }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">

            {/* Text content */}
            <div className={`space-y-8 md:space-y-10 text-center lg:text-left transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
              <div className="space-y-6">

                {/* Плашка (теперь скругленная) */}
                <div className="inline-block relative">
                  <div className="absolute inset-0 bg-[#3bb34a] blur-md opacity-30 rounded-full pointer-events-none"></div>
                  <span className="relative px-5 py-2.5 bg-[#e8f5e9] border border-[#3bb34a]/30 text-[#2d8d38] text-xs md:text-sm font-bold uppercase tracking-wider backdrop-blur-sm shadow-[0_0_15px_rgba(59,179,74,0.15)] flex items-center justify-center rounded-full">
                    Специальная акция
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-neutral-900 leading-[1.1] tracking-tight">
                  Кэшбэк до{" "}
                  <span className="relative inline-block">
                    <span className="text-[#EF3124]">20%</span>
                    <svg className="absolute -bottom-1 md:-bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q25 0 50 5 T100 5" stroke="#EF3124" strokeWidth="3" fill="none" className="animate-pulse" />
                    </svg>
                  </span>
                  <br />
                  <span className="text-[#EF3124]">по картам</span> Альфа-Банка
                </h1>

                <p className="text-base md:text-xl text-neutral-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                  Получите до <span className="text-[#EF3124] font-bold">1 000 ₽</span> за первую оплату покупок с картой Х5 Клуба.
                  Если карты нет, оформите новую на этой странице
                </p>
              </div>

              {/* Кнопка (теперь скругленная и дружелюбная) */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start w-full sm:w-auto">
                <Button
                  onClick={scrollToForm}
                  className="w-full sm:w-auto px-10 h-14 md:h-16 rounded-full text-base md:text-lg font-bold bg-[#EF3124] hover:bg-[#c42a1f] text-white transition-all duration-300 shadow-[0_10px_30px_rgba(239,49,36,0.25)] hover:shadow-[0_15px_40px_rgba(239,49,36,0.35)] hover:-translate-y-1"
                >
                  Оформить карту
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-neutral-200">
                {[
                  { value: "20%", label: "Кэшбэк" },
                  { value: "1 000 ₽", label: "Бонусов" },
                  { value: "0 ₽", label: "Обслуживание" }
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`text-center transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
                    style={{ transitionDelay: `${600 + i * 100}ms` }}
                  >
                    <div className="text-xl md:text-3xl font-extrabold text-neutral-900 tracking-tight">{stat.value}</div>
                    <div className="text-xs md:text-sm text-neutral-500 font-medium uppercase tracking-wider mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* ВИЗУАЛЬНЫЙ БЛОК: ИНФОГРАФИКА */}
            <div className={`relative flex items-center justify-center transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
              <div className="relative w-full max-w-[450px] aspect-square mx-auto flex items-center justify-center perspective-1000">

                {/* Соединительная пунктирная линия */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 400 400">
                  <path d="M 280 120 C 220 180, 150 150, 100 220" fill="none" stroke="#EF3124" strokeWidth="2" strokeDasharray="6 6" className="opacity-30" />
                </svg>

                {/* 1. Главная "Карта" (Используем наш AlfaCard) */}
                <div className="absolute animate-float-simple z-20">
                  <div className="transform -rotate-12 scale-[0.65] sm:scale-75 md:scale-90 drop-shadow-[0_20px_40px_rgba(239,49,36,0.2)]">
                    <AlfaCard />
                  </div>
                </div>

                {/* 2. Платежный стикер (в левом нижнем углу) */}
                <div className="absolute bottom-20 md:bottom-24 left-4 md:left-8 animate-float-simple z-25" style={{ animationDelay: '0.9s' }}>
                  <div className="transform -rotate-6 drop-shadow-[0_15px_30px_rgba(239,49,36,0.2)] hover:scale-105 transition-transform duration-300">
                    <div className="relative w-[70px] h-[100px] md:w-[85px] md:h-[120px]">
                      <Image
                        src="/cards/sticker.svg"
                        alt="Платежный стикер Альфа-Банка"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Иконка покупок (X5 Клуб) */}
                <div className="absolute top-12 right-2 md:right-4 animate-float-simple z-10" style={{ animationDelay: '1.2s' }}>
                  <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-[#41ba4f] to-[#30973b] rounded-3xl shadow-2xl transform rotate-12 flex flex-col items-center justify-center border border-white/20">
                    <ShoppingBag className="w-10 h-10 text-white mb-2" />
                    <Sparkles className="absolute top-2 right-2 w-4 h-4 text-white opacity-50" />
                  </div>
                </div>

                {/* 4. Бейдж: + 1000 ₽ */}
                <div className="absolute top-1/4 -left-4 md:-left-8 animate-float-simple z-30" style={{ animationDelay: '0.5s' }}>
                  <div className="bg-[#3bb34a] text-white px-5 py-3 rounded-2xl shadow-xl transform -rotate-6 border border-white/20 flex items-center gap-2">
                    <Gift className="w-5 h-5 text-white" />
                    <span className="font-extrabold text-lg md:text-xl tracking-tight">+1 000 ₽</span>
                  </div>
                </div>

                {/* 5. Бейдж: 20% Кэшбэк */}
                <div className="absolute bottom-16 -right-2 md:-right-6 animate-float-simple z-30" style={{ animationDelay: '1.8s' }}>
                  <div className="bg-white/90 backdrop-blur-xl text-[#1a1a1a] px-5 py-3 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.1)] transform rotate-6 border border-white flex flex-col items-center">
                    <span className="font-black text-2xl md:text-3xl text-[#EF3124] leading-none">20%</span>
                    <span className="text-xs md:text-sm text-neutral-500 font-bold uppercase tracking-wider">Кэшбэк</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Ключевые кадры для анимации парения */}
      <style>
        {`
          @keyframes float-simple {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-12px); }
          }
          .animate-float-simple {
            animation: float-simple 5s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
}