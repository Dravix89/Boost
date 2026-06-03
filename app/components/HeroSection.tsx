import React from 'react';


interface HeroSectionProps {
  title: string;
  subtitle?: string | React.ReactNode;
  primaryButton?: {
    text: string | React.ReactNode;
    href: string;
    onClick?: () => void;
  };
  secondaryButton?: {
    text: string | React.ReactNode;
    href: string;
    onClick?: () => void;
  };
  backgroundClass?: string;
  className?: string;
}

const HeroSection = ({
  title,
  subtitle,
  primaryButton,
  secondaryButton,
  backgroundClass = "bg-gradient-to-br from-wasabi-50 to-blue-50",
  className = ""
}: HeroSectionProps) => {
  return (
    <section className={`pt-16 pb-30 ${backgroundClass} ${className}`}>
      <div className="container mx-auto px-4 text-center max-w-4xl">
        <div className="flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-[#113160d2] mb-6 leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl md:text-2xl text-[#091831c4] mb-15 max-w-3xl leading-loose">
              {subtitle}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {primaryButton && (
              <a
                href={primaryButton.href}
                onClick={primaryButton.onClick}
                className="w-full sm:w-80 text-center bg-[#2669d4e4] text-[#E2D281] border-2 border-[#E2D281] px-8 py-3 rounded-lg hover:bg-[#ffffffeb] hover:text-[#E2D281] hover:border-[#E2D281] transition-colors text-lg font-medium"
              >
                {primaryButton.text}
              </a>
            )}
            {secondaryButton && (
              <a
                href={secondaryButton.href}
                onClick={secondaryButton.onClick}
                className="w-full sm:w-80 text-center bg-[#ffffffeb] text-[#E2D281] border-2 border-[#E2D281] px-8 py-3 rounded-lg hover:bg-[#2669d4e4] hover:text-white transition-colors text-lg font-medium"
              >
                {secondaryButton.text}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
