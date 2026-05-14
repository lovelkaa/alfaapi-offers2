"use client";

import { useEffect, useState } from "react";
import Image from "next/image"; // Вернули импорт для стикера
import { Button } from "@/components/ui/button";
import { ShoppingBag, Gift, Sparkles } from "lucide-react";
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
        ШАПКА В СТИЛЕ "ЗОЛОТОЕ ЯБЛОКО"
        =========================================
      */}
      <header className="w-full bg-white z-50 border-b border-gray-100 relative">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: Location */}
            <div className="flex items-center gap-2 cursor-pointer hover:opacity-70 transition-opacity">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#000000" xmlns="http://www.w3.org/2000/svg">
                <path d="M12,24l-0.6-0.4C11,23.3,2,17.2,2,10C2,4.5,6.5,0,12,0s10,4.5,10,10c0,7.2-9,13.3-9.4,13.6L12,24z M12,2c-4.4,0-8,3.6-8,8
                  c0,5.2,6.1,10.1,8,11.6c1.9-1.5,8-6.4,8-11.6C20,5.6,16.4,2,12,2z M12,14c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S14.2,14,12,14z
                  M12,8c-1.1,0-2,0.9-2,2s0.9,2,2,2s2-0.9,2-2S13.1,8,12,8z" />
              </svg>
              <span className="text-sm font-medium text-neutral-900 hidden sm:block">Санкт-Петербург</span>
              <span className="text-sm font-medium text-neutral-900 sm:hidden">Спб</span>
            </div>

            {/* Center: Logo (Golden Apple) */}
            <div className="flex-1 flex justify-center">
              <svg width="40" height="40" viewBox="23 26 60 54" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-black">
                <path d="M79.6222 30.9628V27.265l-14.6435-4.9701-10.3037 5.3037a18.355 18.355 0 0 0-6.3599 5.6542c-1.8616-.6616-4.1305-.3958-6.4221.7576l-10.2585 5.1567v3.5225l13.0706 4.5856v.441c-.9846.1907-1.9372.52-2.8291.9782L31.6175 53.851v3.5396l2.8292.9951-2.8292 1.2383v3.8335l12.2954 4.3142a10.6055 10.6055 0 0 1-2.0143 1.3457l-10.298 5.1736v3.8788l14.3097 4.987.1811.0621.1358-.0678 10.315-5.1849a18.4236 18.4236 0 0 0 6.3599-5.6542c1.8616.6615 4.1248.3958 6.4221-.7577l10.2584-5.1566v-3.8335l-.2263-.0849-12.7028-4.5742v-.0622a10.7537 10.7537 0 0 0 2.7046-.9556l10.2359-5.1509v-3.9071l-.1132-.0679-2.3652-.8537 2.484-1.2496v-3.6752h-.0736l-12.3463-4.382a10.6252 10.6252 0 0 1 2.1502-1.4475l10.2923-5.1906Zm-37.3445 3.7996c2.2011-1.1308 4.3456-1.323 6.0374-.6106l.3112.13 10.7111 3.7035a10.3736 10.3736 0 0 0-3.1234 1.0291l-9.8227 4.9361L33.1 39.3819l9.1777-4.6195ZM61.9741 63.254v-.3845a12.4304 12.4304 0 0 1 .8714-4.3764 6.5655 6.5655 0 0 1 .6959 3.1664v.3845a12.3685 12.3685 0 0 1-.877 4.3763 6.6966 6.6966 0 0 1-.6959-3.1663m1.5956-15.877a12.4327 12.4327 0 0 1-.877 4.3707 6.6727 6.6727 0 0 1-.696-3.1607v-.3902a12.4308 12.4308 0 0 1 .894-4.3763 6.6574 6.6574 0 0 1 .696 3.1607l-.017.3958Zm-4.7416 5.0096-13.2856-4.6082v-.1866l.4187.1527.1188.0452 10.5527-5.2471a5.594 5.594 0 0 1 3.8589-.6276 18.2752 18.2752 0 0 0-1.8785 7.6671v.5145a11.9614 11.9614 0 0 0 .215 2.3069M32.4663 42.1242v-2.0694l13.4893 4.6364v2.1712l-13.4893-4.7382Zm9.7831 7.3505a9.5783 9.5783 0 0 1 2.8292-.9499l12.8555 4.4781a11.3204 11.3204 0 0 0-1.754.7124l-9.9359 4.9927-13.229-4.6025 9.2342-4.6308Zm-9.8001 7.3504V54.767l13.4893 4.6986v2.0808l-13.4893-4.7213Zm3.0894 1.962 10.6036 3.6753.1811-.0735 10.281-5.168a6.025 6.025 0 0 1 3.2762-.7294 11.9956 11.9956 0 0 1-3.6553 2.9629l-10.0151 5.0378-13.1838-4.5742 2.5123-1.1309Zm-3.1007 4.105V60.506l13.4723 4.7439v2.3521L32.438 62.8921ZM45.9103 82.269l-13.4836-4.6929v-2.4427l13.4893 4.693-.0057 2.4426Zm-12.8442-7.7858 9.1946-4.6251a11.7537 11.7537 0 0 0 2.5462-1.7698l1.1317.3958.1811.0622.1018-.0509 10.349-5.2019a15.4624 15.4624 0 0 0 2.2237-1.3852 14.3587 14.3587 0 0 0-.1924 2.3238v.5089c0 2.3691.6111 4.3538 1.7767 5.756a12.3835 12.3835 0 0 1-4.1589 3.5904l-9.9189 4.987-13.2346-4.5912Zm33.859-13.5022v-.5202a12.6646 12.6646 0 0 0-.1018-1.6284l11.5088 4.1445-9.4209 4.7382a5.6619 5.6619 0 0 1-3.7345.6559 18.1719 18.1719 0 0 0 1.7484-7.39Zm11.5428-12.7276-9.5341 4.7891a5.9795 5.9795 0 0 1-3.2761.7294 12.145 12.145 0 0 1 3.6495-2.9628l6.7899-3.3926 2.3708.8369Zm.0396-5.7956-9.5284 4.7948a14.41 14.41 0 0 0-2.2237 1.3853 15.0108 15.0108 0 0 0 .1867-2.3239v-.5202c0-2.4596-.6507-4.4895-1.9012-5.903a15.3723 15.3723 0 0 1 1.4428-1.6623l12.0238 4.2293Zm-15.8431-4.2124-13.5119-4.676a17.3554 17.3554 0 0 1 5.9242-5.2358l9.9981-5.1397 13.5063 4.5799-9.5624 4.8061a18.4417 18.4417 0 0 0-6.3543 5.6542" fill="currentColor" />
              </svg>
            </div>

            {/* Right: Icons */}
            <div className="flex items-center gap-4 md:gap-7">
              <button className="hover:opacity-70 transition-opacity hidden sm:block">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
              </button>
              <button className="hover:opacity-70 transition-opacity hidden sm:block">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
              </button>
              <button className="hover:opacity-70 transition-opacity">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
              </button>
              <button className="hover:opacity-70 transition-opacity">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" /></svg>
              </button>
            </div>
          </div>

          {/* Bottom row: Navigation Links */}
          <nav className="flex items-center justify-start md:justify-center gap-6 md:gap-8 pb-4 text-[13px] text-neutral-800 whitespace-nowrap overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            <a href="#" className="hover:text-black transition-colors">каталог</a>
            <a href="#" className="hover:text-black transition-colors">бренды</a>
            <a href="#" className="hover:text-black transition-colors">акции</a>
            <a href="#" className="hover:text-black transition-colors">магазины</a>
            <a href="#" className="hover:text-black transition-colors">flacon</a>
            <a href="#" className="hover:text-black transition-colors">teens</a>
            <a href="#" className="hover:text-black transition-colors">тамагочи</a>
            <a href="#" className="hover:text-black transition-colors">лаймовая рулетка</a>
            <a href="#" className="hover:text-black transition-colors">подарочные карты</a>
            <a href="#" className="hover:text-black transition-colors text-red-500 font-medium">скидки до −50%</a>
            <div className="w-1 md:hidden flex-shrink-0"></div>
          </nav>
        </div>
      </header>

      {/* =========================================
        ГЛАВНЫЙ БЛОК (СВЕТЛАЯ ТЕМА)
        =========================================
      */}
      <div className="flex-1 flex items-center justify-center relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/2 -left-1/2 w-[150%] h-[150%] bg-gradient-to-br from-[#EF3124]/5 via-transparent to-transparent rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-1/2 -right-1/2 w-[150%] h-[150%] bg-gradient-to-tl from-[#DCFF00]/10 via-transparent to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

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

                <div className="inline-block relative">
                  <div className="absolute inset-0 bg-[#DCFF00] blur-md opacity-30 rounded-none pointer-events-none"></div>
                  <span className="relative px-5 py-2.5 bg-[#DCFF00]/20 border border-[#DCFF00]/50 text-neutral-900 text-xs md:text-sm font-bold uppercase tracking-widest backdrop-blur-sm shadow-[0_0_15px_rgba(220,255,0,0.2)] flex items-center justify-center rounded-none">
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
                  Получите до <span className="text-[#EF3124] font-bold">1 000 ₽</span> за оплату покупок с Золотым Яблоком.
                  Если карты нет, оформите новую на этой странице
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start w-full sm:w-auto">
                <Button
                  onClick={scrollToForm}
                  className="w-full sm:w-auto px-10 h-14 md:h-16 rounded-none text-sm font-bold uppercase tracking-[0.15em] bg-[#EF3124] hover:bg-black text-white transition-colors duration-300 shadow-lg shadow-red-500/10"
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

                {/* 3. Пакет покупок (Золотое Яблоко) */}
                <div className="absolute top-12 right-2 md:right-4 animate-float-simple z-10" style={{ animationDelay: '1.2s' }}>
                  <div className="w-24 h-24 md:w-28 md:h-28 bg-[#1a1a1a] rounded-3xl shadow-2xl transform rotate-12 flex flex-col items-center justify-center border border-white/10">
                    <ShoppingBag className="w-10 h-10 text-[#DCFF00] mb-2" />
                    <Sparkles className="absolute top-2 right-2 w-4 h-4 text-[#DCFF00] opacity-50" />
                  </div>
                </div>

                {/* 4. Бейдж: + 1000 ₽ */}
                <div className="absolute top-1/4 -left-4 md:-left-8 animate-float-simple z-30" style={{ animationDelay: '0.5s' }}>
                  <div className="bg-[#DCFF00] text-[#1a1a1a] px-5 py-3 rounded-2xl shadow-xl transform -rotate-6 border border-white/40 flex items-center gap-2">
                    <Gift className="w-5 h-5" />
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