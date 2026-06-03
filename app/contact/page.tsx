import React from 'react'
import HeroSection from '../components/HeroSection';
import Questions from '../components/Questions';
import ContactForm from '../components/ContactForm';
import PracticalInfoSection from '../components/PracticalInfo';
interface Question {
    question: string;
    answer: string;
}
const questions: Question[] = [
{
    question: "Lorem ipsum dolor sit amet consectetur ?",
    answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt."
},
{
    question: "Lorem ipsum dolor sit amet consectetur ?",
    answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt."
},
{
    question: "Lorem ipsum dolor sit amet consectetur ?",
    answer: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt."
},
]

const page: React.FC = () => {
  return (
    <>
    <HeroSection 
        title="Contactez-Nous"
        subtitle={<>Une question ?<br/> Un projet ?<br/>On vous accompagne vers la réussite.</>}
        backgroundClass="bg-transparent"/>
        <ContactForm />
         <PracticalInfoSection
      mapEmbedUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2369968088024!2d2.3387677!3d48.8733522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e3f8b6e8b9f%3A0x8e8c8d8e8e8e8e8e!2sParis%2C%20France!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
      address={[
        "XX Rue Bertin Poirée, 75001, Paris",
      ]}
      phone="+33 X XX XX XX XX"
      email="contact@boost.com"
      hours="Du Lundi au Vendredi, de 9h à 18h30"
    />
     <Questions questions={questions} />
    </>
    
  )
}

export default page;
