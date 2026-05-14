"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { AlfaLogo, GoldenAppleLogo } from "@/components/logos";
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
        "relative group bg-white rounded-none p-8 md:p-10 border border-neutral-200 transition-all duration-500 flex flex-col h-full overflow-hidden cursor-default",
        "hover:border-black hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-2",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Анимированная цветная линия сверху при наведении */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#EF3124] to-[#DCFF00] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out z-20" />

      {/* Огромная фоновая цифра шага для заполнения пространства */}
      <span className="absolute -top-8 -right-4 text-[140px] font-extrabold text-neutral-50 group-hover:text-neutral-100 transition-colors duration-500 pointer-events-none select-none z-0">
        {stepNumber}
      </span>

      <div className="relative z-10 space-y-6 flex-1 flex flex-col">
        {/* Контейнер иконки с анимацией увеличения и легкого поворота */}
        <div className="w-16 h-16 bg-white shadow-sm border border-neutral-100 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 ease-out">
          {icon}
        </div>

        {/* Текстовый контент */}
        <div className="space-y-4 flex-1">
          <h3 className="text-xl md:text-2xl font-extrabold text-black uppercase tracking-tight leading-snug">
            {title}
          </h3>
          <p className="text-neutral-500 leading-relaxed font-normal text-[15px]">
            {description}
          </p>
        </div>
      </div>

      {/* Кнопка с фиксацией внизу */}
      {buttonText && (
        <div className="mt-8 relative z-10">
          <Button
            onClick={onButtonClick}
            className={cn(
              "w-full h-14 rounded-none text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300",
              buttonVariant === "primary"
                ? "bg-[#EF3124] hover:bg-black text-white shadow-lg shadow-red-500/10"
                : "bg-[#DCFF00] hover:bg-black hover:text-white text-black shadow-lg shadow-[#DCFF00]/20"
            )}
          >
            {buttonText}
          </Button>
        </div>
      )}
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

  const goToGoldenApple = () => {
    window.open("https://goldapple.ru", "_blank");
  };

  return (
    <section
      ref={sectionRef}
      id="how-to-get"
      className="relative py-24 md:py-32 bg-[#fcfcfc] overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">

        {/* Заголовок секции */}
        <div className={`mb-16 md:mb-24 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-black uppercase tracking-tight mb-6 leading-[1.1]">
            Как получить кэшбэк
          </h2>
          <p className="text-neutral-500 text-lg md:text-xl max-w-2xl font-normal leading-relaxed">
            Выберите подходящий вариант и начните экономить на покупках в Золотом Яблоке уже сегодня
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
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-black flex items-center justify-center rounded-sm">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            }
            title="Есть карта Альфа-Банка"
            description="Просто оплатите покупки в Золотом Яблоке картой Альфа-Банка и получите кэшбэк до 20% автоматически."
            buttonText="За покупками"
            buttonVariant="secondary"
            onButtonClick={goToGoldenApple}
          />

          <StepCard
            stepNumber="02"
            isVisible={isVisible}
            delay={250}
            icon={
              <div className="relative">
                <AlfaLogo size={28} className="fill-neutral-300" />
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-[#EF3124] flex items-center justify-center rounded-sm">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </div>
            }
            title="Нет карты Альфа-Банка"
            description="Оформите бесплатную карту прямо сейчас и получите выгоду за покупки в Золотом Яблоке сразу."
            buttonText="За картой"
            buttonVariant="primary"
            onButtonClick={scrollToForm}
          />

          <StepCard
            stepNumber="03"
            isVisible={isVisible}
            delay={400}
            icon={
              <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            title="Когда придёт кэшбэк"
            description="Кэшбэк начисляется в течение 5 рабочих дней после совершения покупки. Бонусы доступны для использования сразу после зачисления."
          />
        </div>

        {/* Дополнительный баннер */}
        <div className={`mt-16 p-8 md:p-12 rounded-none bg-white border border-neutral-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-700 delay-500 hover:border-black hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] group cursor-default ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
              <div className="flex gap-0">
                <div className="w-16 h-16 bg-[#EF3124] flex items-center justify-center group-hover:-translate-x-2 transition-transform duration-500 z-10 shadow-md">
                  <AlfaLogo size={28} className="fill-white" />
                </div>
                <div className="w-16 h-16 bg-[#DCFF00] flex items-center justify-center group-hover:translate-x-2 transition-transform duration-500 shadow-md">
                  <GoldenAppleLogo size={28} className="text-black" />
                </div>
              </div>
              <div>
                <p className="text-black font-extrabold uppercase tracking-tight text-xl md:text-2xl mb-1">Партнёрская программа</p>
                <p className="text-neutral-500 text-[15px]">Альфа-Банк и Золотое Яблоко объединились для вашей выгоды</p>
              </div>
            </div>

            <div className="flex flex-col items-start md:items-end">
              <span className="text-3xl md:text-4xl font-extrabold text-[#EF3124] uppercase tracking-tight">до 1 000 ₽</span>
              <span className="text-sm text-neutral-500 uppercase tracking-widest font-bold mt-1">бонусами</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}