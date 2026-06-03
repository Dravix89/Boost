import SpecialOffer from './SpecialOffer';

interface Professor {
  name: string;
  experience: string;
  avatarUrl?: string;
}

interface CourseHeaderProps {
  level: string;
  badgeText: string;
  title: string;
  description: string;
  rating: string;
  ratingCount: number;
  studentCount: number;
  duration: string;
  keyPoints: string[];
  specialOffer: {
    discountPercent: number;
    professor: Professor;
    onReserveClick: () => void;
  };
}

export default function CourseHeader({
  level,
  badgeText,
  title,
  description,
  rating,
  ratingCount,
  studentCount,
  duration,
  keyPoints,
  specialOffer,
}: CourseHeaderProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start mb-8 mt-10">
     
      <div className="md:col-span-2 space-y-6 min-w-0">
        <span className="inline-block px-3 py-1 text-sm text-[#2669d4] border border-[#2669d4] rounded-md">
          📕 {badgeText}
        </span>

        <h1 className="text-3xl font-bold text-[#113160d2] leading-snug">{title}</h1>

        <p className="text-[#091831c4] ">{description}</p>

        <div className="flex flex-wrap gap-6 text-sm text-[#091831c4]">
          <div>⭐ {rating} ({ratingCount} avis)</div>
          <div>👥 {studentCount} élèves inscrits</div>
          <div>⏳ {duration}</div>
        </div>

        <div>
          <h2 className="text-[#113160d2] font-semibold mb-3">Ce que vous apprendrez</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-[#091831c4] ">
            {keyPoints.map((point, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span >✔</span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    
      <div className="md:col-span-1 self-start w-full">
      
        <div className="w-full max-w-sm mx-auto md:mx-0">
          <SpecialOffer
            discountPercent={specialOffer.discountPercent}
            professor={specialOffer.professor}
            onReserveClick={specialOffer.onReserveClick}
          />
        </div>
      </div>
    </div>
  );
}
