const HowItWorksSection = () => {
  const steps = [
    {
      number: "1",
      title: "Accéder",
      description: "Lorem ipsum dolor sit amet consectetur."
    },
    {
      number: "2",
      title: "S’inscrire",
      description: "Lorem ipsum dolor sit amet consectetur."
    },
    {
      number: "3",
      title: "Choisir",
      description: "Lorem ipsum dolor sit amet consectetur."
    }
  ];

  return (
    <section className="py-16 bg-transparent">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-[#113160d2] mb-12">
          Ça Fonctionne Comment ?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-[#E2D281] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold text-[#113160d2] mb-2">
                {step.title}
              </h3>
              <p className="text-[#091831c4]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
