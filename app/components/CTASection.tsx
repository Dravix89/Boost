import React from 'react';

interface CTASectionProps {
  title: string;
  subtitle?: string;
  primaryButton?: {
    text: React.ReactNode;
    href: string;
    onClick?: () => void;
  };
  secondaryButton?: {
    text: React.ReactNode;
    href: string;
    onClick?: () => void;
  };
  backgroundClass?: string;
  className?: string;
  style?: React.CSSProperties;
}

const CTASection = ({
  title,
  subtitle,
  primaryButton,
  secondaryButton,
  backgroundClass = "bg-gradient-to-br from-wasabi-50 to-blue-50",
  className = "", style 
}: CTASectionProps) => {
  return (
    <section className={`py-16 ${backgroundClass} ${className}`} style={style}>
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-[#113160d2] mb-6">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xl text-[#091831c4] mb-8 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {primaryButton && (
            <a
              href={primaryButton.href}
              onClick={primaryButton.onClick}
              className="sm:w-80 bg-[#2669d4e4] border-2 border-[#E2D281] text-[#E2D281] px-8 py-3 rounded-lg hover:bg-[#ffffffeb] hover:text-[#E2D281] transition-colors font-semibold"
            >
              {primaryButton.text}
            </a>
          )}
          {secondaryButton && (
            <a
              href={secondaryButton.href}
              onClick={secondaryButton.onClick}
              className="sm:w-80 bg-white text-[#2669d4] border-2 border-[#2669d4] px-8 py-3 rounded-lg hover:bg-[#ffffffeb] hover:text-[#E2D281] transition-colors font-semibold"
            >
              {secondaryButton.text}
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
