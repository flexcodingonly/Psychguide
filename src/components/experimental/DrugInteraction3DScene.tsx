import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import {
  createStudioScene,
  createClinicalStageFloor,
  createCompositeNodeGroup,
  createNodeLabelSprite,
  scheduleAfterDraw
} from './threeUtils';
import {
  ExperimentalHud,
  NarrationStep,
  SharedSceneSettings
} from './ExperimentalHud';
import { DRUG_INTERACTIONS_DATA } from '../../data/interactionsData';
import { InteractionSeverity } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';

interface DrugNodeDef {
  id: string;
  label: string;
  groupLabel: string;
  cluster: 'lithium' | 'cyp1a2' | 'serotonin' | 'mood_qtc';
  pos: [number, number, number];
  color: number;
  matchTerms: string[];
}

interface InteractionEdgeDef {
  id: string;
  from: string;
  to: string;
  severity: InteractionSeverity;
  title: string;
  mechanism: string;
  clinicalRisk: string;
  management: string;
  evidenceSource: string;
  curve?: THREE.CatmullRomCurve3;
  mesh?: THREE.Mesh;
  pulseBead?: THREE.Mesh;
}

const DRUG_NODES: DrugNodeDef[] = [
  {
    id: 'lityum',
    label: 'Lityum',
    groupLabel: 'Duygudurum Dengeleyici · Renal',
    cluster: 'lithium',
    pos: [-6.2, 2.2, 2.8],
    color: 0x1b2a41,
    matchTerms: ['lityum']
  },
  {
    id: 'nsaii',
    label: 'NSAİİ',
    groupLabel: 'İbuprofen / Naproksen',
    cluster: 'lithium',
    pos: [-8.6, 1.0, 5.2],
    color: 0x4b627a,
    matchTerms: ['nsaii']
  },
  {
    id: 'tiyazid',
    label: 'Tiyazid Diüretik',
    groupLabel: 'Hidroklorotiyazid',
    cluster: 'lithium',
    pos: [-8.2, 3.8, 0.2],
    color: 0x5c2b29,
    matchTerms: ['tiyazid']
  },
  {
    id: 'ace_arb',
    label: 'ACE / ARB',
    groupLabel: 'Ramipril / Losartan',
    cluster: 'lithium',
    pos: [-4.2, 3.6, 5.6],
    color: 0x4b627a,
    matchTerms: ['ace inhibitör', 'arb']
  },
  {
    id: 'klozapin',
    label: 'Klozapin',
    groupLabel: 'Atipik Antipsikotik · CYP1A2',
    cluster: 'cyp1a2',
    pos: [-0.8, 3.4, -4.6],
    color: 0x1b2a41,
    matchTerms: ['klozapin']
  },
  {
    id: 'fluvoksamin',
    label: 'Fluvoksamin',
    groupLabel: 'SSRI · Güçlü CYP1A2 İnh.',
    cluster: 'cyp1a2',
    pos: [-3.8, 4.8, -6.4],
    color: 0x8c2d29,
    matchTerms: ['fluvoksamin']
  },
  {
    id: 'karbamazepin',
    label: 'Karbamazepin',
    groupLabel: 'Antikonvülzan · CYP3A4 İnd.',
    cluster: 'cyp1a2',
    pos: [2.6, 4.4, -5.8],
    color: 0x3b526b,
    matchTerms: ['karbamazepin']
  },
  {
    id: 'oks',
    label: 'Oral Kontraseptif',
    groupLabel: 'Östrojen / Progestin',
    cluster: 'cyp1a2',
    pos: [5.8, 5.0, -4.0],
    color: 0x62778c,
    matchTerms: ['kontraseptif']
  },
  {
    id: 'ssri_snri',
    label: 'SSRI / SNRI',
    groupLabel: 'Fluoksetin / Sertralin / Venlafaksin',
    cluster: 'serotonin',
    pos: [5.4, 2.3, 2.2],
    color: 0x1b2a41,
    matchTerms: ['ssri', 'fluoksetin', 'paroksetin', 'sertralin']
  },
  {
    id: 'maoi',
    label: 'MAOİ (Moklobemid)',
    groupLabel: 'Serotonin Yıkım İnhibisyonu',
    cluster: 'serotonin',
    pos: [8.4, 3.6, 0.2],
    color: 0x8c2d29,
    matchTerms: ['mao inhibitör', 'moklobemid']
  },
  {
    id: 'tamoksifen',
    label: 'Tamoksifen',
    groupLabel: 'CYP2D6 Öncül İlaç',
    cluster: 'serotonin',
    pos: [8.2, 1.1, 4.8],
    color: 0x5c2b29,
    matchTerms: ['tamoksifen']
  },
  {
    id: 'valproat',
    label: 'Valproat',
    groupLabel: 'Duygudurum Dengeleyici · UGT İnh.',
    cluster: 'mood_qtc',
    pos: [0.4, 1.4, 5.8],
    color: 0x1b2a41,
    matchTerms: ['valproat']
  },
  {
    id: 'lamotrijin',
    label: 'Lamotrijin',
    groupLabel: 'Bipolar Depresyon · SJS Riski',
    cluster: 'mood_qtc',
    pos: [3.2, 0.9, 7.6],
    color: 0x3b526b,
    matchTerms: ['lamotrijin']
  },
  {
    id: 'haloperidol',
    label: 'Haloperidol / Sitalopram',
    groupLabel: 'QTc Uzaması & TdP Riski',
    cluster: 'mood_qtc',
    pos: [-1.4, 1.2, 0.2],
    color: 0x1b2a41,
    matchTerms: ['haloperidol', 'sitalopram']
  },
  {
    id: 'bzd',
    label: 'Benzodiazepinler',
    groupLabel: 'GABA-A Agonisti',
    cluster: 'mood_qtc',
    pos: [2.4, 1.8, -0.4],
    color: 0x2c4563,
    matchTerms: ['benzodiazepin']
  },
  {
    id: 'opioid',
    label: 'Opioid Analjezikler',
    groupLabel: 'Solunum Depresyonu Sinerjisi',
    cluster: 'mood_qtc',
    pos: [5.0, 0.9, -2.0],
    color: 0x8c2d29,
    matchTerms: ['opioid', 'tramadol']
  }
];

