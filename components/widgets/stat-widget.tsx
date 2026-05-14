"use client"

import { useInView } from '@/hooks/use-in-view'
import { AnimatedNumber } from '@/components/animated-number'
import { cn } from '@/lib/utils'

interface StatWidgetProps {
  value: number
  suffix?: string
  prefix?: string
  label: string
  description?: string
  trend?: number
  className?: string
  delay?: number
  icon?: React.ReactNode
}

export function StatWidget({
  value,
  suffix = '',
  prefix = '',
  label,
  description,
  trend,
  className,
  delay = 0,
  icon
}: StatWidgetProps) {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 })

  return (
    <div
      ref={ref}
      className={cn(
        'widget group relative overflow-hidden',
        isInView ? 'animate-slide-up' : 'opacity-0',
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#EF3124]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        {icon && (
          <div className="mb-4 w-12 h-12 rounded-xl bg-[#EF3124]/10 flex items-center justify-center text-[#EF3124]">
            {icon}
          </div>
        )}
        
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-4xl md:text-5xl font-bold text-[#1a1a1a] tracking-tight">
            <AnimatedNumber value={value} prefix={prefix} suffix={suffix} />
          </span>
          {trend !== undefined && (
            <span className={cn(
              'text-sm font-medium px-2 py-0.5 rounded-full',
              trend > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            )}>
              {trend > 0 ? '+' : ''}{trend}%
            </span>
          )}
        </div>
        
        <h3 className="text-lg font-semibold text-[#1a1a1a] mb-1">{label}</h3>
        {description && (
          <p className="text-sm text-[#6b6b6b]">{description}</p>
        )}
      </div>
      
      {/* Decorative element */}
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-gradient-to-br from-[#EF3124]/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  )
}
