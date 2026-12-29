import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import {
  OFFICIAL_SOCIAL_PROFILES,
  type SocialPlatformId
} from '../utils/socialConfig';
import { EDITORIAL_CONTACT_EMAIL } from '../utils/domainConfig';

export const SocialPlatformIcon: React.FC<{
  id: SocialPlatformId;
  className?: string;
}> = ({ id, className = 'w-4 h-4' }) => {
  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.58 7.19A2.75 2.75 0 0 0 19.65 5.25C17.94 4.79 12 4.79 12 4.79C12 4.79 6.06 4.79 4.35 5.25A2.75 2.75 0 0 0 2.42 7.19C1.96 8.9 1.96 12.5 1.96 12.5C1.96 12.5 1.96 16.1 2.42 17.81A2.75 2.75 0 0 0 4.35 19.75C6.06 20.21 12 20.21 12 20.21C12 20.21 17.94 20.21 19.65 19.75A2.75 2.75 0 0 0 21.58 17.81C22.04 16.1 22.04 12.5 22.04 12.5C22.04 12.5 22.04 8.9 21.58 7.19ZM10 15.72V9.28L15.65 12.5L10 15.72Z" />
        </svg>
      );
    case 'medium':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.54 12A6.5 6.5 0 1 1 7.04 5.5A6.5 6.5 0 0 1 13.54 12ZM20.17 12C20.17 15.38 18.71 18.12 16.92 18.12C15.12 18.12 13.66 15.38 13.66 12C13.66 8.62 15.12 5.88 16.92 5.88C18.71 5.88 20.17 8.62 20.17 12ZM23.16 12C23.16 15.03 22.65 17.48 22.02 17.48C21.39 17.48 20.88 15.03 20.88 12C20.88 8.97 21.39 6.52 22.02 6.52C22.65 6.52 23.16 8.97 23.16 12Z" />
        </svg>
      );
    case 'substack':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M20 4H4V6.2H20V4ZM20 8.1H4V10.3H20V8.1ZM4 12.2V20.5L12 16.1L20 20.5V12.2H4Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case 'bluesky':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 10.8C10.92 8.7 8 4.78 5.28 2.86C2.68 1.03 1.7 1.35 1.05 1.64C0.3 1.98 0.17 3.13 0.17 3.81C0.17 4.49 0.54 9.37 0.78 10.18C1.57 12.88 4.38 13.79 6.97 13.5C7.11 13.48 7.25 13.46 7.4 13.44C7.25 13.47 7.11 13.49 6.97 13.5C3.17 14.07 2.22 16.32 4.31 18.46C8.16 22.4 11.02 17.61 11.79 16.09C11.93 15.81 12 15.68 12 15.79C12 15.68 12.07 15.81 12.21 16.09C12.98 17.61 15.84 22.4 19.69 18.46C21.78 16.32 20.83 14.07 17.03 13.5C16.89 13.49 16.75 13.47 16.6 13.44C16.75 13.46 16.89 13.48 17.03 13.5C19.62 13.79 22.43 12.88 23.22 10.18C23.46 9.37 23.83 4.49 23.83 3.81C23.83 3.13 23.7 1.98 22.95 1.64C22.3 1.35 21.32 1.03 18.72 2.86C16 4.78 13.08 8.7 12 10.8Z" />
        </svg>
      );
    case 'linktree':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.52 9.48L18.14 4.86L19.99 6.72L15.16 11.34H21V13.94H15.13L19.99 18.69L18.14 20.53L12 14.37L5.86 20.53L4.01 18.69L8.87 13.94H3V11.34H8.84L4.01 6.72L5.86 4.86L10.48 9.48V3H13.52V9.48ZM10.48 16.88H13.52V22H10.48V16.88Z" />
        </svg>
      );
    case 'carrd':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="14" rx="3" />
          <path d="M8 10H16M8 14H13" strokeLinecap="round" />
        </svg>
      );
    case 'taplink':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
          <rect x="6" y="3.5" width="12" height="17" rx="3" />
          <path d="M9.5 9H14.5M9.5 13H14.5" strokeLinecap="round" />
        </svg>
      );
    case 'soloto':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'creatorlane':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
          <path d="M5 17L12 5L19 17H5Z" strokeLinejoin="round" />
          <path d="M9.5 17L12 12.5L14.5 17" strokeLinejoin="round" />
        </svg>
      );
  }
};

interface SocialNetworkCardProps {
  isEn: boolean;
  compact?: boolean;
}

