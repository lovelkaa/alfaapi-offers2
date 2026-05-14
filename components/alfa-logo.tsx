"use client"

import { cn } from "@/lib/utils"

interface AlfaLogoProps {
  className?: string
  size?: number
}

export function AlfaLogo({ className, size = 40 }: AlfaLogoProps) {
  return (
    <svg
      viewBox="0 0 83.7 128.2"
      className={cn("fill-[#EF3124]", className)}
      style={{ width: size, height: size * (128.2 / 83.7) }}
      aria-label="Альфа-Банк"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0,128.2v-17.5h83.7v17.5H0z M29.9,54.4h23.3L42.1,19.3h-0.4L29.9,54.4C29.9,54.4,29.9,54.4,29.9,54.4z
	 M57,12.8l24.7,74.1H63.5l-5.5-17.6h-33l-6,17.6H1.7l25.9-74.1C30.1,5.6,33.1,0,42.5,0S54.7,5.7,57,12.8C57,12.8,57,12.8,57,12.8z"
      />
    </svg>
  )
}

export function AlfaLogoHorizontal({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <AlfaLogo size={28} />
      <span className="text-lg font-bold text-[#1a1a1a]">
        Альфа-Банк
      </span>
    </div>
  )
}
