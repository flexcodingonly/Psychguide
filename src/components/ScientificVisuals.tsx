import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface VisualCardShellProps {
  kicker: string;
  title: string;
  disclaimer: string;
  compact?: boolean;
  children: React.ReactNode;
}

const VisualCardShell: React.FC<VisualCardShellProps> = ({
  kicker,
  title,
  disclaimer,
  compact = false,
  children
}) => (
  <figure
    className={`bg-white border border-[#D5DEE7] rounded-2xl ${
      compact ? 'p-4 sm:p-5 space-y-3' : 'p-5 sm:p-6 space-y-3.5'
    }`}
  >
    <div className="space-y-1">
      <div className="text-[10.5px] font-mono uppercase tracking-[0.09em] text-[#566A77]">
        {kicker}
      </div>
      <h3 className="font-serif font-semibold text-base sm:text-lg text-[#0F1C2E] leading-snug">
        {title}
      </h3>
    </div>

    <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl p-3 sm:p-4 overflow-x-auto">
      {children}
    </div>

    <figcaption className="text-[11px] text-[#566A77] leading-relaxed">
      {disclaimer}
    </figcaption>
  </figure>
);

/**
 * 1. Neuroanatomy & Neural Circuits: Conceptual Cortico-Striato-Thalamo-Cortical & Limbic Loop
 */
export const NeuralCircuitDiagramSvg: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { isEn } = useLanguage();
  return (
    <VisualCardShell
      compact={compact}
      kicker={isEn ? 'CONCEPTUAL NEUROANATOMY SCHEMATIC' : 'KAVRAMSAL NÖROANATOMİ ŞEMASI'}
      title={
        isEn
          ? 'Prefrontal–Striato–Thalamo–Cortical & Limbic Regulation Loops'
          : 'Prefrontal–Striato–Talamo–Kortikal ve Limbik Düzenleme Döngüleri'
      }
      disclaimer={
        isEn
          ? 'Conceptual educational schematic illustrating top-down executive modulation and affective salience signaling; does not represent lesion localization for individual patients.'
          : 'Üstten alta yürütücü modülasyon ve duygusal belirginlik sinyalizasyonunu gösteren kavramsal eğitim şemasıdır; bireysel lezyon lokalizasyonunun yerini almaz.'
      }
    >
      <svg
        viewBox="0 0 680 210"
        className="w-full min-w-[480px] h-auto text-[#1B2A41]"
        role="img"
        aria-label={
          isEn
            ? 'Conceptual neural circuit loop connecting Prefrontal Cortex, Striatum, Thalamus, and Amygdala-Hippocampal Complex'
            : 'Prefrontal Korteks, Striatum, Talamus ve Amigdala-Hipokampus Kompleksini bağlayan kavramsal nöral devre döngüsü'
        }
      >
        <defs>
          <marker id="sci-arrow-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="currentColor" />
          </marker>
        </defs>

        {/* Outer loop frame */}
        <rect x="20" y="18" width="170" height="58" rx="10" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <text x="105" y="42" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700" fontFamily="serif">
          {isEn ? 'Prefrontal Cortex' : 'Prefrontal Korteks'}
        </text>
        <text x="105" y="60" textAnchor="middle" fill="currentColor" opacity="0.72" fontSize="10" fontFamily="monospace">
          {isEn ? 'dlPFC / vmPFC · Control' : 'dlPFC / vmPFC · Kontrol'}
        </text>

        <rect x="255" y="18" width="170" height="58" rx="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="340" y="42" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700" fontFamily="serif">
          {isEn ? 'Dorsal / Ventral Striatum' : 'Dorsal / Ventral Striatum'}
        </text>
        <text x="340" y="60" textAnchor="middle" fill="currentColor" opacity="0.72" fontSize="10" fontFamily="monospace">
          {isEn ? 'Action & Reward Gating' : 'Eylem & Ödül Kapılama'}
        </text>

        <rect x="490" y="18" width="170" height="58" rx="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="575" y="42" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700" fontFamily="serif">
          {isEn ? 'Thalamus (MD / VA)' : 'Talamus (MD / VA)'}
        </text>
        <text x="575" y="60" textAnchor="middle" fill="currentColor" opacity="0.72" fontSize="10" fontFamily="monospace">
          {isEn ? 'Sensory-Cortical Relay' : 'Duyusal-Kortikal Aktarım'}
        </text>

        {/* Amygdala / Hippocampus node */}
        <rect x="215" y="132" width="250" height="58" rx="10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="340" y="156" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700" fontFamily="serif">
          {isEn ? 'Amygdala · Insula · Hippocampus' : 'Amigdala · İnsula · Hipokampus'}
        </text>
        <text x="340" y="174" textAnchor="middle" fill="currentColor" opacity="0.72" fontSize="10" fontFamily="monospace">
          {isEn ? 'Salience · Threat · Contextual Memory' : 'Belirginlik · Tehdit · Bağlamsal Bellek'}
        </text>

        {/* Connections */}
        <line x1="190" y1="47" x2="250" y2="47" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#sci-arrow-navy)" />
        <line x1="425" y1="47" x2="485" y2="47" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#sci-arrow-navy)" />
        {/* Thalamocortical return arc */}
        <path d="M 575 76 L 575 104 L 105 104 L 105 81" fill="none" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#sci-arrow-navy)" />
        <text x="340" y="99" textAnchor="middle" fill="currentColor" opacity="0.78" fontSize="9.5" fontFamily="monospace">
          {isEn ? 'Thalamocortical Feedback Loop' : 'Talamokortikal Geri Bildirim Döngüsü'}
        </text>

        {/* Prefrontal <-> Limbic modulation */}
        <path d="M 88 76 L 88 161 L 210 161" fill="none" stroke="currentColor" strokeWidth="1.35" strokeDasharray="3 2" markerEnd="url(#sci-arrow-navy)" />
        <text x="148" y="153" textAnchor="middle" fill="currentColor" opacity="0.75" fontSize="9.5" fontFamily="monospace">
          {isEn ? 'Inhibition' : 'İnhibisyon'}
        </text>
        <path d="M 465 161 L 605 161 L 605 78" fill="none" stroke="currentColor" strokeWidth="1.35" markerEnd="url(#sci-arrow-navy)" />
        <text x="536" y="153" textAnchor="middle" fill="currentColor" opacity="0.75" fontSize="9.5" fontFamily="monospace">
          {isEn ? 'Salience Input' : 'Belirginlik Girdisi'}
        </text>
      </svg>
    </VisualCardShell>
  );
};