function findMatchingNode(drugString: string): DrugNodeDef | undefined {
  const lower = drugString.toLocaleLowerCase('tr-TR');
  return DRUG_NODES.find((node) => node.matchTerms.some((t) => lower.includes(t)));
}

function getSeverityColorHex(sev: InteractionSeverity): number {
  if (sev === 'contraindicated') return 0x8c2d29;
  if (sev === 'major') return 0xb45309;
  return 0x2d4a6e;
}

function getSeverityLabel(sev: InteractionSeverity, isEn = false): string {
  if (sev === 'contraindicated') return isEn ? 'Contraindicated' : 'Kontrendike';
  if (sev === 'major') return isEn ? 'Major Risk' : 'Majör Risk';
  if (sev === 'moderate') return isEn ? 'Moderate Risk' : 'Orta Risk';
  return isEn ? 'Minor' : 'Minör';
}

const EN_DRUG_NODE_LABELS: Record<string, { label: string; groupLabel: string }> = {
  lityum: { label: 'Lithium', groupLabel: 'Mood Stabilizer · Renal' },
  nsaii: { label: 'NSAIDs', groupLabel: 'Ibuprofen / Naproxen' },
  tiyazid: { label: 'Thiazide Diuretic', groupLabel: 'Hydrochlorothiazide' },
  ace_arb: { label: 'ACE / ARB', groupLabel: 'Ramipril / Losartan' },
  klozapin: { label: 'Clozapine', groupLabel: 'Atypical Antipsychotic · CYP1A2' },
  fluvoksamin: { label: 'Fluvoxamine', groupLabel: 'SSRI · Potent CYP1A2 Inh.' },
  karbamazepin: { label: 'Carbamazepine', groupLabel: 'Anticonvulsant · CYP3A4 Ind.' },
  oks: { label: 'Oral Contraceptive', groupLabel: 'Estrogen / Progestin' },
  ssri_snri: { label: 'SSRI / SNRI', groupLabel: 'Fluoxetine / Sertraline / Venlafaxine' },
  maoi: { label: 'MAOI (Moclobemide)', groupLabel: 'Serotonin Breakdown Inhibition' },
  tamoksifen: { label: 'Tamoxifen', groupLabel: 'CYP2D6 Prodrug' },
  valproat: { label: 'Valproate', groupLabel: 'Mood Stabilizer · UGT Inh.' },
  lamotrijin: { label: 'Lamotrigine', groupLabel: 'Bipolar Depression · SJS Risk' },
  haloperidol: { label: 'Haloperidol / Citalopram', groupLabel: 'QTc Prolongation & TdP Risk' },
  bzd: { label: 'Benzodiazepines', groupLabel: 'GABA-A Agonist' },
  opioid: { label: 'Opioid Analgesics', groupLabel: 'Respiratory Depression Synergy' }
};

const EN_INTERACTION_TRANSLATIONS: Record<
  string,
  { title: string; mechanism: string; clinicalRisk: string; management: string }
