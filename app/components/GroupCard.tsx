import React from 'react';
import { Star, User, Clock, Video, MapPin } from 'lucide-react';
import Image from 'next/image';

interface GroupCardProps {
  id: string;
  subject: string;
  title: string;
  description: string;
  professor: string;
  rating: number;
  schedule: string;
  format: string;
  enrolled: number;
  price: string;
  discount: string;
  status: 'available' | 'new' | 'starting-soon' | 'full';
  statusText: string;
  buttonText: string;
  buttonVariant: 'primary' | 'secondary' | 'waiting';
}

const GroupCard: React.FC<GroupCardProps> = ({
  id,
  subject,
  title,
  description,
  professor,
  rating,
  schedule,
  format,
  enrolled,
  price,
  discount,
  status,
  statusText,
  buttonText,
  buttonVariant
}) => {
  const getStatusBadge = () => {
    switch (status) {
      case 'available':
        return <span className="bg-[#2669d4] text-white px-2 sm:px-3 py-1 rounded-full text-xs font-medium w-full text-center block">{statusText}</span>;
      case 'new':
        return <span className="bg-[#2669d4] text-white px-2 sm:px-3 py-1 rounded-full text-xs font-medium w-full text-center block">{statusText}</span>;
      case 'starting-soon':
        return <span className="bg-[#2669d4] text-white px-2 sm:px-3 py-1 rounded-full text-xs font-medium w-full text-center block">{statusText}</span>;
      case 'full':
        return <span className="bg-[#2669d4] text-white px-2 sm:px-3 py-1 rounded-full text-xs font-medium w-full text-center block">{statusText}</span>;
      default:
        return null;
    }
  };

  const getButtonStyle = () => {
    switch (buttonVariant) {
      case 'primary':
        return 'bg-[#2669d4] border-2 border-[#E2D281] text-[#E2D281] hover:bg-[#ffffffeb] hover:text-[#E2D281] hover:text-[#E2D281]';
      case 'secondary':
        return 'bg-[#2669d4] border-2 border-[#E2D281] text-[#E2D281] hover:bg-[#ffffffeb] hover:text-[#E2D281] hover:text-[#E2D281]';
      case 'waiting':
        return 'bg-[#2669d4] border-2 border-[#E2D281] text-[#E2D281] hover:bg-[#ffffffeb] hover:text-[#E2D281] hover:text-[#E2D281]';
      default:
        return 'bg-[#2669d4] border-2 border-[#E2D281] text-[#E2D281] hover:bg-[#ffffffeb] hover:text-[#E2D281] hover:text-[#E2D281]';
    }
  };

  return (
    <div className="bg-[#ffffffb7] rounded-lg border-2 border-[#ffffffe2] p-4 sm:p-6 relative overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
        <div className="flex-1">
          <div className="flex items-start mb-3 sm:mb-4 mt-8 md:mt-0">
            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded mr-2 sm:mr-3 flex-shrink-0 flex items-center justify-center">
              <span className="text-xs sm:text-sm font-bold text-[#113160d2]">{id}</span>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-[#113160d2] text-base sm:text-lg mb-1">{subject} {title}</h3>
            </div>
          </div>
          <div className="mb-3 sm:mb-4">
            <p className="text-[#091831c4] text-sm leading-relaxed">{description}</p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-2 mb-3 sm:mb-4">
            <div className="flex items-center">
              <User className="w-4 h-4 text-[#a9d97d] mr-2 flex-shrink-0" />
              <div>
                <span className="text-xs sm:text-sm font-medium text-[#091831c4]">Professeur:</span>
                <div className="text-xs sm:text-sm text-[#091831c4]">{professor}</div>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${i < rating ? 'text-[#E2D281] fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                  <span className="text-xs text-[#091831c4] ml-1">({rating}/5 avis)</span>
                </div>
              </div>
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 text-[#2669d4] mr-2 flex-shrink-0" />
              <div>
                <span className="text-xs sm:text-sm font-medium text-[#091831c4]">Horaire:</span>
                <div className="text-xs sm:text-sm text-[#091831c4]">{schedule}</div>
              </div>
            </div>
            <div className="flex items-center">
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-xs sm:text-sm font-medium text-[#091831c4]">Format:</span>
                  {format.includes('Présentiel') && (
                    <MapPin className="w-4 h-4 text-[#E2D281] flex-shrink-0" />
                  )}
                  {format.includes('Visio') && (
                    <Video className="w-4 h-4 text-[#E2D281] flex-shrink-0" />
                  )}
                </div>
                <div className="text-xs sm:text-sm text-[#091831c4]">{format}</div>
              </div>
            </div>
          </div>
          <div className="flex items-center">
        <Image src="/icon-inscrits.png" alt="" width={20} height={20} />
        <span className="text-xs sm:text-sm text-[#091831c4] ml-2">{enrolled} élèves inscrits</span>
      </div>
        </div>
 <div className="flex flex-col items-center w-full lg:w-auto lg:min-w-[200px] lg:max-w-[200px] mt-4 lg:mt-0">
  <div className="w-full max-w-[200px] mb-3">
  {getStatusBadge()}
</div>
  <div className="bg-[#E2D281] rounded-lg p-3 sm:p-4 w-full max-w-[200px] lg:max-w-none mb-3 sm:mb-4">
    <div className="text-center">
      <div className="text-xl sm:text-2xl font-bold mb-1 text-[#091831c4]">{price} €</div>
      <div className="text-xs sm:text-sm text-[#091831c4] mb-1 line-through">—€/h en individuel</div>
      <div className="text-xs sm:text-sm font-medium text-[#091831c4]">{discount}</div>
    </div>
  </div>
  <button className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium text-xs sm:text-sm transition-colors flex items-center gap-2 w-full max-w-[200px] lg:max-w-none justify-center ${getButtonStyle()}`}>
    <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
    {buttonText}
  </button>
     </div>
      </div>
    </div>
  );
};

export default GroupCard;