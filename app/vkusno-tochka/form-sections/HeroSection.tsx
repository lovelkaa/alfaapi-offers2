"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Utensils, Gift, Search, Smartphone, Menu, MapPin } from "lucide-react";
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

  const navLinks = [
    "Меню", "Звёздное комбо", "Стикермания", "Кафе", "Кидз Комбо",
    "Качество", "Мой Бонус", "Мы на карте", "Новости", "О нас"
  ];

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-white">
      {/* =========================================
          ШАПКА (ПК) - ИДЕАЛЬНАЯ АДАПТИВНАЯ
      ========================================= */}
      <header className="hidden md:block border-b border-gray-100 z-50 bg-white relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-between py-4">

            <div className="flex items-center gap-8 lg:gap-12">
              <div className="flex shrink-0 items-center">
                <Image
                  src="/image_vkusno_tochka/vkusno-i-tochka-logo.svg"
                  alt="Вкусно — и точка"
                  width={385}
                  height={100}
                  className="w-[180px] lg:w-[220px] h-auto object-contain"
                  priority
                />
              </div>

              <div className="flex items-center gap-4 lg:gap-6 text-sm font-medium whitespace-nowrap">
                <button className="flex items-center gap-1.5 hover:text-[#FF7A00] transition-colors">
                  <MapPin className="w-4 h-4 text-[#FF7A00]" />
                  <span>Москва</span>
                </button>
                <button className="flex items-center gap-1.5 hover:text-[#FF7A00] transition-colors">
                  <Search className="w-4 h-4 text-[#FF7A00]" />
                  <span>Поиск</span>
                </button>
                <button className="flex items-center gap-1.5 hover:text-[#FF7A00] transition-colors">
                  <Smartphone className="w-4 h-4 text-[#FF7A00]" />
                  <span>Приложение</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <button className="px-6 py-2.5 bg-[#f0f0f0] hover:bg-[#e4e4e4] rounded-full text-sm font-bold transition-colors">
                Войти
              </button>
            </div>

          </div>

          <nav className="flex items-center gap-6 py-3 text-[15px] font-medium overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] whitespace-nowrap border-t border-gray-50">
            {navLinks.map((link, i) => (
              <a key={i} href="#" className="hover:text-[#FF7A00] transition-colors">
                {link}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* =========================================
          ШАПКА (Мобильная)
      ========================================= */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="flex items-center gap-4 w-1/3">
          <button aria-label="Меню"><Menu className="w-7 h-7 text-[#FF7A00]" /></button>
          <button aria-label="Поиск"><Search className="w-6 h-6 text-[#FF7A00]" /></button>
        </div>

        <div className="w-1/3 flex justify-center items-center shrink-0">
          <Image
            src="/image_vkusno_tochka/vkusno-i-tochka-logo.svg"
            alt="Вкусно — и точка"
            width={200}
            height={60}
            className="w-[130px] h-auto object-contain"
            priority
          />
        </div>

        <div className="w-1/3"></div>
      </header>

      {/* =========================================
        ГЛАВНЫЙ БЛОК (СВЕТЛАЯ ТЕМА)
        ========================================= */}
      <div className="flex-1 flex items-center justify-center relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Свечения в цветах Альфы и Вкусно и точка */}
          <div className="absolute -top-1/2 -left-1/2 w-[150%] h-[150%] bg-gradient-to-br from-[#EF3124]/5 via-transparent to-transparent rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-1/2 -right-1/2 w-[150%] h-[150%] bg-gradient-to-tl from-[#FF7A00]/10 via-transparent to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.2) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(0,0,0,0.2) 1px, transparent 1px)`,
              backgroundSize: "50px 50px"
            }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-20 max-w-6xl group/banner">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">

            {/* ТЕКСТОВЫЙ БЛОК: Сделан лаконичным, компактным Flex-столбцом на десктопе */}
            <div className={`flex flex-col items-center lg:items-start space-y-8 md:space-y-10 text-center lg:text-left transition-all duration-1000 lg:max-w-xl lg:mx-0 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
              <div className="space-y-6 flex flex-col items-center lg:items-start">

                {/* Плашка (Совместная акция) - Добавлено пульсирующее свечение */}
                <div className="inline-block relative">
                  <div className="absolute inset-0 bg-[#FF7A00] blur-md opacity-20 rounded-full pointer-events-none"></div>
                  <span className="relative px-5 py-2.5 bg-[#FF7A00]/10 border border-[#FF7A00]/30 text-[#FF7A00] text-xs md:text-sm font-bold uppercase tracking-wider backdrop-blur-sm flex items-center justify-center rounded-full shadow-[#FF7A00]/20 shadow-xl animate-pulsing-glow">
                    Совместная акция
                  </span>
                </div>

                {/* Заголовок: Сделан более компактным на десктопе */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-extrabold text-neutral-900 leading-[1.1] tracking-tight max-w-xl mx-auto lg:mx-0">
                  Кэшбэк <span className="text-[#EF3124]">50%</span>
                  <br />
                  <span className="relative inline-block">
                    <span className="text-[#EF3124]">на Акции</span>
                    <svg className="absolute -bottom-1 md:-bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q25 0 50 5 T100 5" stroke="#EF3124" strokeWidth="3" fill="none" className="animate-pulse" />
                    </svg>
                  </span>{" "}Бигфеста
                </h1>

                <p className="text-base md:text-xl text-neutral-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                  Всю зиму начисляем <span className="text-[#EF3124] font-bold">кэшбэк 50%</span> на Акцию утра, Акцию дня и Сюрприз дня по картам Альфа-Банка. Если карты нет, оформите новую прямо сейчас.
                </p>
              </div>

              {/* Кнопка оформления - GPU ускорение для плавности */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start w-full sm:w-auto">
                <Button
                  onClick={scrollToForm}
                  className="w-full sm:w-auto px-10 h-14 md:h-16 rounded-full text-base md:text-lg font-bold bg-[#EF3124] hover:bg-[#c42a1f] text-white transition-all duration-300 shadow-[0_10px_30px_rgba(239,49,36,0.25)] hover:shadow-[0_15px_40px_rgba(239,49,36,0.35)] hover:-translate-y-1 will-change-transform"
                >
                  Оформить карту
                </Button>
              </div>
            </div>

            {/* ВИЗУАЛЬНЫЙ БЛОК: ИНФОГРАФИКА (Парение) */}
            <div className={`relative flex items-center justify-center mt-10 lg:mt-0 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
              <div className="relative w-full max-w-[450px] aspect-square mx-auto flex items-center justify-center perspective-1000">

                {/* Соединительная пунктирная линия */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 400 400">
                  <path d="M 280 120 C 220 180, 150 150, 100 220" fill="none" stroke="#EF3124" strokeWidth="2" strokeDasharray="6 6" className="opacity-30" />
                </svg>

                {/* 1. Главная "Карта" */}
                <div className="absolute animate-float-simple z-20">
                  <div className="transform -rotate-12 scale-[0.65] sm:scale-75 md:scale-90 drop-shadow-[0_20px_40px_rgba(239,49,36,0.2)]">
                    <AlfaCard />
                  </div>
                </div>

                {/* 2. Платежный стикер */}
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

                {/* 3. Иконка Вкусно и точка (Темно-зеленый фон с приборами) */}
                <div className="absolute top-12 right-2 md:right-4 animate-float-simple z-10" style={{ animationDelay: '1.2s' }}>
                  <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-[#006e4e] to-[#00573D] rounded-3xl shadow-2xl transform rotate-12 flex flex-col items-center justify-center border border-white/20">
                    <Utensils className="w-10 h-10 text-white" />
                  </div>
                </div>

                {/* 4. Бейдж: + 1000 ₽ (Оранжевый) */}
                <div className="absolute top-1/4 -left-4 md:-left-8 animate-float-simple z-30" style={{ animationDelay: '0.5s' }}>
                  <div className="bg-[#FF7A00] text-white px-5 py-3 rounded-2xl shadow-xl transform -rotate-6 border border-white/20 flex items-center gap-2">
                    <Gift className="w-5 h-5 text-white" />
                    <span className="font-extrabold text-lg md:text-xl tracking-tight">+1 000 ₽</span>
                  </div>
                </div>

                {/* 5. Бейдж: 50% Кэшбэк (СИНХРОНИЗИРОВАНО С ТЕКСТОМ) */}
                <div className="absolute bottom-16 -right-2 md:-right-6 animate-float-simple z-30" style={{ animationDelay: '1.8s' }}>
                  <div className="bg-white/90 backdrop-blur-xl text-[#1a1a1a] px-5 py-3 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.1)] transform rotate-6 border border-white flex flex-col items-center">
                    <span className="font-black text-2xl md:text-3xl text-[#EF3124] leading-none">50%</span>
                    <span className="text-xs md:text-sm text-neutral-500 font-bold uppercase tracking-wider mt-0.5">Кэшбэк</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Ключевые кадры для анимации парения (GPU ускорение) */}
      <style>
        {`
          @keyframes float-simple {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-12px); }
          }
          .animate-float-simple {
            animation: float-simple 5s ease-in-out infinite;
            will-change: transform;
          }

          @keyframes pulsing-glow {
            0%, 100% { box-shadow: 0 0 15px rgba(255, 122, 0, 0.2); }
            50% { box-shadow: 0 0 25px rgba(255, 122, 0, 0.4); }
          }
          .animate-pulsing-glow {
            animation: pulsing-glow 3s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
}