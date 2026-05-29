"use client"

import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { TrendingUp, Users, Smartphone, Sparkles } from "lucide-react"

export function StatsSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 })

  return (
    <section ref={ref} className="py-24 md:py-32 bg-[#f8f8f8] relative overflow-hidden">
      {/* Мягкое фоновое свечение (Вкусно и точка Style) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#FF7A00]/15 to-[#00573D]/15 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-6xl relative z-10">

        {/* ЗАГОЛОВОК С ОБНОВЛЕННЫМ ПОСЫЛОМ */}
        <div className={cn(
          "text-center max-w-3xl mx-auto mb-20 md:mb-24 transition-all duration-700 ease-out",
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>


          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] mb-6 tracking-tight leading-[1.1]">
            Результат, который <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B956] via-[#2DCC70] to-[#7BE495]">
              видно сразу
            </span>
          </h2>

          <p className="text-lg md:text-xl text-[#6b6b6b] leading-relaxed max-w-2xl mx-auto font-medium">
                Кэшбэк напрямую приводит к росту <br className="hidden sm:block" />
                активности ваших гостей
          </p>
        </div>

        {/* СЕТКА ПРЕИМУЩЕСТВ (GLASSMORPHISM STYLE) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-10 relative z-10 px-4 max-w-5xl mx-auto">
          {[
            {
              icon: Smartphone,
              title: "Рост среднего чека",
              desc: "Выгодные условия мотивируют гостей добавлять больше позиций в заказ здесь и сейчас"
            },
            {
              icon: TrendingUp,
              title: "Частота возвратов",
              desc: "Привычка получать кэшбэк превращает разовых посетителей в постоянных клиентов вашего магазина"
            },
            {
              icon: Users,
              title: "Лояльная аудитория",
              desc: "Ваша сеть становится приоритетной точкой выбора для миллионов активных пользователей"
            }
          ].map((item, i) => (
            <div
              key={i}
              className={cn(
                "group flex flex-col items-center text-center p-8 bg-white/40 backdrop-blur-2xl rounded-[2.5rem] border border-white shadow-[0_8px_32px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_48px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 ease-out",
                isInView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"
              )}
              style={{ transitionDelay: `${100 + i * 200}ms` }}
            >
              {/* Прозрачная иконка с деликатным кольцом */}
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white shadow-sm border border-[#f0f0f0] flex items-center justify-center mb-8 relative">
                <div className="absolute inset-0 border-2 border-[#00B956]/0 rounded-full transition-all duration-500 ease-out group-hover:scale-110 group-hover:border-[#00B956]/30" />
                <item.icon className="w-8 h-8 md:w-9 h-9 text-[#00B956] transition-transform duration-500 ease-out group-hover:scale-110" strokeWidth={1.5} />
              </div>

              <h4 className="text-xl md:text-2xl font-bold text-[#1a1a1a] mb-3 tracking-tight leading-snug">{item.title}</h4>
              <p className="text-sm md:text-base text-[#6b6b6b] leading-relaxed px-2">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
