import React from 'react';
import Image from 'next/image';

interface Questions {
  question: string;
  answer: string;
}

interface QuestionsProps {
  questions: Questions[];
}

const QuestionCard: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  return (
    <div className="relative max-w-4xl mx-auto">
      
      <div className="absolute right-2 w-full h-full bg-[#e2d281c2] rounded-2xl"></div>
    
      <div className="relative bg-[#ffffffb7] rounded-2xl p-6 shadow-sm border border-[#ffffffe2]">
        <div className="space-y-3">
          <p className="font-semibold text-[#091831c4]  text-base leading-relaxed">
            {question}
          </p>
          <p className="text-[#091831c4]  text-base leading-relaxed">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default function Questions({ questions }: QuestionsProps) {
  const defaultQuestions = [
    {
      question: "Que se passe-t-il si je ne peux pas assister à un cours ?",
      answer: "Chaque cours est enregistré et disponible en replay. De plus, vous pouvez rattraper avec un cours individuel à tarif préférentiel."
    },
    {
      question: "Comment sont constitués les groupes ?",
      answer: "Nous constituons des groupes homogènes basés sur le niveau actuel, les objectifs et la progression souhaitée de chaque élève."
    },
    {
      question: "Puis-je changer de formule en cours d'année ?",
      answer: "Absolument ! Vous pouvez passer du groupe à l'individuel ou vice-versa selon vos besoins, avec un préavis de 2 semaines."
    }
  ];

  const questionsToShow = questions.length > 0 ? questions : defaultQuestions;

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
         <div className="flex items-center justify-center gap-3 mb-4">
          <Image src="/7.png" alt="" width={50} height={50} />
          <h2 className="text-2xl font-bold text-[#113160d2]">
            FAQ
          </h2>
        </div>
        </div>
      
        <div className="space-y-6 max-w-4xl mx-auto">
          {questionsToShow.map((q, index) => (
            <QuestionCard
              key={index}
              question={q.question}
              answer={q.answer}
            />
          ))}
        </div>
      </div>
    </section>
  );
};