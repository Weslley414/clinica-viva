"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Heart, Sun, Bone, Brain, Baby, Stethoscope, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const specialties = [
  {
    icon: Heart,
    name: "Cardiologia",
    description: "Cuidado completo para o seu coração",
  },
  {
    icon: Sun,
    name: "Dermatologia",
    description: "Tratamentos para pele saudável",
  },
  {
    icon: Bone,
    name: "Ortopedia",
    description: "Especialistas em ossos e articulações",
  },
  {
    icon: Brain,
    name: "Neurologia",
    description: "Cuidado do sistema nervoso",
  },
  {
    icon: Stethoscope,
    name: "Ginecologia",
    description: "Saúde da mulher em primeiro lugar",
  },
  {
    icon: Baby,
    name: "Pediatria",
    description: "Atenção especial para os pequenos",
  },
]

export function Specialties() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="especialidades" ref={ref} className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Encontre o especialista ideal para você
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Nossa equipe conta com profissionais altamente qualificados em diversas áreas
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialties.map((specialty, index) => (
            <motion.div
              key={specialty.name}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
            >
              <Card className="group h-full border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 cursor-pointer bg-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <specialty.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground mb-1">
                        {specialty.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-3">
                        {specialty.description}
                      </p>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                        Agendar
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
