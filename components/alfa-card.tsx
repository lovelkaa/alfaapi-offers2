"use client"

import { cn } from "@/lib/utils"

interface AlfaCardProps {
  className?: string
  animate?: boolean
}

export function AlfaCard({ className = "", animate = true }: AlfaCardProps) {
  const maskSvg = `
    <svg width="100%" height="100%" viewBox="0 0 224 340" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <mask id="cutout-mask">
          <rect width="224" height="340" fill="white"/>
          <g transform="translate(85, 130) scale(0.6)">
            <path
              fill="black"
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M0,128.2v-17.5h83.7v17.5H0z M29.9,54.4h23.3L42.1,19.3h-0.4L29.9,54.4C29.9,54.4,29.9,54.4,29.9,54.4z M57,12.8l24.7,74.1H63.5l-5.5-17.6h-33l-6,17.6H1.7l25.9-74.1C30.1,5.6,33.1,0,42.5,0S54.7,5.7,57,12.8C57,12.8,57,12.8,57,12.8z"
            />
          </g>
        </mask>
      </defs>
      <rect width="224" height="340" fill="#EF3124" rx="24" ry="24" mask="url(#cutout-mask)"/>
    </svg>
  `

  return (
    <div 
      className={cn(
        "relative w-44 h-64 md:w-52 md:h-80 lg:w-56 lg:h-[340px] rounded-3xl shadow-2xl overflow-hidden",
        animate && "transition-transform duration-500 hover:scale-105",
        className
      )}
    >
      <div className="absolute inset-0" dangerouslySetInnerHTML={{ __html: maskSvg }} />
      {/* Shine effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
    </div>
  )
}
