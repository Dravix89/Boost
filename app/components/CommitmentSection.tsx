import { CheckCircle, Users, Phone, Award } from 'lucide-react';
import CommitmentCard from './CommitmentCard';
import Image from 'next/image';


interface CommitmentData {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface QualityCommitmentsSectionProps {
  commitments?: CommitmentData[];
}

const CommitmentSection: React.FC<QualityCommitmentsSectionProps> = ({ commitments }) => {
  const defaultCommitments: CommitmentData[] = [
    {
      icon: <CheckCircle className="w-8 h-8 text-green-500" />,
      title: "Assurance",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed."
    },
    {
      icon: <Users className="w-8 h-8 text-blue-700" />,
      title: "Accompagnement",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed."
    },
    {
      icon: <Phone className="w-8 h-8 text-gray-700" />,
      title: "Assistance",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed."
    },
    {
      icon: <Award className="w-8 h-8 text-yellow-600" />,
      title: "Expertise",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed."
    }
  ];

  const commitmentsToShow = commitments && commitments.length > 0 ? commitments : defaultCommitments;

  return (
    <section className="py-16 bg-transparent" style={{ boxShadow: "#fcfcfc43 0px 20px 40px -4px inset, #ffffff45 0px -20px 40px -4px inset" }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
         <div className="flex items-center justify-center gap-3 mb-4">
          <Image src="/icon-exigences.png" alt="" width={50} height={50} />
          <h2 className="text-2xl font-bold text-[#113160d2]">
            Nos Exigences Qualité
          </h2>
        </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {commitmentsToShow.map((commitment, index) => (
            <CommitmentCard
              key={index}
              icon={commitment.icon}
              title={commitment.title}
              description={commitment.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};


export default CommitmentSection;