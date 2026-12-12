import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

type GlyphSize = 'xs' | 'sm' | 'md' | 'lg';

const SIZE_CLASSES: Record<GlyphSize, string> = {
  xs: 'w-4 h-4',
  sm: 'w-5 h-5',
  md: 'w-6 h-6',
  lg: 'w-8 h-8'
};

type DisorderDomain =
  | 'mood'
  | 'bipolar'
  | 'anxiety'
  | 'ocd'
  | 'neuro'
  | 'trauma'
  | 'sleep'
  | 'psychosis'
  | 'somatic'
  | 'addiction'
  | 'cognitive'
  | 'personality';

function resolveDisorderDomain(idOrSlug: string, category?: string): DisorderDomain {
  const key = `${idOrSlug} ${category || ''}`.toLocaleLowerCase('tr-TR');

  if (key.includes('bipolar') || key.includes('mani') || key.includes('siklotimi')) return 'bipolar';
  if (
    key.includes('depres') ||
    key.includes('mdd') ||
    key.includes('postpartum_dep') ||
    key.includes('perinatal') ||
    key.includes('dogum') ||
    key.includes('pmdd') ||
    key.includes('pmdb') ||
    key.includes('distimi')
  ) {
    return 'mood';
  }
  if (
    key.includes('panik') ||
    key.includes('anksiyete') ||
    key.includes('kaygi') ||
    key.includes('gad') ||
    key.includes('fobi') ||
    key.includes('agora') ||
    key.includes('sosyal') ||
    key.includes('mutizm') ||
    key.includes('ayrilma')
  ) {
    return 'anxiety';
  }
  if (
    key.includes('okb') ||
    key.includes('ocd') ||
    key.includes('obsesif') ||
    key.includes('triko') ||
    key.includes('ekskori') ||
    key.includes('excoriat') ||
    key.includes('deri-yolma') ||
    key.includes('dismorfik') ||
    key.includes('bdd') ||
    key.includes('istif') ||
    key.includes('biriktir')
  ) {
    return 'ocd';
  }
  if (
    key.includes('dehb') ||
    key.includes('adhd') ||
    key.includes('otizm') ||
    key.includes('autism') ||
    key.includes('norogeli') ||
    key.includes('tik') ||
    key.includes('tourette')
  ) {
    return 'neuro';
  }
  if (
    key.includes('tssb') ||
    key.includes('ptsd') ||
    key.includes('travma') ||
    key.includes('dissosiy') ||
    key.includes('depersonal') ||
    key.includes('amnez') ||
    key.includes('yas') ||
    key.includes('grief') ||
    key.includes('uyum') ||
    key.includes('stres')
  ) {
    return 'trauma';
  }
  if (key.includes('uyku') || key.includes('insomni') || key.includes('narkolepsi') || key.includes('parasomni') || key.includes('hipersomnolans') || key.includes('huzursuz')) return 'sleep';
  if (key.includes('sizofren') || key.includes('schizo') || key.includes('psikoz') || key.includes('psikotik') || key.includes('psychosis') || key.includes('katatoni')) return 'psychosis';
  if (
    key.includes('yeme') ||
    key.includes('eating') ||
    key.includes('binge') ||
    key.includes('tikinir') ||
    key.includes('anoreks') ||
    key.includes('bulim') ||
    key.includes('arfid') ||
    key.includes('pika') ||
    key.includes('ruminasyon') ||
    key.includes('somat') ||
    key.includes('beden') ||
    key.includes('hipokondri') ||
    key.includes('islevsel') ||
    key.includes('yapay') ||
    key.includes('hastalik_kaygi') ||
    key.includes('tuken') ||
    key.includes('burnout')
  ) {
    return 'somatic';
  }
  if (key.includes('bagimli') || key.includes('addict') || key.includes('alkol') || key.includes('madde') || key.includes('opioid') || key.includes('kannabis') || key.includes('stimulan') || key.includes('sedatif') || key.includes('kumar')) {
    return 'addiction';
  }
  if (key.includes('demans') || key.includes('dement') || key.includes('alzheimer') || key.includes('vaskuler') || key.includes('lewy') || key.includes('frontotemporal') || key.includes('deliryum') || key.includes('bilis')) {
    return 'cognitive';
  }
  if (key.includes('borderline') || key.includes('kisilik') || key.includes('sinir') || key.includes('narsis') || key.includes('paranoid') || key.includes('sizoid') || key.includes('sizotipal') || key.includes('histriyonik') || key.includes('kacingan') || key.includes('bagimli_kisilik')) {
    return 'personality';
  }
  return 'mood';
}

