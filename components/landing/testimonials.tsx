"use client"

import { useRef, useCallback, useEffect, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"

const testimonials = [
  {
    name: "Mariana Silva",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    specialty: "Cardiologia",
    date: "15/03/2025",
    rating: 5,
    text: "Atendimento excepcional! A equipe é muito atenciosa e o Dr. Rafael explicou tudo com muita clareza. Me senti muito bem cuidada.",
  },
  {
    name: "Carlos Mendes",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    specialty: "Ortopedia",
    date: "10/03/2025",
    rating: 5,
    text: "Fiz minha cirurgia na Clínica Viva e a recuperação foi muito tranquila. Profissionais de altíssimo nível e estrutura moderna.",
  },
  {
    name: "Juliana Ferreira",
    image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&q=80",
    specialty: "Dermatologia",
    date: "08/03/2025",
    rating: 5,
    text: "Consulta por telemedicina foi muito prática. A Dra. Camila foi super atenciosa e já consegui resolver meu problema sem sair de casa.",
  },
  {
    name: "Roberto Lima",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    specialty: "Neurologia",
    date: "05/03/2025",
    rating: 5,
    text: "Excelente atendimento desde a recepção até a consulta. O médico foi muito atencioso e esclareceu todas as minhas dúvidas.",
  },
  {
    name: "Beatriz Souza",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
    specialty: "Pediatria",
    date: "01/03/2025",
    rating: 5,
    text: "Meus filhos adoram o Dr. Felipe! Ele tem muita paciência e carinho com as crianças. Recomendo a todos os pais.",
  },
]

export function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const autoplayPlugin = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })
  )

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [autoplayPlugin.current]
  )

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on("select", onSelect)
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi, onSelect])

  return (
    <section id="depoimentos" ref={ref} className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            O que nossos pacientes dizem
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A satisfação dos nossos pacientes é nossa maior conquista
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="relative group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Navigation arrows - visible on hover (desktop) */}
          <button
            onClick={scrollPrev}
            className={`absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full border-2 border-primary bg-background flex items-center justify-center transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            } hidden md:flex hover:bg-primary hover:text-primary-foreground`}
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollNext}
            className={`absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full border-2 border-primary bg-background flex items-center justify-center transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            } hidden md:flex hover:bg-primary hover:text-primary-foreground`}
            aria-label="Próximo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Carousel */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] md:flex-[0_0_calc(33.333%-16px)] min-w-0"
                >
                  <Card className="h-full border-border bg-card transition-all duration-500 ease-in-out">
                    <CardContent className="p-6">
                      <div className="flex gap-1 mb-4">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        &ldquo;{testimonial.text}&rdquo;
                      </p>

                      <div className="flex items-center gap-3 pt-4 border-t border-border">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={48}
                          height={48}
                          className="rounded-full object-cover w-12 h-12"
                          style={{ borderWidth: "2px", borderStyle: "solid", borderColor: "#E1F5EE" }}
                        />
                        <div>
                          <h4 className="font-semibold text-foreground text-sm">{testimonial.name}</h4>
                          <p className="text-xs text-muted-foreground">
                            {testimonial.specialty} - {testimonial.date}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === selectedIndex
                    ? "w-6 bg-primary"
                    : "bg-transparent border-2 border-muted-foreground/30 hover:border-primary"
                }`}
                aria-label={`Ir para depoimento ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center text-muted-foreground text-sm mt-6"
        >
          Baseado em +500 avaliações verificadas no Google ⭐
        </motion.p>
      </div>
    </section>
  )
}
