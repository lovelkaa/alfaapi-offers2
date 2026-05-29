"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ArrowRight, Sparkles, ShoppingBag, Smartphone, Utensils } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DevelopersPortal() {
  const [isAlfaApiExpanded, setIsAlfaApiExpanded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className={`min-h-screen bg-[#111111] text-white font-sans selection:bg-[#EF3124] selection:text-white transition-opacity duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>

      {/* HEADER - Убрали sticky top-0, теперь шапка скроллится вместе с сайтом */}
      <header className="relative z-50 w-full flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#111111]/80 backdrop-blur-xl [-webkit-backdrop-filter:blur(24px)]">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-[#EF3124] flex items-center gap-2 hover:opacity-80 transition-opacity">
            <svg width="24" height="28" viewBox="0 0 100 120" fill="currentColor">
              <path d="M0,128.2v-17.5h83.7v17.5H0z M29.9,54.4h23.3L42.1,19.3h-0.4L29.9,54.4z M57,12.8l24.7,74.1H63.5l-5.5-17.6h-33l-6,17.6H1.7l25.9-74.1C30.1,5.6,33.1,0,42.5,0S54.7,5.7,57,12.8z" />
            </svg>
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className={`max-w-[1400px] mx-auto px-6 pt-12 md:pt-16 pb-8 md:pb-10 transition-all duration-700 delay-100 transform-gpu ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
        <h1 className="text-3xl md:text-5xl lg:text-[44px] font-bold text-white mb-4 tracking-tight leading-tight">
          Примеры индивидуальных офферов для партнеров
        </h1>
      </section>

      {/* СЕТКА КАРТОЧЕК */}
      <section className="max-w-[1400px] mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* КАРТОЧКА 1: ALFA API */}
          <div className={`lg:col-span-7 bg-gradient-to-br from-[#1a252c] to-[#12181d] rounded-3xl p-6 sm:p-8 md:p-10 relative overflow-hidden flex flex-col border border-white/5 group transition-all duration-500 transform-gpu ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>

            {/* ФОН ДЛЯ МОБИЛОК */}
            <div className={cn(
              "absolute right-0 bottom-0 w-[55%] h-[55%] md:w-[45%] md:h-[45%] lg:hidden transition-all duration-500 transform-gpu pointer-events-none z-0",
              isAlfaApiExpanded ? "opacity-0 translate-y-8 scale-95" : "opacity-30 translate-y-0 scale-100"
            )}>
              <Image
                src="/image_dev_portal/alfa-api.png"
                alt=""
                fill
                className="object-contain object-right-bottom"
              />
            </div>

            <div className="relative z-20 flex-1 flex flex-col h-full">
              <div className="max-w-sm relative z-20">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4">Дебетовая анкета</h2>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 md:mb-8 font-medium">
                  Сделайте вашего клиента клиентом <span className="whitespace-nowrap">Альфа-Банка</span> в пару кликов и повышайте свой средний чек
                </p>

                <button
                  onClick={() => setIsAlfaApiExpanded(!isAlfaApiExpanded)}
                  className="px-6 py-2.5 bg-transparent hover:bg-white/10 text-white text-sm font-medium rounded-full transition-colors w-max border border-white/40 flex items-center gap-2 active:scale-95"
                >
                  {isAlfaApiExpanded ? 'Скрыть демо' : 'Подробнее'}
                  <ArrowRight className={`w-4 h-4 transition-transform duration-300 ease-out transform-gpu ${isAlfaApiExpanded ? 'rotate-90' : ''}`} />
                </button>
              </div>

              {/* Блок с Демо-сценариями */}
              <div
                className={cn(
                  "grid transition-all duration-500 ease-in-out z-20 transform-gpu",
                  isAlfaApiExpanded ? "grid-rows-[1fr] opacity-100 mt-8" : "grid-rows-[0fr] opacity-0 mt-0"
                )}
              >
                <div className="overflow-hidden">
                  <div className="pt-6 border-t border-white/10">
                    <h3 className="text-base md:text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-[#DCFF00]" />
                      Доступные интеграции (Демо):
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Link
                        href="/promo"
                        className="group/demo relative flex flex-col p-5 rounded-2xl bg-[#1a1a1a]/60 border border-white/10 hover:border-[#DCFF00]/50 hover:bg-[#1a1a1a] transition-colors duration-300 overflow-hidden h-full"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#DCFF00]/5 to-transparent opacity-0 group-hover/demo:opacity-100 transition-opacity duration-300" />
                        <div className="flex items-center justify-between mb-3 relative z-10">
                          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#DCFF00] bg-[#DCFF00]/10 px-2.5 py-1 rounded-md">
                            <ShoppingBag className="w-3 h-3" /> Beauty / E-com
                          </span>
                          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                            <ArrowRight className="w-4 h-4 text-gray-400 group-hover/demo:text-[#DCFF00] group-hover/demo:-rotate-45 transition-transform duration-300 transform-gpu" />
                          </div>
                        </div>
                        <h4 className="text-lg md:text-xl font-bold text-white mb-2 relative z-10 group-hover/demo:text-[#DCFF00] mt-auto">Золотое Яблоко</h4>
                        <p className="text-[11px] md:text-xs text-gray-400 relative z-10 leading-relaxed font-medium">Интеграция кэшбэка и формы заявки на карту <br />в интерфейс магазина.</p>
                      </Link>

                      <Link
                        href="/vkusno-tochka/promo"
                        className="group/demo relative flex flex-col p-5 rounded-2xl bg-[#1a1a1a]/60 border border-white/10 hover:border-[#FF7A00]/50 hover:bg-[#1a1a1a] transition-colors duration-300 overflow-hidden h-full"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FF7A00]/5 to-transparent opacity-0 group-hover/demo:opacity-100 transition-opacity duration-300" />
                        <div className="flex items-center justify-between mb-3 relative z-10">
                          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#FF7A00] bg-[#FF7A00]/10 px-2.5 py-1 rounded-md">
                            <Utensils className="w-3 h-3" /> QSR / FoodTech
                          </span>
                          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                            <ArrowRight className="w-4 h-4 text-gray-400 group-hover/demo:text-[#FF7A00] group-hover/demo:-rotate-45 transition-transform duration-300 transform-gpu" />
                          </div>
                        </div>
                        <h4 className="text-lg md:text-xl font-bold text-white mb-2 relative z-10 group-hover/demo:text-[#FF7A00] mt-auto">Вкусно — и точка</h4>
                        <p className="text-[11px] md:text-xs text-gray-400 relative z-10 leading-relaxed font-medium">Интеграция кэшбэка и формы заявки на карту <br />в интерфейс ресторана быстрого питания.</p>
                      </Link>

                      <Link
                        href="/megafon/promo"
                        className="group/demo relative flex flex-col p-5 rounded-2xl bg-[#1a1a1a]/60 border border-white/10 hover:border-[#00B956]/50 hover:bg-[#1a1a1a] transition-colors duration-300 overflow-hidden h-full"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#00B956]/5 to-transparent opacity-0 group-hover/demo:opacity-100 transition-opacity duration-300" />
                        <div className="flex items-center justify-between mb-3 relative z-10">
                          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#00B956] bg-[#00B956]/10 px-2.5 py-1 rounded-md">
                            <Smartphone className="w-3 h-3" /> Mobile / Digital Services
                          </span>
                          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                            <ArrowRight className="w-4 h-4 text-gray-400 group-hover/demo:text-[#00B956] group-hover/demo:-rotate-45 transition-transform duration-300 transform-gpu" />
                          </div>
                        </div>
                        <h4 className="text-lg md:text-xl font-bold text-white mb-2 relative z-10 group-hover/demo:text-[#00B956] mt-auto">Мегафон</h4>
                        <p className="text-[11px] md:text-xs text-gray-400 relative z-10 leading-relaxed font-medium">Интеграция кэшбэка и формы заявки на карту <br />в интерфейс мобильного оператора.</p>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ДЕСКТОПНАЯ КАРТИНКА */}
            <div className={cn(
              "absolute -right-8 -bottom-20 transition-all duration-700 ease-out pointer-events-none hidden lg:block transform-gpu",
              isAlfaApiExpanded ? "opacity-10 blur-md scale-105" : "opacity-100 blur-0 scale-100 group-hover:scale-105"
            )}>
              <div className="relative w-[400px] h-[400px]">
                <Image src="/image_dev_portal/alfa-api.png" alt="Alfa API" fill className="object-contain" priority />
              </div>
            </div>

            <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-gradient-to-tl from-[#EF3124]/10 to-transparent rounded-full blur-3xl pointer-events-none opacity-50 z-0" />
          </div>

          {/* ПРАВАЯ КОЛОНКА */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* Alfa ID */}
            <div className={`bg-gradient-to-br from-[#2a2416] to-[#1a160d] rounded-3xl p-6 sm:p-8 md:p-10 relative overflow-hidden flex-1 border border-white/5 group min-h-[200px] md:min-h-[250px] transition-all duration-500 delay-200 transform-gpu ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>

              <div className={cn(
                "absolute right-0 bottom-0 w-[55%] h-[55%] lg:hidden transition-all duration-500 transform-gpu pointer-events-none z-0",
                isAlfaApiExpanded ? "opacity-0 translate-y-4 scale-95" : "opacity-30 translate-y-0 scale-100"
              )}>
                <Image src="/image_dev_portal/alfa-id.png" alt="" fill className="object-contain object-right-bottom" />
              </div>

              <div className="relative z-20 max-w-[280px]">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Alfa ID</h2>
                <button className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl backdrop-blur-sm transition-colors border border-white/10 tracking-widest uppercase">СКОРО</button>
              </div>
              <div className="absolute right-[-10%] bottom-[-10%] w-[200px] h-[200px] md:w-[250px] md:h-[250px] transform-gpu group-hover:scale-105 transition-transform duration-700 pointer-events-none hidden lg:block z-10">
                <Image src="/image_dev_portal/alfa-id.png" alt="Alfa ID" fill className="object-contain" />
              </div>
            </div>

            {/* Alfa Pay Business */}
            <div className={`bg-gradient-to-br from-[#2a1818] to-[#1a0e0e] rounded-3xl p-6 sm:p-8 md:p-10 relative overflow-hidden flex-1 border border-white/5 group min-h-[200px] md:min-h-[250px] transition-all duration-500 delay-300 transform-gpu ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>

              <div className={cn(
                "absolute right-0 bottom-0 w-[55%] h-[55%] lg:hidden transition-all duration-500 transform-gpu pointer-events-none z-0",
                isAlfaApiExpanded ? "opacity-0 translate-y-4 scale-95" : "opacity-30 translate-y-0 scale-100"
              )}>
                <Image src="/image_dev_portal/alfa-pay-business.png" alt="" fill className="object-contain object-right-bottom" />
              </div>

              <div className="relative z-20 max-w-[280px]">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Alfa Pay Business</h2>
                <button className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl backdrop-blur-sm transition-colors border border-white/10 tracking-widest uppercase">СКОРО</button>
              </div>
              <div className="absolute right-[-5%] bottom-[-15%] w-[240px] h-[240px] md:w-[280px] md:h-[280px] transform-gpu group-hover:scale-105 transition-transform duration-700 pointer-events-none hidden lg:block z-10">
                <Image src="/image_dev_portal/alfa-pay-business.png" alt="Alfa Pay Business" fill className="object-contain" />
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
