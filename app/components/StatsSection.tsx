const StatsSection = () => {
  const stats = [
    {
      number: "5300+",
      label: "Élèves accompagnés",
      color: "text-[#2669d4]"
    },
    {
      number: "60+",
      label: "Professeurs experts",
      color: "text-[#a9d97d]"
    },
    {
      number: "97%",
      label: "Taux de réussite",
      color: "text-[#E2D281]"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-[#2669d480] to-[#a9d97d8b]">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`text-4xl font-bold ${stat.color} mb-2`} style={{WebkitTextStroke: '0.5px white'}}>
               {stat.number}
              </div>
              <div className="text-white">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