export const SocialNetworkCard: React.FC<SocialNetworkCardProps> = ({
  isEn,
  compact = false
}) => {
  const featuredProfiles = OFFICIAL_SOCIAL_PROFILES.filter((p) => p.featuredInGrid);
  const additionalHubs = OFFICIAL_SOCIAL_PROFILES.filter((p) => !p.featuredInGrid);

  return (
    <section
      id="open-network"
      aria-labelledby="open-network-heading"
      className={`relative overflow-hidden rounded-3xl border border-[#1E293B] bg-[#0B1018] text-[#F4F4F5] ${
        compact ? 'p-6 sm:p-7' : 'p-6 sm:p-8'
      }`}
    >
      {/* Subtle radial atmosphere matching TRPsych Labs editorial dark surfaces */}
      <div
        className="pointer-events-none select-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 92% 8%, rgba(154, 180, 206, 0.12) 0%, rgba(11, 16, 24, 0) 70%)'
        }}
      />

      <div className="relative z-10 space-y-6">
        {/* Header bar matching reference layout */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2.5 min-w-0">
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9AB4CE]">
              TRPSYCH LABS / OPEN NETWORK
            </div>
            <h2
              id="open-network-heading"
              className="font-serif font-semibold text-2xl sm:text-[28px] text-white leading-tight tracking-tight"
            >
              {isEn ? 'Stay connected.' : 'Bağlantıda kalalım.'}
            </h2>
            <p className="text-xs sm:text-sm text-[#AAB7C4] leading-relaxed max-w-[54ch]">
              {isEn
                ? 'Explore our digital platforms for scientific articles, updates, and ongoing clinical tools.'
                : 'Bilimsel içerikler, yayınlar ve yeni çalışmalar için dijital platformlarımızı keşfedin.'}
            </p>
          </div>

          {/* Orbital mark */}
          <div
            className="shrink-0 w-9 h-9 rounded-full border border-white/12 bg-white/[0.03] flex items-center justify-center text-[#9AB4CE]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
              <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
              <circle cx="12" cy="12" r="6.5" strokeDasharray="18 6" />
              <circle cx="18.2" cy="7.5" r="1.4" fill="currentColor" stroke="none" />
              <circle cx="6.2" cy="16.8" r="1.4" fill="currentColor" stroke="none" />
            </svg>
          </div>
        </div>

        {/* Primary 2-column grid with visible brand logo + platform name before click */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {featuredProfiles.map((profile) => (
            <a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${profile.name} — ${isEn ? profile.descriptionEn : profile.descriptionTr}`}
              className="group min-h-[50px] flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#131B26] hover:bg-[#192434] border border-[#243041] hover:border-[#9AB4CE]/55 text-[#F4F4F5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9AB4CE]"
            >
              <span className="flex items-center gap-3 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-white/[0.06] group-hover:bg-white/[0.1] border border-white/10 flex items-center justify-center text-[#CBD5E1] group-hover:text-white shrink-0 transition-colors">
                  <SocialPlatformIcon id={profile.id} className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold tracking-tight text-white truncate">
                  {profile.name}
                </span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#7D93AA] group-hover:text-white transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
            </a>
          ))}
        </div>

        {/* Additional profile hubs strip (each showing logo + name cleanly) */}
        {additionalHubs.length > 0 && (
          <div className="space-y-2.5 pt-1">
            <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#7D93AA]">
              {isEn ? 'Additional Profile Hubs' : 'Ek Profil Merkezleri'}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {additionalHubs.map((hub) => (
                <a
                  key={hub.id}
                  href={hub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${hub.name} — ${isEn ? hub.descriptionEn : hub.descriptionTr}`}
                  className="group min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111824] hover:bg-[#192434] border border-[#243041] hover:border-[#9AB4CE]/50 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9AB4CE]"
                >
                  <SocialPlatformIcon id={hub.id} className="w-3.5 h-3.5 text-[#9AB4CE] group-hover:text-white shrink-0" />
                  <span className="whitespace-nowrap">{hub.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7D93AA] group-hover:text-white shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Bottom editorial email signature matching reference screenshot */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9AB4CE]">
          <a
            href={`mailto:${EDITORIAL_CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9AB4CE]"
          >
            <Mail className="w-4 h-4 shrink-0 text-[#9AB4CE]" />
            <span>
              {isEn ? 'Editorial contact' : 'Editöryal iletişim'} · {EDITORIAL_CONTACT_EMAIL}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
