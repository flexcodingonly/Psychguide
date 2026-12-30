import React, { useState, useEffect } from 'react';
import { 
  FolderGit2, 
  Stethoscope, 
  ShieldCheck, 
  Baby, 
  Users, 
  Heart, 
  Moon, 
  BrainCircuit, 
  Scale,
  ArrowRight
} from 'lucide-react';
import { SPECIAL_AREAS_DATA } from '../data/specialAreasData';
import { useLanguage } from '../i18n/LanguageContext';
import { SPECIAL_AREAS_DATA_EN } from '../i18n/enProtocolsPart1';
import { getRoutePath } from '../utils/routeCore';

const EN_SPECIAL_CATEGORIES: Record<string, { full: string; short: string }> = {
  'Konsültasyon-Liyezon (CLP)': { full: 'Consultation-Liaison (CLP)', short: 'CLP Medicine' },
  'Bağımlılık Psikiyatrisi': { full: 'Addiction Psychiatry', short: 'Addiction' },
  'Çocuk ve Ergen': { full: 'Child & Adolescent', short: 'Child & Youth' },
  'Geriatrik Psikiyatrisi': { full: 'Geriatric Psychiatry', short: 'Geriatric' },
  'Geriatrik Psikiyatri': { full: 'Geriatric Psychiatry', short: 'Geriatric' },
  'Gebelik ve Emzirme': { full: 'Perinatal & Lactation', short: 'Perinatal' },
  'Uyku Bozuklukları': { full: 'Sleep Medicine', short: 'Sleep Disorders' },
  Nöropsikiyatri: { full: 'Neuropsychiatry', short: 'Neuropsychiatry' },
  'Adli Psikiyatri & Hukuk': { full: 'Forensic Psychiatry', short: 'Forensic & Law' }
};

interface SpecialAreasViewProps {
  selectedAreaId?: string;
  onSelectArea?: (id: string) => void;
  onOpenChildPsychiatryCenter?: () => void;
}

