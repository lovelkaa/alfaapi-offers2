"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, QrCode, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

export function HowToGetSection() {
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

  const scrollToForm = () => {
    const formSection = document.getElementById("application-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="how-to-get"
      className="relative py-12 md:py-24 bg-[#fafafa] md:bg-[#f4f5f7] overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl relative z-10 space-y-10 md:space-y-16">

        {/* =========================================================
            БЛОК 1: УСЛОВИЯ УЧАСТИЯ
            ========================================================= */}
        <div
          className={cn(
            "relative w-full rounded-3xl md:rounded-[2rem] overflow-hidden bg-white md:bg-transparent shadow-[0_8px_20px_rgba(0,0,0,0.04)] md:shadow-none flex flex-col md:flex-row transition-all duration-700 ease-out md:min-h-[360px]",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          )}
        >
          {/* Изображение: Адаптивный сдвиг вправо на мобилке */}
          <div className="relative md:absolute w-full h-[220px] sm:h-[260px] md:h-full inset-0 z-0 shrink-0">
            <img
              src="https://alfabank.servicecdn.ru/site-upload/b9/3c/6733/D_LongCard1_1140x360_101225.png"
              alt="Условия участия"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-[0%_center] md:object-center"
            />
          </div>

          <div className="hidden md:block w-[45%] relative z-10 shrink-0"></div>

          <div className="relative z-10 w-full md:w-[55%] flex flex-col justify-center p-6 sm:p-8 md:pl-0 md:pr-10 lg:pr-12 md:ml-auto">
            <h2 className="text-[24px] md:text-[32px] lg:text-[40px] font-bold text-[#1a1a1a] tracking-tight leading-tight mb-3 md:mb-5">
              Условия участия
            </h2>
            <div className="space-y-3 md:space-y-4 text-[#1a1a1a]/80 text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed font-medium">
              <p>
                Предложение действует каждый день с 1 апреля по 30 июня: на одну Акцию утра, Акцию дня и Сюрприз дня. Выберите блюдо заранее и получите по QR-коду в течение дня, когда удобно. Код сохранится в приложении — в разделе Награды
              </p>
              <p>
                Максимальный кэшбэк — 450 ₽ в месяц. Всего за акцию можно получить до 1350 ₽. Деньги придут 10 числа следующего месяца
              </p>
            </div>
            <div className="pt-6 md:pt-8">
              <Button
                onClick={scrollToForm}
                className="w-full sm:w-auto px-8 h-14 md:h-14 rounded-xl md:rounded-full text-[15px] font-bold bg-[#EF3124] hover:bg-[#c42a1f] text-white transition-all duration-300 shadow-[0_10px_20px_rgba(239,49,36,0.2)] hover:shadow-[0_15px_30px_rgba(239,49,36,0.3)] hover:-translate-y-1 will-change-transform"
              >
                Заказать карту
              </Button>
            </div>
          </div>
        </div>

        {/* =========================================================
            БЛОК 2: КАК ПОЛУЧИТЬ КЭШБЭК
            ========================================================= */}
        <div className="space-y-6 md:space-y-8 pt-2 md:pt-4">
          <div className={cn(
            "text-left transition-all duration-700 delay-200",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <h2 className="text-[26px] md:text-[40px] font-bold text-[#1a1a1a] tracking-tight leading-tight px-1 md:px-0">
              Как получить кэшбэк
            </h2>
          </div>

          {/* ВЕРСИЯ ДЛЯ ПК: Добавлен сдвиг картинок вправо на 80% (object-[80%_bottom]) */}
          <div className="hidden md:grid grid-cols-3 gap-6">
            {/* Шаг 1 */}
            <div className={cn("relative rounded-3xl overflow-hidden shadow-sm flex flex-col group min-h-[280px] xl:aspect-[364/290]", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12")} style={{ transitionDelay: '300ms' }}>
              <img
                src="https://alfabank.servicecdn.ru/site-upload/d5/99/6733/D_PromoCard1_364x290_101225.png"
                alt="Шаг 1"
                className="absolute inset-0 w-full h-full object-cover object-[80%_bottom]"
              />
              <div className="relative z-10 p-6 lg:p-7 flex-1 flex flex-col text-left">
                <h3 className="text-[22px] lg:text-[24px] font-bold text-[#1a1a1a] leading-tight mb-2">Откройте раздел Бигфест</h3>
                <p className="text-neutral-700 text-[14px] leading-relaxed font-medium">На главном экране приложения «Вкусно — и точка» выберите Акцию утра, Акцию дня или Сюрприз дня</p>
              </div>
            </div>

            {/* Шаг 2 */}
            <div className={cn("relative rounded-3xl overflow-hidden shadow-sm flex flex-col group min-h-[280px] xl:aspect-[364/290]", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12")} style={{ transitionDelay: '400ms' }}>
              <img
                src="https://alfabank.servicecdn.ru/site-upload/c9/26/6733/D_PromoCard3_364x290_101225.png"
                alt="Шаг 2"
                className="absolute inset-0 w-full h-full object-cover object-[80%_bottom]"
              />
              <div className="relative z-10 p-6 lg:p-7 flex-1 flex flex-col text-left">
                <h3 className="text-[22px] lg:text-[24px] font-bold text-[#1a1a1a] leading-tight mb-2">Выберите способ заказа</h3>
                <p className="text-neutral-700 text-[14px] leading-relaxed font-medium">Акция действует в заведении и на доставку. QR-код будет храниться 8 часов в разделе Меню → Награды</p>
              </div>
            </div>

            {/* Шаг 3 */}
            <div className={cn("relative rounded-3xl overflow-hidden shadow-sm flex flex-col group min-h-[280px] xl:aspect-[364/290]", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12")} style={{ transitionDelay: '500ms' }}>
              <img
                src="https://alfabank.servicecdn.ru/site-upload/0b/2e/6733/D_PromoCard2_364x290_101225.png"
                alt="Шаг 3"
                className="absolute inset-0 w-full h-full object-cover object-[80%_bottom]"
              />
              <div className="relative z-10 p-6 lg:p-7 flex-1 flex flex-col text-left">
                <h3 className="text-[22px] lg:text-[24px] font-bold text-[#1a1a1a] leading-tight mb-2">Отсканируйте QR-код</h3>
                <p className="text-neutral-700 text-[14px] leading-relaxed font-medium mb-6">На кассе или в киоске самообслуживания. А для оплаты в приложении код не нужен</p>
              </div>
            </div>
          </div>

          {/* ВЕРСИЯ ДЛЯ ТЕЛЕФОНА (Таймлайн с логотипом) */}
          <div className="md:hidden relative mt-2 ml-6 sm:ml-12 mr-2 sm:mr-6">
            <div className="absolute left-[22px] top-6 bottom-16 w-[2px] bg-gray-200/80 z-0 rounded-full"></div>

            <div className="flex flex-col gap-6 relative z-10">
              <div className={cn("flex gap-4", isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8")} style={{ transitionDelay: '300ms', transitionDuration: '700ms' }}>
                <div className="w-11 h-11 rounded-xl bg-[#00573D] flex items-center justify-center shrink-0 shadow-sm border-[3px] border-[#fafafa] relative z-10 overflow-hidden">
                  <img
                    src="/image_vkusno_tochka/vkusno-i-tochka-sign-logo.svg"
                    alt="Вкусно — и точка"
                    className="w-7 h-7 object-contain"
                  />
                </div>
                <div className="bg-[#f0f2f5] rounded-[20px] p-5 flex-1 shadow-sm">
                  <h3 className="font-bold text-[18px] text-[#1a1a1a] mb-2 leading-snug">Откройте раздел Бигфест</h3>
                  <p className="text-[#1a1a1a]/70 text-[14px] leading-relaxed">На главном экране приложения «Вкусно — и точка» выберите Акцию утра, Акцию дня или Сюрприз дня</p>
                </div>
              </div>

              <div className={cn("flex gap-4", isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8")} style={{ transitionDelay: '400ms', transitionDuration: '700ms' }}>
                <div className="w-11 h-11 rounded-xl bg-[#a855f7] flex items-center justify-center shrink-0 shadow-sm border-[3px] border-[#fafafa] relative z-10">
                  <ShoppingBag className="text-white w-5 h-5" />
                  <div className="absolute -bottom-1 -right-1 w-[18px] h-[18px] bg-[#3bb34a] rounded-full border-2 border-white flex items-center justify-center">
                    <Plus className="w-3 h-3 text-white" strokeWidth={3} />
                  </div>
                </div>
                <div className="bg-[#f0f2f5] rounded-[20px] p-5 flex-1 shadow-sm">
                  <h3 className="font-bold text-[18px] text-[#1a1a1a] mb-2 leading-snug">Выберите способ заказа</h3>
                  <p className="text-[#1a1a1a]/70 text-[14px] leading-relaxed">Акция действует в заведении и на доставку. QR-код будет храниться 8 часов в разделе Меню → Награды</p>
                </div>
              </div>

              <div className={cn("flex gap-4", isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8")} style={{ transitionDelay: '500ms', transitionDuration: '700ms' }}>
                <div className="w-11 h-11 rounded-xl bg-[#bfdbfe] flex items-center justify-center shrink-0 shadow-sm border-[3px] border-[#fafafa] relative z-10">
                  <QrCode className="text-[#3b82f6] w-[22px] h-[22px]" />
                </div>
                <div className="bg-[#f0f2f5] rounded-[20px] p-5 flex-1 shadow-sm">
                  <h3 className="font-bold text-[18px] text-[#1a1a1a] mb-2 leading-snug">Отсканируйте QR-код</h3>
                  <p className="text-[#1a1a1a]/70 text-[14px] leading-relaxed mb-5">На кассе или в киоске самообслуживания. А для оплаты в приложении код не нужен</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================
            БЛОК 3: КЭШБЭК ПО ДЕТСКОЙ КАРТЕ
            ========================================================= */}
        <div
          className={cn(
            "relative w-full rounded-3xl md:rounded-[2rem] overflow-hidden bg-white md:bg-transparent shadow-[0_8px_20px_rgba(0,0,0,0.04)] md:shadow-none flex flex-col md:flex-row transition-all duration-700 ease-out md:min-h-[280px]",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          )}
          style={{ transitionDelay: '600ms' }}
        >
          {/* Изображение: Адаптивный сдвиг вправо на мобилке */}
          <div className="relative md:absolute w-full h-[220px] sm:h-[260px] md:h-full inset-0 z-0 shrink-0 bg-[#b2c8fb] md:bg-transparent">
            <img
              src="https://alfabank.servicecdn.ru/site-upload/0d/45/6733/D_LongCard2_1140x276_101225.png"
              alt="Кэшбэк по детской карте"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-[20%_center] md:object-center"
            />
          </div>

          <div className="hidden md:block w-[45%] relative z-10 shrink-0"></div>

          <div className="relative z-10 w-full md:w-[55%] flex flex-col justify-center p-6 sm:p-8 md:pl-0 md:pr-10 lg:pr-12 md:ml-auto">
            <h2 className="text-[24px] md:text-[32px] lg:text-[40px] font-bold text-[#1a1a1a] tracking-tight leading-tight mb-3 md:mb-5">
              Кэшбэк по детской карте
            </h2>
            <div className="space-y-3 md:space-y-4 text-[#1a1a1a]/80 text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed font-medium">
              <p>
                Ребёнок тоже может получать кэшбэк до 50% за Акцию утра, Акцию дня и Сюрприз дня из раздела Бигфест. Оформите детскую карту — она бесплатная и приносит кэшбэк 5% в любимых категориях и до 100% в барабане суперкэшбэка
              </p>
            </div>
            <div className="pt-6 md:pt-8">
              <Button
                onClick={scrollToForm}
                className="w-full sm:w-auto px-8 h-14 md:h-14 rounded-xl md:rounded-full text-[15px] font-bold bg-[#EF3124] hover:bg-[#c42a1f] text-white transition-all duration-300 shadow-[0_10px_20px_rgba(239,49,36,0.2)] hover:shadow-[0_15px_30px_rgba(239,49,36,0.3)] hover:-translate-y-1 will-change-transform"
              >
                Заказать карту
              </Button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}