export const DisorderClinicalGlyph: React.FC<{
  id: string;
  category?: string;
  size?: GlyphSize;
  inverted?: boolean;
  className?: string;
}> = ({ id, category, size = 'sm', inverted = false, className = '' }) => {
  const domain = resolveDisorderDomain(id, category);
  const strokeMain = inverted ? '#FFFFFF' : '#1B2A41';
  const strokeMuted = inverted ? 'rgba(255,255,255,0.55)' : '#AAB7C4';
  const sz = SIZE_CLASSES[size];

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`${sz} shrink-0 ${className}`}
    >
      {domain === 'mood' && (
        <>
          <line x1="3" y1="12" x2="21" y2="12" stroke={strokeMuted} strokeDasharray="2 2" />
          <path d="M3 13c2.5 0 3.5 4 6 4s3.5-8 6-8 3.5 3 6 3" stroke={strokeMain} />
          <circle cx="9" cy="17" r="1.2" fill={strokeMain} stroke="none" />
          <circle cx="15" cy="9" r="1.2" fill={strokeMain} stroke="none" />
        </>
      )}
      {domain === 'bipolar' && (
        <>
          <line x1="3" y1="12" x2="21" y2="12" stroke={strokeMuted} strokeDasharray="2 2" />
          <path d="M3 12c2-7 4-7 6 0s4 7 6 0 4-7 6 0" stroke={strokeMain} />
          <circle cx="6" cy="6.8" r="1.3" fill={strokeMain} stroke="none" />
          <circle cx="12" cy="17.2" r="1.3" fill={strokeMain} stroke="none" />
        </>
      )}
      {domain === 'anxiety' && (
        <>
          <path d="M3 12h3.5l2-5 3 10 2.5-7 1.8 2H21" stroke={strokeMain} />
          <circle cx="12" cy="12" r="9" stroke={strokeMuted} />
        </>
      )}
      {domain === 'ocd' && (
        <>
          <path d="M18.5 8.5A7.5 7.5 0 1 0 19 15" stroke={strokeMain} />
          <polyline points="15.5 8.5 19 8.5 19 5" stroke={strokeMain} />
          <circle cx="12" cy="12" r="3" stroke={strokeMuted} />
        </>
      )}
      {domain === 'neuro' && (
        <>
          <circle cx="12" cy="5.5" r="2" stroke={strokeMain} />
          <circle cx="6.5" cy="16.5" r="2" stroke={strokeMain} />
          <circle cx="17.5" cy="16.5" r="2" stroke={strokeMain} />
          <line x1="11" y1="7.3" x2="7.5" y2="14.7" stroke={strokeMuted} />
          <line x1="13" y1="7.3" x2="16.5" y2="14.7" stroke={strokeMuted} />
          <line x1="8.5" y1="16.5" x2="15.5" y2="16.5" stroke={strokeMain} />
        </>
      )}
      {domain === 'trauma' && (
        <>
          <path d="M12 3.5L5 6.5v5.2c0 4.4 3 8.1 7 9.3 4-1.2 7-4.9 7-9.3V6.5l-7-3z" stroke={strokeMain} />
          <path d="M8.5 12h2l1.5-2.5 2 5 1.5-2.5H16" stroke={strokeMuted} />
        </>
      )}
      {domain === 'sleep' && (
        <>
          <path d="M16.5 14.5A6.5 6.5 0 0 1 9.5 7.5c0-.9.2-1.8.5-2.6A7.5 7.5 0 1 0 19.1 14c-.8.3-1.7.5-2.6.5z" stroke={strokeMain} />
          <path d="M14 5.5h4M16 3.5v4" stroke={strokeMuted} />
        </>
      )}
      {domain === 'psychosis' && (
        <>
          <circle cx="12" cy="12" r="2.5" stroke={strokeMain} />
          <circle cx="5.5" cy="7.5" r="1.5" stroke={strokeMuted} />
          <circle cx="18.5" cy="7.5" r="1.5" stroke={strokeMuted} />
          <circle cx="5.5" cy="16.5" r="1.5" stroke={strokeMuted} />
          <circle cx="18.5" cy="16.5" r="1.5" stroke={strokeMuted} />
          <line x1="7" y1="8.5" x2="9.8" y2="10.5" stroke={strokeMain} />
          <line x1="17" y1="8.5" x2="14.2" y2="10.5" stroke={strokeMain} />
          <line x1="7" y1="15.5" x2="9.8" y2="13.5" stroke={strokeMain} />
          <line x1="17" y1="15.5" x2="14.2" y2="13.5" stroke={strokeMain} />
        </>
      )}
      {domain === 'somatic' && (
        <>
          <line x1="12" y1="4" x2="12" y2="19" stroke={strokeMuted} />
          <line x1="6" y1="8" x2="18" y2="8" stroke={strokeMain} />
          <path d="M4.5 14a2.5 2.5 0 0 0 5 0L7 8l-2.5 6z" stroke={strokeMain} />
          <path d="M14.5 14a2.5 2.5 0 0 0 5 0L17 8l-2.5 6z" stroke={strokeMain} />
          <line x1="8" y1="19.5" x2="16" y2="19.5" stroke={strokeMain} />
        </>
      )}
      {domain === 'addiction' && (
        <>
          <path d="M12 4a8 8 0 1 0 7.7 5.8" stroke={strokeMain} />
          <polyline points="17 4 20 5.5 19.5 8.8" stroke={strokeMain} />
          <circle cx="12" cy="12" r="2.2" stroke={strokeMuted} />
        </>
      )}
      {domain === 'cognitive' && (
        <>
          <path d="M12 19V11" stroke={strokeMain} />
          <path d="M12 11c0-3 2-5 5-5" stroke={strokeMain} />
          <path d="M12 13c0-2.5-2-4.5-5-4.5" stroke={strokeMain} />
          <circle cx="17" cy="6" r="1.5" stroke={strokeMuted} />
          <circle cx="7" cy="8.5" r="1.5" stroke={strokeMuted} />
          <circle cx="12" cy="5.5" r="1.5" stroke={strokeMuted} />
          <line x1="12" y1="11" x2="12" y2="7" stroke={strokeMuted} />
        </>
      )}
      {domain === 'personality' && (
        <>
          <circle cx="9.5" cy="12" r="5.5" stroke={strokeMain} />
          <circle cx="14.5" cy="12" r="5.5" stroke={strokeMuted} />
        </>
      )}
    </svg>
  );
};

