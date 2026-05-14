"use client"

import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { Wallet, Clock, Shield, Heart, Zap, Gift, TrendingUp, RefreshCw, Sparkles, Layers } from "lucide-react"

export function BenefitsSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 })

  // Преимущества с уникальными цветами для иконок и неоновых свечений
  const benefits = [
    {
      icon: Wallet,
      title: "Выгода",
      desc: "Повышенный кэшбэк до 25% за каждую покупку",
      iconBg: "bg-emerald-500 shadow-[0_10px_20px_rgba(16,185,129,0.3)]",
      glowTop: "bg-emerald-400/30",
      glowBottom: "bg-teal-500/20"
    },
    {
      icon: Clock,
      title: "Экономия времени",
      desc: "Оформление карты за 2 минуты без лишних бумаг",
      iconBg: "bg-blue-500 shadow-[0_10px_20px_rgba(59,130,246,0.3)]",
      glowTop: "bg-blue-400/30",
      glowBottom: "bg-cyan-500/20"
    },
    {
      icon: Shield,
      title: "Безопасность",
      desc: "Данные защищены надежным банковским шифрованием",
      iconBg: "bg-violet-500 shadow-[0_10px_20px_rgba(139,92,246,0.3)]",
      glowTop: "bg-violet-400/30",
      glowBottom: "bg-fuchsia-500/20"
    },
    {
      icon: Zap,
      title: "Моментальный выпуск",
      desc: "Виртуальная карта готова сразу после заполнения",
      iconBg: "bg-amber-500 shadow-[0_10px_20px_rgba(245,158,11,0.3)]",
      glowTop: "bg-amber-400/30",
      glowBottom: "bg-yellow-500/20"
    },
    {
      icon: Gift,
      title: "Бонусы",
      desc: "Специальные предложения и скидки от партнёров",
      iconBg: "bg-rose-500 shadow-[0_10px_20px_rgba(244,63,94,0.3)]",
      glowTop: "bg-rose-400/30",
      glowBottom: "bg-pink-500/20"
    },
    {
      icon: Heart,
      title: "Для всей семьи",
      desc: "Детские карты и общие накопления на один счет",
      iconBg: "bg-pink-500 shadow-[0_10px_20px_rgba(236,72,153,0.3)]",
      glowTop: "bg-pink-400/30",
      glowBottom: "bg-rose-500/20"
    },
  ]

  return (
    <section ref={ref} className="py-20 md:py-32 bg-[#f8f8f8] relative overflow-hidden">

      {/* Деликатное фоновое свечение для секции */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-gradient-to-b from-[#EF3124]/5 via-[#DCFF00]/5 to-transparent blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">

        {/* ЗАГОЛОВОК ПРЕИМУЩЕСТВ */}
        <div className={cn(
          "max-w-4xl mx-auto text-center mb-16 md:mb-24 transition-all duration-700 ease-out",
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#e8e8e8] shadow-sm mb-6">
            <Sparkles className="w-4 h-4 text-[#EF3124]" />
            <span className="text-[#1a1a1a] text-sm font-semibold">Ценность продукта</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] tracking-tight mb-6">
            Почему это <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EF3124] to-[#ff6b5b]">выгодно</span>
          </h2>
          <p className="text-lg text-[#6b6b6b] max-w-2xl mx-auto">
            Мы объединили лучшие финансовые технологии, чтобы процесс был бесшовным как для вас, так и для ваших клиентов.
          </p>
        </div>

        {/* СЕТКА ПРЕИМУЩЕСТВ */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-24">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className={cn(
                "relative group transition-all duration-500 hover:-translate-y-2",
                isInView ? "animate-scale-in" : "opacity-0"
              )}
              style={{ animationDelay: `${100 + i * 100}ms` }}
            >
              <div className={cn(
                "absolute top-[-10%] right-[-10%] w-48 h-48 rounded-full blur-[50px] pointer-events-none transition-opacity duration-700 opacity-40 group-hover:opacity-100",
                benefit.glowTop
              )} />
              <div className={cn(
                "absolute bottom-[-10%] left-[-10%] w-48 h-48 rounded-full blur-[50px] pointer-events-none transition-opacity duration-700 opacity-40 group-hover:opacity-100",
                benefit.glowBottom
              )} style={{ animationDelay: '0.5s' }} />

              <div className="relative h-full flex flex-col p-8 rounded-[2rem] bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:border-white/80 transition-all duration-500">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />

                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110",
                  benefit.iconBg
                )}>
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">{benefit.title}</h3>
                <p className="text-[#6b6b6b] leading-relaxed text-[15px]">{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* НИЖНИЙ БЛОК ЛОЯЛЬНОСТИ (ВОЗВРАЩЕН КРАСНЫЙ ФОН) */}
        <div className={cn(
          "relative rounded-[2.5rem] overflow-hidden shadow-2xl group transition-all duration-700",
          isInView ? "animate-slide-up" : "opacity-0"
        )} style={{ animationDelay: '600ms' }}>

          {/* Яркий красный градиент как в оригинале */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#EF3124] via-[#ff4d3d] to-[#c42a1f]" />

          {/* Анимированные декорации на фоне */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -right-32 -top-32 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -left-32 -bottom-32 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/4 w-64 h-64 border border-white/10 rounded-full" />
            <div className="absolute top-1/2 right-1/4 w-48 h-48 border border-white/5 rounded-full" />
          </div>

          <div className="relative z-10 p-8 md:p-12 lg:p-16 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-16">

            {/* Левая часть с текстом (теперь белым для контраста) */}
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/20 mb-6">
                <Layers className="w-4 h-4 text-white" />
                <span className="text-sm font-semibold text-white">Семейный пакет</span>
              </div>

              <h3 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white mb-5 tracking-tight leading-[1.1]">
                Масштабирование <br />
                <span className="opacity-90">
                  лояльности
                </span>
              </h3>
              <p className="text-lg text-white/90 leading-relaxed max-w-xl">
                Семейный пакет продуктов превращает разового покупателя в постоянного клиента.
                Формируется долгосрочная привычка, которая расширяет вашу аудиторию на поколения вперед.
              </p>
            </div>

            {/* Правая часть: Стеклянные карточки (Glass style на красном фоне) */}
            <div className="grid grid-cols-1 gap-4 lg:w-[380px] shrink-0">
                {[
                  { icon: RefreshCw, title: "Высокий Retention", desc: "Чаще возвращаются" },
                  { icon: TrendingUp, title: "Рост LTV", desc: "Увеличение чека" },
                  { icon: Heart, title: "Виральность", desc: "Рекомендуют друзьям" }
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="group/stat flex items-center gap-5 p-5 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-md transition-all duration-300 cursor-default hover:bg-white/20"
                  >
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover/stat:scale-110">
                      <stat.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-white text-[17px] leading-tight mb-1">{stat.title}</div>
                      <div className="text-sm text-white/70">{stat.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

          </div>
        </div>

      </div>
    </section>
  )
}