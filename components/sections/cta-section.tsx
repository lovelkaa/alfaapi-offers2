"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { useInView } from "@/hooks/use-in-view"
import { AlfaLogo } from "@/components/alfa-logo"
import { AlfaCard } from "@/components/alfa-card"
import { cn } from "@/lib/utils"
import { Eye, ArrowRight, Sparkles, Play, Star } from "lucide-react"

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

export function CTASection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 })
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 10,
        y: (e.clientY / window.innerHeight - 0.5) * 10
      })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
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
          <div className="absolute top-[-10%] right-[-5%] w-72 h-72 bg-[#DCFF00]/40 rounded-full blur-[70px] pointer-events-none animate-pulse-glow transition-opacity duration-700 opacity-60 group-hover:opacity-100" />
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
                  Нажмите на кнопку ниже, чтобы увидеть, как форма оформления карты будет выглядеть на вашем сайте
                </p>

                {/* CTA Button (Сочная красная кнопка) */}
                <Link
                  href="/demo"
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
                    <Star className="w-4 h-4 text-[#DCFF00] fill-[#DCFF00]" />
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
              <GoldenAppleLogo size={44} className="text-[#1a1a1a] transition-transform group-hover:scale-110 duration-300" />
              <span className="text-xl font-bold text-[#1a1a1a]">Золотое Яблоко</span>
            </div>
          </div>

          {/* Текст программы и Alfa API */}
          <p className="text-[#6b6b6b] mb-4 flex items-center justify-center gap-3 flex-wrap text-sm md:text-base">
            <span>Партнёрская программа для бизнеса</span>
            {/* Яркая точка-разделитель цвета Золотого Яблока */}
            <span className="w-1.5 h-1.5 rounded-full bg-[#DCFF00] shadow-[0_0_8px_rgba(220,255,0,0.6)]"></span>
            <span className="font-bold text-[#1a1a1a]">Alfa API</span>
          </p>
        </div>
      </div>
    </section>
  )
}