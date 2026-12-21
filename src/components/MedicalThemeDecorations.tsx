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
          <span className="text-sm sm:text-base font-semibold text-[#0F1C2E] font-serif truncate">
            {title}
          </span>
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

export const OrbitalGeometryOrnament: React.FC<{ className?: string }> = ({
  className = 'w-44 h-44 text-[#1B2A41]/[0.07]'
}) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <circle cx="90" cy="90" r="68" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 4" />
    <ellipse cx="90" cy="90" rx="76" ry="28" transform="rotate(-24 90 90)" stroke="currentColor" strokeWidth="0.95" />
    <ellipse cx="90" cy="90" rx="76" ry="28" transform="rotate(36 90 90)" stroke="currentColor" strokeWidth="0.85" />
    <circle cx="90" cy="90" r="18" stroke="currentColor" strokeWidth="0.9" />
    <circle cx="90" cy="90" r="3" fill="currentColor" />
    <circle cx="144" cy="54" r="2.5" fill="currentColor" />
    <circle cx="34" cy="118" r="2" fill="currentColor" />
  </svg>
);

export const NeuralNetworkOrnament: React.FC<{ className?: string }> = ({
  className = 'w-56 h-36 text-[#1B2A41]/[0.07]'
}) => (
  <svg
    viewBox="0 0 220 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M24 38L74 22L126 50L184 26M24 38L66 86L126 50L168 98L204 72M66 86L112 118L168 98M74 22L66 86M126 50L112 118M184 26L168 98"
      stroke="currentColor"
      strokeWidth="0.9"
    />
    <circle cx="24" cy="38" r="3" fill="currentColor" />
    <circle cx="74" cy="22" r="2.8" fill="currentColor" />
    <circle cx="126" cy="50" r="4" fill="currentColor" />
    <circle cx="184" cy="26" r="2.8" fill="currentColor" />
    <circle cx="66" cy="86" r="3.2" fill="currentColor" />
    <circle cx="112" cy="118" r="2.6" fill="currentColor" />
    <circle cx="168" cy="98" r="3.4" fill="currentColor" />
    <circle cx="204" cy="72" r="2.4" fill="currentColor" />
    <circle cx="126" cy="50" r="10" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 2" />
  </svg>
);

export const MolecularGeometryOrnament: React.FC<{ className?: string }> = ({
  className = 'w-44 h-36 text-[#1B2A41]/[0.07]'
}) => (
  <svg
    viewBox="0 0 180 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <polygon
      points="66,24 96,41 96,75 66,92 36,75 36,41"
      stroke="currentColor"
      strokeWidth="1"
    />
    <polygon
      points="66,33 88,45.5 88,70.5 66,83 44,70.5 44,45.5"
      stroke="currentColor"
      strokeWidth="0.7"
      strokeDasharray="3 3"
    />
    <polygon
      points="126,50 152,65 152,95 126,110 100,95 100,65"
      stroke="currentColor"
      strokeWidth="0.95"
    />
    <line x1="96" y1="58" x2="100" y2="65" stroke="currentColor" strokeWidth="1" />
    <line x1="66" y1="92" x2="66" y2="122" stroke="currentColor" strokeWidth="0.9" />
    <line x1="152" y1="65" x2="170" y2="54" stroke="currentColor" strokeWidth="0.9" />
    <circle cx="66" cy="24" r="2.4" fill="currentColor" />
    <circle cx="126" cy="50" r="2.4" fill="currentColor" />
    <circle cx="66" cy="122" r="2.5" fill="currentColor" />
    <circle cx="170" cy="54" r="2.2" fill="currentColor" />
  </svg>
);

export const ScientificWaveOrnament: React.FC<{ className?: string }> = ({
  className = 'w-64 h-28 text-[#1B2A41]/[0.07]'
}) => (
  <svg
    viewBox="0 0 260 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <line x1="8" y1="55" x2="252" y2="55" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 3" />
    <path
      d="M8 55C32 18 56 18 80 55C104 92 128 92 152 55C176 18 200 18 224 55C236 74 244 74 252 55"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M8 55C26 34 44 34 62 55C80 76 98 76 116 55C134 34 152 34 170 55C188 76 206 76 224 55C234 43 243 43 252 55"
      stroke="currentColor"
      strokeWidth="0.8"
      opacity="0.75"
    />
    <path
      d="M8 55C40 42 72 42 104 55C136 68 168 68 200 55C220 47 236 47 252 55"
      stroke="currentColor"
      strokeWidth="0.7"
      opacity="0.55"
    />
  </svg>
);

export const CoordinateGridOrnament: React.FC<{ className?: string }> = ({
  className = 'w-32 h-32 text-[#1B2A41]/[0.07]'
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M20 0V120M40 0V120M60 0V120M80 0V120M100 0V120M0 20H120M0 40H120M0 60H120M0 80H120M0 100H120"
      stroke="currentColor"
      strokeWidth="0.55"
    />
    <circle cx="60" cy="60" r="28" stroke="currentColor" strokeWidth="0.85" strokeDasharray="3 3" />
    <path d="M54 60H66M60 54V66" stroke="currentColor" strokeWidth="1" />
  </svg>
);

