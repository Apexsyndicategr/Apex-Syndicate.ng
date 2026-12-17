import React from 'react';
import { APEX_LOGO_URL } from '../lib/brand';

interface ApexLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const ApexLogo: React.FC<ApexLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div
        className={`relative flex items-center justify-center shrink-0 rounded-lg overflow-hidden bg-[#111114] border border-white/[0.08] ${iconSizes[size]}`}
      >
        <img
          src={APEX_LOGO_URL}
          alt="Apex Syndicate Logo"
          className="w-full h-full object-cover"
        />
      </div>

      {showText && (
        <span
          className={`font-display font-bold tracking-tight text-white whitespace-nowrap ${textSizes[size]}`}
        >
          Apex <span className="text-[#FF5500]">Syndicate</span>
        </span>
      )}
    </div>
  );
};
