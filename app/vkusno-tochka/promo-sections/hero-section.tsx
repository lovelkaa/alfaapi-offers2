"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useInView } from "@/hooks/use-in-view"
import { AlfaLogo } from "@/components/alfa-logo"
import { AlfaCard } from "@/components/alfa-card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, TrendingUp, Zap, X, Mail, Play } from "lucide-react"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 })
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return;

      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => {
        setMousePosition({
          x: (e.clientX / window.innerWidth - 0.5) * 20,
          y: (e.clientY / window.innerHeight - 0.5) * 20
        });
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [])

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [isModalOpen])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 -left-32 w-96 h-96 bg-[#EF3124]/5 rounded-full blur-[100px] will-change-transform"
          style={{ transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)` }}
        />
        <div
          className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-[#FF7A00]/5 rounded-full blur-[100px] will-change-transform"
          style={{ transform: `translate(${-mousePosition.x * 0.3}px, ${-mousePosition.y * 0.3}px)` }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#FF7A00]/5 rounded-full animate-pulse will-change-opacity" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#EF3124]/5 rounded-full animate-pulse will-change-opacity" style={{ animationDelay: '500ms' }} />
      </div>

      {/* Header - Оптимизированные адаптивные логотипы */}
      <header className="absolute top-0 left-0 w-full z-20 pt-5 md:pt-10">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">

            {/* Alfa Bank Logo */}
            <div className="flex items-center gap-2 md:gap-3">
              <div className="scale-[0.8] md:scale-100 origin-left flex items-center shrink-0">
                <AlfaLogo size={36} />
              </div>
              <span className="hidden sm:block text-lg md:text-xl font-bold text-[#1a1a1a] tracking-tight">Альфа-Банк</span>
            </div>

            <span className="text-[#6b6b6b] text-sm md:text-lg font-light mx-0.5 md:mx-1.5 opacity-60">✕</span>

            {/* Vkusno i tochka Logo - Переключение мобильная/ПК версия */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Мобильная версия: только ЗНАК (sign-logo) */}
              <div className="md:hidden flex items-center shrink-0">
                 <Image
                    src="/image_vkusno_tochka/vkusno-i-tochka-sign-logo.svg"
                    alt="Вкусно — и точка"
                    width={35}
                    height={35}
                    className="w-12 h-12 object-contain"
                  />
              </div>
              {/* ПК версия: полный логотип */}
              <div className="hidden md:flex items-center shrink-0">
                 <Image
                    src="/image_vkusno_tochka/vkusno-i-tochka-logo.svg"
                    alt="Вкусно — и точка"
                    width={180}
                    height={40}
                    className="w-auto h-8 lg:h-9 object-contain"
                  />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-8 max-w-7xl py-20 pt-28 md:pt-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className={cn(
            "space-y-8 text-center lg:text-left",
            isInView ? "animate-slide-up" : "opacity-0"
          )}>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF7A00]/10 text-[#1a1a1a] text-sm font-semibold border border-[#FF7A00]/20 shadow-lg shadow-[#FF7A00]/5">
              <Sparkles className="w-4 h-4 text-[#FF7A00] animate-pulse" />
              <span>Для Вкусно — и точка</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#1a1a1a] leading-[1.05] tracking-tight">
              Превратите кэшбэк в{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EF3124] to-[#FF7A00]">драйвер продаж</span>
            </h1>

            <p className="text-lg md:text-xl text-[#6b6b6b] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Заключите партнёрское соглашение — и ваши гости начнут получать повышенный кэшбэк за заказы и покупки в ваших ресторанах
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://developers.alfabank.ru/products/alfa-api/documentation/articles/loyalty/articles/bonus/v1/bonus"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="w-full relative bg-[#EF3124] hover:bg-[#c42a1f] text-white px-8 py-7 text-lg rounded-2xl shadow-xl shadow-[#EF3124]/30 transition-all duration-300 hover:shadow-2xl hover:shadow-[#EF3124]/40 hover:-translate-y-1 group overflow-hidden"
                >
                  <span className="relative z-10 flex items-center">
                    Узнать больше
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#EF3124] via-[#ff6b5b] to-[#EF3124] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Button>
              </a>

              <Button
                onClick={() => setIsModalOpen(true)}
                size="lg"
                variant="outline"
                className="border-2 border-[#e8e8e8] hover:border-[#EF3124] hover:text-[#EF3124] px-8 py-7 text-lg rounded-2xl transition-all duration-300 hover:bg-[#EF3124]/5"
              >
                Связаться с нами
              </Button>
            </div>
          </div>

          {/* Right content - Alfa Card & Button */}
          <div className={cn(
            "relative min-h-[400px] md:min-h-[550px] lg:min-h-[600px] flex flex-col items-center justify-center gap-10 pt-10 lg:pt-0",
            isInView ? "animate-fade-in" : "opacity-0"
          )} style={{ animationDelay: '300ms' }}>

            {/* Glowing background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-64 h-64 md:w-80 md:h-80 bg-[#FF7A00]/20 rounded-full blur-[80px] animate-pulse will-change-opacity" />
            </div>

            {/* Main card with 3D effect */}
            <div
              className="relative z-10 transform transition-transform duration-500 will-change-transform"
              style={{
                transform: `perspective(1000px) rotateY(${mousePosition.x * 0.3}deg) rotateX(${-mousePosition.y * 0.3}deg)`,
              }}
            >
              <AlfaCard className="shadow-[0_50px_100px_-20px_rgba(255,122,0,0.35)]" />

              <div
                className="absolute top-6 md:top-8 right-0 translate-x-16 md:translate-x-16 px-3 py-2 md:px-4 md:py-2 bg-white rounded-xl shadow-xl animate-float border border-[#f0f0f0] z-20 pointer-events-none will-change-transform"
                style={{ animationDelay: '0.5s' }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-[#FF7A00]/10 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-3 h-3 md:w-4 md:h-4 text-[#FF7A00]" />
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs text-[#6b6b6b] leading-tight">Кэшбэк</div>
                    <div className="text-xs md:text-sm font-bold text-[#1a1a1a] leading-tight">до 25%</div>
                  </div>
                </div>
              </div>

              <div
                className="absolute bottom-12 md:bottom-16 left-0 -translate-x-16 md:-translate-x-16 px-3 py-2 md:px-4 md:py-2 bg-white rounded-xl shadow-xl animate-float border border-[#f0f0f0] z-20 pointer-events-none will-change-transform"
                style={{ animationDelay: '1s' }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-[#00573D]/10 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-[#00573D]" />
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs text-[#6b6b6b] leading-tight">Оформление</div>
                    <div className="text-xs md:text-sm font-bold text-[#1a1a1a] leading-tight">2 минуты</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-20">
              <Link
                href="/vkusno-tochka/demo"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="group relative inline-flex items-center gap-3 px-8 md:px-10 py-4 md:py-5 bg-[#EF3124] text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-[0_10px_30px_rgba(239,49,36,0.25)] hover:shadow-[0_15px_40px_rgba(239,49,36,0.35)] hover:-translate-y-1 overflow-hidden"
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
                <div className="absolute inset-0 bg-gradient-to-r from-[#EF3124] via-[#ff4d3d] to-[#EF3124] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-[#1a1a1a]/60 backdrop-blur-sm animate-fade-in" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-md bg-white/90 backdrop-blur-2xl border border-white/60 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] p-8 animate-scale-in overflow-hidden">
            <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#EF3124]/10 rounded-full blur-[40px] pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-[#00573D]/15 rounded-full blur-[40px] pointer-events-none" />
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-white border border-[#f0f0f0] text-[#6b6b6b] hover:text-[#EF3124] hover:shadow-md transition-all z-20 group">
              <X className="w-5 h-5 transition-transform group-hover:scale-110 group-hover:rotate-90" />
            </button>
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-2 pr-8">Связаться с нами</h3>
              <p className="text-[#6b6b6b] text-sm md:text-base mb-8 leading-relaxed">
                Выберите удобный способ связи. Мы ответим на все ваши вопросы и поможем с интеграцией.
              </p>
              <div className="space-y-4">
                <a href="#" className="group flex items-center gap-4 p-4 md:p-5 rounded-2xl bg-white border border-[#f0f0f0] hover:border-[#EF3124]/50 hover:shadow-[0_10px_30px_rgba(239,49,36,0.12)] transition-all duration-300">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-[#EF3124]/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6 md:w-7 md:h-7 text-[#EF3124]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#1a1a1a] text-lg leading-none mb-1.5">Электронная почта</div>
                    <div className="text-sm text-[#6b6b6b]">alfa_api@alfabank.ru</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-in {
          animation: scale-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  )
}