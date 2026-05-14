"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useInView } from "@/hooks/use-in-view"
import { AlfaLogo } from "@/components/alfa-logo"
import { AlfaCard } from "@/components/alfa-card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, TrendingUp, Users, Zap, X, Mail, MessageCircle, Play } from "lucide-react"
import { cn } from "@/lib/utils"

// Golden Apple Logo
function GoldenAppleLogo({ className = "", size = 200 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="23 26 60 54" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M79.6222 30.9628V27.265l-14.6435-4.9701-10.3037 5.3037a18.355 18.355 0 0 0-6.3599 5.6542c-1.8616-.6616-4.1305-.3958-6.4221.7576l-10.2585 5.1567v3.5225l13.0706 4.5856v.441c-.9846.1907-1.9372.52-2.8291.9782L31.6175 53.851v3.5396l2.8292.9951-2.8292 1.2383v3.8335l12.2954 4.3142a10.6055 10.6055 0 0 1-2.0143 1.3457l-10.298 5.1736v3.8788l14.3097 4.987.1811.0621.1358-.0678 10.315-5.1849a18.4236 18.4236 0 0 0 6.3599-5.6542c1.8616.6615 4.1248.3958 6.4221-.7577l10.2584-5.1566v-3.8335l-.2263-.0849-12.7028-4.5742v-.0622a10.7537 10.7537 0 0 0 2.7046-.9556l10.2359-5.1509v-3.9071l-.1132-.0679-2.3652-.8537 2.484-1.2496v-3.6752h-.0736l-12.3463-4.382a10.6252 10.6252 0 0 1 2.1502-1.4475l10.2923-5.1906Zm-37.3445 3.7996c2.2011-1.1308 4.3456-1.323 6.0374-.6106l.3112.13 10.7111 3.7035a10.3736 10.3736 0 0 0-3.1234 1.0291l-9.8227 4.9361L33.1 39.3819l9.1777-4.6195ZM61.9741 63.254v-.3845a12.4304 12.4304 0 0 1 .8714-4.3764 6.5655 6.5655 0 0 1 .6959 3.1664v.3845a12.3685 12.3685 0 0 1-.877 4.3763 6.6966 6.6966 0 0 1-.6959-3.1663m1.5956-15.877a12.4327 12.4327 0 0 1-.877 4.3707 6.6727 6.6727 0 0 1-.696-3.1607v-.3902a12.4308 12.4308 0 0 1 .894-4.3763 6.6574 6.6574 0 0 1 .696 3.1607l-.017.3958Zm-4.7416 5.0096-13.2856-4.6082v-.1866l.4187.1527.1188.0452 10.5527-5.2471a5.594 5.594 0 0 1 3.8589-.6276 18.2752 18.2752 0 0 0-1.8785 7.6671v.5145a11.9614 11.9614 0 0 0 .215 2.3069M32.4663 42.1242v-2.0694l13.4893 4.6364v2.1712l-13.4893-4.7382Zm9.7831 7.3505a9.5783 9.5783 0 0 1 2.8292-.9499l12.8555 4.4781a11.3204 11.3204 0 0 0-1.754.7124l-9.9359 4.9927-13.229-4.6025 9.2342-4.6308Zm-9.8001 7.3504V54.767l13.4893 4.6986v2.0808l-13.4893-4.7213Zm3.0894 1.962 10.6036 3.6753.1811-.0735 10.281-5.168a6.025 6.025 0 0 1 3.2762-.7294 11.9956 11.9956 0 0 1-3.6553 2.9629l-10.0151 5.0378-13.1838-4.5742 2.5123-1.1309Zm-3.1007 4.105V60.506l13.4723 4.7439v2.3521L32.438 62.8921ZM45.9103 82.269l-13.4836-4.6929v-2.4427l13.4893 4.693-.0057 2.4426Zm-12.8442-7.7858 9.1946-4.6251a11.7537 11.7537 0 0 0 2.5462-1.7698l1.1317.3958.1811.0622.1018-.0509 10.349-5.2019a15.4624 15.4624 0 0 0 2.2237-1.3852 14.3587 14.3587 0 0 0-.1924 2.3238v.5089c0 2.3691.6111 4.3538 1.7767 5.756a12.3835 12.3835 0 0 1-4.1589 3.5904l-9.9189 4.987-13.2346-4.5912Zm33.859-13.5022v-.5202a12.6646 12.6646 0 0 0-.1018-1.6284l11.5088 4.1445-9.4209 4.7382a5.6619 5.6619 0 0 1-3.7345.6559 18.1719 18.1719 0 0 0 1.7484-7.39Zm11.5428-12.7276-9.5341 4.7891a5.9795 5.9795 0 0 1-3.2761.7294 12.145 12.145 0 0 1 3.6495-2.9628l6.7899-3.3926 2.3708.8369Zm.0396-5.7956-9.5284 4.7948a14.41 14.41 0 0 0-2.2237 1.3853 15.0108 15.0108 0 0 0 .1867-2.3239v-.5202c0-2.4596-.6507-4.4895-1.9012-5.903a15.3723 15.3723 0 0 1 1.4428-1.6623l12.0238 4.2293Zm-15.8431-4.2124-13.5119-4.676a17.3554 17.3554 0 0 1 5.9242-5.2358l9.9981-5.1397 13.5063 4.5799-9.5624 4.8061a18.4417 18.4417 0 0 0-6.3543 5.6542"
        fill="currentColor"
      />
    </svg>
  );
}

