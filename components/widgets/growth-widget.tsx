"use client"

import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { TrendingUp, ArrowUpRight } from 'lucide-react'

interface GrowthWidgetProps {
  title: string
  value: string
  change: number
  period: string
  className?: string
  delay?: number
}

export function GrowthWidget({
  title,
  value,
  change,
  period,
  className,
  delay = 0
}: GrowthWidgetProps) {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 })

  // Generate smooth curve points
  const generatePath = () => {
    const points = [20, 35, 28, 45, 38, 55, 48, 62, 58, 72, 65, 80]
    const width = 200
    const height = 60
    
    let path = `M 0 ${height - points[0]}`
    
    for (let i = 1; i < points.length; i++) {
      const x = (i / (points.length - 1)) * width
      const y = height - points[i]
      const prevX = ((i - 1) / (points.length - 1)) * width
      const prevY = height - points[i - 1]
      
      const cp1x = prevX + (x - prevX) / 3
      const cp2x = prevX + (2 * (x - prevX)) / 3
      
      path += ` C ${cp1x} ${prevY}, ${cp2x} ${y}, ${x} ${y}`
    }
    
    return path
  }

  return (
    <div
      ref={ref}
      className={cn(
        'widget relative overflow-hidden bg-gradient-to-br from-[#EF3124] to-[#ff6b5b]',
        isInView ? 'animate-slide-up' : 'opacity-0',
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <span className="text-white/80 text-sm font-medium">{title}</span>
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-white" />
          </div>
        </div>
        
        <div className="text-3xl md:text-4xl font-bold text-white mb-2">
          {value}
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/20">
            <ArrowUpRight className="w-3 h-3 text-white" />
            <span className="text-xs font-medium text-white">+{change}%</span>
          </div>
          <span className="text-xs text-white/70">{period}</span>
        </div>
      </div>
      
      {/* Animated chart line */}
      <div className="absolute bottom-0 left-0 right-0 h-20 overflow-hidden">
        <svg
          viewBox="0 0 200 60"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.8)" />
            </linearGradient>
          </defs>
          <path
            d={generatePath()}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            className={cn(
              'transition-all duration-1000',
              isInView ? 'opacity-100' : 'opacity-0'
            )}
            style={{
              strokeDasharray: 500,
              strokeDashoffset: isInView ? 0 : 500,
              transition: 'stroke-dashoffset 2s ease-out'
            }}
          />
        </svg>
      </div>
      
      {/* Decorative circles */}
      <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-white/10" />
      <div className="absolute -right-5 -top-5 w-20 h-20 rounded-full bg-white/10" />
    </div>
  )
}