/**
 * 2. Neurotransmitter Pathways: Conceptual Projection Architecture
 */
export const NeurotransmitterPathwaySvg: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { isEn } = useLanguage();
  const rows = [
    {
      system: isEn ? 'Dopamine (DA) · VTA & SNc' : 'Dopamin (DA) · VTA ve SNc',
      targets: isEn
        ? 'Mesolimbic (Reward) · Mesocortical (Cognition) · Nigrostriatal (Motor) · Tuberoinfundibular (Prolactin)'
        : 'Mezolimbik (Ödül) · Mezokortikal (Biliş) · Nigrostriatal (Motor) · Tuberoinfundibular (Prolaktin)',
      note: isEn ? '4 distinct anatomical projections' : '4 ayrı anatomik projeksiyon'
    },
    {
      system: isEn ? 'Serotonin (5-HT) · Raphe Nuclei' : 'Serotonin (5-HT) · Rafe Çekirdekleri',
      targets: isEn
        ? 'Prefrontal Cortex · Limbic System · Basal Ganglia · Brainstem / Autonomic Targets'
        : 'Prefrontal Korteks · Limbik Sistem · Bazal Gangliyonlar · Beyin Sapı / Otonom Hedefler',
      note: isEn ? '14+ receptor subtypes (5-HT1A–5-HT7)' : '14+ reseptör alt tipi (5-HT1A–5-HT7)'
    },
    {
      system: isEn ? 'Norepinephrine (NE) · Locus Coeruleus' : 'Noradrenalin (NE) · Lokus Seruleus',
      targets: isEn
        ? 'Dorsolateral PFC · Amygdala · Thalamus · Arousal & Vigilance Networks'
        : 'Dorsolateral PFK · Amigdala · Talamus · Uyanıklık ve Dikkat Ağları',
      note: isEn ? 'Signal-to-noise & arousal gain' : 'Sinyal-gürültü ve uyanıklık ayarı'
    },
    {
      system: isEn ? 'Glutamate / GABA · Cortical Microcircuits' : 'Glutamat / GABA · Kortikal Mikrodevreler',
      targets: isEn
        ? 'Excitatory Pyramidal Output (NMDA/AMPA) <-> Fast-Spiking Interneuron Inhibition (GABA-A)'
        : 'Eksitatör Piramidal Çıktı (NMDA/AMPA) <-> Hızlı İnhibitör İnternöron (GABA-A)',
      note: isEn ? 'E/I balance across all brain regions' : 'Tüm beyin ağlarında E/I dengesi'
    }
  ];

  return (
    <VisualCardShell
      compact={compact}
      kicker={isEn ? 'NEUROTRANSMITTER PROJECTION ARCHITECTURE' : 'NÖROTRANSMİTTER PROJEKSİYON MİMARİSİ'}
      title={
        isEn
          ? 'Major Ascending Pathways & Cortical Excitation–Inhibition Balance'
          : 'Ana Çıkan Yollar ve Kortikal Eksitasyon–İnhibisyon Dengesi'
      }
      disclaimer={
        isEn
          ? 'Psychiatric presentations involve circuit-level network dysregulation rather than isolated single-molecule deficiency.'
          : 'Psikiyatrik tablolar tek bir molekülün basit eksikliğinden ziyade devre düzeyindeki ağ düzensizliklerini içerir.'
      }
    >
      <svg
        viewBox="0 0 680 220"
        className="w-full min-w-[480px] h-auto text-[#1B2A41]"
        role="img"
        aria-label={
          isEn
            ? 'Conceptual ascending monoamine and cortical glutamate-GABA pathway schematic'
            : 'Kavramsal çıkan monoamin ve kortikal glutamat-GABA yolak şeması'
        }
      >
        {rows.map((row, idx) => {
          const y = 14 + idx * 50;
          return (
            <g key={row.system}>
              <rect x="10" y={y} width="220" height="40" rx="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <text x="22" y={y + 18} fill="currentColor" fontSize="11.5" fontWeight="700" fontFamily="serif">
                {row.system}
              </text>
              <text x="22" y={y + 32} fill="currentColor" opacity="0.7" fontSize="9.5" fontFamily="monospace">
                {row.note}
              </text>

              <line x1="230" y1={y + 20} x2="262" y2={y + 20} stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
              <circle cx="266" cy={y + 20} r="3" fill="currentColor" />

              <rect x="276" y={y} width="394" height="40" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
              <text x="288" y={y + 24} fill="currentColor" fontSize="10.5" fontFamily="sans-serif">
                {row.targets}
              </text>
            </g>
          );
        })}
      </svg>
    </VisualCardShell>
  );
};

