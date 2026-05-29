"use client";

import { Clock, CreditCard, QrCode } from "lucide-react";

export function SuccessSection() {
  return (
    <div className="animate-in fade-in min-h-screen w-full bg-[#f4f5f7] pb-20 font-sans duration-700">
      <div className="relative flex h-[280px] w-full justify-center overflow-hidden bg-[#111111]">
        <div className="absolute left-6 top-8 md:left-12">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold leading-none text-white">A</span>
            <div className="mt-1 h-[3px] w-full bg-white" />
          </div>
        </div>

        <div className="absolute top-[50px] flex items-center justify-center">
          <span className="select-none text-[120px] drop-shadow-2xl">❤️</span>

          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div className="relative h-[65px] w-[100px] rotate-[-12deg] overflow-hidden rounded-xl border border-white/40 bg-white/20 shadow-xl backdrop-blur-md">
              <span className="absolute left-2 top-2 text-sm font-bold text-[#EF3124]">A</span>
              <div className="absolute bottom-2 left-0 h-[1.5px] w-full bg-white/50" />
            </div>
          </div>

          <div className="pointer-events-none absolute z-20 h-[50px] w-[200px] rotate-12 rounded-[100%] border border-white/20" />
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-12 max-w-[680px] space-y-4 px-4">
        <div className="flex flex-col items-center rounded-[24px] bg-white p-8 text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] md:p-10">
          <h2 className="mb-6 text-[26px] font-bold tracking-tight text-[#1a2233] md:text-[30px]">
            Пластиковая карта готова
          </h2>
          <div className="flex flex-col gap-4 text-left">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-black">
                <Clock className="h-3 w-3 text-white" strokeWidth={3} />
              </div>
              <span className="text-[14px] font-medium leading-snug text-[#1a2233] md:text-[15px]">
                Дождитесь доставку или заберите карту в выбранном офисе банка.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-black">
                <CreditCard className="h-3 w-3 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-[14px] font-medium text-[#1a2233] md:text-[15px]">Понадобится паспорт</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 rounded-[24px] bg-gradient-to-r from-[#fdf1f4] to-[#f2efff] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] md:flex-row md:p-8">
          <div className="flex h-[100px] w-[100px] shrink-0 items-center justify-center rounded-[20px] bg-white p-2.5 shadow-sm">
            <QrCode className="h-full w-full text-[#1a2233]" strokeWidth={1} />
          </div>
          <div className="text-center md:text-left">
            <h3 className="mb-2 text-[18px] font-bold leading-snug text-[#1a2233] md:text-[20px]">
              Отсканируйте QR-код
              <br className="hidden md:block" /> и пользуйтесь цифровой картой сразу
            </h3>
            <p className="text-[13px] text-[#7a8194] md:text-[14px]">Делайте онлайн-покупки и копите кэшбэк</p>
          </div>
        </div>

        <div className="relative mt-12 rounded-[24px] bg-gradient-to-b from-[#e8e2ff] to-[#f4f1ff] p-8 pt-14 text-center shadow-[0_4px_20px_rgba(0,0,0,0.02)] md:text-left">
          <div className="absolute -top-10 left-1/2 w-[80px] -translate-x-1/2 md:left-1/2">
            <div className="absolute left-0 top-4 z-10 flex h-14 w-11 rotate-[-12deg] flex-col justify-between rounded-[6px] border border-white/20 bg-[#EF3124] p-2 shadow-md">
              <span className="text-[11px] font-bold leading-none text-white">A</span>
              <div className="h-[3px] w-full rounded-full bg-white/40" />
            </div>
            <div className="absolute bottom-0 right-0 z-20 flex h-12 w-12 items-center justify-center rounded-full border-[2.5px] border-[#fff4cc] bg-gradient-to-br from-[#ffe58f] to-[#d6a419] shadow-lg">
              <span className="text-[20px] font-extrabold text-[#a67c00]">₽</span>
            </div>
          </div>

          <h3 className="mb-2 text-[18px] font-bold leading-snug text-[#1a2233] md:text-[20px]">
            Рекомендуйте Альфа-Карту и получайте деньги
          </h3>
          <p className="mb-4 text-[14.5px] font-medium text-[#1a2233]">Вам — 1500 ₽, другу — 500 ₽</p>
          <p className="mb-6 text-[13px] text-[#6b7280]">
            Деньги придут, когда друг сделает первую покупку по карте
          </p>

          <button
            type="button"
            className="h-[52px] w-full rounded-[14px] bg-[#d5cded] text-[15px] font-medium text-[#1a2233] transition-colors hover:bg-[#c8bfdf]"
          >
            Рекомендовать
          </button>
        </div>
      </div>
    </div>
  );
}
