import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import ContactInfoItem from './InfoItem';
interface PracticalInfoSectionProps {
  mapEmbedUrl: string;
  address: string[];
  phone: string;
  email: string;
  hours: string;
}

const PracticalInfoSection: React.FC<PracticalInfoSectionProps> = ({
  mapEmbedUrl,
  address,
  phone,
  email,
  hours
}) => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-[#113160d2] mb-12">
          Accès & Coordonnées
        </h2>
        
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="rounded-lg overflow-hidden shadow-lg h-[400px]">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Location Map"
            ></iframe>
          </div>

          <div className="bg-[#D4E8E8] rounded-lg p-5 shadow-lg">
            <h3 className="text-xl font-bold text-[#113160d2] mb-6">Nos Coordonnées</h3>
            
            <ContactInfoItem
              icon={<MapPin className="w-5 h-5 text-white" />}
              title="Adresse"
              content={address}
              iconBgColor="bg-[#E2D281]"
            />
            
            <ContactInfoItem
              icon={<Phone className="w-5 h-5 text-white" />}
              title="Téléphone"
              content={phone}
              iconBgColor="bg-[#E2D281]"
            />
            
            <ContactInfoItem
              icon={<Mail className="w-5 h-5 text-white" />}
              title="Email"
              content={email}
              iconBgColor="bg-[#E2D281]"
            />
            
            <ContactInfoItem
              icon={<Clock className="w-5 h-5 text-white" />}
              title="Horaires d'Ouverture"
              content={hours}
              iconBgColor="bg-[#E2D281]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
export default PracticalInfoSection;