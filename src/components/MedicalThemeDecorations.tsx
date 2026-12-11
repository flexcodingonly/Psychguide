import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * MedicalNetworkBackground:
 * Clean, calm Midnight Editorial cool alabaster canvas.
 */
export const MedicalNetworkBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none" aria-hidden="true">
      <div className="absolute inset-0 bg-[#F7F8F6]" />
    </div>
  );
};

/**
 * MedicalBrandLogo:
 * Clean serif wordmark matching an authoritative Nordic medical publication masthead.
 */
export const MedicalBrandLogo: React.FC<{ size?: 'sm' | 'md' | 'lg'; showText?: boolean }> = ({
  size = 'md',
  showText = true
}) => {
  const { isEn } = useLanguage();
  const textSize =
    size === 'sm' ? 'text-lg sm:text-[19px]' : size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl';
  const markSize =
    size === 'sm' ? 'w-7 h-7 rounded-md' : size === 'lg' ? 'w-11 h-11 rounded-xl' : 'w-9 h-9 rounded-lg';

  return (
    <div className="flex items-center gap-2.5 select-none cursor-pointer">
      <img
        src="/trpsych-mark.png"
        alt="TRPsych Labs"
        width={44}
        height={44}
        className={`${markSize} object-cover bg-black border border-[#1B2A41]/25 shrink-0`}
      />
      {showText && (
        <span className={`font-serif font-semibold tracking-tight text-[#0F1C2E] ${textSize} whitespace-nowrap`}>
          {isEn ? 'PSYCHIATRY' : 'PSİKİYATRİ'}
        </span>
      )}
    </div>
  );
};

/**
 * SlidePresentationHeader:
 * Quiet institutional journal masthead when needed.
 */
export const SlidePresentationHeader: React.FC<{
  title: string;
  subtitle?: string;
}> = ({ title, subtitle }) => {
  return (
    <div className="py-2.5 border-b border-[#D5DEE7] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <h2 className="text-sm sm:text-base font-semibold text-[#0F1C2E] font-serif truncate">
            {title}
          </h2>
          {subtitle && (
            <>
              <span className="text-[#AAB7C4] hidden sm:inline" aria-hidden="true">|</span>
              <p className="text-xs text-[#4A5D68] truncate hidden sm:inline max-w-xl">
                {subtitle}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const GeometricDiamondCornerOrnament: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16 text-[#1B2A41]/[0.08]'
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M40 6L74 40L40 74L6 40L40 6Z"
      stroke="currentColor"
      strokeWidth="0.9"
    />
    <path
      d="M40 18L62 40L40 62L18 40L40 18Z"
      stroke="currentColor"
      strokeWidth="0.75"
      strokeDasharray="2 3"
    />
    <line x1="40" y1="2" x2="40" y2="78" stroke="currentColor" strokeWidth="0.6" />
    <line x1="2" y1="40" x2="78" y2="40" stroke="currentColor" strokeWidth="0.6" />
    <circle cx="40" cy="40" r="2.2" fill="currentColor" />
  </svg>
);

export const MedicalDiamondCluster: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5 text-[#1B2A41]/30'
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path d="M12 2L17 7L12 12L7 7L12 2Z" stroke="currentColor" strokeWidth="1.1" />
    <path d="M12 12L17 17L12 22L7 17L12 12Z" stroke="currentColor" strokeWidth="1.1" />
    <path d="M2 12L7 17L12 12L7 7L2 12Z" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
    <path d="M12 12L17 17L22 12L17 7L12 12Z" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" />
  </svg>
);
