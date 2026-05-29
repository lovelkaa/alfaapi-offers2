"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

export function PromoTermsBanner() {
  const scrollToForm = () => {
    const formSection = document.getElementById("application-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-6 md:px-10 2xl:px-0">
      <div className="relative w-full overflow-hidden rounded-[24px] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.04)] md:h-[368px] md:rounded-[2rem] md:bg-transparent md:shadow-none">
        <div className="relative aspect-[1440/368] w-full md:absolute md:inset-0 md:aspect-auto md:h-full">
          <Image
            src="/megafon-alfa/banner-promo-terms.png"
            alt="Условия акции"
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover object-[0%_center] md:object-center"
            priority={false}
          />
        </div>

        <div className="relative z-10 flex w-full flex-col justify-center bg-white p-6 sm:p-8 md:absolute md:inset-y-0 md:right-0 md:w-[55%] md:bg-transparent md:p-0 md:pr-10 lg:pr-12">
          <h2 className="mb-3 text-[32px] font-bold leading-tight tracking-tight text-[#1a1a1a] md:mb-4">
            Условия акции
          </h2>
          <div className="space-y-3 text-[14px] font-normal leading-relaxed text-[#1a1a1a]/80 md:space-y-3 md:text-[15px] lg:text-[16px]">
            <p>
              Предложение действует с 1 июля по 30 августа на смартфоны Samsung, Huawei, Honor и умные часы Apple Watch. Совершайте оплату по картам Альфа-Банка на сайте Мегафон или в салонах связи. Кэшбэк начислится автоматически.
            </p>
            <p>
              Максимальный кэшбэк — 5000 ₽ в месяц. За весь период акции можно получить до 10000 ₽. Начисление происходит до 10 числа следующего месяца.
            </p>
          </div>
          <div className="pt-6 md:pt-5">
            <Button
              onClick={scrollToForm}
              className="h-14 w-full rounded-xl bg-[#EF3124] px-8 text-[15px] font-bold text-white shadow-[0_10px_20px_rgba(239,49,36,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#c42a1f] hover:shadow-[0_15px_30px_rgba(239,49,36,0.3)] sm:w-auto md:rounded-full"
            >
              Заказать карту
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
