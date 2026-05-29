"use client"

import { useInView } from "@/hooks/use-in-view"
import { AlfaCard } from "@/components/alfa-card"
import { cn } from "@/lib/utils"
import { Baby, Sparkles, CreditCard, Check, Megaphone, Truck, Users, Smartphone } from "lucide-react"
import Image from "next/image"

function AppleWatchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#apple-watch-icon-clip)">
        <path
          d="M9.472 1.19186C9.16865 1.27713 9.00011 1.53295 8.93266 1.95931C8.83153 2.59885 8.76412 3.32366 8.69671 3.96322C8.59558 4.688 8.32591 5.19964 7.85398 5.54074C6.67418 6.43609 6 7.92836 6 9.67642V14.6222C6 16.3703 6.67418 17.8626 7.85398 18.7579C8.32591 19.099 8.59558 19.6106 8.69671 20.3354C8.76412 20.975 8.83153 21.6998 8.93266 22.3393C9.00011 22.7657 9.16865 23.0215 9.472 23.1068C10.3485 23.3626 14.5958 23.3626 15.4722 23.1068C15.7756 23.0215 15.9441 22.7657 16.0116 22.3393C16.1127 21.6998 16.1801 20.975 16.2475 20.3354C16.3486 19.6106 16.6183 19.099 17.0902 18.7579C18.2701 17.8626 18.9442 16.3703 18.9442 14.6222V9.67642C18.9442 7.92836 18.2701 6.43609 17.0902 5.54074C16.6183 5.19964 16.3486 4.688 16.2475 3.96322C16.1801 3.32366 16.1127 2.59885 16.0116 1.95931C15.9441 1.53295 15.7756 1.27713 15.4722 1.19186C14.5958 0.936046 10.3485 0.936046 9.472 1.19186Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.0458 5.16406H9.89841C7.74538 5.16406 6 6.83337 6 8.89257V15.3722C6 17.4314 7.74538 19.1007 9.89841 19.1007H15.0458C17.1988 19.1007 18.9442 17.4314 18.9442 15.3722V8.89257C18.9442 6.83337 17.1988 5.16406 15.0458 5.16406Z"
          stroke="currentColor"
          strokeWidth="2"
        />
      </g>
      <defs>
        <clipPath id="apple-watch-icon-clip">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function ProductsSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 })

  // Продукты анкеты (Дебетовая, Детская, Стикер)
  const products = [
    {
      icon: CreditCard,
      title: "Дебетовая карта",
      desc: "Классическая карта с повышенным кэшбэком до 25%",
      features: ["Моментальный выпуск", "Кэшбэк на все покупки", "Бесплатное обслуживание"],
      isMandatory: true,
      badge: "Обязательная",
      badgeStyle: "bg-white/80 backdrop-blur-md border border-white/80 text-[#1a1a1a] shadow-lg",
      gradient: "from-[#EF3124] to-[#c42a1f]",
      glowTop: "bg-[#EF3124]/40",
      glowBottom: "bg-[#FF7A00]/40", // Оранжевый вместо зеленого
    },
    {
      icon: Baby,
      title: "Детская карта",
      desc: "Для покупателей с детьми от 0 до 12 лет. Вступайте в «Детский клуб» и получайте выгоду",
      features: [
        "Кэшбэк 5% в любимых категориях",
        "Персональные предложения для возраста от 0 до 12 лет",
        "Дополнительные баллы и сюрпризы"
      ],
      isMandatory: false,
      badge: "+ Можно несколько",
      badgeStyle: "bg-white/60 backdrop-blur-md border border-white/50 text-[#6b6b6b] shadow-sm",
      gradient: "from-violet-500 to-purple-600",
      glowTop: "bg-violet-500/40",
      glowBottom: "bg-fuchsia-500/30",
      image: "/cards/kids-card.svg",
      imageScale: 1
    },
    {
      icon: Sparkles,
      title: "Платежный стикер",
      desc: "Удобная оплата без карты — наклей и плати",
      features: ["NFC-оплата", "Компактный размер", "Стильный дизайн"],
      isMandatory: false,
      badge: "+ Можно несколько",
      badgeStyle: "bg-white/60 backdrop-blur-md border border-white/50 text-[#6b6b6b] shadow-sm",
      gradient: "from-amber-500 to-orange-600",
      glowTop: "bg-amber-400/40",
      glowBottom: "bg-[#00573D]/30", // Зеленый Вкусно и точка
      image: "/cards/sticker.svg",
      imageScale: 0.66
    },
  ]

  // Маркетинговые акции переделаны под QSR / FoodTech
  const promoIdeas = [
    {
      campaign: "«Семейная выгода»",
      offer: "Первые 3 месяца бесплатно*",
      target: "на тариф «Семейный +» при оплате с детской карты Альфа-Банка",
      action: "Оформляй детскую карту",
      icon: Baby,
      color: "text-violet-600",
      iconBg: "bg-violet-500 text-white shadow-[0_10px_20px_rgba(139,92,246,0.3)]",
      glowTop: "bg-violet-500/30",
      glowBottom: "bg-fuchsia-500/20"
    },
    {
      campaign: "«Умные часы Apple»",
      offer: "Кешбэк 18%\nна часы Apple Watch*",
      target: "при оплате платежным стикером Альфа-Банка",
      action: "Закажи платежный стикер",
      icon: AppleWatchIcon,
      iconClassName: "w-9 h-9 text-white",
      color: "text-amber-600",
      iconBg: "bg-amber-500 text-white shadow-[0_10px_20px_rgba(245,158,11,0.3)]",
      glowTop: "bg-amber-400/30",
      glowBottom: "bg-orange-500/20"
    },
    {
      campaign: "«Смарт-кешбэк»",
      offer: "Кешбэк 15%\nна смартфоны*",
      target: "Samsung, Huawei, Honor при оплате картой Альфа-Банка",
      action: "Оплачивай картой",
      icon: Smartphone,
      color: "text-[#EF3124]",
      iconBg: "bg-[#EF3124] text-white shadow-[0_10px_20px_rgba(239,49,36,0.3)]",
      glowTop: "bg-[#EF3124]/30",
      glowBottom: "bg-[#FF7A00]/30" // Оранжевый
    }
  ]

  return (
    <section ref={ref} className="py-20 md:py-32 bg-[#f8f8f8] relative overflow-hidden">

      {/* Деликатное фоновое свечение секции */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-gradient-to-b from-[#EF3124]/5 to-transparent blur-[100px] pointer-events-none" />

      {/* CSS-Анимация для бегающей обводки */}
      <style>
        {`
          @keyframes trace-spin {
            0% { transform: translate(-50%, -50%) rotate(0deg); opacity: 0; }
            5% { opacity: 1; }
            55% { transform: translate(-50%, -50%) rotate(360deg); opacity: 1; }
            60% { opacity: 0; transform: translate(-50%, -50%) rotate(360deg); }
            100% { opacity: 0; transform: translate(-50%, -50%) rotate(360deg); }
          }
          .animate-trace {
            /* 3.5s total: ~2s animation + ~1.5s pause */
            animation: trace-spin 3.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          }
        `}
      </style>

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">

        {/* =========================================
            БЛОК 1: МАРКЕТИНГОВЫЕ ВОЗМОЖНОСТИ
            ========================================= */}
        <div className="max-w-6xl mx-auto mb-24 md:mb-32">

          <div className={cn(
            "text-center mb-16",
            isInView ? "animate-slide-up" : "opacity-0"
          )}>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] mb-6 leading-[1.1] tracking-tight">
              С дебетовой анкетой гибкие рекламные акции — <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B956] via-[#2DCC70] to-[#7BE495]">ваш новый инструмент</span>
            </h2>
            <p className="text-lg md:text-xl text-[#6b6b6b] leading-relaxed max-w-4xl mx-auto">
              С помощью дебетовой анкеты можно оформлять дебетовую карту, платежный стикер <br className="hidden md:block" />
              и детскую карту.
              Это позволит вам создавать эффективные рекламные кампании на <strong className="text-[#1a1a1a] font-semibold">все сегменты ваших гостей</strong>.
            </p>
          </div>

          {/* Карточки-инфографики (Apple Glass Style) */}
          <div className="grid md:grid-cols-3 gap-6 relative z-10">
            {promoIdeas.map((promo, i) => (
              <div
                key={i}
                className={cn(
                  "relative group transition-all duration-500",
                  isInView ? "animate-scale-in" : "opacity-0"
                )}
                style={{ animationDelay: `${200 + i * 150}ms` }}
              >
                <div className={cn(
                  "absolute top-0 right-0 w-64 h-64 rounded-full blur-[70px] pointer-events-none animate-pulse-glow opacity-60 group-hover:opacity-100 transition-opacity duration-700",
                  promo.glowTop
                )} />
                <div className={cn(
                  "absolute bottom-0 left-0 w-64 h-64 rounded-full blur-[70px] pointer-events-none animate-pulse-glow opacity-60 group-hover:opacity-100 transition-opacity duration-700",
                  promo.glowBottom
                )} style={{ animationDelay: '1s' }} />

                <div className="relative h-full flex flex-col p-8 md:p-10 rounded-[2.5rem] bg-white/40 border border-white/60 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.1)]">
                  <div className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110",
                    promo.iconBg
                  )}>
                    <promo.icon className={promo.iconClassName ?? "w-8 h-8 text-white"} />
                  </div>

                  <div className="mb-8 flex-1">
                    <div className="text-sm font-bold text-[#6b6b6b] mb-3">{promo.campaign}</div>
                    <h4 className="whitespace-pre-line text-2xl md:text-3xl font-extrabold text-[#1a1a1a] leading-tight mb-2">
                      {promo.offer}
                    </h4>
                    <p className="text-[#6b6b6b] font-medium text-base">
                      {promo.target}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <div className="inline-flex items-center gap-2 px-5 py-3 bg-white/60 border border-white/80 rounded-xl shadow-sm backdrop-blur-md transform transition-all duration-300 hover:scale-105 hover:bg-white/80 w-full justify-center cursor-default">
                      <Sparkles className={cn("w-5 h-5", promo.color)} />
                      <span className="text-[#1a1a1a] font-bold text-[15px]">{promo.action}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Сноска под карточками акций */}
          <div className={cn(
            "mt-6 text-center md:text-right text-[13px] md:text-sm text-[#a1a1a1] transition-all duration-500 px-4",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )} style={{ animationDelay: '700ms' }}>
            * Представленные условия акций приведены в качестве примера
          </div>
        </div>

        {/* =========================================
            БЛОК 2: ПРОДУКТЫ АНКЕТЫ
            ========================================= */}
        <div className={cn(
          "max-w-4xl mx-auto text-center mb-12 md:mb-20",
          isInView ? "animate-slide-up" : "opacity-0"
        )} style={{ animationDelay: '500ms' }}>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] tracking-tight">
              Продукты <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EF3124] to-[#FF7A00]">дебетовой анкеты</span>
            </h2>
          </div>
        </div>

        {/* СЕТКА ПРОДУКТОВ (APPLE GLASSMORPHISM) */}
        <div className="grid lg:grid-cols-3 gap-6 md:gap-10">
          {products.map((product, i) => (
            <div
              key={i}
              className={cn(
                "group relative transition-[opacity,transform] duration-500 hover:-translate-y-3",
                isInView ? "opacity-100" : "opacity-0"
              )}
              style={{ animationDelay: `${400 + i * 150}ms` }}
            >
              <div className={cn(
                "absolute top-[-10%] right-[-10%] w-56 h-56 rounded-full blur-[60px] pointer-events-none animate-pulse-glow transition-opacity duration-700 opacity-50 group-hover:opacity-100",
                product.glowTop
              )} />
              <div className={cn(
                "absolute bottom-[-10%] left-[-10%] w-56 h-56 rounded-full blur-[60px] pointer-events-none animate-pulse-glow transition-opacity duration-700 opacity-50 group-hover:opacity-100",
                product.glowBottom
              )} style={{ animationDelay: '1s' }} />

              {/* АНИМИРОВАННАЯ ОБВОДКА (Только для Дебетовой карты) */}
              {product.isMandatory && (
                <div
                  className="absolute inset-[-2px] z-0 rounded-[2.6rem] overflow-hidden pointer-events-none"
                  style={{
                    mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                    padding: "2px"
                  }}
                >
                  {/* Бегающий градиент изменен на оранжевый Вкусно и точка */}
                  <div className="absolute top-1/2 left-1/2 w-[200%] h-[200%] bg-[conic-gradient(from_0deg,transparent_70%,#EF3124_90%,#FF7A00_100%)] animate-trace" />
                </div>
              )}

              {/* Сама стеклянная карточка */}
              <div className={cn(
                "relative h-full flex flex-col p-8 md:p-10 rounded-[2.5rem] bg-white/40 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_48px_rgba(0,0,0,0.1)] transition-all duration-500",
                product.isMandatory ? "border border-white/80" : "border border-white/50 hover:border-white/80"
              )}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />

                {product.badge && (
                  <div className={cn(
                    "absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-2 text-sm font-bold rounded-full flex items-center justify-center gap-2 z-20 whitespace-nowrap transition-transform duration-300 group-hover:scale-105",
                    product.badgeStyle
                  )}>
                    {product.isMandatory && (
                      <span className="text-[#EF3124] text-lg leading-none mt-0.5">*</span>
                    )}
                    {product.badge}
                  </div>
                )}

                <div className="flex justify-center mb-10 h-[200px] md:h-[220px] items-center perspective-1000 relative z-10">
                  <div className="transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-700 ease-out flex items-center justify-center w-full h-full relative z-10">
                    {product.image ? (
                      <div
                        className="relative w-[130px] h-[190px] md:w-[150px] md:h-[220px] drop-shadow-[0_20px_30px_rgba(0,0,0,0.15)]"
                        style={{ transform: `scale(${product.imageScale || 1})` }}
                      >
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <div className="relative flex items-center justify-center drop-shadow-[0_20px_30px_rgba(239,49,36,0.2)]">
                        <AlfaCard className="scale-[0.7] md:scale-[0.75]" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-center relative z-10 flex-1 flex flex-col">
                  <div className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-lg bg-gradient-to-br",
                    product.gradient
                  )}>
                    <product.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">{product.title}</h3>
                  <p className="text-[#6b6b6b] mb-8 leading-relaxed px-2 flex-1">{product.desc}</p>

                  <div className="space-y-4 mt-auto">
                    {product.features.map((feature, j) => (
                      <div
                        key={j}
                        className="flex items-center gap-3 text-[15px] text-[#1a1a1a] font-medium justify-center"
                      >
                        <div className="w-6 h-6 rounded-full bg-white shadow-sm border border-[#e8e8e8] flex items-center justify-center shrink-0">
                          <Check className={cn(
                            "w-3 h-3",
                            product.isMandatory ? "text-[#EF3124]" : "text-[#1a1a1a]"
                          )} strokeWidth={3} />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