> = {
  'Ölümcül Serotonin Sendromu Riski (Resmi Kontrendikasyon)': {
    title: 'Fatal Serotonin Syndrome Risk (Official Contraindication)',
    mechanism: 'Synergy between irreversible MAO-A/B inhibition and SERT blockade leads to excessive synaptic serotonin accumulation.',
    clinicalRisk: 'Hyperthermia, spontaneous/ocular clonus, agitation, autonomic instability, rhabdomyolysis, and cardiovascular collapse.',
    management: 'Co-administration is OFFICIALLY CONTRAINDICATED. Strict washout required: >=5–6 weeks after fluoxetine; >=14 days after other SSRIs/SNRIs or irreversible MAOIs.'
  },
  'Yüksek Serotonin Toksisitesi Riski (RIMA & MAO İnhibitör Özellikli Ajanlar)': {
    title: 'High Serotonin Toxicity Risk (RIMA & MAOI-Like Agents)',
    mechanism: 'Moclobemide (reversible MAO-A inhibitor), linezolid, and IV methylene blue combine with SSRIs/SNRIs to create synergistic serotonergic load.',
    clinicalRisk: 'Agitation, hyperreflexia, clonus, diaphoresis, and severe serotonin syndrome.',
    management: 'Avoid routine combination. Wait 24–48h when switching from moclobemide to SSRI, or 4–7 days (>=5 weeks for fluoxetine) in reverse.'
  },
  'Lityum Klerensinde Değişken Azalma ve Toksisite Riski': {
    title: 'Variable Reduction in Lithium Clearance & Toxicity Risk',
    mechanism: 'Renal prostaglandin inhibition lowers GFR and renal lithium clearance, increasing proximal tubular reabsorption.',
    clinicalRisk: 'Elevated serum lithium, tremor, ataxia, dysarthria, confusion, and acute kidney injury.',
    management: 'Prefer non-NSAID analgesics first. If an NSAID is required, monitor serum lithium, creatinine, and hydration closely and individualize dosing.'
  },
  'Gecikmiş Lityum Düzeyi Artışı (1–4 Haftada Gelişebilir)': {
    title: 'Delayed Rise in Lithium Levels (Over 1–4 Weeks)',
    mechanism: 'Altered renal perfusion and sodium balance increase tubular lithium reabsorption, especially with dehydration or cardiorenal disease.',
    clinicalRisk: 'Gradual serum lithium elevation over 1–4 weeks and chronic lithium intoxication.',
    management: 'Check serum lithium, creatinine, and electrolytes within 5–7 days and over subsequent weeks after starting or titrating.'
  },
  'Belirgin Lityum Retansiyonu — Yüksek Toksisite Riski (Yakın İzlemle Yönetilir)': {
    title: 'Marked Lithium Retention — High Toxicity Risk',
    mechanism: 'Distal sodium wasting and volume contraction markedly increase compensatory proximal tubular lithium reabsorption.',
    clinicalRisk: 'Rapid serum lithium rise and clinical toxicity; routinely avoided high-risk combination.',
    management: 'Prefer non-thiazide antihypertensives. If unavoidable, reduce lithium dose individually with frequent serum lithium and electrolyte monitoring.'
  },
  'Güçlü CYP1A2 İnhibisyonu — Klozapin Düzeyinde Belirgin Artış': {
    title: 'Potent CYP1A2 Inhibition — Marked Clozapine Elevation',
    mechanism: 'Fluvoxamine potently inhibits CYP1A2 (and CYP2C19), sharply decreasing clozapine clearance and multiplying plasma exposure.',
    clinicalRisk: 'Severe sedation, seizures, orthostatic hypotension, paralytic ileus, arrhythmia, and myocarditis/toxicity.',
    management: 'Avoid routine co-administration. Per DailyMed labeling, if combined with a strong CYP1A2 inhibitor, typically reduce clozapine dose to ~1/3 with close TDM.'
  },
  'Aditif Kemik İliği Baskılanması & Agranülositoz + Enzim İndüksiyonu': {
    title: 'Additive Bone Marrow Suppression & Enzyme Induction',
    mechanism: 'Both agents carry neutropenia/agranulocytosis risk, while carbamazepine induces CYP3A4/CYP1A2 and lowers clozapine levels.',
    clinicalRisk: 'Severe agranulocytosis, neutropenic sepsis, and unpredictable loss of clozapine exposure.',
    management: 'Co-administration is CONTRAINDICATED. Select an alternative mood stabilizer with appropriate monitoring.'
  },
  'UGT1A4 İnhibisyonu ve Ciddi Deri Reaksiyonu (SJS/TEN) Riski': {
    title: 'UGT1A4 Inhibition & Serious Cutaneous Reaction (SJS/TEN) Risk',
    mechanism: 'Valproate inhibits hepatic glucuronidation of lamotrigine, roughly doubling its half-life and plasma exposure.',
    clinicalRisk: 'Life-threatening Stevens-Johnson syndrome (SJS), toxic epidermal necrolysis (TEN), and DRESS.',
    management: 'Strictly follow the official valproate-specific lamotrigine starting and slow titration schedule (e.g., 25 mg every other day in weeks 1–2).'
  },
  'CYP2D6 İnhibisyonu: Endoksifen Düzeyinde Azalma (Değişken Klinik Nüks Kanıtları)': {
    title: 'CYP2D6 Inhibition: Reduced Endoxifen Levels',
    mechanism: 'Strong CYP2D6 inhibitors (paroxetine, fluoxetine, bupropion) impair conversion of tamoxifen into its active metabolite endoxifen.',
    clinicalRisk: 'Substantially lower plasma endoxifen exposure (observational recurrence data remain heterogeneous).',
    management: 'Prefer weak CYP2D6-inhibiting antidepressants (venlafaxine, escitalopram, citalopram, or sertraline) coordinated with oncology.'
  },
  'Kontraseptif Başarısızlık Riski (Güçlü CYP3A4 İndüksiyonu)': {
    title: 'Contraceptive Failure Risk (Potent CYP3A4 Induction)',
    mechanism: 'Carbamazepine strongly induces CYP3A4, accelerating estrogen and progestin clearance and lowering serum contraceptive levels.',
    clinicalRisk: 'Unintended pregnancy and teratogenic exposure.',
    management: 'Combined hormonal contraceptives alone are unreliable; recommend copper or levonorgestrel IUDs or alternative reliable contraception.'
  },
  'Solunum Depresyonu & Aşırı Doz Riski (FDA Boxed Warning & OUD İstisnası)': {
    title: 'Respiratory Depression & Overdose Risk (FDA Boxed Warning)',
    mechanism: 'Synergistic suppression of central respiratory drive via GABA-A and mu-opioid receptors.',
    clinicalRisk: 'Profound sedation, hypoxia, hypercapnic coma, and fatal respiratory arrest.',
    management: 'Avoid routine concurrent prescribing for pain. Note FDA OUD exception: do not automatically withhold methadone/buprenorphine for OUD; coordinate care and naloxone access.'
  },
  'Aditif QTc Uzaması ve Torsades de Pointes (TdP) Riski': {
    title: 'Additive QTc Prolongation & Torsades de Pointes (TdP) Risk',
    mechanism: 'Concurrent blockade of myocardial hERG (IKr) potassium channels delays ventricular repolarization.',
    clinicalRisk: 'QTc > 500 ms or ΔQTc >= 60 ms, Torsades de Pointes, and arrhythmic syncope.',
    management: 'Avoid high-risk Class IA/III combinations; obtain baseline/serial ECG and maintain K+ (>4.0 mEq/L) and Mg2+ (>2.0 mg/dL).'
  },
  'Üst GİS ve Sistemik Kanama Riskinde Artış': {
    title: 'Increased Upper GI & Systemic Bleeding Risk',
    mechanism: 'Platelet SERT inhibition depletes intraplatelet serotonin, compounding NSAID/anticoagulant hemostatic disruption.',
    clinicalRisk: 'Upper GI hemorrhage and systemic bleeding, especially with age >65, ulcer history, or steroids/anticoagulants.',
    management: 'Prefer non-NSAID analgesics in at-risk patients; add gastroprotection (PPI such as pantoprazole) and monitor for bleeding if combined.'
  },
  'Serotonin Toksisitesi ve Nöbet Eşiği Düşüşü (+ CYP2D6 Etkileşimi)': {
    title: 'Serotonin Toxicity & Lowered Seizure Threshold (+ CYP2D6)',
    mechanism: 'Tramadol adds serotonergic load and lowers seizure threshold; fluoxetine/paroxetine also block CYP2D6 activation of tramadol to M1.',
    clinicalRisk: 'Serotonin syndrome (clonus, agitation, hyperthermia), seizures, and loss of analgesic efficacy.',
    management: 'Avoid co-administration and consider non-serotonergic analgesic alternatives.'
  }
};

