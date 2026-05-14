"use client"

import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

interface ChartWidgetProps {
  title: string
  data: { label: string; value: number; color?: string }[]
  type?: 'bar' | 'line' | 'donut'
  className?: string
  delay?: number
}

export function ChartWidget({
  title,
  data,
  type = 'bar',
  className,
  delay = 0
}: ChartWidgetProps) {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const maxValue = Math.max(...data.map(d => d.value))

  return (
    <div
      ref={ref}
      className={cn(
        'widget',
        isInView ? 'animate-slide-up' : 'opacity-0',
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <h3 className="text-lg font-semibold text-[#1a1a1a] mb-6">{title}</h3>
      
      {type === 'bar' && (
        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={item.label} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#6b6b6b]">{item.label}</span>
                <span className="font-medium text-[#1a1a1a]">{item.value}%</span>
              </div>
              <div className="h-3 bg-[#f5f5f5] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: isInView ? `${(item.value / maxValue) * 100}%` : '0%',
                    background: item.color || `linear-gradient(90deg, #EF3124, #ff6b5b)`,
                    transitionDelay: `${index * 150}ms`
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {type === 'donut' && (
        <div className="flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-40 h-40 -rotate-90">
            {data.map((item, index) => {
              const offset = data.slice(0, index).reduce((sum, d) => sum + d.value, 0)
              const circumference = 2 * Math.PI * 35
              const strokeDasharray = `${(item.value / 100) * circumference} ${circumference}`
              const strokeDashoffset = -((offset / 100) * circumference)
              
              return (
                <circle
                  key={item.label}
                  cx="50"
                  cy="50"
                  r="35"
                  fill="none"
                  stroke={item.color || '#EF3124'}
                  strokeWidth="12"
                  strokeDasharray={isInView ? strokeDasharray : `0 ${circumference}`}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                  style={{ transitionDelay: `${index * 200}ms` }}
                />
              )
            })}
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-2xl font-bold text-[#1a1a1a]">
              {data.reduce((sum, d) => sum + d.value, 0)}%
            </span>
          </div>
        </div>
      )}

      {type === 'line' && (
        <div className="h-32 flex items-end gap-2">
          {data.map((item, index) => (
            <div
              key={item.label}
              className="flex-1 flex flex-col items-center gap-2"
            >
              <div
                className="w-full rounded-t-lg transition-all duration-700 ease-out"
                style={{
                  height: isInView ? `${(item.value / maxValue) * 100}%` : '0%',
                  background: item.color || 'linear-gradient(to top, #EF3124, #ff6b5b)',
                  transitionDelay: `${index * 100}ms`
                }}
              />
              <span className="text-xs text-[#6b6b6b]">{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
