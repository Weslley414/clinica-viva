"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const availableSlots = [
  { specialty: "Cardiologia", slots: 3 },
  { specialty: "Dermatologia", slots: 5 },
  { specialty: "Ortopedia", slots: 2 },
]

export function UrgencyCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 md:py-24 bg-primary relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-primary-foreground mb-8 text-balance"
          >
            Vagas disponíveis esta semana
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mb-10"
          >
            {availableSlots.map((slot, index) => (
              <motion.div
                key={slot.specialty}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-5 py-3"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  className="w-3 h-3 rounded-full bg-green-400"
                />
                <span className="text-primary-foreground font-medium">
                  {slot.specialty}
                </span>
                <span className="text-primary-foreground/70">
                  {slot.slots} vagas
                </span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="inline-block rounded-xl"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-10 cursor-pointer py-7 gap-2 relative z-10"
            >
              Garantir Minha Consulta Agora
              <ArrowRight className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
