"use client"

import { cn } from "@/lib/utils"
import { useInView } from "@/hooks/use-in-view"

interface BankCardVisualProps {
  variant?: 'debit' | 'child' | 'sticker'
  className?: string
  delay?: number
}

export function BankCardVisual({ variant = 'debit', className, delay = 0 }: BankCardVisualProps) {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 })

  const variants = {
    debit: {
      gradient: 'from-[#EF3124] via-[#ff4d3d] to-[#ff6b5b]',
      title: 'Альфа-Карта',
      type: 'DEBIT'
    },
    child: {
      gradient: 'from-[#ff6b5b] via-[#ff8a7a] to-[#ffa599]',
      title: 'Детская карта',
      type: 'KIDS'
    },
    sticker: {
      gradient: 'from-[#1a1a1a] via-[#2d2d2d] to-[#404040]',
      title: 'Стикер',
      type: 'STICKER'
    }
  }

  const config = variants[variant]

  return (
    <div
      ref={ref}
      className={cn(
        'relative perspective-1000',
        isInView ? 'animate-float-slow' : 'opacity-0',
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className={cn(
          'relative w-[280px] md:w-[320px] h-[176px] md:h-[200px] rounded-2xl p-6 overflow-hidden',
          'bg-gradient-to-br shadow-2xl',
          config.gradient,
          'transform transition-all duration-500 hover:scale-105 hover:rotate-1'
        )}
        style={{
          boxShadow: '0 25px 50px -12px rgba(239, 49, 36, 0.4)'
        }}
      >
        {/* Card chip */}
        <div className="absolute top-6 left-6">
          <div className="w-10 h-8 rounded-md bg-gradient-to-br from-yellow-200 via-yellow-300 to-yellow-400 flex items-center justify-center">
            <div className="w-6 h-5 rounded-sm border-2 border-yellow-600/30" />
          </div>
        </div>

        {/* Contactless icon */}
        <div className="absolute top-6 right-6">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 18c3.314 0 6-2.686 6-6s-2.686-6-6-6" strokeLinecap="round" />
            <path d="M12 14c1.657 0 3-1.343 3-3s-1.343-3-3-3" strokeLinecap="round" />
            <path d="M12 10c.552 0 1-.448 1-1s-.448-1-1-1" strokeLinecap="round" />
          </svg>
        </div>

        {/* Card number placeholder */}
        <div className="absolute bottom-16 left-6 flex gap-3">
          {[1, 2, 3, 4].map((group) => (
            <div key={group} className="flex gap-1">
              {[1, 2, 3, 4].map((dot) => (
                <div key={dot} className="w-2 h-2 rounded-full bg-white/40" />
              ))}
            </div>
          ))}
        </div>

        {/* Card info */}
        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
          <div>
            <p className="text-white/60 text-xs mb-1">{config.type}</p>
            <p className="text-white font-semibold text-sm">{config.title}</p>
          </div>
          <div className="text-white/80 text-xs font-medium">
            {variant === 'sticker' ? 'NFC' : 'VISA'}
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full bg-white/10" />
        <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/5" />

        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
      </div>
    </div>
  )
}
