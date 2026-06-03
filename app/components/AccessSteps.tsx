interface Step {
  number: number;
  title: string;
  description?: string;
  colorClass: string;
}

interface AccessStepsProps {
  steps: Step[];
}

export default function AccessSteps({ steps }: AccessStepsProps) {
  const getStepStyles = (step: Step) => {
    if (step.colorClass.includes('bg-')) {
      return `${step.colorClass} border-0`;
    } else {
      return `bg-white border-2 ${step.colorClass}`;
    }
  };
  const getVerticalOffset = (index: number) => {
    return index % 2 === 0 ? "mt-0" : "mt-0 sm:mt-16";
  };

  return (
    <section className="mb-10 px-4">
      <h2 className="text-lg font-semibold mb-12 text-[#113160d2]">
        Accéder aux cours sur la plateforme : 
      </h2>
      
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-8 sm:gap-0 w-full max-w-full mx-auto relative px-2 sm:px-2">
        {steps.map((step, index) => (
          <div 
            key={step.number} 
            className={`flex flex-col items-center text-center flex-1 ${getVerticalOffset(index)} w-full sm:w-auto`}
          >
        
            <div className={`
              relative px-2 py-4 rounded-4xl min-h-[100px] w-full sm:max-w-[160px]
              flex flex-col items-center justify-center text-center
              shadow-lg transition-all duration-200 mx-auto
              ${getStepStyles(step)}
            `}>
            
              <div className={`
                text-xl md:text-2xl font-bold mb-2
                ${step.colorClass.includes('bg-') ? 'text-white' : step.colorClass.split(' ').find(c => c.startsWith('text-')) || 'text-wasabi-400'}
              `}>
                {step.number}
              </div>
              
              <div className={`
                text-[8px] md:text-[10px] font-bold leading-tight uppercase tracking-wide
                ${step.colorClass.includes('bg-') ? 'text-white' : step.colorClass.split(' ').find(c => c.startsWith('text-')) || 'text-gray-600'}
              `}>
                {step.title}
              </div>
              {step.description && (
                <div className={`
                  text-[10px] md:text-xs mt-1 leading-tight
                  ${step.colorClass.includes('bg-') ? 'text-white' : step.colorClass.split(' ').find(c => c.startsWith('text-')) || 'text-gray-600'}
                `}>
                  {step.description}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}