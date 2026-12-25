import React from 'react';

export const APEX_LOGO_URL = '/assets/aistudio/Screenshot_2026-08-12_114456_b5078f53.png';
export const XAVORA_LOGO_URL = '/assets/aistudio/Screenshot_2026-12-14_142934_7a4f19b3.png';
export const STRNGR_LOGO_URL = '/assets/aistudio/Neon_Gradient_Chat_Bubbles_09bf86a8.png';
export const STRNGR_APP_URL = 'https://strngr-as.vercel.app/';
export const APEX_AI_HELPER_LOGO_URL = '/assets/aistudio/Futuristic_APEX_AI_Assistant_Logo_54962e2d.png';
export const APEX_AI_HELPER_URL = 'https://apex-ai-helper.vercel.app/';

export const APEX_AI_HELPER_RELEASE_DATE = 'December 25, 2026';
export const APEX_AI_HELPER_TAGLINE = 'Intelligence at Your Fingerprints';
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

interface ApexAiHelperLogoMarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'icon' | 'full';
  className?: string;
}

/**
 * Displays the uploaded Apex AI Helper neon "A" assistant logo cleanly framed
 * inside a deep-black square container.
 */
export const ApexAiHelperLogoMark: React.FC<ApexAiHelperLogoMarkProps> = ({
  size = 'md',
  variant = 'icon',
  className = '',
}) => {
  const sizeClasses: Record<NonNullable<ApexAiHelperLogoMarkProps['size']>, string> = {
    xs: 'w-7 h-7 rounded-md',
    sm: 'w-10 h-10 rounded-lg',
    md: 'w-14 h-14 rounded-xl',
    lg: 'w-20 h-20 rounded-2xl',
    xl: 'w-32 h-32 rounded-2xl',
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#04040a] border border-white/15 shrink-0 select-none ${sizeClasses[size]} ${className}`}
    >
      <img
        src={APEX_AI_HELPER_LOGO_URL}
        alt="Apex AI Helper Logo"
        className={
          variant === 'full'
            ? 'w-full h-full object-contain pointer-events-none'
            : 'w-full h-full object-cover pointer-events-none'
        }
        style={
          variant === 'full'
            ? undefined
            : {
                transform: 'scale(1.52) translateY(10%)',
                transformOrigin: '50% 50%',
              }
        }
      />
    </div>
  );
};
