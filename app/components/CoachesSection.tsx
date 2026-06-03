'use client';
import {useState} from 'react';
import CoachCard from './CoachCard';
import Pagination from './Pagination';
import Image from 'next/image';

const CoachesSection: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 2;
  
  const coaches = [
    {
      imageUrl: 'https://images.unsplash.com/photo-1562788869-4ed32648eb72?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2Zlc3NvcnxlbnwwfHwwfHx8MA%3D%3D',
      name: 'Julien Laurent',
      title: "Psychologue de l'éducation",
      rating: 4.9,
      numCoached: 200,
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
      tags: ['Méthodologie', 'Gestion du stress'],
      rate: 'XX€/h',
      isAvailable: true
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fHByb2Zlc3NvcnxlbnwwfHwwfHx8MA%3D%3D',
      name: 'Mathilde Dubois',
      title: 'Coach en développement personnel',
      rating: 4.8,
      numCoached: 150,
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
      tags: ['Organisation', 'Motivation'],
      rate: 'XX€/h',
      isAvailable: true
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fHByb2Zlc3NvcnxlbnwwfHwwfHx8MA%3D%3D',
      name: 'Ju Martin',
      title: 'Coach en Leadership',
      rating: 4.7,
      numCoached: 180,
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
      tags: ['Leadership', 'Gestion d\'équipe'],
      rate: 'XX€/h',
      isAvailable: false
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1544168190-79c17527004f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjN8fHByb2Zlc3NvcnxlbnwwfHwwfHx8MA%3D%3D',
      name: 'Pierre Lefèvre',
      title: 'Expert en Bien-être',
      rating: 5.0,
      numCoached: 120,
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
      tags: ['Bien-être', 'Santé mentale'],
      rate: 'XX€/h',
      isAvailable: true
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1602133187081-4874fdbd555c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fHByb2Zlc3NvcnxlbnwwfHwwfHx8MA%3D%3D',
      name: 'Tom Ross',
      title: 'Psychologue Clinique',
      rating: 4.6,
      numCoached: 250,
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
      tags: ['Thérapie', 'Émotions'],
      rate: 'XX€/h',
      isAvailable: true
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      name: 'Alexandre Moreau',
      title: 'Coach Sportif Mental',
      rating: 4.9,
      numCoached: 90,
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
      tags: ['Sport', 'Performance'],
      rate: 'XX€/h',
      isAvailable: true
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150&h=150&fit=crop&crop=face',
      name: 'Laura Bertrand',
      title: 'Coach en Carrière',
      rating: 4.8,
      numCoached: 300,
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
      tags: ['Carrière', 'Transition'],
      rate: 'XX€/h',
      isAvailable: false
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face',
      name: 'Thomas Girard',
      title: 'Développeur Personnel',
      rating: 4.7,
      numCoached: 110,
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
      tags: ['Productivité', 'Développement'],
      rate: 'XX€/h',
      isAvailable: true
    }
  ];

  const totalPages = Math.ceil(coaches.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const currentCoaches = coaches.slice(startIndex, startIndex + pageSize);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <section className="py-16" style={{ boxShadow: "#fcfcfc43 0px 20px 40px -4px inset, #ffffff45 0px -20px 40px -4px inset" }}>
      <div className="container mx-auto px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
          <Image src="/icon-experts.png" alt="" width={50} height={50} />
          <h2 className="text-3xl font-bold text-[#113160d2]">Nos Experts En Coaching</h2>
        </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {currentCoaches.map((coach, index) => (
            <CoachCard
              key={index}
              imageUrl={coach.imageUrl}
              name={coach.name}
              title={coach.title}
              rating={coach.rating}
              numCoached={coach.numCoached}
              description={coach.description}
              tags={coach.tags}
              rate={coach.rate}
              isAvailable={coach.isAvailable}
            />
          ))}
        </div>
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default CoachesSection;