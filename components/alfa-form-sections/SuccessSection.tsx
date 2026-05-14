// src/components/sections/SuccessSection.tsx
"use client";

import { Clock, CreditCard, QrCode } from "lucide-react";

export function SuccessSection() {
  return (
    <div className="w-full min-h-screen bg-[#f4f5f7] pb-20 font-sans animate-in fade-in duration-700">

      {/* Черный хедер с логотипом и 3D иллюстрацией */}
      <div className="h-[280px] bg-[#111111] relative overflow-hidden flex justify-center w-full">
        {/* Логотип Альфа */}
        <div className="absolute top-8 left-6 md:left-12">
          <div className="flex flex-col items-center">
            <span className="text-white font-bold text-2xl leading-none">A</span>
            <div className="w-full h-[3px] bg-white mt-1"></div>
          </div>
        </div>

        {/* Иллюстрация: Сердце со стеклянной картой */}
        <div className="absolute top-[50px] flex items-center justify-center">
          <span className="text-[120px] drop-shadow-2xl select-none">❤️</span>

          {/* Стеклянная карта поверх сердца */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="w-[100px] h-[65px] bg-white/20 backdrop-blur-md rounded-xl border border-white/40 transform -rotate-12 shadow-xl relative overflow-hidden">
               <span className="absolute top-2 left-2 text-[#EF3124] font-bold text-sm">A</span>
               <div className="absolute bottom-2 left-0 w-full h-[1.5px] bg-white/50"></div>
            </div>
          </div>

          {/* Орбитальная линия */}
          <div className="absolute w-[200px] h-[50px] border border-white/20 rounded-[100%] transform rotate-12 z-20 pointer-events-none"></div>
        </div>
      </div>

      {/* Основной контент (Карточки) */}
      <div className="relative z-10 max-w-[680px] mx-auto px-4 -mt-12 space-y-4">

        {/* Карточка 1: Пластиковая карта готова */}
        <div className="bg-white rounded-[24px] p-8 md:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col items-center text-center">
          <h2 className="text-[26px] md:text-[30px] font-bold text-[#1a2233] mb-6 tracking-tight">
            Пластиковая карта готова
          </h2>
          <div className="flex flex-col gap-4 text-left">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 bg-black rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <Clock className="w-3 h-3 text-white" strokeWidth={3} />
              </div>
              <span className="text-[14px] md:text-[15px] text-[#1a2233] font-medium leading-snug">
                Дождитесь доставку или заберите карту в выбранном офисе банка.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-black rounded-full flex items-center justify-center shrink-0">
                <CreditCard className="w-3 h-3 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-[14px] md:text-[15px] text-[#1a2233] font-medium">
                Понадобится паспорт
              </span>
            </div>
          </div>
        </div>

        {/* Карточка 2: QR-код */}
        <div className="bg-gradient-to-r from-[#fdf1f4] to-[#f2efff] rounded-[24px] p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
          <div className="w-[100px] h-[100px] bg-white rounded-[20px] p-2.5 flex items-center justify-center shrink-0 shadow-sm">
            <QrCode className="w-full h-full text-[#1a2233]" strokeWidth={1} />
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-[18px] md:text-[20px] font-bold text-[#1a2233] leading-snug mb-2">
              Отсканируйте QR-код<br className="hidden md:block" /> и пользуйтесь цифровой картой сразу
            </h3>
            <p className="text-[13px] md:text-[14px] text-[#7a8194]">
              Делайте онлайн-покупки и копите кэшбэк
            </p>
          </div>
        </div>

        {/* Карточка 3: Рефералка */}
        <div className="bg-gradient-to-b from-[#e8e2ff] to-[#f4f1ff] rounded-[24px] p-8 pt-14 relative text-center md:text-left shadow-[0_4px_20px_rgba(0,0,0,0.02)] mt-12">

          {/* Иллюстрация: Карта + Монетка */}
          <div className="absolute -top-10 left-1/2 md:left-1/2 -translate-x-1/2 w-[80px] h-[80px]">
            {/* Красная карта */}
            <div className="absolute top-4 left-0 w-11 h-14 bg-[#EF3124] rounded-[6px] shadow-md transform -rotate-12 border border-white/20 p-2 flex flex-col justify-between z-10">
              <span className="text-white font-bold text-[11px] leading-none">A</span>
              <div className="w-full h-[3px] bg-white/40 rounded-full"></div>
            </div>
            {/* Золотая монетка */}
            <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-br from-[#ffe58f] to-[#d6a419] rounded-full border-[2.5px] border-[#fff4cc] shadow-lg flex items-center justify-center z-20">
              <span className="text-[#a67c00] font-extrabold text-[20px]">₽</span>
            </div>
          </div>

          <h3 className="text-[18px] md:text-[20px] font-bold text-[#1a2233] mb-2 leading-snug">
            Рекомендуйте Альфа-Карту и получайте деньги
          </h3>
          <p className="text-[14.5px] text-[#1a2233] mb-4 font-medium">
            Вам — 1500 ₽, другу — 500 ₽
          </p>
          <p className="text-[13px] text-[#6b7280] mb-6">
            Деньги придут, когда друг сделает первую покупку по карте
          </p>

          <button className="w-full h-[52px] rounded-[14px] bg-[#d5cded] hover:bg-[#c8bfdf] text-[#1a2233] font-medium text-[15px] transition-colors">
            Рекомендовать
          </button>
        </div>

      </div>
    </div>
  );
}