const _tmpVecA = new THREE.Vector3();
const _tmpVecB = new THREE.Vector3();
const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();

const NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'lityum',
    title: 'Lityum & Renal Dar Pencere',
    subtitle: 'NSAİİ, Tiyazid & ACE/ARB Etkileşimleri',
    body: 'Lityum neredeyse tamamen böbrekten atılır; NSAİİ veya tiyazid diüretikler proksimal tübülden geri emilimi artırarak serum düzeyini hızla yükseltir.',
    clinicalNote: 'Tiyazid başlanması lityum klirensini %25–40 oranında düşürebilir; doz ayarlaması ve yakın serum lityum düzeyi takibi gerekir.'
  },
  {
    id: 'klozapin',
    title: 'Klozapin & CYP1A2 İnhibisyonu',
    subtitle: 'Fluvoksamin İnhibisyonu & Karbamazepin',
    body: 'Güçlü CYP1A2 inhibitörü fluvoksamin klozapin plazma düzeyini belirgin şekilde (5–10 kata kadar) artırarak nöbet ve miyokardit riskini yükseltebilir.',
    clinicalNote: 'Karbamazepin ise kemik iliği baskılanması (agranülositoz aditif riski) ve CYP3A4 indüksiyonu nedeniyle klozapinle kombine edilmez.'
  },
  {
    id: 'ssri_snri',
    title: 'Serotonerjik Sinerji & CYP2D6',
    subtitle: 'MAOİ Kontrendikasyonu & Tamoksifen',
    body: 'SSRI/SNRI ve MAOİ birlikteliği hipertermi, klonus ve otonom instabilite ile seyreden serotonin sendromuna yol açabilir.',
    clinicalNote: 'Fluoksetin ve paroksetin güçlü CYP2D6 inhibisyonu ile tamoksifenin aktif metaboliti endoksifeni azaltır.'
  },
  {
    id: 'valproat',
    title: 'Valproat–Lamotrijin & QTc Ekseni',
    subtitle: 'UGT İnhibisyonu & Aritmi Riski',
    body: 'Valproat, lamotrijinin glukuronidasyonunu (UGT1A4) inhibe ederek yarı ömrünü iki katına çıkarır ve Stevens-Johnson riskini artırır.',
    clinicalNote: 'Valproat kullanan hastada lamotrijin mutlaka yarı başlangıç dozu ve yavaş titrasyonla eklenmelidir.'
  }
];

const EN_NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'lityum',
    title: 'Lithium & Narrow Renal Window',
    subtitle: 'NSAID, Thiazide & ACE/ARB Interactions',
    body: 'Lithium is cleared almost exclusively by the kidneys; NSAIDs or thiazide diuretics increase proximal tubular reabsorption and rapidly raise serum levels.',
    clinicalNote: 'Starting a thiazide can reduce lithium clearance by 25–40%, requiring close serum lithium monitoring and dose adjustment.'
  },
  {
    id: 'klozapin',
    title: 'Clozapine & CYP1A2 Inhibition',
    subtitle: 'Fluvoxamine Inhibition & Carbamazepine',
    body: 'Fluvoxamine, a potent CYP1A2 inhibitor, can markedly raise plasma clozapine (up to 5–10x), increasing seizure and myocarditis risk.',
    clinicalNote: 'Carbamazepine is contraindicated with clozapine due to additive bone marrow suppression (agranulocytosis) and CYP3A4 induction.'
  },
  {
    id: 'ssri_snri',
    title: 'Serotonergic Synergy & CYP2D6',
    subtitle: 'MAOI Contraindication & Tamoxifen',
    body: 'Combining SSRIs/SNRIs with MAOIs can trigger serotonin syndrome presenting with hyperthermia, clonus, and autonomic instability.',
    clinicalNote: 'Fluoxetine and paroxetine strongly inhibit CYP2D6, lowering formation of tamoxifen’s active metabolite endoxifen.'
  },
  {
    id: 'valproat',
    title: 'Valproate–Lamotrigine & QTc Axis',
    subtitle: 'UGT Inhibition & Arrhythmia Risk',
    body: 'Valproate inhibits lamotrigine glucuronidation (UGT1A4), doubling its half-life and increasing Stevens-Johnson syndrome risk.',
    clinicalNote: 'When adding lamotrigine to valproate, always start at half the standard dose with slow titration.'
  }
];

interface DrugInteraction3DSceneProps {
  onOpenClassicInteractions?: () => void;
}

