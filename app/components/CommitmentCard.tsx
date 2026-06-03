import React from 'react';

interface CommitmentCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const CommitmentCard: React.FC<CommitmentCardProps> = ({ icon, title, description }) => {
  return (
    <div className="relative max-w-sm mx-auto">
      <div className="absolute right-2 w-full h-full bg-[#e2d281c2] rounded-2xl"></div>
      
      <div className="relative bg-[#ffffffb7] rounded-2xl p-6 shadow-sm border border-[#ffffffe2]">
       
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 flex items-center justify-center">
            {icon}
          </div>
        </div>
        
        <h3 className="text-base font-bold text-[#113160d2] text-center mb-3">
          {title}
        </h3>
        <p className="text-[#091831c4] text-sm leading-relaxed text-center">
          {description}
        </p>
      </div>
    </div>
  );
};

export default CommitmentCard;