/**
 * 3. Receptor Mechanisms: Conceptual Pharmacodynamic Modes (MedicationsView)
 */
export const ReceptorMechanismSvg: React.FC<{ compact?: boolean }> = ({ compact = true }) => {
  const { isEn } = useLanguage();
  const modes = [
    {
      title: isEn ? 'Transporter Blockade' : 'Taşıyıcı Blokajı',
      sub: 'SERT / NET / DAT',
      desc: isEn ? '↑ Synaptic dwell time' : '↑ Sinaptik aralık süresi'
    },
    {
      title: isEn ? 'Antagonism' : 'Antagonizma',
      sub: isEn ? '0% intrinsic efficacy' : '%0 içsel aktivite',
      desc: isEn ? 'Blocks endogenous ligand' : 'Endojen ligandı bloke eder'
    },
    {
      title: isEn ? 'Partial Agonism' : 'Parsiyel Agonizm',
      sub: isEn ? 'Submaximal stabilization' : 'Submaksimal stabilizasyon',
      desc: isEn ? 'D2/5-HT1A tone buffer' : 'D2/5-HT1A tonus tamponu'
    },
    {
      title: isEn ? 'Allosteric Modulation' : 'Allosterik Modülasyon',
      sub: isEn ? 'Secondary binding site' : 'İkincil bağlanma bölgesi',
      desc: isEn ? 'e.g. GABA-A Cl⁻ pore gain' : 'Örn. GABA-A Cl⁻ akım artışı'
    }
  ];

  return (
    <VisualCardShell
      compact={compact}
      kicker={isEn ? 'PHARMACODYNAMIC MECHANISM SPECTRUM' : 'FARMAKODİNAMİK MEKANİZMA SPEKTRUMU'}
      title={
        isEn
          ? 'Conceptual Modes of Synaptic & Receptor Modulation'
          : 'Sinaptik ve Reseptör Modülasyonunun Kavramsal Modları'
      }
      disclaimer={
        isEn
          ? 'Conceptual mechanism schematic; verify drug-specific Ki affinity, active metabolites, and SmPC contraindications in the monograph table below.'
          : 'Kavramsal mekanizma şemasıdır; ilaca özgü afinite değerleri, aktif metabolitler ve KÜB kontrendikasyonları aşağıdaki monograf tablosundan doğrulanmalıdır.'
      }
    >
      <svg
        viewBox="0 0 680 126"
        className="w-full min-w-[460px] h-auto text-[#1B2A41]"
        role="img"
        aria-label={
          isEn
            ? 'Conceptual pharmacodynamic receptor and transporter binding modes'
            : 'Kavramsal farmakodinamik reseptör ve taşıyıcı bağlanma modları'
        }
      >
        {modes.map((m, idx) => {
          const x = 10 + idx * 168;
          return (
            <g key={m.title}>
              <rect x={x} y="10" width="156" height="106" rx="10" fill="none" stroke="currentColor" strokeWidth="1.4" />
              {/* Minimal receptor geometric icon per mode */}
              {idx === 0 && (
                <g stroke="currentColor" strokeWidth="1.4" fill="none">
                  <path d={`M ${x + 56} 34 H ${x + 100}`} strokeDasharray="3 2" />
                  <circle cx={x + 70} cy="34" r="4" fill="currentColor" />
                  <circle cx={x + 86} cy="34" r="4" />
                </g>
              )}
              {idx === 1 && (
                <g stroke="currentColor" strokeWidth="1.4" fill="none">
                  <path d={`M ${x + 62} 28 L ${x + 78} 40 L ${x + 94} 28`} />
                  <rect x={x + 72} y="22" width="12" height="10" fill="currentColor" />
                </g>
              )}
              {idx === 2 && (
                <g stroke="currentColor" strokeWidth="1.4" fill="none">
                  <circle cx={x + 78} cy="33" r="10" />
                  <path d={`M ${x + 78} 23 A 10 10 0 0 1 ${x + 78} 43 Z`} fill="currentColor" opacity="0.55" />
                </g>
              )}
              {idx === 3 && (
                <g stroke="currentColor" strokeWidth="1.4" fill="none">
                  <polygon points={`${x + 78},22 ${x + 89},30 ${x + 85},42 ${x + 71},42 ${x + 67},30`} />
                  <circle cx={x + 94} cy="27" r="3" fill="currentColor" />
                </g>
              )}

              <text x={x + 78} y="64" textAnchor="middle" fill="currentColor" fontSize="11.5" fontWeight="700" fontFamily="serif">
                {m.title}
              </text>
              <text x={x + 78} y="82" textAnchor="middle" fill="currentColor" opacity="0.75" fontSize="9.5" fontFamily="monospace">
                {m.sub}
              </text>
              <text x={x + 78} y="100" textAnchor="middle" fill="currentColor" opacity="0.88" fontSize="10" fontFamily="sans-serif">
                {m.desc}
              </text>
            </g>
          );
        })}
      </svg>
    </VisualCardShell>
  );
};

