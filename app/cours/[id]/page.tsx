'use client';

import CourseHeader from "../../components/CourseHeader";
import SpecialOffer from "../../components/SpecialOffer";
import CourseOverview from "../../components/CourseOverview";
import Testimonials from "../../components/Testimonials";
import AccessSteps from "../../components/AccessSteps";

interface CourseDetailPageProps {
  params: {
    id: string;
  };
}

export default function CourseDetailPage({ params }: CourseDetailPageProps) {
 
  const course = {
    level: "Terminale",
    badgeText: "Sujet : ... - Niveau : ...",
    title: "Maîtrisez le ...... de ......",
    resume:"Lorem ipsum dolor sit amet consectetur elit sed do eiusmod tempor",
    description: "Dolor sit amet lorem ipsum consectetur adipiscing elit sed tempor aliqua. Lorem sit amet consectetur adipiscing elit.",
    keyPoints: [
      "Ipsum lorem dolor sit amet consectetur",
      "Ipsum lorem dolor sit amet consectetur",
      "Ipsum lorem dolor sit amet consectetur",
      "Ipsum lorem dolor sit amet consectetur"
    ],
    uniquePoints: [
      "Sit amet lorem ipsum dolor consectetur",
      "Sit amet lorem ipsum dolor consectetur",
      "Sit amet lorem ipsum dolor consectetur",
      "Sit amet lorem ipsum dolor consectetur"
    ],
    callToAction: "Intégrez le programme et évoluez rapidement !"
  };

  const specialOffer = {
    discountPercent: 20,
    professor: {
      name: "Prof. David Meunier",
      experience: "10 ans d'expérience",
      avatarUrl: "/prof.jpg"
    }
  };

  const testimonials = [
    {
      name: "Julie Morin",
      quote: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed eiusmod tempor.",
      avatarUrl: "/s1.jpg",
      rating: 5
    },
    {
      name: "Anne Leroy",
      quote: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed eiusmod tempor.",
      avatarUrl: "/s2.jpg",
      rating: 4
    },
    {
      name: "Sophie Meunier",
      quote: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed eiusmod tempor.",
      avatarUrl: "/s3.jpg",
      rating: 5
    }
  ];

  const accessSteps = [
    { number: 1, title: "INSCRIPTION", description: "", colorClass: "border-[#2669d4] text-[#2669d4]" },
    { number: 2, title: "SÉLECTION", description: "", colorClass: "bg-[#a9d97d] text-white" },
    { number: 3, title: "DEMANDE", description: "", colorClass: "border-[#E2D281] text-[#E2D281]" },
    { number: 4, title: "ACCORD", description: "", colorClass: "bg-[#a9d97d] text-white" },
    { number: 5, title: "PAIEMENT", description: "", colorClass: "border-[#2669d4] text-[#2669d4]" },
    { number: 6, title: "COURS", description: "", colorClass: "bg-[#a9d97d] text-white" },
    { number: 7, title: "CERTIFICAT", description: "", colorClass: "border-[#E2D281] text-[#E2D281]" }
  ];

  const handleReserveClick = () => {
    alert("Réservation en cours...");
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8 bg-[#ffffff80] min-h-screen mb-16 mt-8 rounded-[3rem]">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1">
          <CourseHeader
            level={course.level}
            badgeText={course.badgeText}
            title={course.title}
            description={course.resume}
            rating="4.9/5"
            ratingCount={127}
            studentCount={340}
            duration="Durée flexible"
            keyPoints={course.keyPoints}
            specialOffer={{
              discountPercent: specialOffer.discountPercent,
              professor: specialOffer.professor,
              onReserveClick: handleReserveClick,
            }}
          />
        </div>
      </div>

      <CourseOverview
        description={course.description}
        uniquePoints={course.uniquePoints}
        callToAction={course.callToAction}
      />
      <Testimonials testimonials={testimonials} />
      <AccessSteps steps={accessSteps} />
    </div>
  );
}
