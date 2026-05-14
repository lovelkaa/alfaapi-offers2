"use client"

import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  className?: string
  delay?: number
  accent?: boolean
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  className,
  delay = 0,
  accent = false
}: FeatureCardProps) {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 })

  return (
    <div
      ref={ref}
      className={cn(
        'card-premium p-6 md:p-8 group',
        accent && 'card-accent',
        isInView ? 'animate-scale-in' : 'opacity-0',
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={cn(
        'w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110',
        accent ? 'bg-white/20' : 'bg-[#EF3124]/10'
      )}>
        <Icon className={cn(
          'w-7 h-7',
          accent ? 'text-white' : 'text-[#EF3124]'
        )} />
      </div>
      
      <h3 className={cn(
        'text-xl font-bold mb-3',
        accent ? 'text-white' : 'text-[#1a1a1a]'
      )}>
        {title}
      </h3>
      
      <p className={cn(
        'text-base leading-relaxed',
        accent ? 'text-white/80' : 'text-[#6b6b6b]'
      )}>
        {description}
      </p>
    </div>
  )
}
