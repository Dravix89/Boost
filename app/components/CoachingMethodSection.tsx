import MethodStep from "./MethodStep";
import Image from 'next/image';

const CoachingMethodSection: React.FC = () => {
  const steps = [
    {
      stepNumber: 1,
      title: 'Bilan',
      description: 'Lorem ipsum dolor sit amet.'
    },
    {
      stepNumber: 2,
      title: 'Stratégie',
      description: 'Lorem ipsum dolor sit amet.'
    },
    {
      stepNumber: 3,
      title: 'Accompagnement',
      description: 'Lorem ipsum dolor sit amet.'
    },
    {
      stepNumber: 4,
      title: 'Résultats',
      description: 'Lorem ipsum dolor sit amet.'
    }
  ];

  return (
    <section className="py-16 ">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Image src="/icon-approche.png" alt="" width={50} height={50} />
            <h2 className="text-2xl font-bold text-[#113160d2]">Approche De Coaching</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <MethodStep
              key={index}
              stepNumber={step.stepNumber}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
export default CoachingMethodSection