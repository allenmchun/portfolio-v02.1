'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const defaultChars =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

interface HoverTextScrambleProps {
  text: string
  className?: string
  duration?: number
  speed?: number
  characterSet?: string
}

export function HoverTextScramble({
  text,
  className = '',
  duration = 0.8,
  speed = 0.04,
  characterSet = defaultChars,
}: HoverTextScrambleProps) {
  const [displayText, setDisplayText] = useState(text)
  const [isHovering, setIsHovering] = useState(false)
  const intervalRef = useRef<number | null>(null)
  const isAnimating = useRef(false)

  const scramble = useCallback(() => {
    if (isAnimating.current) return

    isAnimating.current = true

    if (intervalRef.current) window.clearInterval(intervalRef.current)

    const steps = duration / speed
    let step = 0

    intervalRef.current = window.setInterval(() => {
      let scrambled = ''
      const progress = step / steps

      for (let index = 0; index < text.length; index++) {
        if (text[index] === ' ') {
          scrambled += ' '
          continue
        }

        if (progress * text.length > index) {
          scrambled += text[index]
        } else {
          scrambled +=
            characterSet[Math.floor(Math.random() * characterSet.length)]
        }
      }

      setDisplayText(scrambled)
      step++

      if (step > steps) {
        if (intervalRef.current) window.clearInterval(intervalRef.current)
        setDisplayText(text)
        isAnimating.current = false
      }
    }, speed * 1000)
  }, [characterSet, duration, speed, text])

  const handleMouseEnter = () => {
    setIsHovering(true)
    scramble()
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
      isAnimating.current = false
    }
  }, [])

  return (
    <span
      aria-label={text}
      className={`group relative inline-flex cursor-pointer select-none flex-col ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onPointerEnter={handleMouseEnter}
      onPointerLeave={handleMouseLeave}
    >
      <span
        aria-hidden="true"
        className="relative inline-block"
      >
        {displayText}
      </span>

      <span className="relative mt-2 h-px w-full overflow-hidden">
        <span className="theme-underline-muted absolute inset-0" />
        <span
          className={`theme-underline-active absolute inset-0 origin-left transition-transform duration-500 ease-out ${
            isHovering ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      </span>

      <span
        className={`absolute -inset-4 -z-10 rounded-lg bg-primary-500/10 transition-opacity duration-300 ${
          isHovering ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </span>
  )
}
