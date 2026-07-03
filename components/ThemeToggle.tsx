'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function ThemeToggle() {
  const [isLightMode, setIsLightMode] = useState(false)

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('portfolio-theme')
    const shouldUseLightMode = storedTheme === 'light'

    document.body.classList.toggle('site-light', shouldUseLightMode)
    setIsLightMode(shouldUseLightMode)
  }, [])

  const handleToggle = () => {
    const nextIsLightMode = !isLightMode

    document.body.classList.toggle('site-light', nextIsLightMode)
    window.localStorage.setItem('portfolio-theme', nextIsLightMode ? 'light' : 'dark')
    setIsLightMode(nextIsLightMode)
  }

  return (
    <button
      type="button"
      aria-pressed={isLightMode}
      aria-label={isLightMode ? 'Switch to dark mode' : 'Switch to light mode'}
      onClick={handleToggle}
      className={cn(
        'theme-toggle inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent'
      )}
    >
      <span className="relative h-[18px] w-[18px]">
        <Sun
          aria-hidden="true"
          className={cn(
            'absolute inset-0 h-[18px] w-[18px] transition-all duration-200',
            isLightMode ? '-rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
          )}
        />
        <Moon
          aria-hidden="true"
          className={cn(
            'absolute inset-0 h-[18px] w-[18px] transition-all duration-200',
            isLightMode ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-75 opacity-0'
          )}
        />
      </span>
    </button>
  )
}