function AnimatedNumber({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
  const [displayValue, setDisplayValue] = useState(0)
  const [ref, isInView] = useInView<HTMLSpanElement>({ threshold: 0.5 })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const startTime = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(Math.floor(easeOut * value))
      if (progress < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [isInView, value])

  return <span ref={ref}>{prefix}{displayValue}{suffix}</span>
}

export function HeroSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 })
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false) // Состояние для кнопки "Увидеть результат"

  // Отслеживаем движение мыши
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Блокируем скролл при открытом окне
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
          className="absolute top-1/4 -left-32 w-96 h-96 bg-[#EF3124]/5 rounded-full blur-[100px]"
          style={{ transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)` }}
        />
        <div
          className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-[#ff6b5b]/5 rounded-full blur-[100px]"
          style={{ transform: `translate(${-mousePosition.x * 0.3}px, ${-mousePosition.y * 0.3}px)` }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#EF3124]/5 rounded-full animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#EF3124]/5 rounded-full animate-pulse" style={{ animationDelay: '500ms' }} />

        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-[#EF3124]/20 rounded-full animate-float"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + i}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Header */}
      <header className="absolute top-0 left-0 w-full z-20 pt-6 md:pt-10">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl flex items-center justify-between gap-4">

          {/* Блок с логотипами */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <AlfaLogo size={36} />
              <span className="hidden sm:block text-xl font-bold text-[#1a1a1a]">Альфа-Банк</span>
            </div>

            {/* Крестик */}
            <span className="text-[#6b6b6b] text-lg font-light mx-1 md:mx-1.5">✕</span>

            <div className="flex items-center gap-3">
              <GoldenAppleLogo size={50} className="text-[#1a1a1a]" />
              <span className="hidden sm:block text-xl font-bold text-[#1a1a1a]">Золотое Яблоко</span>
            </div>
          </div>

        </div>
      </header>

      <div className="container mx-auto px-4 md:px-8 max-w-7xl py-20 pt-28 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left content */}
          <div className={cn(
            "space-y-8 text-center lg:text-left",
            isInView ? "animate-slide-up" : "opacity-0"
          )}>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#DCFF00]/30 to-[#DCFF00]/10 text-[#1a1a1a] text-sm font-semibold border border-[#DCFF00]/60 shadow-lg shadow-[#DCFF00]/20">
              <Sparkles className="w-4 h-4 text-[#a3bd00] animate-pulse" />
              <span>Для Золотого яблока</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#1a1a1a] leading-[1.05] tracking-tight">
              Превратите кэшбэк в{' '}
              <span className="text-gradient">драйвер продаж</span>
            </h1>

            <p className="text-lg md:text-xl text-[#6b6b6b] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Заключите партнёрское соглашение — и ваши покупатели начнут получать повышенный кэшбэк за покупки в вашем магазине
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {/* ССЫЛКА НА ДОКУМЕНТАЦИЮ */}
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

              {/* КНОПКА ОТКРЫТИЯ МОДАЛЬНОГО ОКНА КОНТАКТОВ */}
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
            "relative min-h-[450px] md:min-h-[550px] lg:min-h-[600px] flex flex-col items-center justify-center gap-10 pt-10 lg:pt-0",
            isInView ? "animate-fade-in" : "opacity-0"
          )} style={{ animationDelay: '300ms' }}>

            {/* Glowing background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-64 h-64 md:w-80 md:h-80 bg-[#DCFF00]/50 rounded-full blur-[80px] animate-pulse" />
            </div>

            {/* Main card with 3D effect */}
            <div
              className="relative z-10 transform transition-transform duration-500"
              style={{
                transform: `perspective(1000px) rotateY(${mousePosition.x * 0.3}deg) rotateX(${-mousePosition.y * 0.3}deg)`,
              }}
            >
              <AlfaCard className="shadow-[0_50px_100px_-20px_rgba(220,255,0,0.6)]" />

              {/* Floating badges */}
              <div
                className="absolute top-6 md:top-8 right-0 translate-x-20 sm:translate-x-12 md:translate-x-16 px-3 py-2 md:px-4 md:py-2 bg-white rounded-xl shadow-xl animate-float border border-[#f0f0f0] z-20 pointer-events-none"
                style={{ animationDelay: '0.5s' }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-3 h-3 md:w-4 md:h-4 text-green-600" />
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs text-[#6b6b6b] leading-tight">Кэшбэк</div>
                    <div className="text-xs md:text-sm font-bold text-[#1a1a1a] leading-tight">до 25%</div>
                  </div>
                </div>
              </div>

              <div
                className="absolute bottom-12 md:bottom-16 left-0 -translate-x-20 sm:-translate-x-12 md:-translate-x-16 px-3 py-2 md:px-4 md:py-2 bg-white rounded-xl shadow-xl animate-float border border-[#f0f0f0] z-20 pointer-events-none"
                style={{ animationDelay: '1s' }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-[#EF3124]/10 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-[#EF3124]" />
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs text-[#6b6b6b] leading-tight">Оформление</div>
                    <div className="text-xs md:text-sm font-bold text-[#1a1a1a] leading-tight">2 минуты</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Кнопка "Увидеть результат" (перенесенная из cta-section) */}
            <div className="relative z-20">
              <Link
                href="/demo"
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

      {/* ==============================================================
          МОДАЛЬНОЕ ОКНО КОНТАКТОВ
      ============================================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">

          {/* Темный размытый фон (Overlay) */}
          <div
            className="absolute inset-0 bg-[#1a1a1a]/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Само окно */}
          <div className="relative w-full max-w-md bg-white/90 backdrop-blur-2xl border border-white/60 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] p-8 animate-scale-in overflow-hidden">

            {/* Декоративные свечения внутри окна */}
            <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#EF3124]/10 rounded-full blur-[40px] pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-[#DCFF00]/20 rounded-full blur-[40px] pointer-events-none" />

            {/* Кнопка закрытия крестиком */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-white border border-[#f0f0f0] text-[#6b6b6b] hover:text-[#EF3124] hover:shadow-md transition-all z-20 group"
            >
              <X className="w-5 h-5 transition-transform group-hover:scale-110 group-hover:rotate-90" />
            </button>

            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-2 pr-8">Связаться с нами</h3>
              <p className="text-[#6b6b6b] text-sm md:text-base mb-8 leading-relaxed">
                Выберите удобный способ связи. Мы ответим на все ваши вопросы и поможем с интеграцией.
              </p>

              <div className="space-y-4">

                {/* Карточка Email */}
                <a
                  href="#"
                  className="group flex items-center gap-4 p-4 md:p-5 rounded-2xl bg-white border border-[#f0f0f0] hover:border-[#EF3124]/50 hover:shadow-[0_10px_30px_rgba(239,49,36,0.12)] transition-all duration-300"
                >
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

    </section>
  )
}