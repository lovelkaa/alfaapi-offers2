"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { AlfaLogo } from "@/components/alfa-logo";
import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepCardProps {
  stepNumber: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText?: string;
  buttonVariant?: "primary" | "secondary";
  onButtonClick?: () => void;
  delay?: number;
  isVisible: boolean;
}

function StepCard({ stepNumber, icon, title, description, buttonText, buttonVariant = "primary", onButtonClick, delay = 0, isVisible }: StepCardProps) {
  return (
    <div
      className={cn(
        "relative group bg-white rounded-[2rem] p-8 md:p-10 border border-neutral-100 transition-all duration-500 flex flex-col h-full overflow-hidden cursor-default",
        "hover:border-neutral-200 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-2",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Анимированная цветная линия сверху при наведении */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#EF3124] to-[#3bb34a] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out z-20" />

      {/* Огромная фоновая цифра шага для заполнения пространства */}
      <span className="absolute -top-6 -right-4 text-[140px] font-extrabold text-neutral-50 group-hover:text-neutral-100 transition-colors duration-500 pointer-events-none select-none z-0">
        {stepNumber}
      </span>

      <div className="relative z-10 space-y-6 flex-1 flex flex-col">
        {/* Контейнер иконки с анимацией увеличения и легкого поворота */}
        <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-neutral-100 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 ease-out">
          {icon}
        </div>

        {/* Текстовый контент */}
        <div className="space-y-3 flex-1">
          <h3 className="text-xl md:text-2xl font-bold text-[#1a1a1a] tracking-tight leading-snug">
            {title}
          </h3>
          <p className="text-neutral-500 leading-relaxed font-medium text-[15px]">
            {description}
          </p>
        </div>

        {/* Кнопка с фиксацией внизу */}
        {buttonText && (
          <div className="mt-8 relative z-10">
            <Button
              onClick={onButtonClick}
              className={cn(
                "w-full h-14 rounded-full text-base font-bold transition-all duration-300",
                buttonVariant === "primary"
                  ? "bg-[#EF3124] hover:bg-[#c42a1f] text-white shadow-[0_10px_30px_rgba(239,49,36,0.2)] hover:shadow-[0_15px_40px_rgba(239,49,36,0.3)]"
                  : "bg-[#3bb34a] hover:bg-[#2d8d38] text-white shadow-[0_10px_30px_rgba(59,179,74,0.2)] hover:shadow-[0_15px_40px_rgba(59,179,74,0.3)]"
              )}
            >
              {buttonText}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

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

  const goToX5Club = () => {
    window.open("https://x5club.ru", "_blank");
  };

  return (
    <section
      ref={sectionRef}
      id="how-to-get"
      className="relative py-24 md:py-32 bg-[#f4f5f7] overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">

        {/* Заголовок секции */}
        <div className={`mb-16 md:mb-24 text-center md:text-left transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-[#1a1a1a] tracking-tight mb-6 leading-[1.1]">
            Как получить кэшбэк
          </h2>
          <p className="text-neutral-500 text-lg md:text-xl max-w-2xl font-medium leading-relaxed mx-auto md:mx-0">
            Выберите подходящий вариант и начните экономить на покупках с картой Х5 Клуба уже сегодня
          </p>
        </div>

        {/* Сетка карточек */}
        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">

          <StepCard
            stepNumber="01"
            isVisible={isVisible}
            delay={100}
            icon={
              <div className="relative">
                <AlfaLogo size={28} className="fill-[#EF3124]" />
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-[#3bb34a] flex items-center justify-center rounded-full border border-white">
                  <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            }
            title="Есть карта Альфа-Банка"
            description="Просто оплатите покупки картой Альфа-Банка в Пятёрочке или Перекрёстке и получите кэшбэк до 20% автоматически."
            buttonText="За покупками"
            buttonVariant="secondary"
            onButtonClick={goToX5Club}
          />

          <StepCard
            stepNumber="02"
            isVisible={isVisible}
            delay={250}
            icon={
              <div className="relative">
                <AlfaLogo size={28} className="fill-neutral-300" />
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-[#EF3124] flex items-center justify-center rounded-full border border-white">
                  <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </div>
            }
            title="Нет карты Альфа-Банка"
            description="Оформите бесплатную карту прямо сейчас и получите выгоду за покупки в магазинах-партнёрах сразу."
            buttonText="Оформить карту"
            buttonVariant="primary"
            onButtonClick={scrollToForm}
          />

          <StepCard
            stepNumber="03"
            isVisible={isVisible}
            delay={400}
            icon={
              <div className="w-8 h-8 rounded-full bg-[#e8f5e9] flex items-center justify-center">
                <svg className="w-4 h-4 text-[#3bb34a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            }
            title="Когда придёт кэшбэк"
            description="Кэшбэк начисляется в течение 5 рабочих дней после совершения покупки. Бонусы доступны для использования сразу после зачисления на счёт Х5 Клуба."
          />
        </div>

        {/* Дополнительный баннер */}
        <div className={`mt-12 md:mt-16 p-8 md:p-12 rounded-3xl bg-white border border-neutral-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-700 delay-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 group cursor-default ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
              <div className="flex gap-3">
                <div className="w-16 h-16 rounded-2xl bg-[#EF3124] flex items-center justify-center group-hover:-translate-x-2 transition-transform duration-500 z-10 shadow-[0_10px_20px_rgba(239,49,36,0.2)]">
                  <AlfaLogo size={28} className="fill-white" />
                </div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#41ba4f] to-[#30973b] flex items-center justify-center group-hover:translate-x-2 transition-transform duration-500 shadow-[0_10px_20px_rgba(59,179,74,0.2)]">
                  <ShoppingBag className="w-8 h-8 text-white" />
                </div>
              </div>
              <div>
                <p className="text-[#1a1a1a] font-extrabold tracking-tight text-xl md:text-2xl mb-1">Партнёрская программа</p>
                <p className="text-neutral-500 text-[15px] font-medium">Альфа-Банк и Х5 Клуб объединились для вашей выгоды</p>
              </div>
            </div>

            <div className="flex flex-col items-start md:items-end">
              <span className="text-3xl md:text-4xl font-black text-[#EF3124] tracking-tight">до 1 000 ₽</span>
              <span className="text-sm text-neutral-500 uppercase tracking-wider font-bold mt-1">бонусами</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}