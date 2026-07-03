'use client'

import { type ElementType, useEffect, useRef, useState } from 'react'
import { motion, type MotionProps } from 'framer-motion'

type TextScrambleProps = {
  children: string
  duration?: number
  speed?: number
  characterSet?: string
  as?: ElementType
  className?: string
  trigger?: boolean
  onScrambleComplete?: () => void
} & MotionProps

const defaultChars =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

export function TextScramble({
  children,
  duration = 0.8,
  speed = 0.04,
  characterSet = defaultChars,
  className,
  as: Component = 'p',
  trigger = true,
  onScrambleComplete,
  ...props
}: TextScrambleProps) {
  const MotionComponent = motion(Component)
  const [displayText, setDisplayText] = useState(children)
  const isAnimating = useRef(false)
  const text = children

  useEffect(() => {
    if (!trigger || isAnimating.current) return

    isAnimating.current = true

    const steps = duration / speed
    let step = 0

    const interval = window.setInterval(() => {
      let scrambled = ''
      const progress = step / steps

      for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') {
          scrambled += ' '
          continue
        }

        if (progress * text.length > i) {
          scrambled += text[i]
        } else {
          scrambled +=
            characterSet[Math.floor(Math.random() * characterSet.length)]
        }
      }

      setDisplayText(scrambled)
      step++

      if (step > steps) {
        window.clearInterval(interval)
        setDisplayText(text)
        isAnimating.current = false
        onScrambleComplete?.()
      }
    }, speed * 1000)

    return () => {
      window.clearInterval(interval)
      isAnimating.current = false
    }
  }, [characterSet, duration, onScrambleComplete, speed, text, trigger])

  return (
    <MotionComponent className={className} {...props}>
      {displayText}
    </MotionComponent>
  )
}
