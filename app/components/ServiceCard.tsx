import React from 'react';
import Link from 'next/link';

interface ServiceCardProps {
  title: string;
  description: string;
  price: string;
  buttonText: string;
  icon: React.ReactNode;
  color: string;
  href: string;
}

const ServiceCard = ({ title, description, price, buttonText, icon, color, href }: ServiceCardProps) => {
  return (
    <div className="bg-[#ffffffb7] rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow max-w-sm mx-auto">
      <div className="flex justify-center mb-6">
        <div className={`w-20 h-20 rounded-full ${color} flex items-center justify-center`}>
          {icon}
        </div>
      </div>
      <h3 className="text-2xl font-bold text-[#113160d2] text-center mb-4">
        {title}
      </h3>
      <p className="text-[#091831c4] text-center mb-6 leading-relaxed">
        {description}
      </p>
      <div className="text-center mb-8">
        <div className="text-sm text-gray-500 mb-1">À partir de</div>
        <div className="text-2xl font-bold text-gray-800">{price}</div>
      </div>
      <Link href={href}>
        <button className="w-full bg-[#a9d97d] border-2 border-[#a9d97d] text-white py-3 px-6 rounded-lg hover:bg-white hover:text-[#a9d97d] transition-colors font-semibold">
          {buttonText}
        </button>
      </Link>
    </div>
  );
};

export default ServiceCard;
