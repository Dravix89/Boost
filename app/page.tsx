import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import StatsSection from './components/StatsSection';
import HowItWorksSection from './components/HowItWorksSection';
import CTASection from './components/CTASection';
import NextImage from 'next/image';

export default function Home() {
  return (
    <>
     
      <HeroSection
        title="Réussissez Dès Maintenant"
        subtitle="Soutien personnalisé et coaching individuel adapté à vos besoins."
        backgroundClass="bg-transparent"
        primaryButton={{
          text: <span className="flex items-center justify-center gap-2">
            <NextImage src="/icons-commencer.png" width={25} height={25} alt="" />Commencer Maintenant</span>,
          href: "/cours"
        }}
        secondaryButton={{
          text: <span className="flex items-center justify-center gap-2"><NextImage src="/icons-consulter.png" width={25} height={25} alt="" />Consultation Gratuite</span>,
          href: "/contact"
        }}
       />

      <ServicesSection />
      <StatsSection />
      <HowItWorksSection />

      <CTASection
        title="Prêt À Monter En Niveau ?"
        subtitle="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod."
        backgroundClass="bg-transparent"
        primaryButton={{
          text: "Commencer Aujourd'hui",
          href: "/cours"
        }}
       
      />
    </>
  );
}
