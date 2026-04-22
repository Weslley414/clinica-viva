import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { StatsBar } from "@/components/landing/stats-bar"
import { PainSolution } from "@/components/landing/pain-solution"
import { Specialties } from "@/components/landing/specialties"
import { HowItWorks } from "@/components/landing/how-it-works"
import { DoctorTeam } from "@/components/landing/doctor-team"
import { Testimonials } from "@/components/landing/testimonials"
import { UrgencyCTA } from "@/components/landing/urgency-cta"
import { FAQ } from "@/components/landing/faq"
import { Footer } from "@/components/landing/footer"
import { WhatsAppFAB } from "@/components/landing/whatsapp-fab"
import { NotificationBar } from "@/components/landing/notification-bar"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <PainSolution />
        <Specialties />
        <HowItWorks />
        <DoctorTeam />
        <Testimonials />
        <UrgencyCTA />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFAB />
      <NotificationBar />
    </>
  )
}
