"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const doctors = [
  {
    name: "Dr. Rafael Moreira",
    specialty: "Cardiologista",
    crm: "CRM/SP 123456",
    experience: "15 anos de experiência",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=80",
  },
  {
    name: "Dra. Camila Torres",
    specialty: "Dermatologista",
    crm: "CRM/SP 234567",
    experience: "12 anos de experiência",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&q=80",
  },
  {
    name: "Dr. Bruno Alves",
    specialty: "Ortopedista",
    crm: "CRM/SP 345678",
    experience: "18 anos de experiência",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&q=80",
  },
  {
    name: "Dra. Letícia Nunes",
    specialty: "Neurologista",
    crm: "CRM/SP 456789",
    experience: "10 anos de experiência",
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=300&q=80",
  },
  {
    name: "Dra. Ana Rodrigues",
    specialty: "Ginecologista",
    crm: "CRM/SP 567890",
    experience: "14 anos de experiência",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=300&q=80",
  },
  {
    name: "Dr. Felipe Costa",
    specialty: "Pediatra",
    crm: "CRM/SP 678901",
    experience: "8 anos de experiência",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&q=80",
  },
]

export function DoctorTeam() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="equipe" ref={ref} className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Nossa equipe de especialistas
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Profissionais dedicados e experientes prontos para cuidar de você
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
            >
              <Card className="border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 bg-card">
                <CardContent className="p-6 text-center">
                  <div className="relative w-20 h-20 mx-auto mb-4 group">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      width={80}
                      height={80}
                      className="rounded-full object-cover w-20 h-20 border-3 border-primary transition-transform duration-300 group-hover:scale-105"
                      style={{ borderWidth: "3px", borderColor: "var(--primary)" }}
                    />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-1">
                    {doctor.name}
                  </h3>
                  <p className="text-primary font-medium mb-2">{doctor.specialty}</p>
                  <p className="text-sm text-muted-foreground">{doctor.crm}</p>
                  <p className="text-sm text-muted-foreground">{doctor.experience}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
