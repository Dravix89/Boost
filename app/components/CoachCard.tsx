import React from 'react';
import { Star } from 'lucide-react';
import NextImage from 'next/image';


interface CoachCardProps {
  imageUrl: string;
  name: string;
  title: string;
  description: string;
  rating: number;
  numCoached: number;
  tags: string[];
  rate: string;
  isAvailable: boolean;
}

const CoachCard: React.FC<CoachCardProps> = ({ 
  imageUrl, 
  name, 
  title, 
  description, 
  rating, 
  numCoached, 
  tags, 
  rate, 
  isAvailable 
}) => {
  
  return (
    <div className="bg-[#ffffffb7] rounded-2xl p-6 shadow-sm border border-[#2669d4a0] w-full">
<div className="flex items-center gap-4 mb-4">
    <img
      src={imageUrl || '/default-avatar.png'}
      alt={name}
      className="w-16 h-16 rounded-full object-cover flex-shrink-0"
    />
    <div className="flex-1 min-w-0">
      <div className="flex flex-wrap items-center gap-2 mb-1">
        <h3 className="font-bold text-[#113160d2] text-lg truncate">{name}</h3>
        {isAvailable && (
          <div className="flex items-center gap-1 text-xs text-[#cdff9e] bg-[#2669d4dc] px-2 py-1 rounded-full flex-shrink-0">
            <div className="w-2 h-2 bg-[#cdff9e] rounded-full"></div>
            Disponible
          </div>
        )}
      </div>
      <p className="text-[#091831c4] text-sm mb-2">{title}</p>
      <div className="flex items-center gap-1 flex-wrap">
        <Star className="w-4 h-4 fill-[#E2D281] text-[#E2D281]" />
        <span className="font-semibold text-sm text-gray-500">{rating}/5</span>
        <span className="text-[#091831c4] text-sm">• {numCoached}+ élèves coachés</span>
      </div>
    </div>
  </div>
      <p className="text-[#091831c4] text-sm leading-relaxed mb-4">
        {description}
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag, index) => (
          <span 
            key={index}
            className="bg-[#E2D281] text-white text-sm px-3 py-1 rounded-full font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <div className="text-lg font-bold text-gray-900">
          {rate}
        </div>
        
         <button className="bg-[#2669d4] border-2 border-[#E2D281] hover:bg-white hover:text-[#E2D281] text-white px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors">
        <NextImage src="/icons-commencer.png" alt="" width={20} height={20} />
        Réservez
      </button>
      </div>
    </div>
  );
};
export default CoachCard;