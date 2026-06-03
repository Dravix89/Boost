import { LucideIcon } from 'lucide-react';
import React from 'react';

interface BenefitCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  colorClass: string; 
}

const BenefitCard: React.FC<BenefitCardProps> = ({ icon: Icon, title, description, colorClass }) => {
  return (
    <div className={`p-6 rounded-lg shadow-md border ${colorClass} flex flex-col items-center text-center max-w-sm mx-auto`}>
      <div className={`w-16 h-16 rounded-full ${colorClass} flex items-center justify-center mb-4 shadow-lg`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-700 leading-relaxed">{description}</p>
    </div>
  );
};

export default BenefitCard;
