'use client';
import GroupCard from "./GroupCard";
import { useState } from "react";
import Pagination from "./Pagination";
const AvailableGroupsSection = () => {
  const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 3;
  const groups = [
    {
      id: "📐",
      subject: "Mathématiques",
      title: "Terminale S",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do.",
      professor: "Thomas John",
      rating: 4,
      schedule: "Lun 17h-19h, Jeu 17h-19h",
      format: "Présentiel + Visio",
      enrolled: 46,
      price: "00",
      discount: "Économie de 00% !",
      status: "available" as const,
      statusText: "DERNIÈRES PLACES",
      buttonText: "Préinscrire maintenant",
      buttonVariant: "primary" as const
    },
    {
      id: "📚",
      subject: "Anglais",
      title: "Conversation B2",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do.",
      professor: "Thomas John",
      rating: 4,
      schedule: "Lun 17h-19h, Jeu 17h-19h",
      format: "Présentiel + Visio",
      enrolled: 36,
      price: "00",
      discount: "Économie de 00% !",
      status: "new" as const,
      statusText: "NOUVEAU",
      buttonText: "Inscription anticipée",
      buttonVariant: "secondary" as const
    },
    {
      id: "🧪",
      subject: "Physique-Chimie",
      title: "1ère",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do.",
      professor: "Thomas John",
      rating: 4,
      schedule: "Lun 17h-19h, Jeu 17h-19h",
      format: "Présentiel + Visio",
      enrolled: 100,
      price: "",
      discount: "Places disponibles prochainement",
      status: "full" as const,
      statusText: "GROUPE COMPLET",
      buttonText: "Liste d'attente",
      buttonVariant: "waiting" as const
    },
     {
      id: "📚",
      subject: "Anglais",
      title: "Conversation B2",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do.",
      professor: "Thomas John",
      rating: 4,
      schedule: "Lun 17h-19h, Jeu 17h-19h",
      format: "Présentiel + Visio",
      enrolled: 36,
      price: "00",
      discount: "Économie de 00% !",
      status: "new" as const,
      statusText: "NOUVEAU",
      buttonText: "Inscription anticipée",
      buttonVariant: "secondary" as const
    },
  ];

  const totalPages = Math.ceil(groups.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const currentGroups = groups.slice(startIndex, startIndex + pageSize);

 const handlePageChange = (page: number) => {
  setCurrentPage(page);
  document.getElementById('groups-list')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="groups-list" className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center gap-3">
            
              <span className="text-4xl">📚</span>
    
            <h2 className="text-3xl font-bold text-[#113160d2]">
              Catalogue De Cours
            </h2>
          </div>
        </div>
        <div className=" max-w-6xl mx-auto space-y-6">
          {currentGroups.map((group, index) => (
            <GroupCard key={index} {...group} />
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

export default AvailableGroupsSection;