/**
 * 4. Cognitive & Neuropsychiatric Domains (NeuropsychiatryView)
 */
export const CognitiveDomainsSvg: React.FC<{ compact?: boolean }> = ({ compact = true }) => {
  const { isEn } = useLanguage();
  const domains = [
    {
      code: '01',
      name: isEn ? 'Complex Attention' : 'Karmaşık Dikkat',
      locus: isEn ? 'Frontoparietal · RAS' : 'Frontoparyetal · RAS'
    },
    {
      code: '02',
      name: isEn ? 'Executive Function' : 'Yürütücü İşlevler',
      locus: isEn ? 'dlPFC · ACC' : 'dlPFK · ACC'
    },
    {
      code: '03',
      name: isEn ? 'Learning & Memory' : 'Öğrenme ve Bellek',
      locus: isEn ? 'Medial Temporal' : 'Medial Temporal'
    },
    {
      code: '04',
      name: isEn ? 'Language' : 'Dil İşlevleri',
      locus: isEn ? 'Perisylvian Network' : 'Perisilviyan Ağ'
    },
    {
      code: '05',
      name: isEn ? 'Perceptual-Motor' : 'Algısal-Motor',
      locus: isEn ? 'Parieto-Occipital' : 'Paryeto-Oksipital'
    },
    {
      code: '06',
      name: isEn ? 'Social Cognition' : 'Sosyal Biliş',
      locus: isEn ? 'vmPFC · TPJ · STS' : 'vmPFK · TPJ · STS'
    }
  ];

  return (
    <VisualCardShell
      compact={compact}
      kicker={isEn ? 'DSM-5-TR NEUROCOGNITIVE ARCHITECTURE' : 'DSM-5-TR NÖROBİLİŞSEL MİMARİ'}
      title={
        isEn
          ? 'Six Core Neurocognitive Domains & Primary Circuit Correlates'
          : 'Altı Temel Nörobilişsel Alan ve Birincil Devre Korelasyonları'
      }
      disclaimer={
        isEn
          ? 'Conceptual domain map supporting delirium/NCD syndromic localization; formal bedside or neuropsychological testing uses validated licensed instruments.'
          : 'Deliryum ve nörobilişsel sendromların lokalizasyonunu destekleyen kavramsal alan haritasıdır; resmi bilişsel değerlendirme geçerli/lisanslı ölçeklerle yapılmalıdır.'
      }
    >
      <svg
        viewBox="0 0 680 148"
        className="w-full min-w-[460px] h-auto text-[#34465F]"
        role="img"
        aria-label={
          isEn
            ? 'Six DSM-5-TR neurocognitive domains mapped to primary cortical networks'
            : 'Birincil kortikal ağlarla eşleştirilmiş altı DSM-5-TR nörobilişsel alanı'
        }
      >
        {domains.map((dom, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const x = 10 + col * 224;
          const y = 10 + row * 68;
          return (
            <g key={dom.code}>
              <rect x={x} y={y} width="212" height="56" rx="10" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <text x={x + 14} y={y + 22} fill="currentColor" opacity="0.68" fontSize="10" fontFamily="monospace" fontWeight="700">
                {dom.code}
              </text>
              <text x={x + 36} y={y + 22} fill="currentColor" fontSize="12" fontWeight="700" fontFamily="serif">
                {dom.name}
              </text>
              <text x={x + 14} y={y + 41} fill="currentColor" opacity="0.78" fontSize="10" fontFamily="monospace">
                {dom.locus}
              </text>
            </g>
          );
        })}
      </svg>
    </VisualCardShell>
  );
};

