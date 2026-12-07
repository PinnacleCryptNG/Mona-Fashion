import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  showSubtitle = true,
}) => {
  const isLight = variant === 'light';

  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const titleSizes = {
    sm: 'text-base tracking-[0.18em]',
    md: 'text-base min-[400px]:text-lg sm:text-xl tracking-[0.16em] min-[400px]:tracking-[0.2em]',
    lg: 'text-2xl sm:text-3xl tracking-[0.22em]',
  };

  const subtitleSizes = {
    sm: 'text-[8px] tracking-[0.25em]',
    md: 'text-[9px] tracking-[0.28em] max-[399px]:hidden',
    lg: 'text-[11px] tracking-[0.3em]',
  };

  return (
    <div className="flex items-center gap-2 min-[400px]:gap-3 select-none">
      {/* Bespoke Luxury Atelier Emblem (Stylized Couture Scissors & Crown Diamond) */}
      <div
        className={`${iconSizes[size]} rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? 'bg-[#2A2621] text-[#D4AF37] border border-[#D4AF37]/40 shadow-sm'
            : 'bg-[#171615] text-[#C5A059] border border-[#C5A059]/50 shadow-sm'
        }`}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5/6 h-5/6"
        >
          {/* Outer Royal Diamond Ring */}
          <path
            d="M24 4L42 22L24 40L6 22L24 4Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.85"
          />
          {/* Inner Couture Needle & Thread Motif */}
          <path
            d="M24 10V34M17 19L24 12L31 19M16 29C16 29 20 33 24 33C28 33 32 29 32 29"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Diamond Center Accent */}
          <circle cx="24" cy="22" r="2" fill="currentColor" />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="text-left">
        <span
          className={`font-serif font-bold ${titleSizes[size]} block leading-tight ${
            isLight ? 'text-white' : 'text-[#171615]'
          }`}
        >
          MONA FASHION
        </span>
        {showSubtitle && (
          <span
            className={`font-sans uppercase font-medium ${subtitleSizes[size]} block -mt-0.5 ${
              isLight ? 'text-[#C5A059]' : 'text-[#8C7A65]'
            }`}
          >
            Lagos · Abuja · Atelier
          </span>
        )}
      </div>
    </div>
  );
};
