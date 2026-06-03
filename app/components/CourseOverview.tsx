interface CourseOverviewProps {
  description: string;
  uniquePoints: string[];
  callToAction: string;
}

export default function CourseOverview({
  description,
  uniquePoints,
  callToAction,
}: CourseOverviewProps) {
  return (
    <section className="bg-gradient-to-br from-wasabi-50 to-blue-50 p-6 rounded-xl mb-8 space-y-6">
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-[#113160d2]">📋 Aperçu du cours</h2>
        <p className="text-[#091831c4] leading-relaxed">{description}</p>
      </div>
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-[#113160d2]">
          Ce qui rend ce cours unique :
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-[#091831c4]">
          {uniquePoints.map((point, idx) => (
            <div key={idx} className="flex items-start space-x-2">
              <span>✔</span>
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-[#113160d2] font-semibold">👉 {callToAction}</p>
    </section>
  );
}
