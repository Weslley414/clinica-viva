"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Vocês aceitam plano de saúde?",
    answer:
      "Sim! Trabalhamos com os principais planos de saúde do mercado, incluindo Amil, Bradesco Saúde, SulAmérica, Unimed, entre outros. Entre em contato para verificar se seu plano é aceito.",
  },
  {
    question: "Como funciona a telemedicina?",
    answer:
      "Nossa telemedicina funciona através de videochamada segura. Após agendar sua consulta online, você receberá um link por WhatsApp ou e-mail para acessar a sala virtual no horário marcado. É simples, prático e você pode fazer de qualquer lugar.",
  },
  {
    question: "Posso agendar para o mesmo dia?",
    answer:
      "Sim! Temos disponibilidade para consultas no mesmo dia em diversas especialidades. Basta verificar os horários disponíveis no momento do agendamento ou entrar em contato pelo WhatsApp para atendimento imediato.",
  },
  {
    question: "Qual o valor da consulta?",
    answer:
      "Os valores variam de acordo com a especialidade e modalidade (presencial ou telemedicina). Consultas a partir de R$ 150. Para valores específicos e condições de pagamento, entre em contato com nossa equipe.",
  },
  {
    question: "Como funciona o cancelamento?",
    answer:
      "Você pode cancelar ou remarcar sua consulta gratuitamente até 2 horas antes do horário agendado. Basta acessar o link de confirmação ou entrar em contato pelo WhatsApp. Não há taxas de cancelamento.",
  },
]

export function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="faq" ref={ref} className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Perguntas frequentes
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tire suas dúvidas sobre nossos serviços
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + index * 0.1, duration: 0.4 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-lg px-6 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left cursor-pointer font-semibold text-foreground hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