/**
 * 5. Clinical Decision Pathways: Conceptual Psychiatric Differential Flow (DisordersView)
 */
export const ClinicalDecisionPathwaySvg: React.FC<{ compact?: boolean }> = ({ compact = true }) => {
  const { isEn } = useLanguage();
  const steps = [
    {
      num: '01',
      title: isEn ? 'Syndromic Presentation' : 'Sendromik Sunum',
      detail: isEn ? 'Onset · Course · Severity' : 'Başlangıç · Seyir · Şiddet'
    },
    {
      num: '02',
      title: isEn ? 'Safety & Organic Rule-Out' : 'Güvenlik & Organik Dışlama',
      detail: isEn ? 'Suicide · Delirium · Substances' : 'İntihar · Deliryum · Madde'
    },
    {
      num: '03',
      title: isEn ? 'DSM-5-TR / ICD-11 Mapping' : 'DSM-5-TR / ICD-11 Çerçevesi',
      detail: isEn ? 'Duration · Exclusions · Specifiers' : 'Süre · Dışlama · Belirleyiciler'
    },
    {
      num: '04',
      title: isEn ? 'Shared Clinical Plan' : 'Ortak Klinik Planlama',
      detail: isEn ? 'Psychotherapy · Pharmacotherapy' : 'Psikoterapi · Farmakoterapi'
    }
  ];

  return (
    <VisualCardShell
      compact={compact}
      kicker={isEn ? 'DIAGNOSTIC FORMULATION PATHWAY' : 'TANISAL FORMÜLASYON AKIŞI'}
      title={
        isEn
          ? 'Structured Psychiatric Assessment & Organic Exclusion Sequence'
          : 'Yapılandırılmış Psikiyatrik Değerlendirme ve Organik Dışlama Akışı'
      }
      disclaimer={
        isEn
          ? 'Conceptual clinical workflow illustrating diagnostic hierarchy; never substitutes for individualized psychiatric interview or emergency medical clearance.'
          : 'Tanısal hiyerarşiyi özetleyen kavramsal akıştır; bireysel psikiyatrik görüşmenin veya acil tıbbi değerlendirmenin yerini almaz.'
      }
    >
      <svg
        viewBox="0 0 680 112"
        className="w-full min-w-[480px] h-auto text-[#1B2A41]"
        role="img"
        aria-label={
          isEn
            ? 'Four-step structured psychiatric diagnostic formulation pathway'
            : 'Dört basamaklı yapılandırılmış psikiyatrik tanısal formülasyon akışı'
        }
      >
        <defs>
          <marker id="sci-flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="currentColor" />
          </marker>
        </defs>
        {steps.map((st, idx) => {
          const x = 8 + idx * 170;
          return (
            <g key={st.num}>
              <rect x={x} y="14" width="152" height="84" rx="10" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <text x={x + 12} y="34" fill="currentColor" opacity="0.65" fontSize="10" fontFamily="monospace" fontWeight="700">
                STEP {st.num}
              </text>
              <text x={x + 12} y="56" fill="currentColor" fontSize="11.2" fontWeight="700" fontFamily="serif">
                {st.title}
              </text>
              <text x={x + 12} y="76" fill="currentColor" opacity="0.78" fontSize="9.8" fontFamily="sans-serif">
                {st.detail}
              </text>
              {idx < steps.length - 1 && (
                <line x1={x + 154} y1="56" x2={x + 167} y2="56" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#sci-flow-arrow)" />
              )}
            </g>
          );
        })}
      </svg>
    </VisualCardShell>
  );
};

