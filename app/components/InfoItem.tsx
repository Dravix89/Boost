
import React from 'react';

interface ContactInfoItemProps {
  icon: React.ReactNode;
  title: string;
  content: string | string[];
  iconBgColor: string;
}

const ContactInfoItem: React.FC<ContactInfoItemProps> = ({ icon, title, content, iconBgColor }) => {
  return (
    <div className="flex items-start gap-3 mb-6">
      <div className={`w-10 h-10 ${iconBgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-[#113160d2] text-base mb-1">{title}</h4>
        {Array.isArray(content) ? (
          content.map((line, index) => (
            <p key={index} className="text-[#091831c4]  text-base">
              {line}
            </p>
          ))
        ) : (
          <p className="text-[#091831c4]  text-base">{content}</p>
        )}
      </div>
    </div>
  );
};
export default ContactInfoItem;