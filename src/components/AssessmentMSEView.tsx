import React, { useState } from 'react';
import { 
  FileText, 
  Brain, 
  ShieldAlert, 
  Stethoscope, 
  HelpCircle,
  ClipboardList
} from 'lucide-react';
import { 
  PSYCHIATRIC_INTERVIEW_GUIDELINES, 
  ORGANIC_WORKUP_DATA, 
  SUICIDE_RISK_MATRIX 
} from '../data/assessmentData';
import {
  PSYCHIATRIC_INTERVIEW_GUIDELINES_EN,
  ORGANIC_WORKUP_DATA_EN,
  SUICIDE_RISK_MATRIX_EN
} from '../i18n/enProtocolsPart1';
import { MSETool } from './MSETool';
import { useLanguage } from '../i18n/LanguageContext';

export const AssessmentMSEView: React.FC = () => {
  const { isEn } = useLanguage();
  const [activeTab, setActiveTab] = useState<'mse' | 'interview' | 'risk' | 'workup'>('mse');
  const interviewGuides = isEn ? PSYCHIATRIC_INTERVIEW_GUIDELINES_EN : PSYCHIATRIC_INTERVIEW_GUIDELINES;
  const workupPanels = isEn ? ORGANIC_WORKUP_DATA_EN : ORGANIC_WORKUP_DATA;
  const suicideMatrix = isEn ? SUICIDE_RISK_MATRIX_EN : SUICIDE_RISK_MATRIX;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-5">
      {/* Sub-Navigation Tabs */}
      <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl p-1.5 flex flex-wrap items-center gap-1.5">
        {[
          { id: 'mse', label: isEn ? 'MSE & Write-Up Atlas' : 'MSE & Epikriz Atlası', icon: <Brain className="w-3.5 h-3.5" /> },
          { id: 'interview', label: isEn ? 'Clinical Interview Protocol' : 'Klinik Görüşme Protokolü', icon: <FileText className="w-3.5 h-3.5" /> },
          { id: 'risk', label: isEn ? 'Risk Assessment (SAFE-T)' : 'Risk Değerlendirmesi (SAFE-T)', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
          { id: 'workup', label: isEn ? 'Organic Work-Up Panel' : 'Organik Work-Up Paneli', icon: <Stethoscope className="w-3.5 h-3.5" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as 'mse' | 'interview' | 'risk' | 'workup')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap select-none ${
              activeTab === tab.id
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-transparent text-[#3B4E5C] hover:text-[#1B2A41] border-transparent hover:bg-white/70'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab 1: MSE Master Tool */}
      {activeTab === 'mse' && (
        <div>
          <MSETool />
        </div>
      )}

      {/* Tab 2: Psychiatric Interview */}
      {activeTab === 'interview' && (
        <div className="space-y-4">
          <div className="p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl">
            <h4 className="font-serif text-lg font-bold text-[#0F1C2E]">
              {isEn ? 'Psychiatric Clinical Interview & History-Taking Guide' : 'Psikiyatrik Klinik Görüşme ve Anamnez Rehberi (Genel Klinik Çerçeve)'}
            </h4>
            <p className="text-xs sm:text-sm text-[#3B4E5C] mt-1 leading-relaxed">
              {isEn
                ? 'Structured educational inquiry steps covering therapeutic alliance, developmental/premorbid baseline, and family genetic risk.'
                : 'Terapötik ittifakın inşasından premorbid kişilik örüntüsüne ve genetik soygeçmiş risklerine kadar yapılandırılmış eğitim amaçlı klinik sorgulama basamakları.'}
            </p>
          </div>

          <div className="space-y-3.5">
            {interviewGuides.map((guide, idx) => (
              <div key={idx} className="p-5 sm:p-6 bg-white border border-[#D5DEE7] space-y-4 rounded-2xl">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5DEE7] pb-3">
                  <span className="text-[11px] font-mono font-semibold text-[#566A77] uppercase tracking-wider">{guide.phase}</span>
                  <span className="text-sm sm:text-base font-serif font-bold text-[#0F1C2E]">{guide.title}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                  <div>
                    <h5 className="text-[11px] font-mono text-[#566A77] uppercase font-semibold mb-2 flex items-center gap-1.5">
                      <ClipboardList className="w-3.5 h-3.5 text-[#1B2A41]" />
                      <span>{isEn ? 'Interview Goals' : 'Görüşme Hedefleri'}</span>
                    </h5>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#3B4E5C] list-disc list-inside">
                      {guide.goals.map((g, i) => (
                        <li key={i} className="leading-relaxed">{g}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-[11px] font-mono text-[#566A77] uppercase font-semibold mb-2 flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-[#1B2A41]" />
                      <span>{isEn ? 'Key Prompts & Questions' : 'Kilit Sorular & İpuçları'}</span>
                    </h5>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#3B4E5C] italic">
                      {guide.keyQuestions.map((q, i) => (
                        <li key={i} className="leading-relaxed">"{q}"</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] text-xs text-[#0F1C2E] space-y-1 rounded-xl">
                  <span className="text-[11px] font-mono font-semibold text-[#1B2A41] uppercase tracking-wider block">
                    {isEn ? 'Clinical Interview Pearls & Diagnostic Traps:' : 'Klinik Görüşme İncelikleri ve Tanısal Tuzaklar:'}
                  </span>
                  <div className="space-y-1 pt-0.5">
                    {guide.clinicalPearls.map((p, i) => (
                      <p key={i} className="text-[#3B4E5C] leading-relaxed">• {p}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Risk Assessment (SAFE-T & Suicide Risk Matrix) */}
      {activeTab === 'risk' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc8] rounded-2xl">
            <h4 className="font-serif text-lg font-bold text-[#8c2d29]">
              {isEn ? 'Suicide & Violence Risk Assessment (SAFE-T Triage Matrix)' : 'İntihar ve Şiddet Risk Değerlendirmesi (SAFE-T Triyaj Matrisi)'}
            </h4>
            <p className="text-xs sm:text-sm text-[#6b221e] mt-1 leading-relaxed">
              {isEn
                ? 'International clinical framework for evaluating suicidal ideation, planning, and intent; final triage and legal decisions rely on direct physician assessment.'
                : 'İntihar düşüncesi, planı ve eylem niyeti olan hastaların değerlendirilmesinde uluslararası ve ulusal klinik yaklaşım çerçevesi; kesin triyaj ve hukuki kararlar hekim muayenesine dayanır.'}
            </p>
          </div>

          {/* Risk Levels Summary Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {suicideMatrix.map((lvl, idx) => (
              <div key={idx} className="p-5 bg-white border border-[#D5DEE7] space-y-4 flex flex-col justify-between rounded-2xl">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-[#D5DEE7] pb-2.5">
                    <span className="font-serif font-bold text-base text-[#0F1C2E]">{lvl.riskLevel}</span>
                    <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold border rounded-md bg-[#E9EEF3] text-[#1B2A41] border-[#D5DEE7]">
                      {lvl.disposition}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#566A77] uppercase block mb-1.5">
                      {isEn ? 'Clinical Features & Risk Markers:' : 'Klinik Özellikler & Risk Belirteçleri:'}
                    </span>
                    <ul className="space-y-1.5">
                      {lvl.clinicalFeatures.map((feat, i) => (
                        <li key={i} className="text-xs text-[#3B4E5C] flex items-start gap-1.5 leading-relaxed">
                          <span className="text-[#1B2A41] font-bold">•</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] text-xs space-y-1 rounded-xl">
                  <strong className="text-[#1B2A41] font-mono text-[10px] uppercase block">
                    {isEn ? 'Clinical Action & Disposition:' : 'Klinik Eylem & Dispozisyon:'}
                  </strong>
                  <p className="text-[#0F1C2E] leading-relaxed">{lvl.recommendedAction}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stanley-Brown Safety Plan Guide */}
          <div className="p-5 sm:p-6 bg-[#F7F8F6] border border-[#D5DEE7] space-y-4 rounded-2xl">
            <h4 className="font-serif text-base font-bold text-[#0F1C2E] flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#1B2A41]" />
              <span>
                {isEn
                  ? 'Stanley-Brown Suicide Safety Planning Intervention (6 Steps)'
                  : 'Stanley-Brown İntihar Güvenlik Planı (Safety Planning Intervention) 6 Adım'}
              </span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white border border-[#D5DEE7] rounded-xl">
                <span className="text-[#1B2A41] font-mono font-bold block mb-1">
                  {isEn ? '1. Early Warning Signs' : '1. Erken Uyarı İşaretleri'}
                </span>
                <p className="text-[#3B4E5C] leading-relaxed">
                  {isEn ? 'Thoughts, images, moods, and behaviors signaling an approaching crisis.' : 'Krizin yaklaştığını gösteren düşünceler, görüntüler, ruh hali ve davranışlar.'}
                </p>
              </div>
              <div className="p-3.5 bg-white border border-[#D5DEE7] rounded-xl">
                <span className="text-[#1B2A41] font-mono font-bold block mb-1">
                  {isEn ? '2. Internal Coping Strategies' : '2. İçsel Başa Çıkma'}
                </span>
                <p className="text-[#3B4E5C] leading-relaxed">
                  {isEn ? 'Solo grounding activities (walking, music, paced breathing).' : 'Kimseyle konuşmadan dikkati dağıtacak aktiviteler (yürüyüş, müzik, derin nefes).'}
                </p>
              </div>
              <div className="p-3.5 bg-white border border-[#D5DEE7] rounded-xl">
                <span className="text-[#1B2A41] font-mono font-bold block mb-1">
                  {isEn ? '3. Social Distractions' : '3. Sosyal Dikkat Dağıtıcılar'}
                </span>
                <p className="text-[#3B4E5C] leading-relaxed">
                  {isEn ? 'Safe public settings and trusted contacts for healthy distraction.' : 'Dikkati dağıtabilecek sosyal mekanlar veya güvenli arkadaşlar.'}
                </p>
              </div>
              <div className="p-3.5 bg-white border border-[#D5DEE7] rounded-xl">
                <span className="text-[#1B2A41] font-mono font-bold block mb-1">
                  {isEn ? '4. Trusted Family & Friends' : '4. Yardım İstenecek Yakınlar'}
                </span>
                <p className="text-[#3B4E5C] leading-relaxed">
                  {isEn ? 'Close loved ones who can be asked directly for support during a crisis.' : 'Kriz anında durumun dürüstçe paylaşılabileceği aile fertleri ve dostlar.'}
                </p>
              </div>
              <div className="p-3.5 bg-white border border-[#D5DEE7] rounded-xl">
                <span className="text-[#1B2A41] font-mono font-bold block mb-1">
                  {isEn ? '5. Professional & Crisis Support' : '5. Profesyonel ve Acil Destek'}
                </span>
                <p className="text-[#3B4E5C] leading-relaxed">
                  {isEn ? 'Clinician contacts plus 988 (US), 112 (EU/TR), 999 (UK), or local emergency services.' : 'Terapist, hekim, 112 Acil ve kriz hattı telefon numaraları.'}
                </p>
              </div>
              <div className="p-3.5 bg-white border border-[#D5DEE7] rounded-xl">
                <span className="text-[#1B2A41] font-mono font-bold block mb-1">
                  {isEn ? '6. Making the Environment Safe' : '6. Çevrenin Güvenli Hale Getirilmesi'}
                </span>
                <p className="text-[#3B4E5C] leading-relaxed">
                  {isEn ? 'Securing or removing lethal means (medications, firearms, sharp objects).' : 'Evdeki zararlı araçların (ilaç kutuları, silah, kesiciler) kilit altına alınması.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Organic Work-Up */}
      {activeTab === 'workup' && (
        <div className="space-y-4">
          <div className="p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl">
            <h4 className="font-serif text-lg font-bold text-[#0F1C2E]">
              {isEn ? 'Organic & Medical Work-Up in Psychiatry' : 'Psikiyatride Organik ve Tıbbi Work-Up (Etiyoloji Araştırma Panelleri)'}
            </h4>
            <p className="text-xs sm:text-sm text-[#3B4E5C] mt-1 leading-relaxed">
              {isEn
                ? 'Excluding underlying medical/neurological causes is foundational. Atypical age of onset, visual hallucinations, fluctuating cognition, or treatment resistance warrant physician-directed testing.'
                : 'Psikiyatrik değerlendirmede organik/medikal nedenlerin dışlanması esastır. Atipik yaşta başlangıç, görsel halüsinasyonlar, kognitif dalgalanma veya tedaviye direnç durumunda ileri tetkikler hekim kararıyla planlanır.'}
            </p>
          </div>

          <div className="space-y-4">
            {workupPanels.map((panel, idx) => (
              <div key={idx} className="p-5 sm:p-6 bg-white border border-[#D5DEE7] space-y-4 rounded-2xl">
                <div className="border-b border-[#D5DEE7] pb-3">
                  <span className="text-[11px] font-mono font-bold text-[#566A77] uppercase tracking-wider">
                    {isEn ? 'Clinical Indication & Scenario' : 'Klinik Endikasyon & Senaryo'}
                  </span>
                  <h4 className="font-serif text-lg font-bold text-[#0F1C2E] mt-0.5">{panel.panelName}</h4>
                  <p className="text-xs sm:text-sm text-[#3B4E5C] mt-1">{panel.indication}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Mandatory Tests */}
                  <div className="space-y-2">
                    <h5 className="text-[11px] font-mono text-[#0F1C2E] uppercase font-bold tracking-wider">
                      {isEn ? 'Mandatory Baseline Tests' : 'Zorunlu Temel Tetkikler (Mandatory)'}
                    </h5>
                    <div className="space-y-2">
                      {panel.mandatoryTests.map((t, i) => (
                        <div key={i} className="p-3 bg-[#E9EEF3] border border-[#D5DEE7] text-xs rounded-xl">
                          <span className="font-bold text-[#1B2A41] block">{t.test}</span>
                          <span className="text-[11px] text-[#3B4E5C] mt-0.5 block leading-relaxed">{t.rationale}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Extended Tests */}
                  <div className="space-y-2">
                    <h5 className="text-[11px] font-mono text-[#566A77] uppercase font-bold tracking-wider">
                      {isEn ? 'Extended / Specialized Tests' : 'Genişletilmiş / İleri Tetkikler (Extended)'}
                    </h5>
                    <div className="space-y-2">
                      {panel.extendedTests.map((t, i) => (
                        <div key={i} className="p-3 bg-[#F7F8F6] border border-[#D5DEE7] text-xs rounded-xl">
                          <span className="font-bold text-[#0F1C2E] block">{t.test}</span>
                          <span className="text-[11px] text-[#3B4E5C] mt-0.5 block leading-relaxed">{t.rationale}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Neuroimaging & EEG */}
                {panel.neuroimagingAndEeg.length > 0 && (
                  <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] text-xs text-[#0F1C2E] space-y-1.5 rounded-xl">
                    <span className="font-bold font-mono text-[11px] uppercase tracking-wider block text-[#1B2A41]">
                      {isEn ? 'Neuroimaging & EEG Indication Criteria' : 'Nörogörüntüleme & EEG Endikasyon Kriterleri'}
                    </span>
                    {panel.neuroimagingAndEeg.map((n, i) => (
                      <p key={i} className="text-[#3B4E5C] leading-relaxed">
                        <strong className="text-[#1B2A41]">{n.modality}:</strong> {n.indicationRule}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
