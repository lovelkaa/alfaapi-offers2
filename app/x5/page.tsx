// app/x5/page.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import {
  ChevronRight, ChevronLeft, HelpCircle, Bell, Search, Home, CreditCard, User,
  QrCode, FileText, Star, Wallet, Gift, Copy, PersonStanding,
  Snowflake, Diamond, Smartphone, CircleDashed, ShoppingBag,
  User2, Leaf
} from "lucide-react";
import { AlfaCard } from "@/components/alfa-card";

export default function X5ClubApp() {
  // Логика слайдера для баннеров (ПК версия)
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 3;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

  return (
    <main className="min-h-screen bg-[#f4f5f7] font-sans selection:bg-[#3bb34a] selection:text-white">

      {/* ==============================================================
          МОБИЛЬНАЯ ВЕРСИЯ (Интерфейс приложения) - Видна только на телефонах
      ============================================================== */}
      <div className="block md:hidden bg-gray-100 min-h-screen flex flex-col items-center justify-start pb-20">
        <div className="w-full bg-white overflow-hidden relative flex flex-col h-full shadow-md">

          <div className="flex-1 overflow-y-auto pb-6 no-scrollbar">
            {/* Header: Address and Icons */}
            <div className="flex items-center justify-between px-4 py-3 mb-2">
              <div className="flex items-center gap-2">
                <div className="bg-gray-100 p-1.5 rounded-md">
                  <PersonStanding className="w-5 h-5 text-black" />
                </div>
                <span className="font-semibold text-[14px] tracking-tight">Новочеркасский бульвар, 31</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                  <HelpCircle className="w-4 h-4 text-black" />
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center relative">
                  <Bell className="w-4 h-4 text-black" />
                  <span className="absolute -top-1 -right-1 bg-[#e32636] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">10</span>
                </div>
              </div>
            </div>

            {/* ГЛАВНЫЙ БЛОК: СВАЙП-ЛЕНТА ИЗ 3 БАННЕРОВ (Мобилка) - Peeking Style */}
            <div className="mb-6 w-full mt-2">
              <div className="flex overflow-x-auto gap-3 px-4 pb-4 snap-x snap-mandatory no-scrollbar after:content-[''] after:w-1 after:shrink-0">

                {/* Баннер 1: Альфа-Банк (Кликабельный) */}
                <Link href="/x5-form" className="snap-start shrink-0 w-[85vw] max-w-[320px] h-[160px] bg-white border border-gray-200 rounded-2xl p-4 text-black shadow-sm flex flex-col justify-between relative block active:scale-95 transition-transform overflow-hidden">
                  <div className="flex justify-between items-start">
                    <div className="font-bold text-[15px] flex items-center gap-1 opacity-80">
                      Альфа-Банк <ChevronRight className="w-4 h-4" />
                    </div>
                    {/* Карта Альфы вместо QR */}
                    <div className="relative w-16 h-16">
                      <div className="absolute top-[-10px] right-[-10px] scale-[0.22] origin-top-right rotate-[-12deg] pointer-events-none drop-shadow-xl">
                        <AlfaCard />
                      </div>
                    </div>
                  </div>

                  <div className="mt-[-20px] relative z-10">
                    <div className="font-extrabold text-[24px] leading-tight tracking-tight">
                      Кэшбэк до <span className="text-[#EF3124]">20%</span>
                    </div>
                    <div className="text-[12px] font-medium text-gray-500 mt-0.5">в Х5 Клуб</div>
                  </div>

                  <div className="flex justify-between items-center mt-auto relative z-10">
                    <div className="text-white"></div>
                    <button className="bg-[#EF3124] text-white px-4 py-1.5 rounded-full font-bold text-[13px] shadow-sm">
                      Оформить
                    </button>
                  </div>
                </Link>

                {/* Баннер 2: Апельсин (Заглушка) */}
                <div className="snap-start shrink-0 w-[85vw] max-w-[320px] h-[160px] bg-gradient-to-br from-[#ff7e00] to-[#e65c00] rounded-2xl p-4 text-white shadow-sm flex flex-col justify-between relative block overflow-hidden">
                  <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/20 rounded-full blur-2xl pointer-events-none"></div>
                  <div className="flex justify-between items-start relative z-10">
                    <div className="font-bold text-[15px] flex items-center gap-1 opacity-90">
                      Апельсин <ChevronRight className="w-4 h-4" />
                    </div>
                    <div className="w-[55px] h-[55px] bg-white rounded-xl p-1.5 flex items-center justify-center shrink-0 shadow-sm">
                      <QrCode className="w-full h-full text-black stroke-[1.5]" />
                    </div>
                  </div>

                  <div className="mt-[-10px] relative z-10">
                    <div className="font-extrabold text-[24px] leading-tight tracking-tight">
                      Кешбэк 7%
                    </div>
                    <div className="text-[12px] font-medium text-white/90 mt-0.5">за покупки</div>
                  </div>

                  <div className="flex justify-between items-center mt-auto relative z-10">
                    <div className="text-white"></div>
                    <button className="bg-white/40 text-white px-4 py-1.5 rounded-full font-bold text-[13px] shadow-sm cursor-not-allowed">
                      Скоро
                    </button>
                  </div>
                </div>

                {/* Баннер 3: Х5 Клуб (Заглушка) */}
                <div className="snap-start shrink-0 w-[85vw] max-w-[320px] h-[160px] bg-gradient-to-br from-[#41ba4f] to-[#30973b] rounded-2xl p-4 text-white shadow-sm flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/20 rounded-full blur-2xl pointer-events-none"></div>
                  <div className="flex justify-between items-start relative z-10">
                    <div className="font-bold text-[15px] flex items-center gap-1 opacity-90">
                      Х5 Клуб <ChevronRight className="w-4 h-4" />
                    </div>
                    <div className="w-[55px] h-[55px] bg-white rounded-xl p-1.5 flex items-center justify-center shrink-0 shadow-sm">
                      <QrCode className="w-full h-full text-black stroke-[1.5]" />
                    </div>
                  </div>

                  <div className="mt-[-10px] relative z-10">
                    <div className="font-extrabold text-[24px] leading-tight tracking-tight">
                      Привилегии
                    </div>
                    <div className="text-[12px] font-medium text-white/90 mt-0.5">с картой клуба</div>
                  </div>

                  <div className="flex justify-between items-center mt-auto relative z-10">
                    <div className="text-white"></div>
                    <button className="bg-[#e32636] px-4 py-1.5 rounded-full font-bold text-[13px] shadow-sm">
                      Добавить карту
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-4 gap-2 px-4 mb-6">
              <div className="flex flex-col items-center gap-2 cursor-pointer">
                <div className="bg-[#e8ecf1] w-[60px] h-[60px] rounded-[18px] flex items-center justify-center shadow-sm"><FileText className="w-8 h-8 text-[#5c687c]" /></div>
                <span className="text-center text-[11px] text-gray-700 leading-tight">История<br/>покупок</span>
              </div>
              <div className="flex flex-col items-center gap-2 cursor-pointer">
                <div className="bg-[#fff3e0] w-[60px] h-[60px] rounded-[18px] flex items-center justify-center shadow-sm"><Star className="w-8 h-8 text-[#ff9800] fill-[#ff9800]" /></div>
                <span className="text-center text-[11px] text-gray-700 leading-tight">Оценка<br/>товаров</span>
              </div>
              <div className="flex flex-col items-center gap-2 cursor-pointer">
                <div className="bg-[#faeadd] w-[60px] h-[60px] rounded-[18px] flex items-center justify-center shadow-sm"><Wallet className="w-8 h-8 text-[#b97a57] fill-[#b97a57]" /></div>
                <span className="text-center text-[11px] text-gray-700 leading-tight">Моя<br/>экономия</span>
              </div>
              <div className="flex flex-col items-center gap-2 cursor-pointer">
                <div className="bg-[#f8e8f8] w-[60px] h-[60px] rounded-[18px] flex items-center justify-center shadow-sm"><Gift className="w-8 h-8 text-[#9c27b0]" /></div>
                <span className="text-center text-[11px] text-gray-700 leading-tight">Баланс<br/>наклеек</span>
              </div>
            </div>

            {/* Banner: Заказывайте выгодно */}
            <div className="mx-4 mb-6 bg-[#085226] rounded-3xl p-5 text-white min-h-[180px] shadow-md relative">
              <h2 className="text-3xl font-extrabold leading-tight mb-4 max-w-[200px] tracking-tight">Заказывайте выгодно</h2>
              <button className="bg-white text-black font-bold px-4 py-2 rounded-full text-[13px] shadow-sm">За скидками</button>
            </div>

            {/* Преимущества (Свайп-лента) */}
            <div className="mb-6">
              <div className="px-4 flex justify-between items-center mb-3">
                <h3 className="font-bold text-lg text-black">Преимущества «Х5 Клуба»</h3>
              </div>
              <div className="flex overflow-x-auto gap-3 px-4 snap-x no-scrollbar pb-2">
                <div className="snap-start shrink-0 w-[160px] border border-gray-200 rounded-2xl p-4 flex flex-col justify-between h-32 bg-white">
                  <p className="text-[11px] font-medium text-gray-700 leading-snug">Получайте кешбэк<br/>за покупки</p>
                  <div className="flex justify-between items-end">
                    <span className="text-2xl font-extrabold tracking-tight text-black">до 5%</span>
                    <div className="w-7 h-7 bg-[#e8f5e9] rounded-full flex items-center justify-center text-[#4CAF50]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 12a9 9 0 11-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /></svg></div>
                  </div>
                </div>
                <div className="snap-start shrink-0 w-[160px] border border-gray-200 rounded-2xl p-4 flex flex-col justify-between h-32 bg-white">
                  <p className="text-[11px] font-medium text-gray-700 leading-snug">Выбирайте<br/>категории</p>
                  <div className="flex justify-between items-end">
                    <span className="text-2xl font-extrabold tracking-tight text-black">до 20%</span>
                    <div className="w-7 h-7 bg-[#e8f5e9] rounded-full flex items-center justify-center text-[#4CAF50]"><ShoppingBag className="w-4 h-4" /></div>
                  </div>
                </div>
                <div className="snap-start shrink-0 w-[160px] border border-gray-200 rounded-2xl p-4 flex flex-col justify-between h-32 bg-white relative overflow-hidden">
                  <p className="text-[11px] font-medium text-gray-700 leading-snug relative z-10">Открывайте<br/>достижения</p>
                  <div className="absolute bottom-2 right-2 text-3xl z-10">🏆</div>
                </div>
              </div>
            </div>

            {/* Партнёры (Свайп-лента) */}
            <div className="mb-6">
              <div className="px-4 flex justify-between items-center mb-3">
                <h3 className="font-bold text-lg text-black">Партнёры</h3>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex overflow-x-auto gap-3 px-4 snap-x no-scrollbar pb-2">
                <div className="snap-start shrink-0 w-[240px] bg-gradient-to-br from-[#c822ff] to-[#7f00ff] rounded-2xl p-4 h-36 relative overflow-hidden text-white flex flex-col justify-between shadow-sm">
                  <div className="relative z-10">
                    <span className="inline-block border border-white/30 rounded-md px-1.5 py-0.5 text-[8px] uppercase font-bold mb-1.5">Промокод</span>
                    <h4 className="font-bold text-sm leading-tight mb-1">на 1 лотерейный билет</h4>
                  </div>
                  <div className="font-black text-2xl italic transform -skew-x-12 z-10 tracking-tighter shadow-black drop-shadow-md">ТРИЖДЫ ТРИ</div>
                </div>
                <div className="snap-start shrink-0 w-[240px] bg-gradient-to-br from-[#0088ff] to-[#0055ff] rounded-2xl p-4 h-36 relative overflow-hidden text-white flex flex-col justify-between shadow-sm">
                  <h4 className="font-bold text-sm leading-tight mb-1 max-w-[150px] relative z-10">Обменивайте баллы на Голоса «ВКонтакте»</h4>
                  <div className="absolute bottom-[-10px] right-0 text-[60px] z-0 opacity-80">🐱</div>
                </div>
                <div className="snap-start shrink-0 w-[240px] bg-gradient-to-br from-[#a64aff] to-[#7c1dff] rounded-2xl p-4 h-36 relative overflow-hidden text-white flex flex-col justify-between shadow-sm">
                  <div className="relative z-10">
                    <h4 className="font-bold text-sm leading-tight mb-1">Скидка 500 ₽</h4>
                    <p className="text-[10px] text-white/80 max-w-[140px]">на услуги по возврату налогов</p>
                  </div>
                  <div className="absolute bottom-0 right-2 text-[50px] z-0 opacity-80">📱</div>
                </div>
              </div>
            </div>

            {/* Promo code */}
            <div className="mt-2 mx-4 bg-[#ffde00] rounded-t-2xl p-4 pb-6 flex items-center justify-between shadow-sm relative z-0">
              <div className="text-[12px] text-black font-medium leading-tight pr-2">Промокод -750 ₽ на заказ от 1 500 ₽</div>
              <button className="bg-[#e32636] text-white font-bold text-[11px] px-3 py-1.5 rounded-md flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform">
                ВЕСНА750 <Copy className="w-3 h-3" />
              </button>
            </div>

            <div className="bg-white px-4 py-3 -mt-3 relative z-10 border-b border-gray-100 shadow-sm">
              <div className="flex items-center justify-center gap-2 text-[13px]">
                <span className="text-[#3bb34a] font-medium">Доставка от 0 ₽</span>
                <span className="text-gray-300">•</span>
                <span className="text-gray-500 flex items-center gap-1">20–35 мин <ChevronRight className="w-3 h-3"/></span>
              </div>
            </div>
          </div>

          {/* Bottom Tab Bar */}
          <div className="absolute bottom-0 left-0 w-full bg-white border-t border-gray-200 pb-safe pt-2 px-6 flex justify-between items-center z-50">
            <div className="flex flex-col items-center gap-1 text-[#e32636] cursor-pointer"><Home className="w-6 h-6" /><span className="text-[10px] font-medium">Главная</span></div>
            <div className="flex flex-col items-center gap-1 text-gray-400 cursor-pointer"><Search className="w-6 h-6" /><span className="text-[10px] font-medium">Каталог</span></div>
            <Link href="/x5-form" className="flex flex-col items-center gap-1 text-gray-400 cursor-pointer relative">
              <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#ff7e00]"></div>
              <CreditCard className="w-6 h-6" /><span className="text-[10px] font-medium">Апельсин</span>
            </Link>
            <div className="flex flex-col items-center gap-1 text-gray-400 cursor-pointer"><User className="w-6 h-6" /><span className="text-[10px] font-medium">Профиль</span></div>
          </div>
        </div>
      </div>

      {/* ==============================================================
          ДЕСКТОПНАЯ ВЕРСИЯ (Веб-портал) - Видна только на ПК
      ============================================================== */}
      <div className="hidden md:block w-full">

        {/* Топ Баннер (Красный) */}
        <div className="w-full bg-[#e32636] text-white flex items-center justify-center py-2.5 px-4 relative overflow-hidden">
          <div className="absolute left-0 top-0 w-full h-full opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,1) 20px, rgba(255,255,255,1) 40px)' }}></div>
          <div className="relative z-10 flex items-center gap-6 max-w-[1200px] w-full justify-between lg:justify-center">
            <span className="font-bold text-lg">Розыгрыш больших призов с ярмаркой вкусов</span>
            <button className="bg-white text-black font-bold text-sm px-6 py-2 rounded-full hover:bg-gray-100 transition-colors">
              Подробнее
            </button>
          </div>
        </div>

        {/* Навигация (Белая) */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
              <Image src="/logo-x5.svg" alt="Х5 Клуб" width={60} height={30} className="object-contain" />
            </Link>

            <nav className="flex items-center gap-8 bg-gray-50/50 px-6 py-1.5 rounded-full border border-gray-100">
              <Link href="#" className="text-black font-bold text-sm">Главная</Link>
              <Link href="#" className="text-gray-500 font-medium text-sm hover:text-black transition-colors">История</Link>
              <Link href="#" className="text-gray-500 font-medium text-sm hover:text-black transition-colors">Партнёры</Link>
            </nav>
            <div className="flex items-center gap-3 cursor-pointer group">
              <span className="text-sm font-medium">Никита</span>
              <div className="w-8 h-8 bg-[#e8f5e9] rounded-full flex items-center justify-center text-[#4CAF50] group-hover:bg-[#c8e6c9] transition-colors">
                <User2 className="w-4 h-4" />
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 rotate-90" />
            </div>
          </div>
        </header>

        {/* ОСНОВНОЙ КОНТЕНТ */}
        <div className="max-w-[1200px] mx-auto px-6 pt-8 pb-32">

          {/* СВАЙП-ЛЕНТА ИЗ 3 БАННЕРОВ (ПК) */}
          <div className="relative w-full max-w-[850px] mx-auto overflow-hidden rounded-3xl shadow-sm hover:shadow-md transition-shadow mb-8 group">

            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>

              {/* Баннер 1 (Alfa-Bank) - Белый фон */}
              <Link href="/x5-form" className="w-full shrink-0 h-[260px] bg-white border border-gray-200 px-10 py-8 relative flex items-center justify-between group/banner overflow-hidden block">
                <div className="absolute top-[-50%] right-[10%] w-[500px] h-[500px] bg-[#EF3124]/5 rounded-full blur-3xl pointer-events-none group-hover/banner:bg-[#EF3124]/10 transition-colors"></div>
                <div className="relative z-10 flex flex-col justify-center h-full max-w-[450px] text-black">
                  <h2 className="text-[32px] leading-[1.1] font-extrabold mb-3 tracking-tight">Кэшбэк до <span className="text-[#EF3124]">20%</span> в Х5 Клуб <br/>по картам Альфа-Банка</h2>
                  <p className="text-gray-500 text-[15px] font-medium mb-6">Оформите дебетовую карту и экономьте на покупках</p>
                  <div className="bg-[#EF3124] text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-lg group-hover/banner:scale-105 transition-transform w-max">
                    Оформить карту
                  </div>
                </div>

                {/* Чистая 3D Карточка Альфа-Банка без конфликтов */}
                <div className="hidden lg:block absolute right-[100px] top-[15px] pointer-events-none transform rotate-12 group-hover/banner:rotate-6 transition-transform duration-500 z-10">
                  <div className="w-[160px] h-[250px] bg-gradient-to-br from-[#EF3124] to-[#cc2230] rounded-2xl shadow-2xl flex items-center justify-center border border-white/20">
                     <svg width="60" height="72" viewBox="0 0 100 120" fill="currentColor" className="text-white/80">
                       <path d="M0,128.2v-17.5h83.7v17.5H0z M29.9,54.4h23.3L42.1,19.3h-0.4L29.9,54.4z M57,12.8l24.7,74.1H63.5l-5.5-17.6h-33l-6,17.6H1.7l25.9-74.1C30.1,5.6,33.1,0,42.5,0S54.7,5.7,57,12.8z" />
                     </svg>
                  </div>
                </div>
              </Link>

              {/* Баннер 2 (Апельсин) - ЗАГЛУШКА */}
              <div className="w-full shrink-0 h-[260px] bg-gradient-to-r from-[#ff7e00] to-[#ffaa00] px-10 py-8 relative flex items-center justify-between group/banner overflow-hidden block">
                <div className="absolute top-[-50%] right-[10%] w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl pointer-events-none transition-colors"></div>

                <div className="relative z-10 flex flex-col justify-center h-full max-w-[450px] text-white">
                  <h2 className="text-[32px] leading-[1.1] font-extrabold mb-3 tracking-tight">Кешбэк 7% за покупки <br/>с картой «Апельсин»</h2>
                  <p className="text-white/90 text-[15px] font-medium mb-6">Оформите прямо сейчас и получайте больше баллов</p>

                  {/* Кнопка-заглушка */}
                  <div className="bg-white/40 text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-sm w-max cursor-not-allowed backdrop-blur-sm border border-white/20">
                    Оформить карту
                  </div>
                </div>

                <div className="hidden lg:flex absolute right-[10%] top-[25%] w-[260px] h-[160px] bg-gradient-to-br from-[#ff8c00] to-[#e65c00] rounded-2xl shadow-2xl border border-white/20 items-center justify-center transform -rotate-6 group-hover/banner:rotate-0 transition-transform duration-500 pointer-events-none z-10">
                  <div className="flex items-center gap-2 text-white font-bold text-2xl">
                    <div className="w-6 h-6 rounded-full bg-white opacity-90"></div>
                    апельсин
                  </div>
                </div>
              </div>

              {/* Баннер 3 (Х5 Клуб) */}
              <div className="w-full shrink-0 h-[260px] bg-gradient-to-r from-[#a2e05e] to-[#e6f44d] px-10 py-8 relative flex items-center justify-between overflow-hidden block">
                <div className="absolute top-[-50%] right-[10%] w-[500px] h-[500px] bg-white/30 rounded-full blur-3xl pointer-events-none"></div>
                <div className="relative z-10 flex flex-col justify-center h-full max-w-[450px] text-[#085226]">
                  <h2 className="text-[32px] leading-[1.1] font-extrabold mb-3 tracking-tight">Откройте доступ к привилегиям <br/>с картой «Х5 Клуба»</h2>
                  <p className="text-[#085226]/80 text-[15px] font-bold mb-6">Получайте максимум от каждой покупки</p>
                  <div className="bg-[#1b7320] text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-lg hover:bg-[#145718] transition-colors shrink-0 w-max cursor-pointer">
                    Добавить карту
                  </div>
                </div>
                <div className="hidden lg:flex absolute right-[10%] top-[25%] w-[260px] h-[160px] bg-gradient-to-br from-[#80d15b] to-[#5db041] rounded-xl shadow-xl border border-white/20 items-center justify-center pointer-events-none transform rotate-3 group-hover/banner:rotate-0 transition-transform duration-500 z-10">
                  <Image src="/logo-x5.svg" alt="Х5 Клуб" width={140} height={45} className="object-contain brightness-0 invert" />
                </div>
              </div>

            </div>

            {/* Стрелочки (появляются при наведении) */}
            <button onClick={(e) => { e.preventDefault(); prevSlide(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/5 hover:bg-black/10 backdrop-blur-md rounded-full flex items-center justify-center text-black/70 opacity-0 group-hover:opacity-100 transition-all shadow-sm">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={(e) => { e.preventDefault(); nextSlide(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/5 hover:bg-black/10 backdrop-blur-md rounded-full flex items-center justify-center text-black/70 opacity-0 group-hover:opacity-100 transition-all shadow-sm">
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Точки-индикаторы */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {[0, 1, 2].map(idx => (
                <button key={idx} onClick={(e) => { e.preventDefault(); setCurrentSlide(idx); }} className={`w-2 h-2 rounded-full transition-all ${currentSlide === idx ? (idx === 0 ? 'bg-[#EF3124] w-4' : 'bg-white w-4') : (idx === 0 ? 'bg-gray-300' : 'bg-white/40')}`} />
              ))}
            </div>
          </div>

          {/* КОНТЕНТНАЯ СЕТКА */}
          <div className="grid grid-cols-12 gap-6 items-start">

            {/* ЛЕВАЯ КОЛОНКА (Менюшки) */}
            <div className="col-span-3 space-y-4 sticky top-24">
              <div className="bg-white rounded-3xl p-4 shadow-sm grid grid-cols-3 gap-2">
                <div className="flex flex-col items-center gap-2 cursor-pointer group">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-gray-100 transition-colors"><Snowflake className="w-6 h-6 text-gray-500" /></div>
                  <span className="text-[10px] text-center font-medium leading-tight">Холодильник<br/>выгоды</span>
                </div>
                <Link href="/x5-form" className="flex flex-col items-center gap-2 cursor-pointer group">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-orange-50 transition-colors"><CircleDashed className="w-6 h-6 text-[#ff7e00] fill-[#ff7e00]" /></div>
                  <span className="text-[10px] text-center font-medium leading-tight">Апельсин</span>
                </Link>
                <div className="flex flex-col items-center gap-2 cursor-pointer group">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-gray-100 transition-colors"><Diamond className="w-6 h-6 text-gray-400" /></div>
                  <span className="text-[10px] text-center font-medium leading-tight">Абонементы</span>
                </div>
              </div>

              <div className="bg-[#faeadd] rounded-3xl p-6 shadow-sm relative overflow-hidden cursor-pointer hover:shadow-md transition-shadow h-32 flex flex-col justify-center">
                <h4 className="font-bold text-black mb-2 relative z-10 w-24 leading-tight text-sm">Как вам «X5 Клуб»?</h4>
                <button className="bg-white/80 text-black text-xs font-bold px-4 py-1.5 rounded-full w-max relative z-10 hover:bg-white transition-colors">Пройти опрос</button>
                <div className="absolute right-[10%] bottom-[-10%] w-32 h-32 bg-[#e6cbb5] rounded-full blur-xl z-0"></div>
                <div className="absolute right-0 bottom-0 text-[50px] z-0 opacity-80 rotate-12">🫶</div>
              </div>
            </div>

            {/* ПРАВАЯ КОЛОНКА (Основная инфа) */}
            <div className="col-span-9 space-y-6">

              {/* Преимущества */}
              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-black">Преимущества «Х5 Клуба»</h3>
                  <div className="flex gap-2">
                    <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-black hover:border-gray-300 transition-colors"><ChevronRight className="w-4 h-4 rotate-180" /></button>
                    <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-black hover:border-gray-300 transition-colors"><ChevronRight className="w-4 h-4" /></button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="border border-gray-100 rounded-2xl p-5 flex flex-col justify-between h-40">
                    <p className="text-sm font-medium text-gray-700 leading-snug">Получайте кешбэк<br/>за покупки</p>
                    <div className="flex justify-between items-end">
                      <span className="text-3xl font-extrabold tracking-tight">до 5%</span>
                      <div className="w-8 h-8 bg-[#e8f5e9] rounded-full flex items-center justify-center text-[#4CAF50]"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 12a9 9 0 11-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /></svg></div>
                    </div>
                  </div>
                  <div className="border border-gray-100 rounded-2xl p-5 flex flex-col justify-between h-40">
                    <p className="text-sm font-medium text-gray-700 leading-snug">Выбирайте любимые<br/>категории —<br/>это ещё больше кешбэка</p>
                    <div className="flex justify-between items-end">
                      <span className="text-3xl font-extrabold tracking-tight">до 20%</span>
                      <div className="w-8 h-8 bg-[#e8f5e9] rounded-full flex items-center justify-center text-[#4CAF50]"><ShoppingBag className="w-4 h-4" /></div>
                    </div>
                  </div>
                  <div className="border border-gray-100 rounded-2xl p-5 flex flex-col justify-between h-40 relative overflow-hidden">
                    <p className="text-sm font-medium text-gray-700 leading-snug relative z-10">Открывайте<br/>достижения<br/>и получайте награды</p>
                    <div className="absolute bottom-4 right-4 text-3xl z-10 flex gap-[-10px]">🏆🍎</div>
                  </div>
                </div>
              </div>

              {/* Партнеры */}
              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-black flex items-center gap-1 cursor-pointer hover:text-gray-600 transition-colors">Партнёры <ChevronRight className="w-5 h-5" /></h3>
                  <div className="flex gap-2">
                    <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-black hover:border-gray-300 transition-colors"><ChevronRight className="w-4 h-4 rotate-180" /></button>
                    <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-black hover:border-gray-300 transition-colors"><ChevronRight className="w-4 h-4" /></button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-[#c822ff] to-[#7f00ff] rounded-2xl p-5 h-44 relative overflow-hidden text-white flex flex-col justify-between cursor-pointer hover:shadow-lg transition-shadow">
                    <div>
                      <span className="inline-block border border-white/30 rounded-md px-2 py-0.5 text-[10px] uppercase font-bold mb-2">Промокод</span>
                      <h4 className="font-bold text-sm leading-tight mb-1">на 1 лотерейный билет</h4>
                      <p className="text-[10px] text-white/70">за 520 баллов «Х5 Клуба»</p>
                    </div>
                    <div className="font-black text-2xl italic transform -skew-x-12 z-10 tracking-tighter shadow-black drop-shadow-md">ТРИЖДЫ ТРИ</div>
                    <div className="absolute bottom-4 right-4 bg-[#ff6b00] text-white text-xs font-bold px-3 py-1 rounded-lg z-10">520 ✕</div>
                  </div>
                  <div className="bg-gradient-to-br from-[#0088ff] to-[#0055ff] rounded-2xl p-5 h-44 relative overflow-hidden text-white flex flex-col justify-between cursor-pointer hover:shadow-lg transition-shadow">
                    <h4 className="font-bold text-base leading-tight mb-1 max-w-[150px] relative z-10">Обменивайте баллы «Х5 Клуба» на Голоса «ВКонтакте»</h4>
                    <div className="absolute bottom-[-10px] right-2 text-[70px] z-0 opacity-80">🐱</div>
                    <div className="absolute bottom-4 right-4 bg-[#ff6b00] text-white text-xs font-bold px-3 py-1 rounded-lg z-10">1 голос = 122 ✕</div>
                  </div>
                  <div className="bg-gradient-to-br from-[#a64aff] to-[#7c1dff] rounded-2xl p-5 h-44 relative overflow-hidden text-white flex flex-col justify-between cursor-pointer hover:shadow-lg transition-shadow">
                    <div>
                      <h4 className="font-bold text-sm leading-tight mb-1">Скидка 500 ₽</h4>
                      <p className="text-[10px] text-white/80 max-w-[120px]">на услуги по возврату налогов</p>
                      <p className="text-[9px] text-white/50 mt-1">за 50 баллов «Х5 Клуба»</p>
                    </div>
                    <div className="absolute bottom-0 right-4 text-[60px] z-0 opacity-80">📱</div>
                  </div>
                </div>
              </div>

              {/* Установка на телефон */}
              <div className="bg-[#e8f5e9] rounded-3xl p-8 shadow-sm flex items-center justify-between overflow-hidden relative h-36">
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-black mb-4 leading-tight">Добавьте иконку «Х5 Клуб»<br/>на экран телефона</h3>
                  <div className="flex gap-3">
                    <button className="bg-white text-black text-xs font-bold px-5 py-2.5 rounded-full flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-sm"><Smartphone className="w-4 h-4" /> Android</button>
                    <button className="bg-white text-black text-xs font-bold px-5 py-2.5 rounded-full flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-sm">
                      <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor"><path d="M11.66 12.87C11.16 13.62 10.51 14.7 9.54 14.7C8.51 14.7 8.23 14.07 7.07 14.07C5.9 14.07 5.56 14.67 4.6 14.7C3.58 14.72 2.87 13.56 2.37 12.83C1.29 11.26 0 8.01 0 5.6C0 2.92 1.62 1.5 3.09 1.47C4.1 1.45 5.03 2.15 5.65 2.15C6.27 2.15 7.39 1.34 8.58 1.37C9.07 1.39 10.45 1.46 11.39 2.82C11.31 2.87 9.8 3.75 9.82 5.53C9.84 7.63 11.63 8.35 11.67 8.37C11.65 8.43 11.39 9.3 10.87 10.06L11.66 12.87ZM7.56 0.99C8.04 0.41 8.37 -0.42 8.28 -1.22C7.61 -1.19 6.64 -0.77 6.13 -0.16C5.68 0.38 5.31 1.25 5.41 2.03C6.16 2.08 7.08 1.58 7.56 0.99Z"/></svg>
                      iOS
                    </button>
                  </div>
                </div>
                <div className="absolute right-[5%] bottom-[-20%] text-[120px] rotate-12 z-0 opacity-90 drop-shadow-xl">📱</div>
              </div>

              {/* Справочник */}
              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <h3 className="text-xl font-bold text-black flex items-center gap-1 cursor-pointer hover:text-gray-600 transition-colors mb-6">Справочник <ChevronRight className="w-5 h-5" /></h3>
                <div className="border-b border-gray-100 pb-4 cursor-pointer hover:text-[#4CAF50] transition-colors font-medium">Что такое программа лояльности «Х5 Клуб» и какие у неё преимущества?</div>
              </div>

            </div>
          </div>
        </div>

        {/* Floating Notification Box */}
      </div>

    </main>
  );
}