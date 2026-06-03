import React from 'react';
import HeroSection from '../components/HeroSection';
import WhyCoachingSection from '../components/WhyCoachingSection';
import CoachesSection from '../components/CoachesSection';
import CoachingMethodSection from '../components/CoachingMethodSection';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';
import TestimonialsSection from '../components/TestimoialsSection';
import NextImage from 'next/image';

interface Testimonial {
  quote: string;
  studentName: string;
  studentAge: number;
  studentLevel: string;
  coachName: string;
}

const coachingTestimonials: Testimonial[] = [
   {
      quote: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt.",
      studentName: "Paul",
      studentAge: 18,
      studentLevel: "Terminale",
      coachName: "Laurent Dupond"
    },
    {
      quote: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt.",
      studentName: "Lucas",
      studentAge: 19,
      studentLevel: "Prépa",
      coachName: "Thomas Dubois"
    }
];
const CoachingPage: React.FC = () => {
  return (
    <div className="space-y-0">
      <HeroSection
        title="Coaching Personnalisé"
        subtitle="Un accompagnement sur mesure pour réussir efficacement."
        backgroundClass="bg-transparent"
      primaryButton={{
      text: (
        <span className="flex items-center justify-center gap-2">
          <NextImage src="/icons-commencer.png" alt="" width={25} height={25} />
          Démarrer Mon Coaching
        </span>
      ),
      href: "/cours"
      }}
        secondaryButton={{
     text: (
    <span className="flex items-center justify-center gap-2">
      <NextImage src="/icons-consulter.png" alt="" width={25} height={25} />
      Consultation Gratuite
    </span>
     ),
      href: "/contact"
   }}
      />
      <WhyCoachingSection />
      <CoachesSection />
      <CoachingMethodSection />
     <TestimonialsSection testimonials={coachingTestimonials} />
      <CTASection
        title="Prêt À Passer Un Cap ?"
        subtitle="Consultation gratuite pour définir vos objectifs."
        primaryButton={{
          text: (
            <span className="flex items-center justify-center gap-2">
              <NextImage src="/icons-commencer.png" alt="" width={25} height={25} />
              Réservez Maintenant
            </span>
          ),
          href: "/contact"
        }}
        backgroundClass="bg-transparent"
        style={{ boxShadow: "#fcfcfc43 0px 20px 40px -4px inset, #ffffff45 0px -20px 40px -4px inset" }}
      />
    </div>
  );
};

export default CoachingPage;
