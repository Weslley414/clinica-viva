"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useInView } from "framer-motion"

interface StatItemProps {
  value: number
  suffix: string
  label: string
  index: number
  isRating?: boolean
}

function StatItem({ value, suffix, label, index, isRating }: StatItemProps) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const increment = value / steps
      let current = 0
      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      className="text-center"
    >
      <div className="text-3xl md:text-4xl font-bold text-primary-foreground">
        {isRating ? (
          <>
            {count > 0 ? (count / 10).toFixed(1) : "0.0"}
            <span className="text-2xl">{suffix}</span>
          </>
        ) : (
          <>
            +{count.toLocaleString()}
            <span className="text-2xl">{suffix}</span>
          </>
        )}
      </div>
      <div className="text-primary-foreground/80 text-base md:text-lg mt-2">{label}</div>
    </motion.div>
  )
}

export function StatsBar() {
  const stats = [
    { value: 15, suffix: " Anos", label: "de experiência", isRating: false },
    { value: 20, suffix: "", label: "Especialistas", isRating: false },
    { value: 8000, suffix: "", label: "Pacientes atendidos", isRating: false },
    { value: 49, suffix: " no Google", label: "Avaliação", isRating: true },
  ]

  return (
    <section className="bg-gradient-to-r from-primary to-primary/90 py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              index={index}
              isRating={stat.isRating}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
