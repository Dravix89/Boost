import React from 'react';


interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBgColor: string;
}

const ValueCard: React.FC<ValueCardProps> = ({ icon, title, description, iconBgColor }) => {
  return (
    <div className="bg-[#ffffffb7] rounded-2xl p-6 shadow-sm border-t-4 border-[#e2d281c2] max-w-sm mx-auto">
      <div className={`w-16 h-16 ${iconBgColor} rounded-full flex items-center justify-center mb-4 mx-auto`}>
        {icon}
      </div>
      <h3 className="text-lg font-bold text-[#113160d2] text-center mb-3">
        {title}
      </h3>
      <p className="text-[#091831c4] text-base leading-relaxed text-center">
        {description}
      </p>
    </div>
  );
};
export default ValueCard;