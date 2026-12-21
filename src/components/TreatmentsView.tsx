import React, { useState } from 'react';
import { 
  Pill, 
  GitBranch, 
  Sparkles, 
  Zap, 
  HeartHandshake, 
  AlertTriangle 
} from 'lucide-react';
import { MedicationsView } from './MedicationsView';
import { GuidelinesView } from './GuidelinesView';
import {
  PSYCHOTHERAPY_DATA,
  NEUROMODULATION_DATA,
  SIDE_EFFECT_MANAGEMENT_DATA
} from '../data/treatmentsData';
import {
  PSYCHOTHERAPY_DATA_EN,
  NEUROMODULATION_DATA_EN,
  SIDE_EFFECT_MANAGEMENT_DATA_EN
} from '../i18n/enProtocolsPart1';
import { useLanguage } from '../i18n/LanguageContext';
import type { NavSection, UserPortalMode } from '../types';

interface TreatmentsViewProps {
  selectedMedicationId?: string;
  selectedGuidelineId?: string;
  bookmarkedIds?: string[];
  onToggleBookmark?: (id: string, type: 'disorder' | 'medication' | 'guideline') => void;
  onOpenConstellation?: (nodeId?: string) => void;
  onNavigatePortal?: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
}

export const TreatmentsView: React.FC<TreatmentsViewProps> = ({
  selectedMedicationId,
  selectedGuidelineId,
  bookmarkedIds = [],
  onToggleBookmark = () => {},
  onOpenConstellation,
  onNavigatePortal
}) => {
  const { isEn } = useLanguage();
  const [activeTab, setActiveTab] = useState<'medications' | 'algorithms' | 'psychotherapy' | 'neuromodulation' | 'side_effects'>('medications');
  const psychotherapies = isEn ? PSYCHOTHERAPY_DATA_EN : PSYCHOTHERAPY_DATA;
  const neuromodulations = isEn ? NEUROMODULATION_DATA_EN : NEUROMODULATION_DATA;
  const sideEffects = isEn ? SIDE_EFFECT_MANAGEMENT_DATA_EN : SIDE_EFFECT_MANAGEMENT_DATA;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-5">
      {/* Sub-Navigation Tabs - Clean Editorial Strip */}
      <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl p-1.5 flex flex-wrap items-center gap-1.5">
        {[
          { id: 'medications', label: isEn ? 'Medication Monographs' : 'İlaç Monografları', icon: <Pill className="w-3.5 h-3.5" /> },
          { id: 'algorithms', label: isEn ? 'Guideline Algorithms' : 'Kılavuz Algoritmaları', icon: <GitBranch className="w-3.5 h-3.5" /> },
          { id: 'psychotherapy', label: isEn ? 'Psychotherapies' : 'Psikoterapiler', icon: <HeartHandshake className="w-3.5 h-3.5" /> },
          { id: 'neuromodulation', label: isEn ? 'Neuromodulation (ECT/TMS)' : 'Nöromodülasyon (EKT/TMS)', icon: <Zap className="w-3.5 h-3.5" /> },
          { id: 'side_effects', label: isEn ? 'Side-Effect Management' : 'Yan Etki Yönetimi', icon: <AlertTriangle className="w-3.5 h-3.5" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap select-none ${
              activeTab === tab.id
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-white/70 text-[#3B4E5C] hover:text-[#1B2A41] border-transparent hover:bg-white'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* 1. Medications Monographs */}
      {activeTab === 'medications' && (
        <div>
          <MedicationsView
            selectedMedicationId={selectedMedicationId}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={onToggleBookmark}
            onOpenConstellation={onOpenConstellation}
            onNavigatePortal={onNavigatePortal}
          />
        </div>
      )}

      {/* 2. Clinical Guideline Algorithms */}
      {activeTab === 'algorithms' && (
        <div>
          <GuidelinesView
            selectedGuidelineId={selectedGuidelineId}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={onToggleBookmark}
            onOpenConstellation={onOpenConstellation}
          />
        </div>
      )}

      {/* 3. Psychotherapy */}
      {activeTab === 'psychotherapy' && (
        <div className="space-y-6">
          <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl">
            <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
              {isEn
                ? 'Evidence-Based Psychotherapies & Clinical Practice Principles'
                : 'Kanıta Dayalı Psikoterapiler & Klinik Uygulama İlkeleri'}
            </h2>
            <p className="text-sm text-[#4E616E] mt-1 leading-relaxed">
              {isEn
                ? 'Core mechanisms and clinical case techniques across CBT, DBT, and ACT. Indication and session planning are individualized by a specialist clinician.'
                : 'Bilişsel Davranışçı Terapi (BDT), Diyalektik Davranış Terapisi (DBT) ve Kabul ve Kararlılık Terapisi (ACT) çekirdek mekanizmaları ve klinik vaka uygulama teknikleri. Endikasyon ve seans planlaması uzman klinisyen değerlendirmesine göre bireyselleştirilir.'}
            </p>
          </div>

          <div className="space-y-6">
            {psychotherapies.map((pt) => (
              <div key={pt.id} className="p-6 sm:p-7 bg-white border border-[#D5DEE7] space-y-5 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D5DEE7] pb-4 gap-3">
                  <div>
                    <span className="text-[11px] font-mono font-semibold text-[#566A77] uppercase tracking-wider">{pt.shortName}</span>
                    <h3 className="text-xl font-serif font-semibold text-[#0F1C2E]">{pt.name}</h3>
                  </div>
                  <span className="text-xs font-mono text-[#1B2A41] bg-[#E9EEF3] px-3 py-1.5 border border-[#D5DEE7] rounded-lg self-start sm:self-auto">
                    {pt.durationAndStructure}
                  </span>
                </div>

                <div>
                  <h4 className="text-[11px] font-mono text-[#566A77] uppercase font-semibold mb-2">
                    {isEn ? 'Primary Indications' : 'Temel Endikasyonlar'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {pt.primaryIndications.map((ind, i) => (
                      <span key={i} className="px-3 py-1 bg-[#F7F8F6] border border-[#D5DEE7] text-xs text-[#0F1C2E] rounded-lg">
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[11px] font-mono text-[#566A77] uppercase font-semibold mb-2.5">
                    {isEn ? 'Core Clinical Techniques' : 'Çekirdek Klinik Teknikler'}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {pt.coreTechniques.map((tech, i) => (
                      <div key={i} className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] space-y-2 rounded-xl">
                        <h5 className="font-serif font-semibold text-sm text-[#0F1C2E]">{tech.techniqueName}</h5>
                        <p className="text-xs text-[#3B4E5C] leading-relaxed">{tech.description}</p>
                        <div className="p-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[11px] text-[#4E616E] rounded-lg">
                          {tech.exampleInClinic}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-[#E9EEF3]/70 border border-[#D5DEE7] text-xs sm:text-[13px] text-[#3B4E5C] space-y-2 rounded-xl">
                  <span className="font-semibold text-[#1B2A41] block font-mono text-[11px] uppercase tracking-wider">
                    {isEn ? 'Clinical Practice & Supervision Notes' : 'Klinik Uygulama & Süpervizyon Notları'}
                  </span>
                  <ul className="space-y-1.5 list-disc pl-4">
                    {pt.clinicalPearls.map((pearl, i) => (
                      <li key={i} className="leading-relaxed">{pearl}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Neuromodulation */}
      {activeTab === 'neuromodulation' && (
        <div className="space-y-6">
          <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl">
            <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
              {isEn
                ? 'Interventional Psychiatry & Neuromodulation Protocols'
                : 'Girişimsel Psikiyatri & Nöromodülasyon Protokolleri'}
            </h2>
            <p className="text-sm text-[#4E616E] mt-1 leading-relaxed">
              {isEn
                ? 'ECT, repetitive TMS (rTMS), and ketamine/esketamine protocols for treatment-resistant depression, severe catatonia, and acute suicidal crisis. Verify local regulatory approvals and center protocols.'
                : "İlaca dirençli depresyon, ağır katatoni ve akut intihar krizlerinde EKT, tekrarlayan TMS (rTMS) ve ketamin/esketamin protokolleri. Türkiye'de ruhsat (TİTCK), geri ödeme ve uygulama merkezi protokolleri güncel olarak doğrulanmalıdır."}
            </p>
          </div>

          <div className="space-y-6">
            {neuromodulations.map((nm, idx) => (
              <div key={idx} className="p-6 sm:p-7 bg-white border border-[#D5DEE7] space-y-5 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D5DEE7] pb-4 gap-3">
                  <div>
                    <span className="text-[11px] font-mono font-semibold text-[#566A77] uppercase tracking-wider">{nm.modality}</span>
                    <h3 className="text-xl font-serif font-semibold text-[#0F1C2E]">{nm.name}</h3>
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#1B2A41] bg-[#E9EEF3] px-3 py-1.5 border border-[#D5DEE7] rounded-lg self-start sm:self-auto">
                    {isEn ? 'Efficacy:' : 'Etkinlik:'} {nm.efficacyRate}
                  </span>
                </div>

                <div>
                  <h4 className="text-[11px] font-mono text-[#566A77] uppercase font-semibold mb-2">
                    {isEn ? 'Priority Indications' : 'Öncelikli Endikasyonlar'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {nm.keyIndications.map((ind, i) => (
                      <span key={i} className="px-3 py-1 bg-[#F7F8F6] border border-[#D5DEE7] text-xs text-[#0F1C2E] rounded-lg">
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-[13px]">
                  <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] space-y-1.5 rounded-xl">
                    <h5 className="font-semibold text-[#0F1C2E] font-mono text-[11px] uppercase">
                      {isEn ? 'Mechanism of Action' : 'Etki Mekanizması'}
                    </h5>
                    <p className="text-[#3B4E5C] leading-relaxed">{nm.mechanismOfAction}</p>
                  </div>

                  <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] space-y-1.5 rounded-xl">
                    <h5 className="font-semibold text-[#0F1C2E] font-mono text-[11px] uppercase">
                      {isEn ? 'Protocol & Dosing' : 'Uygulama & Doz Protokolü'}
                    </h5>
                    <p className="text-[#3B4E5C] leading-relaxed">{nm.protocolAndDosing}</p>
                  </div>
                </div>

                <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] text-xs sm:text-[13px] space-y-1.5 rounded-xl">
                  <h5 className="font-semibold text-[#8c2d29] font-mono text-[11px] uppercase">
                    {isEn ? 'Adverse Effects & Contraindications' : 'Yan Etkiler ve Kontrendikasyonlar'}
                  </h5>
                  <p className="text-[#0F1C2E] leading-relaxed">{nm.adverseEffectsAndManagement}</p>
                  <p className="text-[#8c2d29] text-xs pt-1 leading-relaxed">
                    <strong>{isEn ? 'Contraindications:' : 'Kontrendikasyonlar:'}</strong> {nm.contraindications.join(' ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Side Effect Management */}
      {activeTab === 'side_effects' && (
        <div className="space-y-5">
          <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl">
            <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
              {isEn
                ? 'Management of High-Impact Psychopharmacologic Adverse Effects'
                : 'Psikofarmakolojide Kritik Yan Etkilerin Yönetimi'}
            </h2>
            <p className="text-sm text-[#4E616E] mt-1 leading-relaxed">
              {isEn
                ? 'Overview of extrapyramidal symptoms (akathisia, acute dystonia, tardive dyskinesia), hyperprolactinemia, and antipsychotic-associated weight gain. Prescribing changes require physician oversight and local regulatory verification.'
                : 'Ekstrapiramidal semptomlar (akatizi, akut distoni, tardif diskinezi), hiperprolaktinemi ve antipsikotik kaynaklı metabolik kilo alımına yönelik genel klinik yaklaşım özeti. Kesin doz ve ilaç değişimi hekim sorumluluğunda yapılır; yerel TİTCK ruhsat durumu kontrol edilmelidir.'}
            </p>
          </div>

          <div className="space-y-4">
            {sideEffects.map((se, idx) => (
              <div key={idx} className="p-6 bg-white border border-[#D5DEE7] space-y-4 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D5DEE7] pb-3 gap-2">
                  <h3 className="font-serif font-semibold text-lg text-[#0F1C2E]">{se.syndrome}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {se.culpritDrugs.map((drug, i) => (
                      <span key={i} className="text-[11px] font-mono px-2.5 py-0.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] rounded-md">
                        {drug}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-[13px]">
                  <div>
                    <span className="font-mono text-[11px] text-[#566A77] uppercase font-semibold block mb-1">
                      {isEn ? 'Clinical Picture & Differential' : 'Klinik Tablo & Ayırıcı Özellik'}
                    </span>
                    <p className="text-[#3B4E5C] leading-relaxed">{se.clinicalPresentation}</p>
                  </div>

                  <div>
                    <span className="font-mono text-[11px] text-[#1B2A41] uppercase font-semibold block mb-1">
                      {isEn ? 'First-Line Action' : 'İlk Basamak Eylem'}
                    </span>
                    <p className="text-[#0F1C2E] font-medium leading-relaxed">{se.firstLineAction}</p>
                  </div>
                </div>

                <div className="p-4 bg-[#E9EEF3]/70 border border-[#D5DEE7] text-xs sm:text-[13px] rounded-xl">
                  <span className="text-[#1B2A41] font-mono font-semibold block mb-1">
                    {isEn ? 'Pharmacologic Antidote & Specific Therapy' : 'Farmakolojik Antidot & Spesifik Tedavi'}
                  </span>
                  <p className="text-[#3B4E5C] leading-relaxed">{se.pharmacologicalAntidote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