/**
 * 6. Treatment Algorithms: Conceptual Guideline Progression (GuidelinesView)
 */
export const TreatmentAlgorithmDiagramSvg: React.FC<{ compact?: boolean }> = ({ compact = true }) => {
  const { isEn } = useLanguage();
  const nodes = [
    { label: isEn ? 'Baseline & Risk' : 'Bazal & Risk', sub: isEn ? 'Labs · Comorbidity' : 'Tetkik · Eş tanı' },
    { label: isEn ? 'First-Line Step' : '1. Basamak', sub: isEn ? 'Evidence-backed' : 'Kanıt temelli' },
    { label: isEn ? '4–6 Wk Review' : '4–6 Hf Yanıt', sub: isEn ? 'Adequate dose/time' : 'Yeterli doz/süre' },
    { label: isEn ? 'Optimize / Switch' : 'Optimize / Değiştir', sub: isEn ? 'Augment if partial' : 'Kısmi yanıtta güçlendir' },
    { label: isEn ? 'Maintenance' : 'İdame & İzlem', sub: isEn ? 'Relapse prevention' : 'Relaps önleme' }
  ];

  return (
    <VisualCardShell
      compact={compact}
      kicker={isEn ? 'STEPWISE ALGORITHM ARCHITECTURE' : 'BASAMAKLI ALGORİTMA MİMARİSİ'}
      title={
        isEn
          ? 'Conceptual Longitudinal Treatment & Re-Evaluation Sequence'
          : 'Kavramsal Uzunlamasına Tedavi ve Yeniden Değerlendirme Akışı'
      }
      disclaimer={
        isEn
          ? 'General schematic illustrating guideline sequencing; always follow disorder-specific dosing, duration, and contraindication steps detailed below.'
          : 'Kılavuz basamaklandırmasını özetleyen genel şemadır; bozukluğa özgü doz, süre ve kontrendikasyon detayları için aşağıdaki adımları esas alınız.'
      }
    >
      <svg
        viewBox="0 0 680 100"
        className="w-full min-w-[500px] h-auto text-[#1B2A41]"
        role="img"
        aria-label={
          isEn
            ? 'Longitudinal stepwise psychiatric treatment algorithm schematic'
            : 'Uzunlamasına basamaklı psikiyatrik tedavi algoritması şeması'
        }
      >
        <defs>
          <marker id="sci-alg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="currentColor" />
          </marker>
        </defs>
        {nodes.map((n, idx) => {
          const x = 8 + idx * 136;
          return (
            <g key={n.label}>
              <rect x={x} y="14" width="120" height="72" rx="9" fill="none" stroke="currentColor" strokeWidth={idx === 1 ? '1.8' : '1.35'} />
              <text x={x + 60} y="42" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700" fontFamily="serif">
                {n.label}
              </text>
              <text x={x + 60} y="62" textAnchor="middle" fill="currentColor" opacity="0.76" fontSize="9.5" fontFamily="monospace">
                {n.sub}
              </text>
              {idx < nodes.length - 1 && (
                <line x1={x + 121} y1="50" x2={x + 133} y2="50" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#sci-alg-arrow)" />
              )}
            </g>
          );
        })}
      </svg>
    </VisualCardShell>
  );
};

