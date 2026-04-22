"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { X, Check, ArrowRight } from "lucide-react"

export function PainSolution() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const pains = [
    "Filas intermináveis",
    "Atendimento frio e impessoal",
    "Difícil agendar online",
  ]

  const solutions = [
    "Consulta no mesmo dia",
    "Médicos que te ouvem de verdade",
    "Agendamento em 2 minutos",
  ]

  return (
    <section ref={ref} className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center text-foreground mb-16 text-balance"
        >
          Chega de esperar semanas por uma consulta
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {/* Pain Points */}
          <div className="space-y-6">
            {pains.map((pain, index) => (
              <motion.div
                key={pain}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-destructive/5 border border-destructive/10"
              >
                <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0">
                  <X className="w-5 h-5 text-destructive" />
                </div>
                <span className="text-foreground font-medium">{pain}</span>
              </motion.div>
            ))}
          </div>

          {/* Arrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="hidden md:flex justify-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <ArrowRight className="w-8 h-8 text-primary" />
            </div>
          </motion.div>

          {/* Solutions */}
          <div className="space-y-6">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.15, duration: 0.5 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <span className="text-foreground font-medium">{solution}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
