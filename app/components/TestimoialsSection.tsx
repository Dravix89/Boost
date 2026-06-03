import React from 'react';
import Image from 'next/image';

interface Testimonial {
  quote: string;
  studentName: string;
  studentAge: number;
  studentLevel: string;
  coachName: string;
}
interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSection({ testimonials }: TestimonialsProps) {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Image src="/icon-tem.png" alt="" width={48} height={48} />
            <h2 className="text-2xl font-bold text-[#113160d2]">
              Témoignages Des Coachés
            </h2>
          </div>
        </div>
      
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((t, index) => (
             <div key={index} className="relative max-w-md mx-auto">
      <div className="absolute right-2 w-full h-full bg-[#e2d281c2] rounded-2xl"></div>
      <div className="relative bg-[#ffffffb7] rounded-2xl p-6 shadow-sm border border-[#ffffffe2]">
        <div className="mb-6">
          <p className="text-[#091831c4] text-sm leading-relaxed italic">
            "{t.quote}"
          </p>
        </div>
        <div className="text-sm text-[#091831c4]">
          <p className="font-semibold">
            - {t.studentName}, {t.studentAge} ans • {t.studentLevel}
          </p>
          <p className="mt-1">
            Coach : {t.coachName}
          </p>
        </div>
      </div>
    </div>
          ))}
        </div>
      </div>
    </section>
  );
};