/**
 * 7. Evidence Hierarchy: Study Design Hierarchy vs Separate GRADE Appraisal (AcademicReferencesView)
 */
export const EvidenceHierarchySvg: React.FC<{ compact?: boolean }> = ({ compact = true }) => {
  const { isEn } = useLanguage();
  const tiers = [
    { w: 220, label: isEn ? 'Systematic Reviews & Meta-Analyses' : 'Sistematik Derleme & Meta-Analiz' },
    { w: 290, label: isEn ? 'Randomized Controlled Trials (RCTs)' : 'Randomize Kontrollü Çalışmalar (RKÇ)' },
    { w: 360, label: isEn ? 'Cohort & Case-Control Studies' : 'Kohort & Vaka-Kontrol Çalışmaları' },
    { w: 430, label: isEn ? 'Case Series, Reports & Expert Consensus' : 'Olgu Serileri & Uzman Görüşü' }
  ];

  return (
    <VisualCardShell
      compact={compact}
      kicker={isEn ? 'EVIDENCE DESIGN PYRAMID vs APPRAISAL' : 'KANIT TASARIMI PİRAMİDİ & ELEŞTİREL DEĞERLENDİRME'}
      title={
        isEn
          ? 'Why Study Design Position Must Remain Separate from GRADE Certainty'
          : 'Çalışma Tasarımının GRADE Kesinliğinden Neden Ayrı Tutulduğu'
      }
      disclaimer={
        isEn
          ? 'A meta-analysis with high Risk of Bias (RoB 2) or inconsistency can carry low GRADE certainty, whereas a rigorous large cohort can provide moderate certainty.'
          : 'Yüksek yanlılık riski (RoB 2) veya heterojenlik içeren bir meta-analiz düşük GRADE kesinliği taşıyabilir; iyi yürütülmüş bir kohort ise güçlü destek sunabilir.'
      }
    >
      <svg
        viewBox="0 0 680 185"
        className="w-full min-w-[480px] h-auto text-[#1B2A41]"
        role="img"
        aria-label={
          isEn
            ? 'Study design hierarchy compared alongside independent GRADE and Risk of Bias modifiers'
            : 'Bağımsız GRADE ve yanlılık riski belirleyicileriyle karşılaştırılan çalışma tasarımı hiyerarşisi'
        }
      >
        {/* Left: Pyramid tiers */}
        {tiers.map((t, idx) => {
          const y = 14 + idx * 41;
          const x = 14 + (430 - t.w) / 2;
          return (
            <g key={t.label}>
              <rect x={x} y={y} width={t.w} height="33" rx="7" fill="none" stroke="currentColor" strokeWidth={idx === 0 ? '1.8' : '1.3'} />
              <text x={x + t.w / 2} y={y + 20} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600" fontFamily="serif">
                {t.label}
              </text>
            </g>
          );
        })}

        {/* Divider */}
        <line x1="466" y1="16" x2="466" y2="170" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="4 4" />

        {/* Right: Separate GRADE Appraisal Axes */}
        <rect x="484" y="16" width="184" height="154" rx="10" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <text x="576" y="38" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700" fontFamily="monospace">
          {isEn ? 'GRADE MODIFIERS' : 'GRADE BELİRLEYİCİLERİ'}
        </text>
        <text x="500" y="64" fill="currentColor" fontSize="10.5" fontFamily="sans-serif">
          {isEn ? '• Risk of Bias (RoB 2)' : '• Yanlılık Riski (RoB 2)'}
        </text>
        <text x="500" y="86" fill="currentColor" fontSize="10.5" fontFamily="sans-serif">
          {isEn ? '• Inconsistency (I²)' : '• Tutarsızlık (I²)'}
        </text>
        <text x="500" y="108" fill="currentColor" fontSize="10.5" fontFamily="sans-serif">
          {isEn ? '• Indirectness (PICO)' : '• Dolaylılık (PICO)'}
        </text>
        <text x="500" y="130" fill="currentColor" fontSize="10.5" fontFamily="sans-serif">
          {isEn ? '• Imprecision (95% CI)' : '• Kesinsizlik (%95 GA)'}
        </text>
        <text x="500" y="152" fill="currentColor" fontSize="10.5" fontFamily="sans-serif">
          {isEn ? '• Publication Bias' : '• Yayın Yanlılığı'}
        </text>
      </svg>
    </VisualCardShell>
  );
};

