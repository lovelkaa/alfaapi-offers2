"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useInView } from "@/hooks/use-in-view"
import { AlfaLogo } from "@/components/alfa-logo"
import { AlfaCard } from "@/components/alfa-card"
import { cn } from "@/lib/utils"
import { Eye, ArrowRight, Sparkles, Play, Star } from "lucide-react"

export function CTASection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 })
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return;

      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => {
        setMousePosition({
          x: (e.clientX / window.innerWidth - 0.5) * 10,
          y: (e.clientY / window.innerHeight - 0.5) * 10
        });
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [])

  return (
    <section ref={ref} className="py-20 md:py-32 bg-[#f8f8f8] overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">

        {/* ==============================================================
            ВСТАВИТЬ ЭТОТ НОВЫЙ БЛОК СЮДА
        ============================================================== */}
        <div className={cn(
          "text-center mb-16 md:mb-24",
          isInView ? "animate-slide-up" : "opacity-0"
        )}>
          <h2 className="text-[2.5rem] md:text-6xl lg:text-[4.5rem] font-bold text-[#1a1a1a] leading-[1.1] tracking-tight mb-6">
            Для вас интеграция Анкеты <br className="hidden md:block"/>
            <span className="text-[#EF3124]">бесплатна</span>
          </h2>
          <p className="text-lg md:text-2xl text-[#6b6b6b] font-medium max-w-3xl mx-auto leading-relaxed">
            просто перейдите на{" "}
            <a
              href="https://developers.alfabank.ru/products/alfa-api/documentation/articles/debit-cards/articles/intro/intro"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#EF3124] hover:text-[#c42a1f] transition-colors underline underline-offset-4"
            >
              наш портал разработчика
            </a>{" "}
            и интегрируйте ее в свою систему в пару кликов
          </p>
        </div>
        {/* ============================================================== */}

        {/* Контейнер для Glass-эффекта */}
        <div className={cn(
          "relative group transition-all duration-700",
          isInView ? "animate-scale-in" : "opacity-0"
        )} style={{ animationDelay: '100ms' }}>

          {/* Цветовые пятна ПОД карточкой, чтобы стекло красиво их размывало */}
          {/* Заменили зеленый цвет Х5 на оранжевый Вкусно и точка */}
          <div className="absolute top-[-10%] right-[-5%] w-72 h-72 bg-[#FF7A00]/30 rounded-full blur-[70px] pointer-events-none animate-pulse-glow transition-opacity duration-700 opacity-60 group-hover:opacity-100" />
          <div className="absolute bottom-[-10%] left-[-5%] w-72 h-72 bg-[#EF3124]/20 rounded-full blur-[70px] pointer-events-none animate-pulse-glow transition-opacity duration-700 opacity-60 group-hover:opacity-100" style={{ animationDelay: '1s' }} />

          {/* Сама стеклянная карточка */}
          <div className="relative z-10 p-8 md:p-12 lg:p-16 rounded-[2.5rem] bg-white/40 border border-white/60 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.1)] overflow-hidden">

            {/* Блик на верхней грани "стекла" */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />

            <div className="flex flex-col lg:flex-row items-center gap-12 relative z-10">

              {/* Левый контент */}
              <div className="flex-1 text-center lg:text-left">
                {/* Иконка */}
                <div className={cn(
                  "inline-flex items-center justify-center w-20 h-20 bg-white rounded-3xl mb-8 shadow-sm border border-[#f0f0f0]",
                  isInView ? "animate-bounce-subtle" : ""
                )}>
                  <Eye className="w-10 h-10 text-[#1a1a1a]" />
                </div>

                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-[#1a1a1a]">
                  Готовы увидеть интеграцию в действии?
                </h3>
                <p className="text-[#6b6b6b] mb-10 max-w-xl text-lg leading-relaxed">
                  Нажмите на кнопку ниже, чтобы увидеть, как форма оформления карты будет выглядеть в вашем приложении
                </p>

                {/* CTA Button (Сочная красная кнопка) */}
                <Link
                  href="/vkusno-tochka/demo" // Изменили ссылку на новое демо Вкусно и точка
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="group relative inline-flex items-center gap-3 px-8 md:px-10 py-5 md:py-6 bg-[#EF3124] text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-[0_10px_30px_rgba(239,49,36,0.25)] hover:shadow-[0_15px_40px_rgba(239,49,36,0.35)] hover:-translate-y-1 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    <Play className={cn(
                      "w-5 h-5 transition-all duration-300",
                      isHovered ? "scale-110" : ""
                    )} />
                    <span>Увидеть результат</span>
                    <ArrowRight className={cn(
                      "w-5 h-5 transition-transform duration-300",
                      isHovered ? "translate-x-1" : ""
                    )} />
                  </span>
                  {/* Красивый градиент при наведении на кнопку */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#EF3124] via-[#ff4d3d] to-[#EF3124] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>

                {/* Trust badges */}
                <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-[#1a1a1a] font-medium">
                  {[
                    { icon: Sparkles, text: "Быстрая интеграция" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 px-5 py-2.5 bg-white/60 rounded-full border border-white/80 shadow-sm backdrop-blur-md transition-transform hover:-translate-y-0.5 cursor-default">
                      <item.icon className="w-4 h-4 text-[#EF3124]" />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Правая часть - 3D Карточка */}
              <div className="relative hidden lg:block">
                <div
                  className="transform transition-transform duration-500"
                  style={{
                    transform: `perspective(1000px) rotateY(${mousePosition.x * 0.5}deg) rotateX(${-mousePosition.y * 0.5}deg)`,
                  }}
                >
                  <AlfaCard className="scale-90 shadow-[0_40px_80px_-20px_rgba(239,49,36,0.2)]" />
                </div>

                {/* Плавающий бейдж с рейтингом */}
                <div className="absolute -right-4 top-8 px-4 py-2 bg-white/90 backdrop-blur-md rounded-xl shadow-xl border border-white/50 animate-float">
                  <div className="flex items-center gap-2">
                    {/* Поменяли цвет звездочки на оранжевый */}
                    <Star className="w-4 h-4 text-[#FF7A00] fill-[#FF7A00]" />
                    <span className="text-sm font-bold text-[#1a1a1a]">4.9</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Футер */}
        <div className={cn(
          "mt-16 text-center pt-12 relative",
          isInView ? "animate-slide-up" : "opacity-0"
        )} style={{ animationDelay: '300ms' }}>

          {/* Деликатный разделитель */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-[#e8e8e8] to-transparent" />

          {/* Блок с логотипами по центру */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-6">
            <div className="flex items-center gap-3 group">
              <AlfaLogo size={36} className="transition-transform group-hover:scale-110 duration-300" />
              <span className="text-xl font-bold text-[#1a1a1a]">Альфа-Банк</span>
            </div>

            {/* Крестик */}
            <span className="text-[#a1a1a1] text-lg font-light mx-2 md:mx-3">✕</span>

            <div className="flex items-center gap-3 group">
              {/* Логотип Вкусно — и точка */}
              <Image src="/image_vkusno_tochka/vkusno-i-tochka-logo.svg" alt="Вкусно — и точка" width={385} height={385} className="object-contain transition-transform group-hover:scale-110 duration-300" />
            </div>
          </div>

          {/* Текст программы и Alfa API */}
          <p className="text-[#6b6b6b] mb-4 flex items-center justify-center gap-3 flex-wrap text-sm md:text-base">
            <span>Партнёрская программа для бизнеса</span>
            {/* Яркая точка-разделитель в оранжевом цвете */}
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] shadow-[0_0_8px_rgba(255,122,0,0.6)]"></span>
            <span className="font-bold text-[#1a1a1a]">Alfa API</span>
          </p>
        </div>
      </div>
    </section>
  )
}