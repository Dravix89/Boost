import React from 'react';
import HeroSection from '../components/HeroSection';
import CTASection from '../components/CTASection';
import TestimonialsSection from '../components/TestimoialsSection';
import HowJoinGroup from '../components/HowJoinGroup';
import WhyGroupSection from '../components/WhyGroupSection';
import Question from '../components/Questions';
import AvailableGroupsSection from '../components/AvailableGroupsSection';
import NextImage from 'next/image';

interface Testimonial {
  quote: string;
  studentName: string;
  studentAge: number;
  studentLevel: string;
  coachName: string;
}

interface Question {
    question: string;
    answer: string;
}

const coachingTestimonials: Testimonial[] = [
   {
      quote: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt.",
      studentName: "David",
      studentAge: 18,
      studentLevel: "Terminale",
      coachName: "Sophie Martin"
    },
    {
      quote: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt.",
      studentName: "Antoine",
      studentAge: 19,
      studentLevel: "Prépa",
      coachName: "Marc Dubois"
    }
];

const questions: Question[] = [
{
    question: "Lorem ipsum dolor sit amet consectetur ?",
    answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor."
},
{
    question: "Lorem ipsum dolor sit amet consectetur ?",
    answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor."
},
{
    question: "Lorem ipsum dolor sit amet consectetur ?",
    answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor."
},
]

const GroupePage: React.FC = () => {
  return (
    <div className="space-y-0">
   <HeroSection
  title="Cours En Groupe"
  subtitle="Apprentissage en groupe dans un cadre stimulant et enrichissant."
  backgroundClass="bg-gradient-to-br from-wasabi-50 to-blue-50"
  primaryButton={{
    text: (
      <span className="flex items-center justify-center gap-2">
        <NextImage src="/icons-commencer.png" alt="" width={25} height={25} />
        Rejoindre Un Groupe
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

     

      <HowJoinGroup />
       <AvailableGroupsSection />
      <WhyGroupSection/>
      <Question questions={questions} />

     <TestimonialsSection testimonials={coachingTestimonials} />
      <CTASection
        title="Rejoignez Boost"
        subtitle="Plus de 600 élèves avancent déjà ensemble vers leurs objectifs."
       primaryButton={{
          text: (
            <span className="flex items-center justify-center gap-2">
              <NextImage src="/icons-commencer.png" alt="" width={25} height={25} />
              Rejoindre Un Groupe
            </span>
          ),
          href: "/contact"
        }}
        backgroundClass="bg-gradient-to-br from-wasabi-50 to-blue-50"
      />
    </div>
  );
};

export default GroupePage;
