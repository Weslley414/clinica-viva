"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [0, -30])

  const trustBadges = [
    "CRM certificado",
    "Atendimento em até 24h",
    "Telemedicina disponível",
  ]

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-background pt-20"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Sua saúde merece o melhor cuidado
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-lg md:text-xl text-muted-foreground max-w-lg text-pretty"
            >
              Médicos especialistas, atendimento no mesmo dia e suporte 24h.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              {trustBadges.map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  {badge}
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                className="btn-shimmer cursor-pointer text-primary-foreground text-lg px-8 py-6 gap-2 hover:opacity-90 transition-opacity"
              >
                Agendar Consulta Grátis
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg cursor-pointer px-8 py-6 border-border hover:bg-accent hover:opacity-90 transition-opacity"
              >
                Ver especialidades
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            className="hidden lg:flex items-center justify-center relative"
          >
            {/* Radial gradient glow behind the image */}
            <div
              className="absolute inset-0 z-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(29,158,117,0.12) 0%, transparent 70%)",
              }}
            />

            <motion.div
              className="relative w-full max-w-md z-10"
              style={{ y: imageY }}
            >
              <Image
                src="https://images.unsplash.com/photo-1643297654416-05795d62e39c?w=600&q=80"
                alt="Doutora especialista da Clínica Viva"
                width={600}
                height={520}
                className="rounded-2xl object-cover hero-image-float"
                style={{ height: "520px" }}
                priority
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
