interface Testimonial {
  name: string;
  quote: string;
  rating: number; 
  avatarUrl?: string;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
  title?: string;
}

export default function Testimonials({ testimonials, title = "Avis Des Apprenants :" }: TestimonialsProps) {
  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold mb-6 text-[#113160d2]">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, idx) => (
          <div key={idx} className="bg-gradient-to-br from-wasabi-50 to-blue-50 p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <img
                src={t.avatarUrl || '/default-avatar.png'}
                alt={t.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
              />
              <div>
                <p className="font-semibold text-[#091831c4] text-sm">{t.name}</p>
                <div className="flex items-center mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-xs ${i < t.rating ? 'text-[#E2D281]' : 'text-gray-300'}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm text-[#091831c4] leading-relaxed">"{t.quote}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}