import { GraduationCap, Heart, Rocket } from 'lucide-react';
import ValueCard from './ValueCard';
import Image from 'next/image';


interface ValuesData {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBgColor: string;
}

interface ValuesSectionProps {
  values?: ValuesData[];
}

const ValuesSection: React.FC<ValuesSectionProps> = ({ values }) => {
  const defaultValues: ValuesData[] = [
    {
      icon: <GraduationCap className="w-8 h-8 text-white" />,
      title: "Transmission",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
      iconBgColor: "bg-[#2669d4]"
    },
    {
      icon: <Heart className="w-8 h-8 text-white" />,
      title: "Bienveillance",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
      iconBgColor: "bg-[#a9d97d]"
    },
    {
      icon: <Rocket className="w-8 h-8 text-white" />,
      title: "Innovation",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
      iconBgColor: "bg-[#E2D281]"
    }
  ];

  const valuesToShow = values && values.length > 0 ? values : defaultValues;

  return (
    <section className="py-16 ">
      <div className="container mx-auto px-4">
      
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
          <Image src="/icon-value.png" alt="" width={50} height={50} />
          <h2 className="text-2xl font-bold text-[#113160d2]">
            Nos Engagements Fondamentaux
          </h2>
        </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {valuesToShow.map((value, index) => (
            <ValueCard
              key={index}
              icon={value.icon}
              title={value.title}
              description={value.description}
              iconBgColor={value.iconBgColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
export default ValuesSection;