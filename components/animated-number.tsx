"use client"

import { useEffect, useState } from 'react'
import { useInView } from '@/hooks/use-in-view'

interface AnimatedNumberProps {
  value: number
  suffix?: string
  prefix?: string
  duration?: number
  className?: string
}

export function AnimatedNumber({ 
  value, 
  suffix = '', 
  prefix = '',
  duration = 2000,
  className = ''
}: AnimatedNumberProps) {
  const [ref, isInView] = useInView<HTMLSpanElement>({ threshold: 0.3 })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      
      // Easing function for smooth animation
      const easeOutExpo = 1 - Math.pow(2, -10 * progress)
      
      setDisplayValue(Math.floor(easeOutExpo * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        setDisplayValue(value)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [isInView, value, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}{displayValue.toLocaleString('ru-RU')}{suffix}
    </span>
  )
}
