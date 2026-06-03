import React from 'react';

interface MethodStepProps {
  stepNumber: number;
  title: string;
  description: string;
}

const MethodStep: React.FC<MethodStepProps> = ({ stepNumber, title, description }) => {
  return (
    <div className="flex flex-col items-center text-center max-w-xs mx-auto">
      <div className="w-16 h-16 bg-[#E2D281] rounded-full flex items-center justify-center mb-4 shadow-sm">
        <span className="text-white text-xl font-bold">{stepNumber}</span>
      </div>
      <h3 className="text-lg font-bold text-[#113160d2] mb-2">{title}</h3>
      <p className="text-[#091831c4] text-base leading-relaxed">{description}</p>
    </div>
  );
};
export default MethodStep;