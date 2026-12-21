import React, { useState } from 'react';
import { 
  Compass, 
  Search, 
  Layers, 
  Stethoscope, 
  ShieldAlert, 
  Sparkles, 
  Bookmark, 
  BookmarkCheck, 
  Copy, 
  Check, 
  ChevronRight, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle,
  BookOpen
} from 'lucide-react';
import { CLINICAL_GUIDELINES_DATA } from '../data/guidelinesData';
import { CLINICAL_GUIDELINES_DATA_EN, GUIDELINE_CATEGORY_EN } from '../i18n/enGuidelinesData';
import { ClinicalGuideline } from '../types';
import { copyToClipboard } from '../utils/clipboard';
import { GeometricDiamondCornerOrnament } from './MedicalThemeDecorations';
import { useLanguage } from '../i18n/LanguageContext';
import { VerifiedFreshnessTag } from './VerifiedFreshnessTag';
import { AcademicCitationLinks } from './AcademicCitationBadge';
import { extractVerifiedAcademicLinks } from '../utils/verifiedAcademicLinks';
import { EvidenceLensDrawer } from './EvidenceLensDrawer';
import { TreatmentAlgorithmDiagramSvg } from './ScientificVisuals';

interface GuidelinesViewProps {
  selectedGuidelineId?: string;
  bookmarkedIds?: string[];
  onToggleBookmark?: (id: string, type: 'disorder' | 'medication' | 'guideline') => void;
  onSelectGuideline?: (id: string) => void;
  onOpenConstellation?: (nodeId?: string) => void;
}

export const GuidelinesView: React.FC<GuidelinesViewProps> = ({
  selectedGuidelineId,
  bookmarkedIds = [],
  onToggleBookmark = (_id: string, _type?: string) => {},
  onSelectGuideline,
  onOpenConstellation
}) => {
  const { isEn } = useLanguage();
  const [activeGuidelineId, setActiveGuidelineId] = useState<string>(
    selectedGuidelineId || CLINICAL_GUIDELINES_DATA[0].id
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('Hepsi');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'algorithm' | 'workup' | 'resistance' | 'populations' | 'pearls'>('algorithm');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const guidelinesData = isEn ? CLINICAL_GUIDELINES_DATA_EN : CLINICAL_GUIDELINES_DATA;

  const getCategoryLabel = (cat: string) => {
    if (!isEn) return cat;
    if (cat === 'Hepsi') return 'All';
    return GUIDELINE_CATEGORY_EN[cat as ClinicalGuideline['category']] || cat;
  };

  React.useEffect(() => {
    if (selectedGuidelineId) {
      setActiveGuidelineId(selectedGuidelineId);
    }
  }, [selectedGuidelineId]);

  const categories = ['Hepsi', ...Array.from(new Set(guidelinesData.map(g => g.category)))];

  const filteredGuidelines = guidelinesData.filter(guideline => {
    const matchesCategory = selectedCategory === 'Hepsi' || guideline.category === selectedCategory;
    const matchesSearch = 
      guideline.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guideline.shortTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guideline.executiveSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guideline.algorithmSteps.some(step => 
        step.recommendation.toLowerCase().includes(searchQuery.toLowerCase()) ||
        step.options.some(opt => opt.name.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    return matchesCategory && matchesSearch;
  });

  const activeGuideline = guidelinesData.find(g => g.id === activeGuidelineId) || filteredGuidelines[0] || guidelinesData[0];

  const handleCopyGuideline = async (guideline: ClinicalGuideline) => {
    const text = isEn
      ? `=== ${guideline.title} ===\n` +
        `Source: ${guideline.sourceReference} (${guideline.lastUpdated})\n` +
        (guideline.evidenceCertainty ? `Evidence Certainty: ${guideline.evidenceCertainty}\n` : '') +
        (guideline.recommendationStrength ? `Recommendation Strength: ${guideline.recommendationStrength}\n` : '') +
        (guideline.regionalDifferences ? `Regional Differences: ${guideline.regionalDifferences}\n` : '') +
        `\nSummary: ${guideline.executiveSummary}\n\n` +
        `CORE PRINCIPLES:\n${guideline.corePrinciples.map(p => `• ${p}`).join('\n')}\n\n` +
        `ALGORITHM STEPS:\n` +
        guideline.algorithmSteps.map(s =>
          `[Step ${s.stepNumber}: ${s.stepTitle}]\n` +
          `Recommendation: ${s.recommendation} (${s.evidenceGrade})\n` +
          `Options: ${s.options.map(o => `${o.name} - ${o.dosageGuide}`).join('; ')}\n` +
          `Duration Before Switch: ${s.durationBeforeSwitch}\n`
        ).join('\n') +
        `\nClinical Pearls:\n${guideline.clinicalPearls.map(p => `• ${p}`).join('\n')}\n\n` +
        `Reference: PSYCHIATRY (${guideline.sourceReference})\n` +
        `Scope & Warning: Clinical summaries are educational references; dosing, pregnancy/lactation, renal/hepatic status, and local regulatory compliance must be verified individually by a physician.`
      : `=== ${guideline.title} ===\n` +
        `Kaynak: ${guideline.sourceReference} (${guideline.lastUpdated})\n` +
        (guideline.evidenceCertainty ? `Kanıt Kesinliği: ${guideline.evidenceCertainty}\n` : '') +
        (guideline.recommendationStrength ? `Öneri Gücü: ${guideline.recommendationStrength}\n` : '') +
        (guideline.regionalDifferences ? `Bölgesel Farklar: ${guideline.regionalDifferences}\n` : '') +
        `\nÖzet: ${guideline.executiveSummary}\n\n` +
        `TEMEL İLKELER:\n${guideline.corePrinciples.map(p => `• ${p}`).join('\n')}\n\n` +
        `ALGORİTMA ADIMLARI:\n` +
        guideline.algorithmSteps.map(s => 
          `[Adım ${s.stepNumber}: ${s.stepTitle}]\n` +
          `Öneri: ${s.recommendation} (${s.evidenceGrade})\n` +
          `Seçenekler: ${s.options.map(o => `${o.name} - ${o.dosageGuide}`).join('; ')}\n` +
          `Değişim Öncesi Süre: ${s.durationBeforeSwitch}\n`
        ).join('\n') +
        `\nKlinik İnciler:\n${guideline.clinicalPearls.map(p => `• ${p}`).join('\n')}\n\n` +
        `Kaynak: PSİKİYATRİ (${guideline.sourceReference})\n` +
        `Sınırlılık & Uyarı: Klinik özet eğitim/referans amaçlıdır; hasta bazlı doz, gebelik/emzirme, böbrek/karaciğer işlevi ve Türkiye KÜB/SUT uyumu hekim tarafından bireysel olarak doğrulanmalıdır.`;

    await copyToClipboard(text);
    setCopiedId(guideline.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const isBookmarked = (bookmarkedIds || []).includes(activeGuideline.id);

  return (
    <div className="space-y-5">
      {/* Compact Action Bar */}
      <div className="border border-[#D5DEE7] bg-white px-4 py-3 text-[#0F1C2E] rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5 text-[#0F1C2E] font-serif font-semibold text-base">
          <Compass className="w-4 h-4 text-[#1B2A41] shrink-0" />
          <span>
            {isEn
              ? 'Clinical Practice & Treatment Guidelines (Maudsley, APA, CANMAT & TPD)'
              : 'Klinik Uygulama ve Tedavi Rehberleri (Maudsley, APA, CANMAT & TPD)'}
          </span>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => handleCopyGuideline(activeGuideline)}
            className="flex items-center gap-1.5 px-3 py-2 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#1B2A41] text-xs font-semibold border border-[#D5DEE7] transition-colors cursor-pointer rounded-lg"
          >
            {copiedId === activeGuideline.id ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1B2A41]" />
                <span className="font-bold">{isEn ? 'Guideline Copied' : 'Kılavuz Kopyalandı'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#566A77]" />
                <span>{isEn ? 'Copy Guideline' : 'Kılavuzu Kopyala'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(activeGuideline.id, 'guideline')}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border transition-colors cursor-pointer rounded-lg ${
              isBookmarked
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-white hover:bg-[#E9EEF3] border-[#D5DEE7] text-[#3B4E5C]'
            }`}
          >
            {isBookmarked ? (
              <>
                <BookmarkCheck className="w-3.5 h-3.5" />
                <span>{isEn ? 'Saved' : 'Listemde'}</span>
              </>
            ) : (
              <>
                <Bookmark className="w-3.5 h-3.5 text-[#566A77]" />
                <span>{isEn ? 'Pin Guideline' : 'Rehberi Sabitle'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Section 18 Guideline Limitation Banner */}
      <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl px-4 py-3 flex items-start gap-2.5 text-xs text-[#3B4E5C] leading-relaxed">
        <ShieldAlert className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#0F1C2E]">
            {isEn ? 'Guideline Summary & Practice Notice:' : 'Kılavuz Özeti & Uygulama Notu:'}
          </strong>{' '}
          {isEn
            ? 'Treatment steps on this page summarize international and national guidelines for educational reference. Prescribing decisions must be individualized based on local regulatory labeling, comorbidities, drug interactions, and in-person specialist assessment.'
            : 'Bu sayfadaki tedavi basamakları uluslararası/ulusal kılavuzların eğitim özetidir. Reçetelendirme kararları Türkiye KÜB/ruhsat durumu, komorbiditeler, ilaç etkileşimleri ve yüz yüze uzman hekim değerlendirmesine göre bireyselleştirilmelidir.'}
        </p>
      </div>

      {/* Main Grid: Detail Content First on Mobile, Sidebar List on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Mobile Quick Guideline Switcher */}
        <div className="lg:hidden order-1 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl p-3 flex items-center gap-2">
          <label htmlFor="mobile-guideline-select" className="text-[11px] font-mono uppercase text-[#566A77] shrink-0">
            {isEn ? 'Guideline:' : 'Kılavuz:'}
          </label>
          <select
            id="mobile-guideline-select"
            value={activeGuideline.id}
            onChange={(e) => {
              setActiveGuidelineId(e.target.value);
              onSelectGuideline?.(e.target.value);
            }}
            className="w-full min-h-[40px] px-2.5 py-1.5 bg-white border border-[#D5DEE7] rounded-lg text-xs font-medium text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
          >
            {filteredGuidelines.map((g) => (
              <option key={g.id} value={g.id}>
                {g.shortTitle} ({g.lastUpdated})
              </option>
            ))}
          </select>
        </div>

        {/* Left Column: Compact Guidelines List & Filter */}
        <div className="lg:col-span-4 order-3 lg:order-1 bg-[#F7F8F6] border border-[#D5DEE7] p-4 space-y-3 rounded-2xl">
          {/* Search box */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#566A77] absolute left-3 top-3" />
            <input
              type="text"
              placeholder={isEn ? 'Search guideline or drug (e.g. Lithium, Mania)...' : 'Kılavuz veya ilaç ara (örn. Lityum, Mani)...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[40px] bg-white border border-[#D5DEE7] pl-9 pr-3 py-2 text-xs sm:text-sm text-[#0F1C2E] placeholder-[#566A77] focus:outline-none focus:border-[#1B2A41] transition-colors rounded-lg"
            />
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[34px] px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer border rounded-lg ${
                    isSelected
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                      : 'bg-white text-[#3B4E5C] hover:text-[#1B2A41] hover:bg-[#E9EEF3] border-[#D5DEE7]'
                  }`}
                >
                  {getCategoryLabel(cat)}
                </button>
              );
            })}
          </div>

          {/* Compact Guidelines list rows: source, clinical subject, year, review status */}
          <div className="divide-y divide-[#D5DEE7] border border-[#D5DEE7] bg-white rounded-xl max-h-[640px] overflow-y-auto scrollbar-thin">
            {filteredGuidelines.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#566A77]">
                {isEn ? 'No clinical guidelines matched your search.' : 'Aramanızla eşleşen klinik rehber bulunamadı.'}
              </div>
            ) : (
              filteredGuidelines.map((guideline) => {
                const isSelected = guideline.id === activeGuideline.id;
                const bookmarked = bookmarkedIds.includes(guideline.id);
                const reviewStatus = guideline.evidenceCertainty
                  ? guideline.evidenceCertainty.split('(')[0].trim()
                  : isEn
                    ? 'Curated Summary'
                    : 'Derleme Özeti';

                return (
                  <button
                    key={guideline.id}
                    onClick={() => {
                      setActiveGuidelineId(guideline.id);
                      onSelectGuideline?.(guideline.id);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1B2A41] text-white'
                        : 'hover:bg-[#E9EEF3]/60 text-[#3B4E5C]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10.5px] font-mono">
                          <span className={`truncate ${isSelected ? 'text-[#DCE4ED]' : 'text-[#566A77]'}`}>
                            {getCategoryLabel(guideline.category)}
                          </span>
                          <span className={`tabular-nums shrink-0 ${isSelected ? 'text-white/90' : 'text-[#1B2A41]'}`}>
                            {guideline.lastUpdated}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={`block text-[13.5px] font-serif font-semibold truncate ${
                            isSelected ? 'text-white' : 'text-[#1B2A41]'
                          }`}>
                            {guideline.shortTitle}
                          </span>
                          {bookmarked && (
                            <BookmarkCheck className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-[#1B2A41]'}`} />
                          )}
                        </div>
                        <div className={`text-[11px] truncate ${isSelected ? 'text-[#DCE4ED]' : 'text-[#566A77]'}`}>
                          {guideline.sourceReference}
                        </div>
                        <div className={`text-[10px] font-mono truncate ${isSelected ? 'text-white/75' : 'text-[#566A77]'}`}>
                          {reviewStatus}
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 shrink-0 mt-1 ${
                        isSelected ? 'text-white' : 'text-[#566A77]'
                      }`} />
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Active Guideline Details */}
        <div className="lg:col-span-8 order-2 lg:order-2 bg-white border border-[#D5DEE7] p-5 sm:p-8 space-y-6 rounded-2xl">
          {/* Header & Meta */}
          <div className="relative overflow-hidden border-b border-[#E9EEF3] pb-5">
            <GeometricDiamondCornerOrnament className="absolute -right-2 -top-2 w-20 h-20 text-[#1B2A41]/[0.06]" />
            <div className="relative z-10 flex flex-wrap items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 text-xs font-semibold bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] font-mono rounded-lg">
                {getCategoryLabel(activeGuideline.category)}
              </span>
              <span className="px-2.5 py-0.5 text-xs font-mono font-medium bg-[#F7F8F6] text-[#3B4E5C] border border-[#D5DEE7] rounded-lg">
                {activeGuideline.sourceReference}
              </span>
              <span className="px-2 py-0.5 text-[11px] text-[#566A77] bg-white border border-[#D5DEE7] font-mono tabular-nums rounded-lg">
                {isEn ? 'Guideline Update:' : 'Kılavuz Güncellemesi:'} {activeGuideline.lastUpdated}
              </span>
              <VerifiedFreshnessTag portal="professional" section="references" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0F1C2E] tracking-tight">
              {activeGuideline.title}
            </h2>
            {(() => {
              const verifiedLinks = extractVerifiedAcademicLinks([activeGuideline.sourceReference, activeGuideline.title], isEn);
              return (
                <div className="mt-2.5 space-y-2.5">
                  {verifiedLinks.length > 0 && (
                    <AcademicCitationLinks extraLinks={verifiedLinks} />
                  )}
                  <EvidenceLensDrawer
                    compactLabel
                    contextTitle={activeGuideline.shortTitle || activeGuideline.title}
                    references={[activeGuideline.sourceReference, activeGuideline.title]}
                    explicitEvidenceCertainty={activeGuideline.evidenceCertainty}
                    explicitRecommendationStrength={activeGuideline.recommendationStrength}
                    constellationNodeId={`guideline:alg:${activeGuideline.id}`}
                    onOpenConstellation={onOpenConstellation}
                  />
                </div>
              );
            })()}

            {(activeGuideline.evidenceCertainty || activeGuideline.recommendationStrength || activeGuideline.regionalDifferences) && (
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                {activeGuideline.evidenceCertainty && (
                  <div className="p-3 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl">
                    <span className="font-mono font-semibold text-[10.5px] uppercase tracking-wider text-[#566A77] block">
                      {isEn ? 'Evidence Certainty' : 'Kanıt Kesinliği'}
                    </span>
                    <span className="text-[#0F1C2E] font-medium mt-0.5 block">
                      {activeGuideline.evidenceCertainty}
                    </span>
                  </div>
                )}
                {activeGuideline.recommendationStrength && (
                  <div className="p-3 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl">
                    <span className="font-mono font-semibold text-[10.5px] uppercase tracking-wider text-[#566A77] block">
                      {isEn ? 'Recommendation Strength' : 'Öneri Gücü'}
                    </span>
                    <span className="text-[#0F1C2E] font-medium mt-0.5 block">
                      {activeGuideline.recommendationStrength}
                    </span>
                  </div>
                )}
                {activeGuideline.regionalDifferences && (
                  <div className="md:col-span-2 p-3 bg-white border border-[#D5DEE7] rounded-xl">
                    <span className="font-mono font-semibold text-[10.5px] uppercase tracking-wider text-[#1B2A41] block">
                      {isEn ? 'Regional Regulatory & Guideline Differences (TİTCK / EMA / NICE / FDA)' : 'Bölgesel Ruhsat & Kılavuz Farkları (TİTCK / EMA / NICE / FDA)'}
                    </span>
                    <span className="text-[#3B4E5C] leading-relaxed mt-0.5 block">
                      {activeGuideline.regionalDifferences}
                    </span>
                  </div>
                )}
              </div>
            )}

            <p className="text-xs sm:text-sm text-[#3B4E5C] mt-3 leading-relaxed bg-[#E9EEF3]/60 p-4 border border-[#D5DEE7] rounded-xl">
              <strong className="text-[#1B2A41]">{isEn ? 'Executive Summary: ' : 'Yönetici Özeti: '}</strong>
              {activeGuideline.executiveSummary}
            </p>
          </div>

          {/* Sub-tabs Navigation */}
          <div className="flex border-b border-[#D5DEE7] overflow-x-auto gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('algorithm')}
              className={`py-3 px-1 text-xs sm:text-sm font-semibold border-b-2 transition-colors shrink-0 cursor-pointer ${
                activeTab === 'algorithm'
                  ? 'border-[#1B2A41] text-[#1B2A41]'
                  : 'border-transparent text-[#566A77] hover:text-[#1B2A41]'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                <span>
                  {isEn
                    ? `Treatment Algorithm (${activeGuideline.algorithmSteps.length} Steps)`
                    : `Tedavi Algoritması (${activeGuideline.algorithmSteps.length} Adım)`}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('workup')}
              className={`py-3 px-1 text-xs sm:text-sm font-semibold border-b-2 transition-colors shrink-0 cursor-pointer ${
                activeTab === 'workup'
                  ? 'border-[#1B2A41] text-[#1B2A41]'
                  : 'border-transparent text-[#566A77] hover:text-[#1B2A41]'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Stethoscope className="w-3.5 h-3.5" />
                <span>{isEn ? 'Diagnostic Workup & Principles' : 'Tanısal Tetkikler & İlkeler'}</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('resistance')}
              className={`py-3 px-1 text-xs sm:text-sm font-semibold border-b-2 transition-colors shrink-0 cursor-pointer ${
                activeTab === 'resistance'
                  ? 'border-[#1B2A41] text-[#1B2A41]'
                  : 'border-transparent text-[#566A77] hover:text-[#1B2A41]'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>{isEn ? 'Treatment Resistance' : 'Direnç Yönetimi'}</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('populations')}
              className={`py-3 px-1 text-xs sm:text-sm font-semibold border-b-2 transition-colors shrink-0 cursor-pointer ${
                activeTab === 'populations'
                  ? 'border-[#1B2A41] text-[#1B2A41]'
                  : 'border-transparent text-[#566A77] hover:text-[#1B2A41]'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{isEn ? 'Special Populations' : 'Özel Popülasyonlar'}</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('pearls')}
              className={`py-3 px-1 text-xs sm:text-sm font-semibold border-b-2 transition-colors shrink-0 cursor-pointer ${
                activeTab === 'pearls'
                  ? 'border-[#1B2A41] text-[#1B2A41]'
                  : 'border-transparent text-[#566A77] hover:text-[#1B2A41]'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isEn ? 'Clinical Pearls' : 'Klinik İnciler'}</span>
              </div>
            </button>
          </div>

          {/* Tab 1: Algorithm Steps */}
          {activeTab === 'algorithm' && (
            <div className="space-y-5">
              <TreatmentAlgorithmDiagramSvg compact />
              {activeGuideline.algorithmSteps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="border border-[#D5DEE7] bg-[#F7F8F6] p-5 sm:p-6 space-y-4 rounded-2xl"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#D5DEE7] pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-[#1B2A41] text-white font-semibold flex items-center justify-center text-xs font-mono rounded-lg">
                        {step.stepNumber}
                      </div>
                      <h3 className="text-base sm:text-lg font-serif font-semibold text-[#0F1C2E]">
                        {step.stepTitle}
                      </h3>
                    </div>
                    <span className="text-[11px] px-2.5 py-1 font-mono font-semibold bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] self-start sm:self-auto rounded-lg">
                      {step.evidenceGrade}
                    </span>
                  </div>

                  <div className="text-xs sm:text-[13px] text-[#3B4E5C]">
                    <span className="text-[#1B2A41] font-semibold">
                      {isEn ? 'Indication: ' : 'Endikasyon: '}
                    </span>
                    {step.indication}
                  </div>

                  <div className="p-3.5 bg-[#E9EEF3] border border-[#D5DEE7] text-xs sm:text-[13px] text-[#0F1C2E] leading-relaxed rounded-xl">
                    <strong className="text-[#1B2A41]">
                      {isEn ? 'Guideline Recommendation: ' : 'Rehber Önerisi: '}
                    </strong>
                    {step.recommendation}
                  </div>

                  {/* Options Cards */}
                  <div className="space-y-2.5">
                    <span className="text-[11px] font-semibold text-[#566A77] uppercase tracking-wider block font-mono">
                      {isEn ? 'Recommended Agents & Dosing Guide' : 'Önerilen Ajanlar ve Doz Şeması'}
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {step.options.map((opt, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 bg-white border border-[#D5DEE7] text-xs space-y-1.5 rounded-xl"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-serif font-semibold text-sm text-[#0F1C2E]">{opt.name}</h4>
                            <span className="text-[10px] px-2 py-0.5 bg-[#F7F8F6] text-[#3B4E5C] border border-[#D5DEE7] font-mono rounded">
                              {opt.classType}
                            </span>
                          </div>
                          <p className="text-xs text-[#0F1C2E] font-mono">
                            {opt.dosageGuide}
                          </p>
                          <p className="text-xs text-[#4E616E] leading-relaxed">
                            {opt.clinicalNote}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Duration and Decision Points */}
                  <div className="pt-3 border-t border-[#D5DEE7] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-1.5 text-[#4E616E]">
                      <Clock className="w-3.5 h-3.5 text-[#1B2A41]" />
                      <span>
                        {isEn ? 'Evaluation Duration Before Switch: ' : 'Değişim Öncesi Değerlendirme Süresi: '}
                        <strong className="text-[#1B2A41]">{step.durationBeforeSwitch}</strong>
                      </span>
                    </div>
                  </div>

                  {step.decisionPoints.length > 0 && (
                    <div className="bg-[#F7F8F6] p-3.5 border border-[#D5DEE7] text-xs space-y-1.5 rounded-xl">
                      <span className="font-semibold text-[#1B2A41] block font-mono text-[11px] uppercase">
                        {isEn ? 'Decision Points & Next Step' : 'Karar Noktaları & Sonraki Adım'}
                      </span>
                      {step.decisionPoints.map((dp, dpIdx) => (
                        <div key={dpIdx} className="flex items-start gap-2 text-[#3B4E5C]">
                          <ArrowRight className="w-3.5 h-3.5 text-[#1B2A41] shrink-0 mt-0.5" />
                          <span>{dp}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Diagnostic Workup & Principles */}
          {activeTab === 'workup' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif font-semibold text-lg text-[#0F1C2E] mb-3 flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-[#1B2A41]" />
                  <span>{isEn ? 'Baseline Routine Diagnostic Workup' : 'Başlangıçta İstenmesi Gereken Rutin Tetkikler'}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeGuideline.diagnosticWorkup.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] text-xs sm:text-[13px] text-[#0F1C2E] rounded-xl"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#D5DEE7] pt-5">
                <h3 className="font-serif font-semibold text-lg text-[#0F1C2E] mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#1B2A41]" />
                  <span>{isEn ? 'Core Clinical Treatment Principles' : 'Temel Klinik Tedavi İlkeleri'}</span>
                </h3>
                <div className="space-y-2.5">
                  {activeGuideline.corePrinciples.map((principle, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-white border border-[#D5DEE7] text-xs sm:text-sm text-[#3B4E5C] flex items-start gap-3 rounded-xl"
                    >
                      <span className="w-5 h-5 bg-[#E9EEF3] border border-[#D5DEE7] text-[#1B2A41] flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5 font-mono rounded">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{principle}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Resistance Management */}
          {activeTab === 'resistance' && (
            <div className="space-y-5">
              <div className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] space-y-2 rounded-xl">
                <div className="flex items-center gap-2 text-[#1B2A41] font-bold text-xs uppercase tracking-wider font-mono">
                  <ShieldAlert className="w-4 h-4" />
                  <span>{isEn ? 'Definition of Treatment Resistance' : 'Tedaviye Direnç Tanımı'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#0F1C2E] leading-relaxed">
                  {activeGuideline.treatmentResistance.definition}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold text-[#566A77] uppercase tracking-wider mb-3 font-mono">
                  {isEn ? 'Next Steps When Resistance Is Confirmed' : 'Direnç Saptandığında İzlenecek Adımlar'}
                </h3>
                <div className="space-y-2.5">
                  {activeGuideline.treatmentResistance.nextSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-white border border-[#D5DEE7] text-xs sm:text-sm text-[#0F1C2E] flex items-start gap-2.5 rounded-xl"
                    >
                      <ArrowRight className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Special Populations */}
          {activeTab === 'populations' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeGuideline.specialPopulations.map((pop, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] space-y-2 rounded-xl"
                  >
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-[#724e10]" />
                      <h3 className="text-sm font-serif font-semibold text-[#0F1C2E]">{pop.population}</h3>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#3B4E5C] leading-relaxed">
                      {pop.recommendation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 5: Clinical Pearls */}
          {activeTab === 'pearls' && (
            <div className="space-y-3">
              {activeGuideline.clinicalPearls.map((pearl, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] flex items-start gap-3 rounded-xl"
                >
                  <Sparkles className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#0F1C2E] leading-relaxed">
                    {pearl}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