/**
 * 8. Research Methodology: PICO, Bias & Precision Appraisal Schematic (ResearchMethodologyPanel)
 */
export const ResearchMethodologySvg: React.FC<{ compact?: boolean }> = ({ compact = true }) => {
  const { isEn } = useLanguage();
  const pillars = [
    {
      code: 'PICO',
      title: isEn ? 'Question Structure' : 'Soru Yapısı',
      detail: isEn ? 'Population · Intervention · Control · Outcome' : 'Popülasyon · Müdahale · Kontrol · Sonlanım'
    },
    {
      code: 'BIAS',
      title: isEn ? 'Internal Validity' : 'İç Geçerlilik',
      detail: isEn ? 'Randomization · Blinding · Attrition (RoB 2)' : 'Randomizasyon · Körleme · Kayıp (RoB 2)'
    },
    {
      code: 'CI / NNT',
      title: isEn ? 'Clinical Magnitude' : 'Klinik Etki Boyutu',
      detail: isEn ? 'Absolute Risk · 95% CI vs p-value alone' : 'Mutlak Risk · %95 GA vs tek başına p-değeri'
    }
  ];

  return (
    <VisualCardShell
      compact={compact}
      kicker={isEn ? 'CRITICAL APPRAISAL ARCHITECTURE' : 'ELEŞTİREL OKUMA MİMARİSİ'}
      title={
        isEn
          ? 'Three Axes of Clinical Study Evaluation'
          : 'Klinik Araştırma Değerlendirmesinin Üç Temel Ekseni'
      }
      disclaimer={
        isEn
          ? 'Statistical significance (p < 0.05) never guarantees clinical importance without evaluating absolute effect size, bias control, and external validity.'
          : 'İstatistiksel anlamlılık (p < 0.05), mutlak etki büyüklüğü, yanlılık kontrolü ve dış geçerlilik incelenmeden tek başına klinik önem göstermez.'
      }
    >
      <svg
        viewBox="0 0 680 112"
        className="w-full min-w-[460px] h-auto text-[#1B2A41]"
        role="img"
        aria-label={
          isEn
            ? 'Three axes of critical appraisal: PICO structure, bias control, and clinical magnitude'
            : 'Eleştirel okumanın üç ekseni: PICO yapısı, yanlılık kontrolü ve klinik etki boyutu'
        }
      >
        {pillars.map((p, idx) => {
          const x = 10 + idx * 224;
          return (
            <g key={p.code}>
              <rect x={x} y="12" width="212" height="88" rx="10" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <text x={x + 14} y="34" fill="currentColor" opacity="0.7" fontSize="10.5" fontFamily="monospace" fontWeight="700">
                {p.code}
              </text>
              <text x={x + 14} y="56" fill="currentColor" fontSize="12" fontWeight="700" fontFamily="serif">
                {p.title}
              </text>
              <text x={x + 14} y="78" fill="currentColor" opacity="0.82" fontSize="9.8" fontFamily="sans-serif">
                {p.detail}
              </text>
            </g>
          );
        })}
      </svg>
    </VisualCardShell>
  );
};
