'use client'

import { useRef, useState, type ReactNode } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { Linkedin, Mail } from 'lucide-react'

interface DockItem {
  id: string
  name: string
  href: string
  icon: ReactNode
  color: string
}

const dockItems: DockItem[] = [
  {
    id: 'email',
    name: 'Email',
    href: 'mailto:allenchun7@ucla.edu',
    icon: <Mail />,
    color: 'bg-blue-600',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/allenchun',
    icon: <Linkedin />,
    color: 'bg-[#0A66C2]',
  },
  {
    id: 'x',
    name: 'X',
    href: 'https://x.com/allenmchun',
    icon: (
      <img
        src="https://cdn.simpleicons.org/x/white"
        alt=""
        className="h-6 w-6"
      />
    ),
    color: 'bg-black border border-white/20',
  },
]

function DockIcon({
  item,
  mouseX,
}: {
  item: DockItem
  mouseX: MotionValue<number>
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isClicked, setIsClicked] = useState(false)

  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 }
    if (!Number.isFinite(value)) return 9999

    return value - bounds.x - bounds.width / 2
  })

  const widthSync = useTransform(distance, [-150, 0, 150], [50, 80, 50])
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 })

  const heightSync = useTransform(distance, [-150, 0, 150], [50, 80, 50])
  const height = useSpring(heightSync, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  })

  return (
    <motion.a
      ref={ref}
      href={item.href}
      target={item.id === 'email' ? undefined : '_blank'}
      rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
      aria-label={item.name}
      style={{ width, height }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={() => setIsClicked(true)}
      onMouseUp={() => setIsClicked(false)}
      className="relative flex aspect-square cursor-pointer items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
      whileTap={{ scale: 0.95 }}
    >
      <motion.span
        className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl text-white shadow-lg ${item.color}`}
        animate={{
          y: isClicked ? 2 : isHovered ? -8 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 17,
        }}
      >
        <motion.span
          className="flex [&_svg]:h-6 [&_svg]:w-6"
          animate={{
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{
            type: 'spring',
            stiffness: 400,
            damping: 17,
          }}
        >
          {item.icon}
        </motion.span>

        <motion.span
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent"
          animate={{
            opacity: isHovered ? 0.3 : 0.1,
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.span>

    </motion.a>
  )
}

export default function ContactDock() {
  const mouseX = useMotionValue(9999)

  return (
    <motion.div
      onMouseMove={(event) => mouseX.set(event.pageX)}
      onMouseLeave={() => mouseX.set(9999)}
      className="mx-auto flex h-20 items-end gap-4"
      initial={{ y: 100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 20,
        delay: 0.1,
      }}
    >
      {dockItems.map((item) => (
        <DockIcon key={item.id} item={item} mouseX={mouseX} />
      ))}
    </motion.div>
  )
}
