'use client';
import React, { useState } from 'react';
import { Send } from 'lucide-react';
interface ContactFormProps {
  onSubmit?: (data: FormData) => void;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
}

const ContactForm: React.FC<ContactFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
    consent: false
  });

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    if (formData.firstName && formData.lastName && formData.email && formData.consent) {
      if (onSubmit) {
        onSubmit(formData);
      }
      alert('Message envoyé avec succès!');
    } else {
      alert('Veuillez remplir tous les champs requis.');
    }
  };

  return (
    <section className="py-16 bg-transparent" style={{ boxShadow: "#fcfcfc43 0px 20px 40px -4px inset, #ffffff45 0px -20px 40px -4px inset" }}>
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-2xl font-bold text-center text-[#113160d2] mb-8">
          Nous Contacter
        </h2>
        
        <div className="bg-[#ffffffb7] rounded-2xl p-8 shadow-sm">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-base font-medium text-[#091831c4] mb-2">
                Prénom <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Votre prénom"
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2669d4] focus:border-transparent outline-none text-[#091831c4]"
              />
            </div>
            <div>
              <label className="block text-base font-medium text-[#091831c4] mb-2">
                Nom <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Votre nom"
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                className="w-full text-[#091831c4] px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2669d4] focus:border-transparent outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-base font-medium text-[#091831c4] mb-2">
                Adresse e-mail <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Ex: davidr@email.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full text-[#091831c4] px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2669d4] focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-base font-medium text-[#091831c4] mb-2">
                Numéro de téléphone
              </label>
              <input
                type="tel"
                placeholder="Votre numéro"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full text-[#091831c4] px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2669d4] focus:border-transparent outline-none"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-base font-medium text-[#091831c4] mb-2">
              Votre message
            </label>
            <textarea
              placeholder="Indiquez comment nous pouvons vous aider..."
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              rows={4}
              className="w-full text-[#091831c4] px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2669d4] focus:border-transparent outline-none resize-none"
            />
          </div>
          <div className="mb-6">
            <label className="flex items-start gap-2 text-base text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.consent}
                onChange={(e) => setFormData({...formData, consent: e.target.checked})}
                className="mt-1"
              />
              <span>
                J’autorise Boost à me contacter concernant ma demande.{' '}
                <span className="text-red-500">*</span>
              </span>
            </label>
          </div>
          <div className="text-center">
            <button
              onClick={handleSubmit}
              className="bg-[#2669d4] text-[#E2D281] border-2 border-[#2669d4] hover:bg-[#ffffffeb] hover:text-[#E2D281] hover:border-[#E2D281] px-8 py-3 rounded-full font-medium flex items-center gap-2 mx-auto transition-colors"
            >
              <Send className="w-5 h-5" />
              Soumettre
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ContactForm;