type MedicationVisualClass =
  | 'antidepressant'
  | 'antipsychotic'
  | 'stabilizer'
  | 'gaba'
  | 'stimulant';

function resolveMedicationVisualClass(drugClass: string): MedicationVisualClass {
  const c = drugClass.toLocaleLowerCase('tr-TR');
  if (c.includes('antipsikotik') || c.includes('depo') || c.includes('lai')) return 'antipsychotic';
  if (c.includes('duygudurum')) return 'stabilizer';
  if (c.includes('benzodiazepin') || c.includes('hipnotik') || c.includes('anksiyolitik') || c.includes('sedatif')) return 'gaba';
  if (c.includes('dehb') || c.includes('demans') || c.includes('kognitif') || c.includes('bağımlılık') || c.includes('hareket') || c.includes('antikolinerjik') || c.includes('nöropsikiyatrik')) return 'stimulant';
  return 'antidepressant';
}

export const MedicationClinicalGlyph: React.FC<{
  drugClass: string;
  size?: GlyphSize;
  inverted?: boolean;
  className?: string;
}> = ({ drugClass, size = 'sm', inverted = false, className = '' }) => {
  const kind = resolveMedicationVisualClass(drugClass);
  const strokeMain = inverted ? '#FFFFFF' : '#1B2A41';
  const strokeMuted = inverted ? 'rgba(255,255,255,0.55)' : '#AAB7C4';
  const sz = SIZE_CLASSES[size];

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`${sz} shrink-0 ${className}`}
    >
      {kind === 'antidepressant' && (
        <>
          {/* Synaptic cleft & reuptake modulation */}
          <path d="M5 7c2.5 2 11.5 2 14 0" stroke={strokeMain} />
          <path d="M5 17c2.5-2 11.5-2 14 0" stroke={strokeMuted} />
          <circle cx="9" cy="12" r="1.2" fill={strokeMain} stroke="none" />
          <circle cx="15" cy="12" r="1.2" fill={strokeMain} stroke="none" />
          <path d="M12 9.5v5" stroke={strokeMain} />
          <polyline points="10.5 13 12 14.5 13.5 13" stroke={strokeMain} />
        </>
      )}
      {kind === 'antipsychotic' && (
        <>
          {/* Receptor lock-and-key binding schematic */}
          <path d="M5 15a7 7 0 0 0 14 0" stroke={strokeMuted} />
          <path d="M8.5 15.5a3.5 3.5 0 0 0 7 0" stroke={strokeMain} />
          <polygon points="12,4 15.5,7.5 12,11 8.5,7.5" stroke={strokeMain} />
        </>
      )}
      {kind === 'stabilizer' && (
        <>
          {/* Ion channel & mood oscillation stabilization */}
          <rect x="4" y="5" width="16" height="14" rx="3" stroke={strokeMuted} />
          <path d="M6.5 12c1.5-3 3-3 4.5 0s3 3 4.5 0 1.5-1.5 2-1.5" stroke={strokeMain} />
          <line x1="6.5" y1="12" x2="17.5" y2="12" stroke={strokeMuted} strokeDasharray="1.5 2" />
        </>
      )}
      {kind === 'gaba' && (
        <>
          {/* Pentameric GABA-A chloride pore ring */}
          <polygon points="12,3.5 19.5,9 16.5,18 7.5,18 4.5,9" stroke={strokeMain} />
          <circle cx="12" cy="11.5" r="2.5" stroke={strokeMuted} />
          <circle cx="12" cy="11.5" r="0.9" fill={strokeMain} stroke="none" />
        </>
      )}
      {kind === 'stimulant' && (
        <>
          {/* Prefrontal focus & catecholamine target vector */}
          <circle cx="12" cy="12" r="7.5" stroke={strokeMuted} />
          <circle cx="12" cy="12" r="3" stroke={strokeMain} />
          <line x1="12" y1="2.5" x2="12" y2="6" stroke={strokeMain} />
          <line x1="12" y1="18" x2="12" y2="21.5" stroke={strokeMain} />
          <line x1="2.5" y1="12" x2="6" y2="12" stroke={strokeMain} />
          <line x1="18" y1="12" x2="21.5" y2="12" stroke={strokeMain} />
        </>
      )}
    </svg>
  );
};

