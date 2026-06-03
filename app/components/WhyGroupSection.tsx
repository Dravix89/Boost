import React from 'react';
import { Wallet, Users,  Equal } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface BenefitCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  colorClass: string;
}

const BenefitCard: React.FC<BenefitCardProps> = ({ icon: Icon, title, description, colorClass }) => {
  return (
    <div className="flex flex-col items-center text-center p-6">
      <div className={`w-20 h-20 rounded-full ${colorClass} flex items-center justify-center mb-4 shadow-lg`}>
         <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-lg font-bold mb-3 text-[#113160d2]">{title}</h3>
      <p className="text-[#091831c4] text-sm leading-relaxed max-w-xs ">{description}</p>
    </div>
  );
};

const WhyGroupSection = () => {
  const benefits = [
    {
      icon: Wallet,
      title: 'Compétitif',
      description: 'Ipsum dolor lorem magna',
      colorClass: 'bg-[#2669d4] text-white border-teal-400'
    },
    {
      icon: Users,
      title: 'Motivant',
      description: 'Ipsum dolor lorem magna',
      colorClass: 'bg-[#a9d97d] text-white border-wasabi-400'
    },
    {
      icon: Equal,
      title: 'Équilibré',
      description: 'Ipsum dolor lorem magna',
      colorClass: 'bg-[#E2D281] text-white border-yellow-300'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-wasabi-50 to-blue-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-[#113160d2] mb-12">
          Pourquoi Choisir Les Cours En Groupe ?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              colorClass={benefit.colorClass}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyGroupSection;