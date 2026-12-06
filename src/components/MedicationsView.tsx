import React, { useState, useMemo } from 'react';
import { 
  Pill, 
  Search, 
  Clock, 
  Activity, 
  FlaskConical, 
  ShieldAlert, 
  Sparkles, 
  Baby, 
  Bookmark, 
  BookmarkCheck,
  Copy,
  Check,
  AlertTriangle
} from 'lucide-react';
import { MEDICATIONS_DATA } from '../data/medicationsData';
import { Medication } from '../types';
import { copyToClipboard } from '../utils/clipboard';
import { GeometricDiamondCornerOrnament, MedicalDiamondCluster } from './MedicalThemeDecorations';
import { MedicationClinicalGlyph, DraftEditorialPlaceholder } from './ClinicalVisuals';

interface MedicationsViewProps {
  selectedMedicationId?: string;
  bookmarkedIds?: string[];
  onToggleBookmark?: (id: string, type: 'disorder' | 'medication' | 'guideline') => void;
}

export const MedicationsView: React.FC<MedicationsViewProps> = ({
  selectedMedicationId,
  bookmarkedIds = [],
  onToggleBookmark = (_id: string, _type?: string) => {}
}) => {
  const [activeMedId, setActiveMedId] = useState<string>(
    selectedMedicationId || MEDICATIONS_DATA[0]?.id || ''
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<string>('Tümü');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  React.useEffect(() => {
    if (selectedMedicationId) {
      setActiveMedId(selectedMedicationId);
    }
  }, [selectedMedicationId]);

  const drugClasses = useMemo(() => {
    const classes = Array.from(new Set(MEDICATIONS_DATA.map((m) => m.drugClass)));
    return ['Tümü', ...classes];
  }, []);

  const filteredMeds = useMemo(() => {
    return MEDICATIONS_DATA.filter((med) => {
      const matchesClass = selectedClass === 'Tümü' || med.drugClass === selectedClass;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        med.genericName.toLowerCase().includes(q) ||
        med.drugClass.toLowerCase().includes(q) ||
        med.brandNamesTR.some((b) => b.toLowerCase().includes(q)) ||
        med.indications.some((ind) => ind.toLowerCase().includes(q));
      return matchesClass && matchesSearch;
    });
  }, [searchQuery, selectedClass]);

  const activeMed = useMemo(() => {
    return (
      MEDICATIONS_DATA.find((m) => m.id === activeMedId) ||
      filteredMeds[0] ||
      MEDICATIONS_DATA[0]
    );
  }, [activeMedId, filteredMeds]);

  const isBookmarked = (bookmarkedIds || []).includes(activeMed.id);

  const handleCopyMed = async (med: Medication) => {
    if (med.isDraft) {
      const text =
        `PSİKİYATRİ İlaç Monografı: ${med.genericName} (${med.drugClass})\n` +
        `TR Ticari İsimler: ${med.brandNamesTR.join(', ')}\n` +
        `Durum: Henüz düzenleniyor\n` +
        `Kaynak: PSİKİYATRİ`;
      await copyToClipboard(text);
      setCopiedId(med.id);
      setTimeout(() => setCopiedId(null), 2000);
      return;
    }

    const text =
      `PSİKİYATRİ İlaç Monografı: ${med.genericName} (${med.drugClass})\n` +
      `TR Ticari İsimler (KÜB Teyitli Kullanılmalıdır): ${med.brandNamesTR.join(', ')}\n` +
      `Başlangıç Dozu: ${med.startingDose}\n` +
      `Hedef Terapötik Doz: ${med.targetDose}\n` +
      `Maksimum Doz: ${med.maxDose}\n` +
      `Yarılanma Ömrü: ${med.halfLife}\n` +
      `Laboratuvar / İzlem: ${med.monitoringLabs.join(' | ')}\n` +
      (med.regulatoryNotes ? `Ruhsat/KÜB Notu: ${med.regulatoryNotes}\n` : '') +
      (med.offLabelNotes && med.offLabelNotes.length > 0 ? `Endikasyon Dışı (Off-label) Notu: ${med.offLabelNotes.join(' ')}\n` : '') +
      `Kaynaklar: ${med.references && med.references.length > 0 ? med.references.join('; ') : 'PSİKİYATRİ Klinik Referans'}\n` +
      `Kısıtlılık & Uyarı: Dozlar genel referans aralığıdır; hasta bazında KÜB/KT doğrulaması ve hekim onayı gereklidir.`;

    await copyToClipboard(text);
    setCopiedId(med.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Filter and Search Bar */}
      <div className="bg-[#F7F8F6] p-4 rounded-2xl border border-[#D5DEE7] flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#566A77] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Jenerik veya ticari isim (örn: Lustral, Leponex)..."
            className="w-full pl-10 pr-3.5 py-2 text-xs sm:text-sm bg-white border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#566A77] rounded-lg focus:outline-none focus:border-[#1B2A41]"
          />
        </div>

        {/* Drug Class Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto scrollbar-none pb-1 md:pb-0">
          {drugClasses.map((cls) => (
            <button
              key={cls}
              onClick={() => setSelectedClass(cls)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                selectedClass === cls
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                  : 'bg-white text-[#3B4E5C] border-[#D5DEE7] hover:text-[#1B2A41] hover:bg-[#E9EEF3]'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>
      </div>

      {/* Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List */}
        <div className="lg:col-span-4 space-y-2 max-h-[750px] overflow-y-auto pr-1">
          {filteredMeds.length === 0 ? (
            <div className="p-6 text-center text-[#566A77] bg-white rounded-xl border border-[#D5DEE7] text-xs">
              Aramanızla eşleşen psikotrop ilaç bulunamadı.
            </div>
          ) : (
            filteredMeds.map((med) => {
              const isSelected = activeMed.id === med.id;
              const hasBookmark = bookmarkedIds.includes(med.id);
              return (
                <button
                  type="button"
                  key={med.id}
                  onClick={() => {
                    setActiveMedId(med.id);
                    if (window.innerWidth < 1024) {
                      window.scrollTo({ top: 420, behavior: 'smooth' });
                    }
                  }}
                  className={`w-full p-3.5 rounded-xl border transition-colors cursor-pointer text-left ${
                    isSelected
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-white border-[#D5DEE7] hover:border-[#AAB7C4] hover:bg-[#E9EEF3]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-semibold uppercase tracking-wider font-mono ${
                      isSelected ? 'text-[#C9D4E0]' : 'text-[#566A77]'
                    }`}>
                      {med.drugClass}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {hasBookmark && <BookmarkCheck className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-[#1B2A41]'}`} />}
                      <span className={`text-[10px] font-medium font-mono ${
                        isSelected ? 'text-[#DCE4ED]' : 'text-[#4E616E]'
                      }`}>
                        {med.isDraft ? 'Henüz düzenleniyor' : `Hedef: ${med.targetDose.split(' ')[0]} mg`}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <MedicationClinicalGlyph drugClass={med.drugClass} size="xs" inverted={isSelected} />
                    <h3 className={`font-serif font-semibold text-base ${
                      isSelected ? 'text-white' : 'text-[#1B2A41]'
                    }`}>
                      {med.genericName}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {med.brandNamesTR.slice(0, 3).map((brand, idx) => (
                      <span key={idx} className={`text-[10px] px-1.5 py-0.5 rounded border ${
                        isSelected
                          ? 'bg-white/10 text-white border-white/20'
                          : 'bg-[#F7F8F6] border-[#D5DEE7] text-[#3B4E5C]'
                      }`}>
                        {brand}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail Card */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#D5DEE7] overflow-hidden text-[#0F1C2E]">
          {/* Header */}
          <div className="p-6 sm:p-7 border-b border-[#D5DEE7] bg-[#E9EEF3]/50">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-[#D5DEE7] text-[#1B2A41] font-mono">
                  {activeMed.drugClass}
                </span>
                {activeMed.isDraft ? (
                  <span className="text-xs px-2.5 py-1 rounded-lg bg-white border border-[#D5DEE7] text-[#566A77] flex items-center gap-1.5 font-mono">
                    <Clock className="w-3.5 h-3.5 text-[#1B2A41]" />
                    Henüz düzenleniyor
                  </span>
                ) : (
                  <span className="text-xs px-2.5 py-1 rounded-lg bg-white border border-[#D5DEE7] text-[#3B4E5C] flex items-center gap-1.5 font-mono">
                    <Clock className="w-3.5 h-3.5 text-[#1B2A41]" />
                    Yarılanma Ömrü (t½): {activeMed.halfLife}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleBookmark(activeMed.id, 'medication')}
                  className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-white text-[#4E616E] border-[#D5DEE7] hover:text-[#1B2A41]'
                  }`}
                  title={isBookmarked ? 'Vizit Listesinden Çıkar' : 'Vizit Listesine Ekle'}
                >
                  <Bookmark className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyMed(activeMed)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white hover:bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] transition-colors cursor-pointer"
                >
                  {copiedId === activeMed.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1B2A41]" />
                      <span className="font-semibold">Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#566A77]" />
                      <span>İlaç Özetini Kopyala</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-white border border-[#D5DEE7] flex items-center justify-center shrink-0 mt-0.5">
                <MedicationClinicalGlyph drugClass={activeMed.drugClass} size="md" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0F1C2E] tracking-tight">
                {activeMed.genericName}
              </h2>
            </div>

            {/* Turkish Brand Names */}
            <div className="mt-3 flex items-center gap-2 flex-wrap">
              <span className="text-xs text-[#4E616E] font-medium">Türkiye Ticari İsimleri:</span>
              {activeMed.brandNamesTR.map((brand, idx) => (
                <span key={idx} className="text-xs font-semibold px-2 py-0.5 rounded bg-white border border-[#D5DEE7] text-[#1B2A41] font-mono">
                  {brand}
                </span>
              ))}
            </div>

            {/* Indications */}
            {!activeMed.isDraft && activeMed.indications.length > 0 && (
              <div className="mt-2.5 flex items-center gap-1.5 flex-wrap">
                <span className="text-xs text-[#4E616E] font-medium">Temel Endikasyonlar:</span>
                {activeMed.indications.map((ind, idx) => (
                  <span key={idx} className="text-[11px] px-2.5 py-0.5 rounded bg-[#F7F8F6] border border-[#D5DEE7] text-[#3B4E5C]">
                    {ind}
                  </span>
                ))}
              </div>
            )}
          </div>

          {activeMed.isDraft ? (
            <div className="p-6 sm:p-8">
              <DraftEditorialPlaceholder
                kind="medication"
                title={activeMed.genericName}
                subtitle={activeMed.drugClass}
              />
            </div>
          ) : (
            <>
          {/* Dosing Three-Column Card */}
          <div className="p-6 sm:p-7 border-b border-[#D5DEE7] bg-white">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#566A77] mb-3.5 flex items-center gap-1.5 font-mono">
              <Activity className="w-4 h-4 text-[#1B2A41]" />
              <span>Dozaj ve Titrasyon Kılavuzu</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <div className="p-4 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7]">
                <span className="text-[11px] font-semibold text-[#566A77] uppercase tracking-wider font-mono">Başlangıç Dozu</span>
                <p className="text-base font-bold text-[#1B2A41] mt-1 font-mono">{activeMed.startingDose}</p>
                <p className="text-[11px] text-[#566A77] mt-0.5">Tolerabiliteye göre ilk gün / hafta</p>
              </div>

              <div className="p-4 rounded-xl bg-[#E9EEF3] border border-[#D5DEE7]">
                <span className="text-[11px] font-bold text-[#1B2A41] uppercase tracking-wider font-mono">Hedef Terapötik Doz</span>
                <p className="text-base font-bold text-[#1B2A41] mt-1 font-mono">{activeMed.targetDose}</p>
                <p className="text-[11px] text-[#3B4E5C] mt-0.5">Klinik etkinliğin sağlandığı aralık</p>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7]">
                <span className="text-[11px] font-semibold text-[#566A77] uppercase tracking-wider font-mono">Maksimum Güvenli Doz</span>
                <p className="text-base font-bold text-[#1B2A41] mt-1 font-mono">{activeMed.maxDose}</p>
                <p className="text-[11px] text-[#566A77] mt-0.5">Toksisite ve yan etki sınırı</p>
              </div>
            </div>
          </div>

          {/* Details Body */}
          <div className="p-6 sm:p-7 space-y-6">
            {/* Receptor Profile Table */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F1C2E] mb-3 flex items-center gap-1.5 font-mono">
                <FlaskConical className="w-4 h-4 text-[#1B2A41]" />
                <span>Reseptör Bağlanma Profili &amp; Klinik Yansıması</span>
              </h3>
              <div className="overflow-x-auto border border-[#D5DEE7] rounded-xl">
                <table className="min-w-full text-xs sm:text-[13px] text-left">
                  <thead className="bg-[#E9EEF3] text-[#0F1C2E] font-semibold border-b border-[#D5DEE7] font-mono uppercase text-[11px] tracking-wider">
                    <tr>
                      <th className="px-4 py-3">Hedef Reseptör / Taşıyıcı</th>
                      <th className="px-4 py-3">Bağlanma Afinitesi</th>
                      <th className="px-4 py-3">Klinik Etki / Yan Etki Açıklaması</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D5DEE7] bg-white">
                    {activeMed.receptorProfile.map((rec, idx) => (
                      <tr key={idx} className="hover:bg-[#F7F8F6] transition-colors">
                        <td className="px-4 py-3 font-bold text-[#1B2A41] font-mono">{rec.target}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-semibold font-mono border ${
                            rec.affinity === 'Çok Yüksek' ? 'bg-[#1B2A41] text-white border-[#1B2A41]' :
                            rec.affinity === 'Yüksek' ? 'bg-[#E9EEF3] text-[#1B2A41] border-[#D5DEE7]' :
                            rec.affinity === 'Orta' ? 'bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7]' : 'bg-white text-[#566A77] border-[#D5DEE7]'
                          }`}>
                            {rec.affinity}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[#3B4E5C] leading-relaxed">{rec.clinicalEffect}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Black Box Warning if exists */}
            {activeMed.blackBoxWarnings && activeMed.blackBoxWarnings.length > 0 && (
              <div className="p-4 sm:p-5 rounded-xl bg-[#fdf3f2] border border-[#ebcbc8] text-xs sm:text-[13px] text-[#8c2d29]">
                <div className="flex items-center gap-2 font-bold mb-2 font-mono uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Önemli Güvenlilik Uyarısı (FDA / EMA)</span>
                </div>
                <ul className="space-y-1 list-disc list-inside">
                  {activeMed.blackBoxWarnings.map((warn, idx) => (
                    <li key={idx} className="leading-relaxed font-medium text-[#0F1C2E]">{warn}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Monitoring Labs & Side Effects 2-column */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Monitoring Labs */}
              <div className="p-4 sm:p-5 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F1C2E] mb-2.5 flex items-center gap-1.5 font-mono">
                  <Activity className="w-4 h-4 text-[#1B2A41]" />
                  <span>Laboratuvar &amp; Klinik İzlem</span>
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#3B4E5C]">
                  {activeMed.monitoringLabs.map((lab, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#1B2A41] font-bold">•</span>
                      <span>{lab}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Common Side Effects */}
              <div className="p-4 sm:p-5 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F1C2E] mb-2.5 flex items-center gap-1.5 font-mono">
                  <AlertTriangle className="w-4 h-4 text-[#724e10]" />
                  <span>Sık Görülen Yan Etkiler</span>
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeMed.commonSideEffects.map((eff, idx) => (
                    <span key={idx} className="text-xs px-2.5 py-1 rounded-lg bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E]">
                      {eff}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Pregnancy & CYP Metabolism */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-[#D5DEE7] bg-white flex items-start gap-2.5">
                <Baby className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-[13px]">
                  <span className="font-semibold text-[#1B2A41] block mb-0.5">Gebelik ve Emzirme</span>
                  <span className="text-[#3B4E5C] leading-relaxed">{activeMed.pregnancyLactation}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#D5DEE7] bg-white flex items-start gap-2.5">
                <FlaskConical className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-[13px]">
                  <span className="font-semibold text-[#1B2A41] block mb-1">Metabolizma Enzimleri</span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeMed.metabolismEnzymes.map((enz, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-[#E9EEF3] text-[#1B2A41] font-mono text-[11px] font-semibold border border-[#D5DEE7]">
                        {enz}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Clinical Pearls */}
            <div className="space-y-3">
              <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl">
                <h4 className="font-serif font-semibold text-base text-[#0F1C2E]">
                  Reçeteleme İncelikleri &amp; Klinik Güvenlik İpuçları
                </h4>
                <p className="text-xs text-[#4E616E] mt-0.5 leading-relaxed">
                  İlaç başlama, doz artırımı ve tedavi sonlandırma aşamalarında dikkat edilmesi gereken pratik hekim notları:
                </p>
              </div>
              <div className="space-y-2.5">
                {activeMed.clinicalPearls.map((pearl, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white border border-[#D5DEE7] text-xs sm:text-sm text-[#0F1C2E] flex items-start gap-3">
                    <span className="text-[11px] font-mono font-bold text-[#1B2A41] shrink-0 mt-0.5 w-6 h-6 flex items-center justify-center bg-[#E9EEF3] border border-[#D5DEE7] rounded">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{pearl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Regulatory, Formulations, Off-label & References */}
            {(activeMed.formulationsTR || activeMed.regulatoryNotes || (activeMed.offLabelNotes && activeMed.offLabelNotes.length > 0) || (activeMed.references && activeMed.references.length > 0)) && (
              <div className="space-y-3 pt-2 border-t border-[#D5DEE7]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeMed.formulationsTR && (
                    <div className="p-4 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] text-xs sm:text-[13px]">
                      <span className="font-semibold text-[#1B2A41] block mb-1">Türkiye Formülasyon &amp; KÜB Doğrulama Notu</span>
                      <span className="text-[#3B4E5C] leading-relaxed">{activeMed.formulationsTR}</span>
                    </div>
                  )}
                  {activeMed.regulatoryNotes && (
                    <div className="p-4 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] text-xs sm:text-[13px]">
                      <span className="font-semibold text-[#1B2A41] block mb-1">Ruhsat / Düzenleyici Kurum Farkları (TİTCK / EMA / FDA)</span>
                      <span className="text-[#3B4E5C] leading-relaxed">{activeMed.regulatoryNotes}</span>
                    </div>
                  )}
                </div>

                {activeMed.offLabelNotes && activeMed.offLabelNotes.length > 0 && (
                  <div className="p-4 rounded-xl border border-[#e2cf9e] bg-[#f6ecd6] text-xs sm:text-[13px] text-[#724e10]">
                    <span className="font-bold block mb-1 uppercase font-mono text-[11px] tracking-wider">Endikasyon Dışı (Off-Label) Kullanım Notu</span>
                    <ul className="list-disc list-inside space-y-1">
                      {activeMed.offLabelNotes.map((note, idx) => (
                        <li key={idx} className="leading-relaxed text-[#0F1C2E]">{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeMed.references && activeMed.references.length > 0 && (
                  <div className="p-4 rounded-xl border border-[#D5DEE7] bg-white text-xs">
                    <span className="font-bold text-[#1B2A41] uppercase font-mono text-[11px] tracking-wider block mb-1.5">Birincil Kaynaklar</span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeMed.references.map((ref, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded bg-[#F7F8F6] border border-[#D5DEE7] text-[#3B4E5C]">
                          {ref}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Section 18 Medication & Off-Label Safety Disclaimer */}
            <div className="p-4 rounded-xl bg-[#E9EEF3]/70 border border-[#D5DEE7] text-xs text-[#3B4E5C] leading-relaxed">
              <strong className="text-[#1B2A41] font-semibold">Klinik İlaç Güvenliği Uyarısı:</strong> Bu monografta yer alan dozlar genel referans aralığıdır; böbrek ve karaciğer fonksiyonları, yaş, gebelik-laktasyon ve eşzamanlı ilaç etkileşimlerine göre değişebilir. Reçeteleme öncesinde güncel TİTCK KÜB/KT metinleri ve hasta özelinde kontrendikasyonlar doğrulanmalıdır. Etiket dışı (off-label) başlıklar bilgilendirme amaçlıdır.
            </div>
          </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