export const DraftEditorialPlaceholder: React.FC<{
  kind: 'disorder' | 'medication';
  title: string;
  subtitle?: string;
}> = ({ kind, title, subtitle }) => {
  const { isEn } = useLanguage();
  return (
    <div className="p-6 sm:p-8 bg-[#E9EEF3]/55 border border-[#D5DEE7] rounded-2xl flex flex-col sm:flex-row sm:items-center gap-6 max-w-2xl">
      {/* Subtle Clinical Blueprint Vector Placeholder */}
      <div
        aria-hidden="true"
        className="w-24 h-24 shrink-0 rounded-xl bg-white border border-[#D5DEE7] flex items-center justify-center relative overflow-hidden"
      >
        <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
          <defs>
            <pattern id={`grid-${kind}`} width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#E9EEF3" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="80" height="80" fill={`url(#grid-${kind})`} />
          {kind === 'medication' ? (
            <g stroke="#1B2A41" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="40,18 52,25 52,39 40,46 28,39 28,25" stroke="#AAB7C4" />
              <polygon points="40,23 47.5,27.5 47.5,36.5 40,41 32.5,36.5 32.5,27.5" />
              <line x1="40" y1="46" x2="40" y2="57" />
              <circle cx="40" cy="60" r="2.5" fill="#1B2A41" stroke="none" />
              <line x1="28" y1="25" x2="20" y2="20" stroke="#AAB7C4" />
              <line x1="52" y1="25" x2="60" y2="20" stroke="#AAB7C4" />
            </g>
          ) : (
            <g stroke="#1B2A41" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <rect x="20" y="16" width="40" height="48" rx="4" stroke="#AAB7C4" />
              <path d="M26 38c3.5 0 5-8 8.5-8s5 14 8.5 14 4.5-6 11-6" />
              <line x1="27" y1="24" x2="45" y2="24" stroke="#AAB7C4" />
              <line x1="27" y1="53" x2="53" y2="53" stroke="#AAB7C4" strokeDasharray="2 2" />
            </g>
          )}
        </svg>
      </div>

      <div className="space-y-2 min-w-0">
        <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.09em] text-[#1B2A41] block">
          {kind === 'medication'
            ? isEn
              ? 'MONOGRAPH STATUS'
              : 'MONOGRAF DURUMU'
            : isEn
              ? 'CONTENT STATUS'
              : 'İÇERİK DURUMU'}
        </span>
        <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">
          {isEn ? 'Pending physician review' : 'Hekim incelemesi bekliyor'}
        </h3>
        <p className="text-sm text-[#3B4E5C] leading-relaxed">
          <strong className="font-semibold text-[#0F1C2E]">{title}</strong>
          {subtitle ? ` (${subtitle})` : ''}{' '}
          {isEn
            ? 'clinical details are scheduled for physician review prior to full publication.'
            : 'başlığına ait klinik detaylar hekim incelemesi sürecindedir.'}
        </p>
      </div>
    </div>
  );
};