export const DrugInteraction3DScene: React.FC<DrugInteraction3DSceneProps> = ({
  onOpenClassicInteractions
}) => {
  const { isEn } = useLanguage();
  const narrationSteps = isEn ? EN_NARRATION_STEPS : NARRATION_STEPS;
  const localizedNodes = useMemo(
    () =>
      DRUG_NODES.map((n) =>
        isEn && EN_DRUG_NODE_LABELS[n.id]
          ? { ...n, label: EN_DRUG_NODE_LABELS[n.id].label, groupLabel: EN_DRUG_NODE_LABELS[n.id].groupLabel }
          : n
      ),
    [isEn]
  );

  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('lityum');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [severityFilter, setSeverityFilter] = useState<'all' | 'contraindicated' | 'major' | 'moderate'>('all');
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [inspectMode, setInspectMode] = useState<'tour' | 'node'>('tour');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [autoTour, setAutoTour] = useState<boolean>(false);
  const [showFloorMarkers, setShowFloorMarkers] = useState<boolean>(true);
  const [settings, setSettings] = useState<SharedSceneSettings>({
    showLabels: true,
    autoRotate: false,
    simSpeed: 1.0,
    isPaused: false
  });

  // Build graph edges cleanly from clinical DRUG_INTERACTIONS_DATA + curated QTc link
  const edgesData = useMemo<InteractionEdgeDef[]>(() => {
    const built: InteractionEdgeDef[] = [];
    const pairKeys = new Set<string>();

    DRUG_INTERACTIONS_DATA.forEach((item, idx) => {
      const nA = findMatchingNode(item.drugA);
      const nB = findMatchingNode(item.drugB);
      if (nA && nB && nA.id !== nB.id) {
        const pairKey = [nA.id, nB.id].sort().join('--');
        if (!pairKeys.has(pairKey)) {
          pairKeys.add(pairKey);
          const enText = isEn ? EN_INTERACTION_TRANSLATIONS[item.title] : undefined;
          built.push({
            id: `edge-${idx}`,
            from: nA.id,
            to: nB.id,
            severity: item.severity,
            title: enText?.title ?? item.title,
            mechanism: enText?.mechanism ?? item.mechanism,
            clinicalRisk: enText?.clinicalRisk ?? item.clinicalRisk,
            management: enText?.management ?? item.management,
            evidenceSource: item.evidenceSource
          });
        }
      }
    });

    // Add explicit QTc link between Haloperidol/Sitalopram & SSRI/SNRI if distinct
    if (!pairKeys.has('haloperidol--ssri_snri')) {
      built.push({
        id: 'edge-qtc-ssri',
        from: 'haloperidol',
        to: 'ssri_snri',
        severity: 'major',
        title: isEn
          ? 'QTc Prolongation & Arrhythmia Risk (Citalopram + Antipsychotic)'
          : 'QTc Uzaması ve Aritmi Riski (Sitalopram + Antipsikotik)',
        mechanism: isEn
          ? 'Additive prolongation of ventricular repolarization via myocardial hERG potassium channels.'
          : 'Miyokardiyal hERG potasyum kanalları üzerinden ventriküler repolarizasyonun aditif uzaması.',
        clinicalRisk: isEn
          ? 'QTc > 500 ms and Torsades de Pointes ventricular tachycardia risk.'
          : 'QTc > 500 ms ve Torsades de Pointes ventriküler taşikardi riski.',
        management: isEn
          ? 'Obtain baseline and follow-up ECG; consider SSRIs with lower QTc liability such as sertraline.'
          : 'Bazal ve kontrol EKG takibi yapın; sertralin gibi QTc riski daha düşük SSRI seçeneklerini değerlendirin.',
        evidenceSource: 'CredibleMeds & Maudsley Guidelines'
      });
    }

    return built;
  }, [isEn]);

  // Mutable refs for Three.js loop to read latest React state without remounting
  const stateRef = useRef({
    selectedNodeId,
    hoveredNodeId,
    severityFilter,
    showFloorMarkers,
    settings,
    cameraFlying: false,
    camGoal: new THREE.Vector3(0, 6.2, 18.5),
    targetGoal: new THREE.Vector3(0, 2.2, 0)
  });

  useEffect(() => {
    stateRef.current.selectedNodeId = selectedNodeId;
    stateRef.current.hoveredNodeId = hoveredNodeId;
    stateRef.current.severityFilter = severityFilter;
    stateRef.current.showFloorMarkers = showFloorMarkers;
    stateRef.current.settings = settings;
  }, [selectedNodeId, hoveredNodeId, severityFilter, showFloorMarkers, settings]);

  // Focus camera gently when user selects a drug node
  useEffect(() => {
    const node = DRUG_NODES.find((n) => n.id === selectedNodeId);
    if (node) {
      _targetGoal.set(node.pos[0], node.pos[1], node.pos[2]);
      _camGoal.set(node.pos[0] * 0.72, node.pos[1] + 3.2, node.pos[2] + 9.2);
      stateRef.current.targetGoal.copy(_targetGoal);
      stateRef.current.camGoal.copy(_camGoal);
      stateRef.current.cameraFlying = true;
    }
  }, [selectedNodeId]);

  useEffect(() => {
    if (!autoTour) return;
    const id = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        const next = (prev + 1) % NARRATION_STEPS.length;
        const nodeId = NARRATION_STEPS[next].id;
        setSelectedNodeId(nodeId);
        setSelectedEdgeId(null);
        return next;
      });
    }, 6500);
    return () => window.clearInterval(id);
  }, [autoTour]);

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    setInspectMode('tour');
    setSelectedNodeId(NARRATION_STEPS[idx].id);
    setSelectedEdgeId(null);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let studio: ReturnType<typeof createStudioScene>;
    try {
      studio = createStudioScene(container, {
        backgroundColor: 0xf0f3f7,
        fogDensity: 0.014,
        fov: 44,
        cameraPosition: [0, 6.5, 19],
        minDistance: 6,
        maxDistance: 36,
        autoRotate: false
      });
    } catch {
      setWebglError(true);
      return;
    }

    const { scene, camera, renderer, controls, isSoftwareGl, dispose } = studio;
    controls.target.set(0, 2.2, 0);

    // Cancel scripted camera fly if user starts dragging
    const onControlsStart = () => {
      stateRef.current.cameraFlying = false;
    };
    controls.addEventListener('start', onControlsStart);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    // Stage floor
    const stageFloor = createClinicalStageFloor(15);
    scene.add(stageFloor);

    // Subtle cluster axis plaques on the floor
    const clusterMarkers: { label: string; pos: [number, number, number] }[] = [
      { label: isEn ? 'Renal & Lithium Axis' : 'Renal & Lityum Aksı', pos: [-6.6, 0.25, 3.2] },
      { label: isEn ? 'CYP1A2 / CYP3A4 Axis' : 'CYP1A2 / CYP3A4 Ekseni', pos: [0.8, 0.25, -5.2] },
      { label: isEn ? 'Serotonergic / CYP2D6' : 'Serotonerjik / CYP2D6', pos: [6.8, 0.25, 2.4] },
      { label: isEn ? 'Mood & QTc / GABA' : 'Duygudurum & QTc / GABA', pos: [1.5, 0.25, 2.8] }
    ];
    const clusterSprites: THREE.Sprite[] = [];
    clusterMarkers.forEach((cm) => {
      const sp = createNodeLabelSprite(cm.label, undefined, renderer, {
        bg: 'rgba(233, 238, 243, 0.85)',
        border: '#C9D4E0',
        textColor: '#3B4E5C',
        scale: 0.0115
      });
      sp.position.set(cm.pos[0], cm.pos[1], cm.pos[2]);
      scene.add(sp);
      clusterSprites.push(sp);
    });

    // Build 3D Drug Nodes
    const nodeEntries = new Map<
      string,
      {
        def: DrugNodeDef;
        group: THREE.Group;
        coreMesh: THREE.Mesh;
        ringMesh: THREE.Mesh;
        hitProxy: THREE.Mesh;
        label: THREE.Sprite;
        stemLine: THREE.Line;
      }
    >();
    const hitProxies: THREE.Mesh[] = [];

    localizedNodes.forEach((def) => {
      const comp = createCompositeNodeGroup({
        colorHex: def.color,
        ringColorHex: 0xaab7c4,
        radius: 0.46,
        isHub: def.id === 'lityum' || def.id === 'klozapin' || def.id === 'ssri_snri' || def.id === 'valproat'
      });
      comp.group.position.set(def.pos[0], def.pos[1], def.pos[2]);
      comp.hitProxy.userData = { nodeId: def.id };
      hitProxies.push(comp.hitProxy);
      scene.add(comp.group);

      // Vertical grounding drop line to stage floor
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(def.pos[0], def.pos[1] - 0.48, def.pos[2]),
        new THREE.Vector3(def.pos[0], 0.01, def.pos[2])
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xc2ceda,
        transparent: true,
        opacity: 0.55
      });
      const stemLine = new THREE.Line(lineGeo, lineMat);
      scene.add(stemLine);

      const label = createNodeLabelSprite(def.label, undefined, renderer, {
        scale: 0.0135
      });
      label.position.set(def.pos[0], def.pos[1] + 0.96, def.pos[2]);
      scene.add(label);

      nodeEntries.set(def.id, {
        def,
        group: comp.group,
        coreMesh: comp.coreMesh,
        ringMesh: comp.ringMesh,
        hitProxy: comp.hitProxy,
        label,
        stemLine
      });
    });

    // Build curved TubeGeometry edges + pulse beads
    const runtimeEdges = edgesData.map((edge) => {
      const a = DRUG_NODES.find((n) => n.id === edge.from)!;
      const b = DRUG_NODES.find((n) => n.id === edge.to)!;
      const pA = new THREE.Vector3(...a.pos);
      const pB = new THREE.Vector3(...b.pos);
      const mid = pA.clone().add(pB).multiplyScalar(0.5);
      const dist = pA.distanceTo(pB);
      mid.y += Math.min(2.6, dist * 0.24);

      const curve = new THREE.CatmullRomCurve3([pA, mid, pB]);
      const tubeGeo = new THREE.TubeGeometry(
        curve,
        28,
        edge.severity === 'contraindicated' ? 0.055 : 0.04,
        8,
        false
      );
      const colorHex = getSeverityColorHex(edge.severity);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: colorHex,
        roughness: 0.35,
        metalness: 0.25,
        transparent: true,
        opacity: 0.85
      });
      const mesh = new THREE.Mesh(tubeGeo, tubeMat);
      scene.add(mesh);

      const beadGeo = new THREE.SphereGeometry(0.11, 10, 10);
      const beadMat = new THREE.MeshBasicMaterial({ color: colorHex });
      const pulseBead = new THREE.Mesh(beadGeo, beadMat);
      scene.add(pulseBead);

      return { ...edge, curve, mesh, pulseBead };
    });

    // Pre-compile shaders on hardware GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting setup (Layer 1 hit proxies only)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastHoverCheck = 0;

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved > 6) return; // drag/orbit, not a click
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData?.nodeId as string | undefined;
        if (hitId) {
          setSelectedNodeId(hitId);
          setSelectedEdgeId(null);
          setInspectMode('node');
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 45) return;
      lastHoverCheck = now;
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData?.nodeId as string | undefined;
        renderer.domElement.style.cursor = 'pointer';
        if (id !== stateRef.current.hoveredNodeId) {
          setHoveredNodeId(id ?? null);
        }
      } else {
        renderer.domElement.style.cursor = 'grab';
        if (stateRef.current.hoveredNodeId !== null) {
          setHoveredNodeId(null);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    // Responsive ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 320);
        const h = Math.max(entry.contentRect.height, 320);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Animation loop
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let simTime = 0;

    const registerTimer = (id: number) => {
      frameId = id;
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.08);
      const st = stateRef.current;

      if (!st.settings.isPaused) {
        simTime += dt * st.settings.simSpeed;
      }

      // Smooth damped camera target focus
      if (st.cameraFlying) {
        const dampLambda = 4.2;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, st.camGoal.x, dampLambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, st.camGoal.y, dampLambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, st.camGoal.z, dampLambda, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, st.targetGoal.x, dampLambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, st.targetGoal.y, dampLambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, st.targetGoal.z, dampLambda, dt);

        if (
          camera.position.distanceTo(st.camGoal) < 0.08 &&
          controls.target.distanceTo(st.targetGoal) < 0.05
        ) {
          st.cameraFlying = false;
        }
      }

      controls.autoRotate = st.settings.autoRotate;
      controls.autoRotateSpeed = 0.7 * st.settings.simSpeed;
      controls.update();

      clusterSprites.forEach((sp) => {
        sp.visible = st.settings.showLabels && st.showFloorMarkers;
      });

      // Identify directly connected node IDs for the active selected node
      const activeId = st.selectedNodeId;
      const connectedToActive = new Set<string>([activeId]);
      runtimeEdges.forEach((e) => {
        const sevOk = st.severityFilter === 'all' || e.severity === st.severityFilter;
        if (!sevOk) return;
        if (e.from === activeId) connectedToActive.add(e.to);
        if (e.to === activeId) connectedToActive.add(e.from);
      });

      // Animate nodes gently and adjust visual emphasis
      nodeEntries.forEach((entry, id) => {
        const isSel = id === activeId;
        const isHov = id === st.hoveredNodeId;
        const isLinked = connectedToActive.has(id);

        const targetScale = isSel ? 1.24 : isHov ? 1.14 : isLinked ? 1.0 : 0.78;
        const nextScale = THREE.MathUtils.damp(entry.group.scale.x, targetScale, 8, dt);
        entry.group.scale.setScalar(nextScale);

        if (!st.settings.isPaused) {
          entry.ringMesh.rotation.z += dt * (isSel ? 0.9 : 0.35) * st.settings.simSpeed;
          entry.coreMesh.rotation.y += dt * (isSel ? 0.45 : 0.15) * st.settings.simSpeed;
        }
        entry.group.position.y = entry.def.pos[1] + Math.sin(simTime * 1.4 + entry.def.pos[0]) * 0.08;
        entry.label.position.y = entry.group.position.y + 0.96 * nextScale;
        entry.label.visible = st.settings.showLabels;

        const mat = entry.coreMesh.material as THREE.MeshPhysicalMaterial;
        mat.opacity = isLinked ? 1.0 : 0.45;
        mat.transparent = !isLinked;
        (entry.label.material as THREE.SpriteMaterial).opacity = isLinked ? 1.0 : 0.38;
      });

      // Animate edges & travel beads
      runtimeEdges.forEach((edge, i) => {
        const sevOk = st.severityFilter === 'all' || edge.severity === st.severityFilter;
        const involvesActive = edge.from === activeId || edge.to === activeId;
        const showEdge = sevOk;

        if (edge.mesh) {
          edge.mesh.visible = showEdge;
          const mat = edge.mesh.material as THREE.MeshStandardMaterial;
          mat.opacity = involvesActive ? 0.95 : 0.18;
        }
        if (edge.pulseBead) {
          edge.pulseBead.visible = showEdge && involvesActive && !st.settings.isPaused;
          if (edge.pulseBead.visible && edge.curve) {
            const u = (simTime * 0.38 + i * 0.19) % 1;
            edge.curve.getPointAt(u, _tmpVecA);
            edge.pulseBead.position.copy(_tmpVecA);
          }
        }
      });

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, registerTimer);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      scheduleAfterDraw(renderer, tick, registerTimer);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      dispose();
    };
  }, [edgesData, localizedNodes]);

  const activeNode = localizedNodes.find((n) => n.id === selectedNodeId) || localizedNodes[0];
  const activeConnections = useMemo(() => {
    return edgesData.filter((e) => {
      const sevOk = severityFilter === 'all' || e.severity === severityFilter;
      return sevOk && (e.from === selectedNodeId || e.to === selectedNodeId);
    });
  }, [edgesData, selectedNodeId, severityFilter]);

  const focusedEdge = useMemo(() => {
    if (selectedEdgeId) {
      return activeConnections.find((e) => e.id === selectedEdgeId) || activeConnections[0] || null;
    }
    return activeConnections[0] || null;
  }, [activeConnections, selectedEdgeId]);

  if (webglError) {
    return (
      <div className="p-8 bg-white border border-[#D5DEE7] rounded-2xl text-center space-y-3">
        <ShieldAlert className="w-8 h-8 text-[#1B2A41] mx-auto" />
        <h3 className="font-serif font-semibold text-lg text-[#0F1C2E]">
          {isEn ? '3D WebGL View Could Not Be Initialized' : '3D WebGL Görünümü Başlatılamadı'}
        </h3>
        <p className="text-sm text-[#4E616E] max-w-md mx-auto">
          {isEn
            ? 'WebGL hardware acceleration may be disabled in your browser. You can switch to the classic drug interaction tables.'
            : 'Tarayıcınızda WebGL donanım desteği devre dışı olabilir. Klasik ilaç etkileşim tablolarına geçebilirsiniz.'}
        </p>
        {onOpenClassicInteractions && (
          <button
            type="button"
            onClick={onOpenClassicInteractions}
            className="px-4 py-2 bg-[#1B2A41] text-white text-xs font-medium rounded-lg cursor-pointer"
          >
            {isEn ? 'Open Classic Interaction Tool' : 'Klasik Etkileşim Aracını Aç'}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-[600px] sm:h-[660px] rounded-2xl border border-[#D5DEE7] bg-[#F0F3F7] overflow-hidden select-none">
      <div ref={mountRef} className="w-full h-full" />

      <ExperimentalHud
        steps={narrationSteps}
        activeStepIndex={activeStepIndex}
        onSelectStep={handleSelectStep}
        autoTour={autoTour}
        onToggleAutoTour={() => setAutoTour((v) => !v)}
        selectedInspection={
          inspectMode === 'node'
            ? {
                eyebrow: isEn
                  ? `${activeNode.groupLabel} · ${activeConnections.length} Selected Link(s) (Summary)`
                  : `${activeNode.groupLabel} · ${activeConnections.length} Seçili Bağlantı (Özet)`,
                title: activeNode.label,
                description: focusedEdge
                  ? `${focusedEdge.title}: ${focusedEdge.mechanism}`
                  : isEn
                    ? 'No direct critical link for this molecule under the selected severity filter.'
                    : 'Seçili şiddet filtresinde bu molekül için doğrudan kritik bağlantı yok.',
                highlightNote: focusedEdge
                  ? isEn
                    ? `${focusedEdge.management} (Note: Summary educational network; verify prescribing decisions against official product labeling/interaction databases.)`
                    : `${focusedEdge.management} (Not: Özet eğitim ağıdır; reçete kararı güncel KÜB/etkileşim veritabanı ile doğrulanmalıdır.)`
                  : undefined,
                onClear: () => setInspectMode('tour')
              }
            : null
        }
        settings={settings}
        onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
        onResetCamera={() => {
          setSeverityFilter('all');
          setSelectedEdgeId(null);
          setInspectMode('tour');
          stateRef.current.targetGoal.set(0, 2.2, 0);
          stateRef.current.camGoal.set(0, 6.5, 19);
          stateRef.current.cameraFlying = true;
        }}
        footerAction={
          <div className="border-t border-[#D5DEE7] pt-2 space-y-2">
            {activeConnections.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {activeConnections.map((conn) => {
                  const peerId = conn.from === activeNode.id ? conn.to : conn.from;
                  const peer = localizedNodes.find((n) => n.id === peerId);
                  const isSelected = focusedEdge?.id === conn.id;
                  const isContra = conn.severity === 'contraindicated';
                  return (
                    <button
                      key={conn.id}
                      type="button"
                      onClick={() => {
                        setSelectedEdgeId(conn.id);
                        setInspectMode('node');
                      }}
                      className={`px-2 py-1 text-[11px] font-medium rounded-md border transition-colors cursor-pointer ${
                        isSelected
                          ? isContra
                            ? 'bg-[#8c2d29] text-white border-[#8c2d29]'
                            : 'bg-[#1B2A41] text-white border-[#1B2A41]'
                          : 'bg-[#F7F8F6] text-[#0F1C2E] border-[#D5DEE7] hover:border-[#AAB7C4]'
                      }`}
                    >
                      {peer?.label} · {getSeverityLabel(conn.severity, isEn)}
                    </button>
                  );
                })}
              </div>
            )}
            {onOpenClassicInteractions && (
              <button
                type="button"
                onClick={onOpenClassicInteractions}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B2A41] hover:underline underline-offset-4 cursor-pointer"
              >
                <span>
                  {isEn ? 'Switch to Classic Interaction Table' : 'Klasik Etkileşim Tablosuna Geç'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        }
        parameterControls={
          <>
            <div className="flex items-center gap-2">
              <label htmlFor="drug-3d-select" className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                {isEn ? 'Molecule:' : 'Molekül:'}
              </label>
              <select
                id="drug-3d-select"
                value={selectedNodeId}
                onChange={(e) => {
                  setSelectedNodeId(e.target.value);
                  setSelectedEdgeId(null);
                  setInspectMode('node');
                }}
                className="text-xs font-medium text-[#0F1C2E] bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#1B2A41]"
              >
                {localizedNodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1 bg-[#F7F8F6] p-1 rounded-lg border border-[#D5DEE7] overflow-x-auto max-w-full">
              {(
                [
                  { id: 'all', label: isEn ? 'All' : 'Tümü' },
                  { id: 'contraindicated', label: isEn ? 'Contraindicated' : 'Kontrendike' },
                  { id: 'major', label: isEn ? 'Major' : 'Majör' },
                  { id: 'moderate', label: isEn ? 'Moderate' : 'Orta' }
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSeverityFilter(item.id)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    severityFilter === item.id
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </>
        }
        extraVisualControls={
          <button
            type="button"
            onClick={() => setShowFloorMarkers((v) => !v)}
            className={`px-2.5 py-1.5 text-[11px] font-medium rounded-lg border transition-colors cursor-pointer ${
              showFloorMarkers
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-[#F7F8F6] text-[#4E616E] border-[#D5DEE7]'
            }`}
          >
            {isEn
              ? `Floor Cluster Labels: ${showFloorMarkers ? 'On' : 'Off'}`
              : `Zemin Küme Yazıları: ${showFloorMarkers ? 'Açık' : 'Kapalı'}`}
          </button>
        }
      />
    </div>
  );
};
