'use client';
import Image from 'next/image';

import { useState } from 'react';
import HeroSection from '../components/HeroSection';
import CTASection from '../components/CTASection';
import FilterTabs from '../components/FilterTabs';

interface Course {
  id: number;
  title: string;
  description: string;
  price: number;
  duration: string;
  level: string;
  image: string;
  category: string;
  rating: string;
}

const courses: Course[] = [
  {
    id: 1,
    title: "Mathématiques - Terminale",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing.",
    price: 299,
    duration: " 🕔3 mois",
    level: "Terminale",
    image: "/img-math.jpg",
    category: "Mathématiques",
    rating: "4.8/5 (127 avis)",
   
  },
  {
    id: 2,
    title: "Physique-Chimie - 1ère",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing.",
    price: 279,
    duration: " 🕔2 mois",
    level: "1ère",
    image: "/img-phy.jpg",
    category: "Sciences",
    rating: "4.6/5 (98 avis)",
  
  },
  {
    id: 3,
    title: "Anglais Conversationnel",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing.",
    price: 199,
    duration: " 🕔2 mois",
    level: "Tous niveaux",
    image: "/img-ang.jpg",
    category: "Langues",
    rating: "4.9/5 (150 avis)",
  
  },
  {
    id: 4,
    title: "Français - Préparation BAC",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing.",
    price: 349,
    duration: "🕔4 mois",
    level: "Terminale",
    image: "/img-fr.jpg",
    category: "Français",
    rating: "4.7/5 (110 avis)",
  
  },
  {
    id: 5,
    title: "Mathématiques - Terminale",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing.",
    price: 299,
    duration: "🕔3 mois",
    level: "Terminale",
    image: "/img-math.jpg",
    category: "Mathématiques",
    rating: "4.8/5 (127 avis)",
   
  },
  {
    id: 6,
    title: "Allemand - Terminale",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing.",
    price: 259,
    duration: "🕔3 mois",
    level: "Terminale",
    image: "/img-alle.jpg",
    category: "Langues",
    rating: "4.5/5 (85 avis)",
  
  },
  {
    id: 7,
    title: "Histoire-Géographie",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing.",
    price: 229,
    duration: "🕔2 mois",
    level: "1ère/Terminale",
    image: "/img-hist.jpg",
    category: "Histoire",
    rating: "4.4/5 (76 avis)",
   
  },
  {
    id: 8,
    title: "SVT - Sciences de la Vie",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing.",
    price: 289,
    duration: "🕔3 mois",
    level: "Terminale",
    image: "/img-svt.jpg",
    category: "Sciences",
    rating: "4.6/5 (92 avis)",
   
  },
  {
    id: 9,
    title: "Philosophie - Terminale",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing.",
    price: 199,
    duration: "🕔2 mois",
    level: "Terminale",
    image: "/img-philo.jpg",
    category: "Philosophie",
    rating: "4.3/5 (65 avis)" ,
  
  }
];

const ITEMS_PER_PAGE = 6;

export default function CoursPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [selectedLevel, setSelectedLevel] = useState('Tous');

  const categories = ['Tous', ...Array.from(new Set(courses.map(course => course.category)))];


  const levels = ['Tous', ...Array.from(new Set(courses.map(course => course.level)))];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'Tous' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'Tous' || course.level === selectedLevel;
    return matchesCategory && matchesLevel;
  });

  const totalPages = Math.ceil(filteredCourses.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCourses = filteredCourses.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    document.getElementById('cours-list')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSelectedCategory('Tous');
    setSelectedLevel('Tous');
    setCurrentPage(1);
  };

  const filters = [
    {
      name: 'category',
      label: (
    <span className="flex items-center gap-1">
      <Image src="/matiere-icon.png" alt="Matières" width={35} height={35} />
      Matières
    </span>
    ),
      options: categories.map(cat => ({ value: cat, label: cat })),
      value: selectedCategory,
      onChange: setSelectedCategory
    },
    {
      name: 'level',
          label: (
    <span className="flex items-center gap-1">
      <Image src="/niveau-icon.png" alt="Matières" width={35} height={35} />
      Niveaux
    </span>
    ),
      options: levels.map(level => ({ value: level, label: level })),
      value: selectedLevel,
      onChange: setSelectedLevel
    }
  ];

  return (
    <div className="min-h-screen">
      <HeroSection
        title="Cours & Accompagnements"
        subtitle={
          <>
            Le bon accompagnement pour atteindre vos objectifs.
            <br />
            Chaque étape franchie avec les bons outils et les bonnes personnes.
            <br />
            Votre réussite commence ici, aujourd'hui.
          </>
        }
        backgroundClass="bg-transparent"
      />

    <div id="cours-list">
      <FilterTabs
        title="Filtrer les cours"
        filters={filters}
        courses={paginatedCourses}
        resultsCount={filteredCourses.length}
        onReset={handleResetFilters}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        emptyMessage="Aucun cours trouvé pour ces critères."
        emptyAction={{
          label: "Voir tous les cours",
          onClick: handleResetFilters
        }}
      />
    </div>

   
      <CTASection
        title="Un Besoin Spécifique ?"
        subtitle="Contactez-nous pour un accompagnement personnalisé."
        backgroundClass="bg-transparent"
        primaryButton={{
          text: (
          <span className="flex items-center justify-center gap-2">
            <Image src="/phone-icon.png" alt="" width={23} height={23} />
            Demande Personnalisée
          </span>
         ),
          href: "/contact"
        }}
      />
    </div>
    );
  }
