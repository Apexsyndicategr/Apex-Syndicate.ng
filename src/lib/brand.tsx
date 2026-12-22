import React from 'react';

export const APEX_LOGO_URL = '/assets/aistudio/Screenshot_2026-08-12_114456_b5078f53.png';
export const XAVORA_LOGO_URL = '/assets/aistudio/Screenshot_2026-12-14_142934_7a4f19b3.png';
export const STRNGR_LOGO_URL = '/assets/aistudio/Neon_Gradient_Chat_Bubbles_09bf86a8.png';
export const STRNGR_APP_URL = 'https://strngr-as.vercel.app/';

export const STRNGR_RELEASE_DATE = 'December 22, 2026';
export const NAIJA_LIFE_RELEASE_DATE = 'January 16, 2027';
export const XAVORA_REBRAND_TIMESTAMP = new Date('2027-01-16T00:00:00Z').getTime();

/**
 * Returns true once the January 16, 2027 release & Xavora rebrand date arrives.
 * Before January 16, 2027, returns false so the title remains "Naija Life".
 */
export function isXavoraRebrandLive(): boolean {
  return Date.now() >= XAVORA_REBRAND_TIMESTAMP;
}

export function getNaijaLifeDisplayName(): string {
  return isXavoraRebrandLive() ? 'Xavora' : 'Naija Life';
}

interface XavoraLogoMarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

/**
 * Displays the metallic silver "X" Xavora emblem from the uploaded asset,
 * cleanly framed inside a pure-black square container without bottom caption text.
 */
export const XavoraLogoMark: React.FC<XavoraLogoMarkProps> = ({
  size = 'md',
  className = '',
}) => {
  const sizeClasses: Record<NonNullable<XavoraLogoMarkProps['size']>, string> = {
    xs: 'w-7 h-7 rounded-md',
    sm: 'w-10 h-10 rounded-lg',
    md: 'w-14 h-14 rounded-xl',
    lg: 'w-20 h-20 rounded-2xl',
    xl: 'w-28 h-28 rounded-2xl',
  };

  return (
    <div
      className={`relative overflow-hidden bg-black border border-white/15 shrink-0 select-none ${sizeClasses[size]} ${className}`}
    >
      <img
        src={XAVORA_LOGO_URL}
        alt="Xavora Logo"
        className="w-full h-full object-cover pointer-events-none"
        style={{
          transform: 'scale(1.52) translateY(15%)',
          transformOrigin: '50% 50%',
        }}
      />
    </div>
  );
};

interface StrngrLogoMarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

/**
 * Displays the uploaded Strngr neon chat-bubbles logo cleanly framed inside
 * a dark square emblem container.
 */
export const StrngrLogoMark: React.FC<StrngrLogoMarkProps> = ({
  size = 'md',
  className = '',
}) => {
  const sizeClasses: Record<NonNullable<StrngrLogoMarkProps['size']>, string> = {
    xs: 'w-7 h-7 rounded-md',
    sm: 'w-10 h-10 rounded-lg',
    md: 'w-14 h-14 rounded-xl',
    lg: 'w-20 h-20 rounded-2xl',
    xl: 'w-28 h-28 rounded-2xl',
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#09090d] border border-white/15 shrink-0 select-none ${sizeClasses[size]} ${className}`}
    >
      <img
        src={STRNGR_LOGO_URL}
        alt="Strngr Logo"
        className="w-full h-full object-cover pointer-events-none"
        style={{
          transform: 'scale(1.38) translate(-1%, 4%)',
          transformOrigin: '50% 50%',
        }}
      />
    </div>
  );
};
