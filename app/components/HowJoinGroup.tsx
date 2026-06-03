import MethodStep from "./MethodStep";
const HowJoinGroup: React.FC = () => {
  const steps = [
    {
      stepNumber: 1,
      title: 'Sélection',
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit.'
    },
    {
      stepNumber: 2,
      title: 'Démarrage',
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit.'
    },
    {
      stepNumber: 3,
      title: 'Progression',
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit.'
    },
    {
  stepNumber: 4,
  title: 'Réussite',
  description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit.'
}
  ];

  return (
    <section className="py-16 ">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-4xl">⚙</span>

            <h2 className="text-2xl font-bold text-[#113160d2]">Comment Intégrer Un Groupe ?</h2>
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
export default HowJoinGroup;