export const SpecialAreasView: React.FC<SpecialAreasViewProps> = ({
  selectedAreaId: propSelectedAreaId,
  onSelectArea,
  onOpenChildPsychiatryCenter
}) => {
  const { lang, isEn } = useLanguage();
  const areas = isEn ? SPECIAL_AREAS_DATA_EN : SPECIAL_AREAS_DATA;
  const [internalAreaId, setInternalAreaId] = useState<string>(
    propSelectedAreaId || SPECIAL_AREAS_DATA[0].id
  );

  const selectedAreaId =
    propSelectedAreaId && areas.some(a => a.id === propSelectedAreaId)
      ? propSelectedAreaId
      : internalAreaId;

  useEffect(() => {
    if (!propSelectedAreaId) return;
    if (areas.some(a => a.id === propSelectedAreaId)) {
      setInternalAreaId(propSelectedAreaId);
    }
  }, [propSelectedAreaId, areas]);

  const handleSelectArea = (id: string) => {
    setInternalAreaId(id);
    onSelectArea?.(id);
  };

  const currentArea = areas.find(a => a.id === selectedAreaId) || areas[0];

  const getAreaIcon = (category: string, isSelected = false) => {
    const cls = `w-4 h-4 ${isSelected ? 'text-white' : 'text-[#1B2A41]'}`;
    switch (category) {
      case 'Konsültasyon-Liyezon (CLP)': return <Stethoscope className={cls} />;
      case 'Bağımlılık Psikiyatrisi': return <ShieldCheck className={cls} />;
      case 'Çocuk ve Ergen': return <Baby className={cls} />;
      case 'Geriatrik Psikiyatri': return <Users className={cls} />;
      case 'Gebelik ve Emzirme': return <Heart className={cls} />;
      case 'Uyku Bozuklukları': return <Moon className={cls} />;
      case 'Nöropsikiyatri': return <BrainCircuit className={cls} />;
      case 'Adli Psikiyatri & Hukuk': return <Scale className={cls} />;
      default: return <FolderGit2 className={cls} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-5">
      {/* Horizontal Category Selector Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
        {areas.map((area) => {
          const isSelected = currentArea.id === area.id;
          const catEn = EN_SPECIAL_CATEGORIES[area.category];
          return (
            <button
              key={area.id}
              type="button"
              onClick={() => handleSelectArea(area.id)}
              className={`flex flex-col items-center justify-center p-3.5 border text-center transition-colors cursor-pointer rounded-xl ${
                isSelected
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                  : 'bg-white border-[#D5DEE7] text-[#3B4E5C] hover:bg-[#F7F8F6] hover:border-[#D5DEE7]'
              }`}
            >
              <div className="mb-1.5">
                {getAreaIcon(area.category, isSelected)}
              </div>
              <span className={`text-[11px] leading-tight line-clamp-2 ${isSelected ? 'text-white font-bold' : 'text-[#0F1C2E]'}`}>
                {isEn && catEn ? catEn.short : area.category.replace(' (CLP)', '').replace(' & Hukuk', '')}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detailed Card View */}
      <div className="bg-white border border-[#D5DEE7] p-5 sm:p-6 space-y-6 rounded-2xl">
        {/* Header */}
        <div className="border-b border-[#D5DEE7] pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold text-[#1B2A41] uppercase flex items-center gap-1.5">
              {getAreaIcon(currentArea.category)}
              <span>{isEn && EN_SPECIAL_CATEGORIES[currentArea.category] ? EN_SPECIAL_CATEGORIES[currentArea.category].full : currentArea.category}</span>
            </span>
            <span className="text-[11px] font-mono text-[#3B4E5C] bg-[#F7F8F6] px-2.5 py-1 border border-[#D5DEE7] rounded-md">
              {isEn ? 'Guideline Reference:' : 'Kılavuz Referansı:'} {currentArea.legalOrProtocolReference}
            </span>
          </div>
          {propSelectedAreaId ? (
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0F1C2E] mt-2 font-serif">
              {currentArea.title}
            </h1>
          ) : (
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F1C2E] mt-2 font-serif">
              {currentArea.title}
            </h2>
          )}
          <p className="text-xs sm:text-sm text-[#0F1C2E] mt-3 leading-relaxed bg-[#E9EEF3] p-4 border border-[#D5DEE7] rounded-xl">
            {currentArea.summary}
          </p>
          {currentArea.id === 'child-adolescent' && (
            <div className="mt-3 p-4 bg-[#1B2A41] text-white rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[10.5px] font-mono uppercase tracking-[0.09em] text-[#CBD5E1] block">
                  {isEn ? 'SPECIALTY PORTAL' : 'UZMANLIK MERKEZİ'}
                </span>
                <p className="text-xs sm:text-sm font-medium leading-snug">
                  {isEn
                    ? 'Open the dedicated Child & Adolescent Psychiatry center with Parent & Clinician modes, age-band guidance, and clinical directory.'
                    : 'Ebeveyn ve Hekim modları, yaşa göre gelişim rehberi ve klinik tanı dizinini içeren Çocuk & Ergen Psikiyatrisi merkezine gidin.'}
                </p>
              </div>
              <a
                href={getRoutePath('child_psychiatry', undefined, undefined, lang)}
                onClick={(e) => {
                  if (onOpenChildPsychiatryCenter) {
                    e.preventDefault();
                    onOpenChildPsychiatryCenter();
                  }
                }}
                className="min-h-[38px] px-4 py-2 bg-white text-[#0F1C2E] hover:bg-[#E9EEF3] text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
              >
                <span>{isEn ? 'Child & Adolescent Center' : 'Çocuk & Ergen Merkezi'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>

        {/* Core Principles */}
        <div className="space-y-2.5">
          {propSelectedAreaId ? (
            <h2 className="text-xs font-mono uppercase font-semibold text-[#0F1C2E] tracking-wider">
              {isEn ? 'Core Clinical Principles & Approach' : 'Temel Klinik İlkeler & Yaklaşım'}
            </h2>
          ) : (
            <h3 className="text-xs font-mono uppercase font-semibold text-[#0F1C2E] tracking-wider">
              {isEn ? 'Core Clinical Principles & Approach' : 'Temel Klinik İlkeler & Yaklaşım'}
            </h3>
          )}
          <div className="grid grid-cols-1 gap-2">
            {currentArea.corePrinciples.map((cp, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] text-xs sm:text-sm text-[#0F1C2E] rounded-xl">
                <span className="text-[#1B2A41] font-bold shrink-0">•</span>
                <span className="leading-relaxed">{cp}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Clinical Matrix / Specific Sub-Entities */}
        <div className="space-y-3">
          {propSelectedAreaId ? (
            <h2 className="text-xs font-mono uppercase font-semibold text-[#0F1C2E] tracking-wider">
              {isEn ? 'Clinical Condition Matrix & Evidence-Based Recommendations' : 'Klinik Durum Matrisi & Kanıta Dayalı Öneriler'}
            </h2>
          ) : (
            <h3 className="text-xs font-mono uppercase font-semibold text-[#0F1C2E] tracking-wider">
              {isEn ? 'Clinical Condition Matrix & Evidence-Based Recommendations' : 'Klinik Durum Matrisi & Kanıta Dayalı Öneriler'}
            </h3>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {currentArea.clinicalMatrix.map((item, idx) => (
              <div key={idx} className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] space-y-3 flex flex-col justify-between rounded-xl">
                <div>
                  {propSelectedAreaId ? (
                    <h3 className="font-semibold text-sm text-[#0F1C2E] font-serif">{item.label}</h3>
                  ) : (
                    <h4 className="font-semibold text-sm text-[#0F1C2E] font-serif">{item.label}</h4>
                  )}
                  <p className="text-xs text-[#3B4E5C] mt-1.5 leading-relaxed">{item.description}</p>
                </div>
                <div className="p-3 bg-[#E9EEF3] border border-[#D5DEE7] text-xs text-[#0F1C2E] rounded-lg">
                  <strong className="text-[#1B2A41] block font-mono text-[10px] uppercase tracking-wider mb-0.5">
                    {isEn ? 'Recommendation & Protocol:' : 'Öneri & Protokol:'}
                  </strong>
                  <span className="leading-relaxed">{item.recommendation}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* High Yield Pearls */}
        <div className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] space-y-2.5 rounded-xl">
          {propSelectedAreaId ? (
            <h2 className="text-xs font-mono uppercase font-semibold text-[#0F1C2E] tracking-wider">
              {isEn ? 'High-Yield Clinical Pearls & Consultation Notes' : 'Klinik Pratikte Yüksek Değerli İpuçları & Konsültasyon Notları'}
            </h2>
          ) : (
            <h3 className="text-xs font-mono uppercase font-semibold text-[#0F1C2E] tracking-wider">
              {isEn ? 'High-Yield Clinical Pearls & Consultation Notes' : 'Klinik Pratikte Yüksek Değerli İpuçları & Konsültasyon Notları'}
            </h3>
          )}
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#3B4E5C] list-disc list-inside">
            {currentArea.highYieldPearls.map((pearl, idx) => (
              <li key={idx} className="leading-relaxed">{pearl}</li>
            ))}
          </ul>
        </div>

        {/* Section 18 Clinical, Regulatory & Judicial Limitation Notice */}
        <div className="p-3.5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl text-[11px] sm:text-xs text-[#3B4E5C] leading-relaxed">
          {isEn ? (
            <>
              <strong className="text-[#0F1C2E]">Clinical, Regulatory &amp; Legal Notice:</strong> These summaries are designed for education and clinical decision preparation. Verify local regulatory labeling, indications, and reimbursement rules (FDA / EMA / TITCK) before prescribing. Forensic items do not constitute legal counsel; involuntary care and capacity determinations rest with competent judicial authorities.
            </>
          ) : (
            <>
              <strong className="text-[#0F1C2E]">Klinik, Ruhsatlandırma ve Mevzuat Notu:</strong> Bu özetler eğitim ve klinik karar destek hazırlığı amaçlıdır. Yurtdışı kaynaklı ajanların (örn. pimavanserin, brekspiprazol) Türkiye ruhsat, endikasyon ve geri ödeme durumları reçeteleme öncesi güncel TİTCK KÜB/KT üzerinden doğrulanmalıdır. Adli psikiyatri maddeleri hukuki danışmanlık yerine geçmez; kısıtlama ve TMK 432 yerleştirme kararları yetkili mahkemeye aittir.
            </>
          )}
        </div>
      </div>
    </div>
  );
};
