import React from 'react';
import { 
  Stethoscope, 
  Activity, 
  Plus
} from 'lucide-react';

/**
 * MedicalNetworkBackground:
 * Minimalist, ultra-clean canvas with subtle monochrome ambient gradients.
 * Heavy geometric lines and clutter removed for an editorial, humanized feel.
 */
export const MedicalNetworkBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none" aria-hidden="true">
      {/* Clean solid base with seamless dark transition */}
      <div className="absolute inset-0 bg-white dark:bg-[#090a0c] transition-colors duration-150" />
      
      {/* Extremely subtle ambient depth lights */}
      <div 
        className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none opacity-20 dark:opacity-5"
        style={{ background: 'radial-gradient(circle at 80% 20%, rgba(0,0,0,0.02) 0%, transparent 70%)' }}
      />
      <div 
        className="absolute bottom-0 left-0 w-[500px] h-[500px] pointer-events-none opacity-20 dark:opacity-5"
        style={{ background: 'radial-gradient(circle at 20% 80%, rgba(0,0,0,0.02) 0%, transparent 70%)' }}
      />
    </div>
  );
};

/**
 * MedicalBrandLogo:
 * Clean emblem styled in Apple minimalist black & white.
 */
export const MedicalBrandLogo: React.FC<{ size?: 'sm' | 'md' | 'lg'; showText?: boolean }> = ({ 
  size = 'md',
  showText = true 
}) => {
  const boxDim = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const iconDim = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';

  return (
    <div className="flex items-center gap-2.5 select-none group cursor-pointer">
      <div className="relative flex items-center justify-center shrink-0">
        <div className={`${boxDim} bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 rounded-lg flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform`}>
          <Stethoscope className={iconDim} />
        </div>
      </div>

      {showText && (
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-base sm:text-lg tracking-tight text-neutral-900 dark:text-white font-display">
              PSYCH<span className="text-black dark:text-white">DS</span>
            </span>
          </div>
          <p className="text-[10px] font-mono tracking-wider uppercase text-neutral-500 dark:text-neutral-400 font-medium">
            Klinik Psikiyatri
          </p>
        </div>
      )}
    </div>
  );
};

/**
 * SlidePresentationHeader:
 * Streamlined, clean section header strip.
 */
export const SlidePresentationHeader: React.FC<{
  title: string;
  subtitle: string;
  badge?: string;
}> = ({ title, subtitle, badge }) => {
  return (
    <div className="py-2 sm:py-2.5 border-b border-neutral-200/80 dark:border-neutral-800 bg-white/80 dark:bg-[#111215]/80 backdrop-blur-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 min-h-[28px]">
          <div className="flex items-center gap-2 min-w-0">
            {badge && (
              <span className="shrink-0 inline-flex items-center px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-[10px] font-medium text-neutral-600 dark:text-neutral-300 rounded">
                {badge}
              </span>
            )}
            <h1 className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white tracking-tight truncate">
              {title}
            </h1>
            <span className="text-neutral-300 dark:text-neutral-700 hidden sm:inline text-xs">•</span>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-normal truncate hidden sm:inline max-w-xl">
              {subtitle}
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 shrink-0 text-[11px] font-mono text-neutral-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-neutral-500 dark:text-neutral-400 font-sans text-xs">Aktif Modül</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const GeometricDiamondCornerOrnament: React.FC<{ className?: string }> = ({ className = '' }) => {
  return null; // Cleaned up per user request to remove unnecessary decorative geometric lines
};

export const MedicalDiamondCluster: React.FC<{ className?: string }> = ({ className = '' }) => {
  return null; // Cleaned up per user request to reduce visual clutter
};
