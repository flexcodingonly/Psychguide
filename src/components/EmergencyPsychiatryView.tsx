import React, { useState, useEffect } from 'react';
import { 
  AlertOctagon, 
  AlertTriangle,
  Syringe, 
  Activity, 
  FileCheck, 
  Zap, 
  Clock
} from 'lucide-react';
import { EMERGENCY_TOPICS_DATA } from '../data/emergencyData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  EMERGENCY_TOPICS_DATA_EN,
  EMERGENCY_CATEGORY_EN,
  EMERGENCY_URGENCY_EN
} from '../i18n/enProtocolsPart1';

const EN_EMERGENCY_CATEGORIES: Record<string, string> = {
  Hepsi: 'All',
  ...EMERGENCY_CATEGORY_EN
};

interface EmergencyPsychiatryViewProps {
  selectedTopicId?: string;
  onSelectTopic?: (id: string) => void;
}

export const EmergencyPsychiatryView: React.FC<EmergencyPsychiatryViewProps> = ({
  selectedTopicId: propSelectedTopicId,
  onSelectTopic
}) => {
  const { isEn } = useLanguage();
  const topics = isEn ? EMERGENCY_TOPICS_DATA_EN : EMERGENCY_TOPICS_DATA;
  const [internalTopicId, setInternalTopicId] = useState<string>(
    propSelectedTopicId || EMERGENCY_TOPICS_DATA[0].id
  );
  const [activeCategory, setActiveCategory] = useState<string>('Hepsi');

  const selectedTopicId =
    propSelectedTopicId && topics.some(t => t.id === propSelectedTopicId)
      ? propSelectedTopicId
      : internalTopicId;

  useEffect(() => {
    if (!propSelectedTopicId) return;
    const matched = topics.find(t => t.id === propSelectedTopicId);
    if (matched) {
      setInternalTopicId(matched.id);
      setActiveCategory((prev) =>
        prev === 'Hepsi' || prev === matched.category ? prev : 'Hepsi'
      );
    }
  }, [propSelectedTopicId, topics]);

  const handleSelectTopic = (id: string) => {
    setInternalTopicId(id);
    onSelectTopic?.(id);
  };

  const categories = ['Hepsi', 'Ajitasyon & Şiddet', 'Katatoni', 'Delirium', 'İntihar Krizi', 'Yoksunluk Sendromları', 'Toksisiteler & Sendromlar'];

  const filteredTopics = activeCategory === 'Hepsi'
    ? topics
    : topics.filter(t => t.category === activeCategory);

  const currentTopic = topics.find(t => t.id === selectedTopicId) || topics[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-5">
      {/* Category Filter */}
      <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl p-1.5 flex flex-wrap items-center gap-1.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setActiveCategory(cat);
              const firstInCat = cat === 'Hepsi'
                ? topics[0]
                : topics.find(t => t.category === cat);
              if (firstInCat) handleSelectTopic(firstInCat.id);
            }}
            className={`inline-flex items-center px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer select-none whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-transparent text-[#3B4E5C] hover:text-[#1B2A41] border-transparent hover:bg-white/75'
            }`}
          >
            {isEn ? (EN_EMERGENCY_CATEGORIES[cat] || cat) : cat}
          </button>
        ))}
      </div>

      {/* Two Column Layout: Left Selector, Right Detailed Protocol */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Topic List */}
        <div className="lg:col-span-4 space-y-2.5">
          {filteredTopics.map((topic) => {
            const isSelected = currentTopic.id === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleSelectTopic(topic.id)}
                className={`w-full text-left p-4 border transition-colors cursor-pointer rounded-xl ${
                  isSelected
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-white border-[#D5DEE7] text-[#0F1C2E] hover:bg-[#F7F8F6]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-mono font-semibold uppercase tracking-wider ${
                    isSelected ? 'text-white/80' : 'text-[#566A77]'
                  }`}>
                    {isEn ? (EN_EMERGENCY_CATEGORIES[topic.category] || topic.category) : topic.category}
                  </span>
                  <span className={`px-2 py-0.5 text-[10px] font-mono font-bold border rounded ${
                    isSelected 
                      ? 'bg-white/15 text-white border-white/25' 
                      : 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc8]'
                  }`}>
                    {isEn ? (EMERGENCY_URGENCY_EN[topic.urgencyLevel] || topic.urgencyLevel) : topic.urgencyLevel}
                  </span>
                </div>
                <span className={`block font-serif font-bold text-sm sm:text-base mt-1.5 ${
                  isSelected ? 'text-white' : 'text-[#1B2A41]'
                }`}>
                  {topic.title}
                </span>
                <p className={`text-xs mt-1 line-clamp-2 leading-relaxed ${
                  isSelected ? 'text-white/80' : 'text-[#3B4E5C]'
                }`}>
                  {topic.quickSummary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Side: Active Topic Deep-Dive Protocol */}
        <div className="lg:col-span-8 bg-white border border-[#D5DEE7] p-5 sm:p-6 space-y-6 rounded-2xl">
          {/* Header */}
          <div className="border-b border-[#D5DEE7] pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-[#566A77] uppercase tracking-wider">
                {isEn ? (EN_EMERGENCY_CATEGORIES[currentTopic.category] || currentTopic.category) : currentTopic.category}
              </span>
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#fdf3f2] border border-[#ebcbc8] text-[#8c2d29] rounded-md">
                {isEn ? 'Triage:' : 'Triyaj:'} {isEn ? (EMERGENCY_URGENCY_EN[currentTopic.urgencyLevel] || currentTopic.urgencyLevel) : currentTopic.urgencyLevel}
              </span>
            </div>
            {propSelectedTopicId ? (
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F1C2E] mt-1.5 font-serif">
                {currentTopic.title}
              </h1>
            ) : (
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F1C2E] mt-1.5 font-serif">
                {currentTopic.title}
              </h2>
            )}
            <p className="text-xs sm:text-sm text-[#0F1C2E] mt-3 leading-relaxed bg-[#E9EEF3] p-4 border border-[#D5DEE7] rounded-xl">
              {currentTopic.quickSummary}
            </p>
          </div>

          {/* 1. Kilit Güvenlik Kontrol Listesi */}
          <div className="space-y-2.5">
            {(() => {
              const SectionHeading = propSelectedTopicId ? 'h2' : 'h3';
              return (
                <SectionHeading className="text-xs font-mono uppercase font-semibold text-[#0F1C2E] flex items-center gap-2 tracking-wider">
                  <FileCheck className="w-4 h-4 text-[#1B2A41]" />
                  <span>{isEn ? 'First 5-Minute Safety & Triage Checklist' : 'İlk 5 Dakika Kilit Güvenlik & Triyaj Kontrol Listesi'}</span>
                </SectionHeading>
              );
            })()}
            <div className="grid grid-cols-1 gap-2">
              {currentTopic.coreChecklist.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] text-xs sm:text-sm text-[#0F1C2E] rounded-xl">
                  <span className="text-[#1B2A41] font-bold shrink-0">•</span>
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Tanı Kriterleri & Eşikler */}
          <div className="space-y-2.5">
            {(() => {
              const SectionHeading = propSelectedTopicId ? 'h2' : 'h3';
              return (
                <SectionHeading className="text-xs font-mono uppercase font-semibold text-[#0F1C2E] flex items-center gap-2 tracking-wider">
                  <Activity className="w-4 h-4 text-[#1B2A41]" />
                  <span>{isEn ? 'Diagnostic Thresholds & Scoring Criteria' : 'Tanısal Eşikler & Skorlama Kriterleri'}</span>
                </SectionHeading>
              );
            })()}
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#3B4E5C] bg-[#F7F8F6] p-4 border border-[#D5DEE7] list-disc list-inside rounded-xl">
              {currentTopic.diagnosticCriteria.map((crit, idx) => (
                <li key={idx} className="leading-relaxed">{crit}</li>
              ))}
            </ul>
          </div>

          {/* 3. Birinci Basamak Müdahale Adımları */}
          <div className="space-y-3">
            {(() => {
              const SectionHeading = propSelectedTopicId ? 'h2' : 'h3';
              return (
                <SectionHeading className="text-xs font-mono uppercase font-semibold text-[#0F1C2E] flex items-center gap-2 tracking-wider">
                  <Zap className="w-4 h-4 text-[#1B2A41]" />
                  <span>{isEn ? 'First-Line Clinical Management Steps' : 'Birinci Basamak Müdahale Adımları'}</span>
                </SectionHeading>
              );
            })()}
            <div className="space-y-2.5">
              {currentTopic.firstLineManagement.map((step, idx) => (
                <div key={idx} className="p-4 bg-white border border-[#D5DEE7] space-y-1.5 rounded-xl">
                  <div className="font-serif font-bold text-sm text-[#0F1C2E]">{step.step}</div>
                  <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">{step.action}</p>
                  {step.cautionNote && (
                    <div className="p-3 bg-[#fdf3f2] border border-[#ebcbc8] text-xs text-[#6b221e] mt-2 rounded-lg flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-[#8c2d29] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">
                        <strong className="font-semibold text-[#8c2d29]">{isEn ? 'Clinical Caution:' : 'Klinik Uyarı:'}</strong> {step.cautionNote}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 4. Farmakoterapi Dozlama Tablosu */}
          <div className="space-y-2.5">
            {(() => {
              const SectionHeading = propSelectedTopicId ? 'h2' : 'h3';
              return (
                <SectionHeading className="text-xs font-mono uppercase font-semibold text-[#0F1C2E] flex items-center gap-2 tracking-wider">
                  <Syringe className="w-4 h-4 text-[#1B2A41]" />
                  <span>{isEn ? 'Emergency Pharmacotherapy Dosing Table' : 'Acil Farmakoterapi İlaç Doz Tablosu'}</span>
                </SectionHeading>
              );
            })()}
            <div className="overflow-x-auto border border-[#D5DEE7]/85 rounded-xl">
              <table className="min-w-full text-xs text-left divide-y divide-[#E9EEF3]">
                <thead className="bg-[#E9EEF3] text-[#0F1C2E] font-mono text-[11px] uppercase tracking-[0.06em]">
                  <tr>
                    <th className="px-4 py-3">{isEn ? 'Drug' : 'İlaç'}</th>
                    <th className="px-4 py-3">{isEn ? 'Route' : 'Yol'}</th>
                    <th className="px-4 py-3">{isEn ? 'Dose' : 'Doz'}</th>
                    <th className="px-4 py-3">{isEn ? 'Frequency' : 'Sıklık'}</th>
                    <th className="px-4 py-3">{isEn ? 'Clinical Note & Practice Principle' : 'Klinik Not & Uygulama İlkesi'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9EEF3] text-[#3B4E5C] bg-white">
                  {currentTopic.pharmacotherapyDosing.map((d, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8F6] align-top">
                      <td className="px-4 py-3 font-bold text-[#1B2A41] whitespace-nowrap">{d.drug}</td>
                      <td className="px-4 py-3 font-mono whitespace-nowrap">{d.route}</td>
                      <td className="px-4 py-3 font-mono tabular-nums whitespace-nowrap">{d.dose}</td>
                      <td className="px-4 py-3 font-mono tabular-nums text-[#566A77] whitespace-nowrap">{d.frequency}</td>
                      <td className="px-4 py-3 text-[#3B4E5C] leading-relaxed">{d.pearl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 5. Kontrendikasyonlar, Tuzaklar & İzlem Parametreleri */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] space-y-2 rounded-xl">
              {(() => {
                const BoxHeading = propSelectedTopicId ? 'h3' : 'h4';
                return (
                  <BoxHeading className="text-[11px] font-mono font-semibold text-[#8c2d29] uppercase tracking-wider flex items-center gap-1.5">
                    <AlertOctagon className="w-3.5 h-3.5 text-[#8c2d29]" />
                    <span>{isEn ? 'Critical Traps & Contraindications' : 'Kritik Tuzaklar & Kontrendikasyonlar'}</span>
                  </BoxHeading>
                );
              })()}
              <ul className="space-y-1.5 text-xs text-[#6b221e] list-disc list-inside">
                {currentTopic.contraindicationsAndTraps.map((trap, idx) => (
                  <li key={idx} className="leading-relaxed">{trap}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] space-y-2 rounded-xl">
              {(() => {
                const BoxHeading = propSelectedTopicId ? 'h3' : 'h4';
                return (
                  <BoxHeading className="text-[11px] font-mono font-semibold text-[#0F1C2E] uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1B2A41]" />
                    <span>{isEn ? 'Monitoring & Vital Signs' : 'Takip & Vital Monitorizasyon'}</span>
                  </BoxHeading>
                );
              })()}
              <ul className="space-y-1.5 text-xs text-[#3B4E5C] list-disc list-inside">
                {currentTopic.monitoringParameters.map((mon, idx) => (
                  <li key={idx} className="leading-relaxed">{mon}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Section 18 Emergency Safety Disclaimer */}
          <div className="p-4 rounded-xl bg-[#fdf3f2] border border-[#ebcbc8] text-xs text-[#6b221e] leading-relaxed">
            {isEn ? (
              <>
                <strong className="font-semibold text-[#8c2d29]">Emergency Clinical Safety Notice:</strong> These emergency psychiatry and toxicology protocols are strictly for hospital/ED physician reference—never for home self-administration. In acute life threat, suicide crisis, or suspected poisoning, immediately contact <strong className="text-[#8c2d29]">988 / 911 (US), 112 (EU/Turkey, Poison Control 114 UZEM), or 999 (UK)</strong> or proceed to the nearest Emergency Department.
              </>
            ) : (
              <>
                <strong className="font-semibold text-[#8c2d29]">Acil Klinik Güvenlik Uyarısı:</strong> Bu bölümdeki acil psikiyatri ve toksikoloji protokolleri yalnızca hastane/acil servis koşullarında hekim değerlendirmesi içindir; evde uygulama amacı taşımaz. Hayati tehlike, intihar krizi veya zehirlenme şüphesinde Türkiye&apos;de derhal <strong className="text-[#8c2d29]">112 Acil Çağrı Merkezi</strong>&apos;ne (zehirlenmelerde sağlık personeli/acil başvurusu üzerinden <strong className="text-[#8c2d29]">114 UZEM</strong>) veya en yakın hastane acil servisine başvurulmalıdır.
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
