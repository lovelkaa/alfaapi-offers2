"use client"

import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { Gift, Globe, ShoppingCart, FileText, CreditCard, CheckCircle2, Smartphone, MousePointer, Zap, ArrowRight, BarChart3, MousePointerClick, Sparkles } from "lucide-react"

export function ChannelsSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 })

  return (
    <section ref={ref} className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">

        {/* НОВЫЙ БЛОК: Вопрос - Ответ (БЕЗ ФОНА + APPLE GLASSMORPHISM) */}
        <div className={cn(
          "mb-20 md:mb-28 relative group",
          isInView ? "animate-scale-in" : "opacity-0"
        )}>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-6">

            {/* Левая часть: Вопрос (Без фона) */}
            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#1a1a1a] leading-[1.15] tracking-tight">
                А что если у гостя <br className="hidden xl:block" />
                <span className="text-[#EF3124]">нет карты Альфы?</span>
              </h3>
            </div>

            {/* Центральная соединительная линия с лазером (только для ПК) */}
            <div className="hidden lg:flex items-center justify-center relative w-24 xl:w-32 shrink-0">
              <div className="relative w-full h-px bg-[#e8e8e8] overflow-hidden">
                 {/* Бегающий красный луч */}
                 <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-[#EF3124] to-transparent animate-shimmer" style={{ animationDuration: '2s' }} />
              </div>
              <div className="absolute right-0 w-3 h-3 border-t-2 border-r-2 border-[#e8e8e8] rotate-45 translate-x-1/2 bg-white" />
            </div>

            {/* Стрелка для мобильных */}
            <div className="flex lg:hidden items-center justify-center shrink-0">
              <div className="w-px h-12 bg-gradient-to-b from-transparent via-[#EF3124] to-transparent relative">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 border-b-2 border-r-2 border-[#e8e8e8] rotate-45 translate-y-1/2 bg-white" />
              </div>
            </div>

            {/* Правая часть: Решение (APPLE GLASSMORPHISM) */}
            <div className="flex-1 w-full max-w-lg lg:max-w-none relative">

              {/* Цветовые пятна ПОД карточкой (Оранжевый и Красный) */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF7A00]/30 rounded-full blur-[70px] pointer-events-none animate-pulse-glow" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#EF3124]/20 rounded-full blur-[70px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '1s' }} />

              {/* Сама стеклянная карточка */}
              <div className="relative p-8 md:p-10 rounded-[2.5rem] bg-white/40 border border-white/60 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.1)]">

                <div className="w-16 h-16 rounded-2xl bg-[#FF7A00] shadow-[0_10px_20px_rgba(255,122,0,0.3)] flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                  <MousePointerClick className="w-8 h-8 text-white" />
                </div>

                <h4 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] leading-tight mb-5">
                  Сделайте его клиентом <br className="hidden sm:block" /> в пару кликов
                </h4>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 md:gap-4 mt-8">
                  <span className="text-[#6b6b6b] text-lg font-medium">с помощью сервиса</span>

                  {/* Акцентная плашка */}
                  <div className="inline-flex items-center gap-2 px-5 py-3 bg-white/60 border border-white/80 rounded-xl shadow-sm backdrop-blur-md transform transition-all duration-300 hover:scale-105 hover:bg-white/80 cursor-default">
                    <Sparkles className="w-5 h-5 text-[#EF3124]" />
                    <span className="text-[#1a1a1a] font-bold text-lg">Дебетовая анкета</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Сетка каналов (Channels Grid) */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
          {/* Channel 1 - App (Вкусно и точка Branding - Dark Green)  #FF7A00*/ }
          <div className={cn(
            "group relative bg-gradient-to-br from-[#FF7A00] to-[#ec7c26] rounded-3xl p-6 md:p-8 lg:p-10 text-white overflow-hidden",
            isInView ? "animate-slide-in-left" : "opacity-0"
          )} style={{ animationDelay: '100ms' }}>
            <div className="absolute -right-32 -top-32 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-white/5 rounded-full" />
            <div className="absolute right-10 top-1/2 w-32 h-32 border border-white/20 rounded-full" />

            <div className="relative z-10">
              <div className="flex items-start gap-4 mb-8">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg backdrop-blur-sm">
                  <Smartphone className="w-8 h-8 text-white" />
                </div>
                <div className="pt-1">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold mb-2">Канал 1</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">В вашем приложении</h3>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {[
                  { icon: Gift, text: "Гость видит предложение с повышенным кэшбэком" },
                  { icon: ShoppingCart, text: "Собирает заказ в мобильном приложении" },
                  { icon: FileText, text: "Заполняет короткую анкету прямо в нём" },
                  { icon: CreditCard, text: "Оплачивает покупки картой и сразу получает кэшбэк" },
                ].map((step, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex items-center gap-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm hover:bg-white/20 transition-all duration-300 shadow-sm",
                      isInView ? "animate-slide-in-left" : "opacity-0"
                    )}
                    style={{ animationDelay: `${300 + i * 100}ms` }}
                  >
                    <div className="relative shrink-0">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                      {/* Цифры оранжевого цвета Вкусно и точка */}
                      <span className="absolute -top-2 -right-2 w-6 h-6 bg-white text-[#FF7A00] text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
                        {i + 1}
                      </span>
                    </div>
                    <p className="text-white font-medium">{step.text}</p>
                  </div>
                ))}
              </div>

              {/* Result badge */}
              <div className="p-4 bg-white/15 rounded-2xl shadow-lg border border-white/20 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                  <span className="font-semibold text-white">Гость лоялен и привязан к вашим ресторанам</span>
                </div>
              </div>
            </div>
          </div>

          {/* Channel 2 - App (Alfa-Bank Branding) */}
          <div className={cn(
            "group relative bg-gradient-to-br from-[#EF3124] via-[#EF3124] to-[#c42a1f] rounded-3xl p-6 md:p-8 lg:p-10 text-white overflow-hidden",
            isInView ? "animate-slide-in-right" : "opacity-0"
          )} style={{ animationDelay: '200ms' }}>
            <div className="absolute -right-32 -top-32 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-white/5 rounded-full" />
            <div className="absolute left-1/2 top-1/2 w-48 h-48 border border-white/10 rounded-full" />

            <div className="relative z-10">
              <div className="flex items-start gap-4 mb-8">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg">
                  <Smartphone className="w-8 h-8 text-white" />
                </div>
                <div className="pt-1">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-semibold mb-2">Канал 2</span>
                  <h3 className="text-2xl md:text-3xl font-bold">В приложении банка</h3>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {[
                  { icon: Smartphone, text: "Клиент видит повышенный кэшбэк на Вкусно - и точка" },
                  { icon: MousePointer, text: "Нажимает и переходит в ваше приложение" },
                  { icon: ShoppingCart, text: "Делает вкусный заказ с кэшбэком или идет в ваш ресторан" },
                ].map((step, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex items-center gap-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm hover:bg-white/20 transition-all duration-300",
                      isInView ? "animate-slide-in-right" : "opacity-0"
                    )}
                    style={{ animationDelay: `${400 + i * 100}ms` }}
                  >
                    <div className="relative shrink-0">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="absolute -top-2 -right-2 w-6 h-6 bg-white text-[#EF3124] text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
                        {i + 1}
                      </span>
                    </div>
                    <p className="text-white/95 font-medium">{step.text}</p>
                  </div>
                ))}
              </div>

              {/* Stats highlight */}
              <div className="p-5 bg-white/15 rounded-2xl border border-white/20 backdrop-blur-sm mt-auto">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center shadow-lg">
                    <Zap className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-3xl font-bold text-white">2 млн+</span>
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-sm text-white/80">клиентов видят предложения ежемесячно</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom info card */}
        <div className={cn(
          "mt-8 bg-[#3D3C3C] rounded-3xl p-6 md:p-10 lg:p-12",
          isInView ? "animate-slide-up" : "opacity-0"
        )} style={{ animationDelay: '700ms' }}>
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="w-16 h-16 bg-[#FF7A00] rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-[#FF7A00]/30">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Рост среднего чека</h3>
              <p className="text-white/70 leading-relaxed mb-6">
                Когда гость видит повышенный кешбэк за заказ в вашем приложении, его мотивация добавить больше позиций в чек растёт кратно
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  'Гость чаще выбирает ваши рестораны',
                  'Сумма чека стабильно растет',
                  'Формируется привычка'
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors duration-300"
                  >
                    <span className="w-2 h-2 mt-2 bg-[#FF7A00] rounded-full shrink-0 shadow-[0_0_8px_rgba(255,122,0,0.5)]" />
                    <span className="text-sm text-white/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}