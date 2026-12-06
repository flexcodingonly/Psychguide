import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowRight, Layers, ShieldAlert } from 'lucide-react';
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
import { UserPortalMode, NavSection } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';

type MindLayer = 'phenomenology' | 'mechanism' | 'intervention';
type MindAxis = 'all' | 'mood' | 'anxiety' | 'psychodynamic' | 'treatment';

interface MindNodeDef {
  id: string;
  label: string;
  sublabel: string;
  layer: MindLayer;
  axis: Exclude<MindAxis, 'all'>;
  basePos: [number, number, number];
  color: number;
  summary: string;
  portalTarget?: { portal: UserPortalMode; section?: NavSection; targetId?: string };
}

interface MindLinkDef {
  from: string;
  to: string;
  relation: string;
}

const MIND_NODES: MindNodeDef[] = [
  // Layer 1: Klinik Fenomenoloji & Tanılar (Upper Plane, Y = +3.0)
  {
    id: 'depresyon',
    label: 'Depresyon',
    sublabel: 'Duygudurum · DSM-5-TR',
    layer: 'phenomenology',
    axis: 'mood',
    basePos: [-5.8, 3.0, 2.2],
    color: 0x1b2a41,
    summary: 'Çökkün duygudurum, anhedoni, uyku-iştah değişimleri ve bilişsel yavaşlama ile seyreden klinik sendrom.',
    portalTarget: { portal: 'patient', targetId: 'depresyon' }
  },
  {
    id: 'bipolar',
    label: 'Bipolar Bozukluk',
    sublabel: 'İki Uçlu Spektrum',
    layer: 'phenomenology',
    axis: 'mood',
    basePos: [-2.4, 3.3, 5.2],
    color: 0x263f5e,
    summary: 'Depresif dönemler ile azalmış uyku ihtiyacı, enerji artışı ve taşkınlık (mani/hipomani) dönemleri.',
    portalTarget: { portal: 'patient', targetId: 'bipolar' }
  },
  {
    id: 'anksiyete',
    label: 'Yaygın Anksiyete',
    sublabel: 'Kaygı Spektrumu',
    layer: 'phenomenology',
    axis: 'anxiety',
    basePos: [4.6, 3.0, 3.2],
    color: 0x1b2a41,
    summary: 'Denetlenmesi güç beklenti endişesi, otonomik uyarılmışlık, kas gerginliği ve odaklanma güçlüğü.',
    portalTarget: { portal: 'patient', targetId: 'anksiyete' }
  },
  {
    id: 'okb',
    label: 'OKB',
    sublabel: 'Takıntı & Zorlantı',
    layer: 'phenomenology',
    axis: 'anxiety',
    basePos: [6.4, 3.1, -1.6],
    color: 0x334d6d,
    summary: 'İstem dışı zorlayıcı düşünceler (obsesyon) ve kaygıyı azaltmaya yönelik ritüel davranışlar.',
    portalTarget: { portal: 'patient', targetId: 'okb' }
  },
  {
    id: 'tssb',
    label: 'TSSB & Travma',
    sublabel: 'Stres İlişkili',
    layer: 'phenomenology',
    axis: 'anxiety',
    basePos: [2.2, 3.2, -5.0],
    color: 0x455d7a,
    summary: 'Travmatik anıların yeniden yaşantılanması, kaçınma ve aşırı uyarılmışlık yanıtı.',
    portalTarget: { portal: 'patient', targetId: 'tssb' }
  },
  {
    id: 'borderline',
    label: 'Borderline Dinamik',
    sublabel: 'Kişilik & Bağlanma',
    layer: 'phenomenology',
    axis: 'psychodynamic',
    basePos: [-4.0, 3.0, -4.6],
    color: 0x5c2b29,
    summary: 'Terk edilme hassasiyeti, duygulanım düzensizliği, kimlik dağınıklığı ve yoğun ilişki dalgalanmaları.',
    portalTarget: { portal: 'psychodynamic', targetId: '6' }
  },

  // Layer 2: Nörobiyoloji & Psikodinamik Çekirdek (Middle Plane, Y = 0.0)
  {
    id: 'monoamin_hpa',
    label: 'Serotonin & HPA Ekseni',
    sublabel: 'Nöroendokrin Mekanizma',
    layer: 'mechanism',
    axis: 'mood',
    basePos: [-3.2, 0.0, 2.2],
    color: 0x2d4a6e,
    summary: 'Sinaptik 5-HT/NE azalması, kortizol ekseni aşırı aktivasyonu ve hipokampal BDNF düşüşü.'
  },
  {
    id: 'amigdala_cstc',
    label: 'Amigdala & CSTC Döngüsü',
    sublabel: 'Kortiko-Striato-Talamik',
    layer: 'mechanism',
    axis: 'anxiety',
    basePos: [4.2, 0.0, 0.8],
    color: 0x2d4a6e,
    summary: 'Tehdit algısı aşırı duyarlılığı (amigdala) ve takıntı döngüsünü sürdüren prefrontal-striatal devre.'
  },
  {
    id: 'bolme_yansitma',
    label: 'Bölme & Yansıtma',
    sublabel: 'Ego Savunma Katmanı',
    layer: 'mechanism',
    axis: 'psychodynamic',
    basePos: [-3.4, 0.0, -2.6],
    color: 0x4a5568,
    summary: 'Katlanılamayan içsel çatışmaların "tamamen iyi / tamamen kötü" kutuplarına bölünerek dışsallaştırılması.',
    portalTarget: { portal: 'psychodynamic', targetId: '4' }
  },
  {
    id: 'tekrarlama',
    label: 'Tekrarlama Zorlantısı',
    sublabel: 'Bilinçdışı İlişki Şablonu',
    layer: 'mechanism',
    axis: 'psychodynamic',
    basePos: [0.4, 0.0, -4.2],
    color: 0x4a5568,
    summary: 'Çözümlenmemiş erken dönem bağlanma örüntülerinin yetişkin ilişkilerde yeniden sahnelenmesi.',
    portalTarget: { portal: 'psychodynamic', targetId: '1' }
  },

  // Layer 3: Terapötik Müdahaleler (Lower Plane, Y = -3.0)
  {
    id: 'ssri_tedavi',
    label: 'SSRI / SNRI Farmakoterapi',
    sublabel: 'Sinaptik Plastisite',
    layer: 'intervention',
    axis: 'treatment',
    basePos: [0.2, -3.0, 3.0],
    color: 0x1b2a41,
    summary: 'SERT/NET inhibisyonu ile 2-6 hafta içinde reseptör adaptasyonu ve nörotrofik iyileşme.',
    portalTarget: { portal: 'professional', section: 'treatments' }
  },
  {
    id: 'lityum_stab',
    label: 'Lityum & Stabilizatörler',
    sublabel: 'İntraselüler Sinyal Regülasyonu',
    layer: 'intervention',
    axis: 'treatment',
    basePos: [-5.2, -3.0, 3.6],
    color: 0x1b2a41,
    summary: 'GSK-3β ve inozitol yolakları dahil hücre içi sinyalleme üzerinden duygudurum salınımlarını azaltır; seçilmiş bipolar olgularda intihar riskini azaltıcı kanıta sahiptir.',
    portalTarget: { portal: 'professional', section: 'treatments' }
  },
  {
    id: 'bdt_erp',
    label: 'BDT & Maruz Bırakma (ERP)',
    sublabel: 'Bilişsel Yeniden Yapılandırma',
    layer: 'intervention',
    axis: 'treatment',
    basePos: [5.4, -3.0, 1.4],
    color: 0x263f5e,
    summary: 'Felaketleştirici şemaların sınanması ve kaçınma döngüsünün kırılarak amigdala sönümlenmesi.',
    portalTarget: { portal: 'patient', targetId: 'terapiler' }
  },
  {
    id: 'psikodinamik_terapi',
    label: 'Psikodinamik & Aktarım Odaklı',
    sublabel: 'İçgörü ve Bütünleşme',
    layer: 'intervention',
    axis: 'treatment',
    basePos: [-1.8, -3.0, -3.6],
    color: 0x3b526b,
    summary: 'Aktarım ilişkisi içinde savunmaların fark edilmesi ve bütünleşmiş benlik kapasitesinin gelişimi.',
    portalTarget: { portal: 'psychodynamic' }
  }
];

const MIND_LINKS: MindLinkDef[] = [
  { from: 'depresyon', to: 'monoamin_hpa', relation: 'Nörokimyasal Eksen' },
  { from: 'depresyon', to: 'tekrarlama', relation: 'İçe Yöneltilmiş Öfke' },
  { from: 'bipolar', to: 'monoamin_hpa', relation: 'Duygudurum Salınımı' },
  { from: 'anksiyete', to: 'amigdala_cstc', relation: 'Tehdit Devresi' },
  { from: 'okb', to: 'amigdala_cstc', relation: 'CSTC Döngüsü' },
  { from: 'tssb', to: 'amigdala_cstc', relation: 'Hipervijilans' },
  { from: 'tssb', to: 'tekrarlama', relation: 'Travma Tekrarı' },
  { from: 'borderline', to: 'bolme_yansitma', relation: 'İlkel Savunma' },
  { from: 'borderline', to: 'tekrarlama', relation: 'Bağlanma Kırılması' },
  { from: 'monoamin_hpa', to: 'ssri_tedavi', relation: 'Reseptör Modülasyonu' },
  { from: 'monoamin_hpa', to: 'lityum_stab', relation: 'Hücresel Stabilizasyon' },
  { from: 'amigdala_cstc', to: 'ssri_tedavi', relation: 'Anksiyolitik Etki' },
  { from: 'amigdala_cstc', to: 'bdt_erp', relation: 'Sönümlenme (Extinction)' },
  { from: 'bolme_yansitma', to: 'psikodinamik_terapi', relation: 'Aktarım Analizi' },
  { from: 'tekrarlama', to: 'psikodinamik_terapi', relation: 'Çalışarak Aşma (Working Through)' },
  { from: 'depresyon', to: 'bdt_erp', relation: 'Davranışsal Aktivasyon' },
  { from: 'bipolar', to: 'lityum_stab', relation: 'Birinci Basamak Profilaksi' }
];

const NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'all',
    title: '3 Katmanlı Bütüncül Psikiyatri Ağı (Kavramsal Harita)',
    subtitle: 'Fenomenoloji → Mekanizma → Müdahale · Eğitim Modeli',
    body: 'Üst düzlem klinik sendromları, orta düzlem nörobiyolojik ve psikodinamik kavramsal çekirdeği, alt düzlem ise kanıta dayalı tedavileri gösterir.',
    clinicalNote: 'Eğitim amaçlı kavramsal haritadır; herhangi bir düğüme tıklayarak ilişkili ekseni inceleyebilirsiniz.'
  },
  {
    id: 'mood',
    title: 'Duygudurum Spektrumu Ekseni',
    subtitle: 'Depresyon, Bipolar & HPA / Monoamin Etkileşimi',
    body: 'Çökkünlük ve mani kutupları; serotonin/norepinefrin dengesi, HPA kortizol yükü ve GSK-3β hücre içi yolaklarıyla bağlantılıdır.',
    clinicalNote: 'SSRI ve lityum gibi ajanlar yalnızca semptomu değil alt katmandaki sinaptik plastisiteyi hedefler.'
  },
  {
    id: 'anxiety',
    title: 'Kaygı, OKB & Tehdit Devresi',
    subtitle: 'Amigdala & CSTC Geri Besleme Ağları',
    body: 'Yaygın anksiyete, OKB ve travma; tehdit algısı aşırı duyarlılığı (amigdala) ile kortiko-striatal takıntı döngülerine dayanır.',
    clinicalNote: 'BDT ve Maruz Bırakma (ERP) amigdala sönümlenmesini sağlayarak farmakoterapiyle sinerji oluşturur.'
  },
  {
    id: 'psychodynamic',
    title: 'Psikodinamik Çekirdek & Savunmalar',
    subtitle: 'Bölme, Yansıtma & Tekrarlama Zorlantısı',
    body: 'Kişilik organizasyonu ve erken bağlanma kırılmaları, bilinçdışı tekrarlama şablonları ile aktarımı şekillendirir.',
    clinicalNote: 'Aktarım odaklı ve psikodinamik terapi bu örtük örüntüleri çalışarak bütünleşmiş benlik kapasitesi kazandırır.'
  }
];

const EN_MIND_NODE_TEXT: Record<string, { label: string; sublabel: string; summary: string }> = {
  depresyon: {
    label: 'Depression',
    sublabel: 'Mood · DSM-5-TR',
    summary: 'Clinical syndrome marked by depressed mood, anhedonia, sleep–appetite shifts, and psychomotor/cognitive slowing.'
  },
  bipolar: {
    label: 'Bipolar Disorder',
    sublabel: 'Bipolar Spectrum',
    summary: 'Depressive episodes alternating with mania or hypomania featuring reduced need for sleep, surging energy, and elevated drive.'
  },
  anksiyete: {
    label: 'Generalized Anxiety',
    sublabel: 'Anxiety Spectrum',
    summary: 'Difficult-to-control anticipatory worry, autonomic hyperarousal, muscle tension, and impaired concentration.'
  },
  okb: {
    label: 'OCD',
    sublabel: 'Obsession & Compulsion',
    summary: 'Intrusive distressing thoughts (obsessions) paired with repetitive rituals aimed at reducing anxiety.'
  },
  tssb: {
    label: 'PTSD & Trauma',
    sublabel: 'Stress-Related',
    summary: 'Re-experiencing traumatic memories, avoidance, negative mood shifts, and persistent hyperarousal.'
  },
  borderline: {
    label: 'Borderline Dynamics',
    sublabel: 'Personality & Attachment',
    summary: 'Abandonment sensitivity, affective instability, identity diffusion, and intense relational oscillations.'
  },
  monoamin_hpa: {
    label: 'Serotonin & HPA Axis',
    sublabel: 'Neuroendocrine Mechanism',
    summary: 'Reduced synaptic 5-HT/NE signaling, HPA cortisol axis overactivation, and decreased hippocampal BDNF.'
  },
  amigdala_cstc: {
    label: 'Amygdala & CSTC Loop',
    sublabel: 'Cortico-Striato-Thalamic',
    summary: 'Hypersensitive threat appraisal (amygdala) and prefrontal–striatal circuitry sustaining compulsive cycles.'
  },
  bolme_yansitma: {
    label: 'Splitting & Projection',
    sublabel: 'Ego Defense Layer',
    summary: 'Polarizing unbearable internal conflicts into "all-good / all-bad" extremes and externalizing them.'
  },
  tekrarlama: {
    label: 'Repetition Compulsion',
    sublabel: 'Unconscious Relational Template',
    summary: 'Re-enacting unresolved early attachment templates within adult interpersonal relationships.'
  },
  ssri_tedavi: {
    label: 'SSRI / SNRI Pharmacotherapy',
    sublabel: 'Synaptic Plasticity',
    summary: 'SERT/NET inhibition driving receptor adaptation and neurotrophic recovery over 2–6 weeks.'
  },
  lityum_stab: {
    label: 'Lithium & Stabilizers',
    sublabel: 'Intracellular Signaling Regulation',
    summary: 'Dampens mood oscillations via intracellular signaling (GSK-3β and inositol pathways); reduces suicide risk in selected bipolar patients.'
  },
  bdt_erp: {
    label: 'CBT & Exposure (ERP)',
    sublabel: 'Cognitive Restructuring',
    summary: 'Testing catastrophic appraisals and breaking avoidance cycles to promote amygdala fear extinction.'
  },
  psikodinamik_terapi: {
    label: 'Psychodynamic & Transference-Focused',
    sublabel: 'Insight & Integration',
    summary: 'Recognizing defenses within transference to cultivate an integrated sense of self.'
  }
};

const EN_NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'all',
    title: '3-Layer Integrative Psychiatry Network (Conceptual Map)',
    subtitle: 'Phenomenology → Mechanism → Intervention · Educational Model',
    body: 'The upper plane represents clinical syndromes, the middle plane neurobiological and psychodynamic mechanisms, and the lower plane evidence-based treatments.',
    clinicalNote: 'Educational conceptual map; click any node to explore its connected clinical axis.'
  },
  {
    id: 'mood',
    title: 'Mood Spectrum Axis',
    subtitle: 'Depression, Bipolar & HPA / Monoamine Interaction',
    body: 'Depressive and manic poles link with serotonin/norepinephrine balance, HPA cortisol load, and intracellular GSK-3β pathways.',
    clinicalNote: 'Agents such as SSRIs and lithium target underlying synaptic plasticity, not merely surface symptoms.'
  },
  {
    id: 'anxiety',
    title: 'Anxiety, OCD & Threat Circuit',
    subtitle: 'Amygdala & CSTC Feedback Networks',
    body: 'Generalized anxiety, OCD, and trauma involve hyperreactive threat detection (amygdala) and cortico-striatal obsessive loops.',
    clinicalNote: 'CBT and Exposure and Response Prevention (ERP) facilitate amygdala extinction alongside pharmacotherapy.'
  },
  {
    id: 'psychodynamic',
    title: 'Psychodynamic Core & Defenses',
    subtitle: 'Splitting, Projection & Repetition Compulsion',
    body: 'Personality organization and early attachment ruptures shape unconscious repetition templates and transference.',
    clinicalNote: 'Transference-focused and psychodynamic therapy work through implicit patterns toward ego integration.'
  }
];

interface MindMap3DSceneProps {
  onNavigatePortal?: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
}

export const MindMap3DScene: React.FC<MindMap3DSceneProps> = ({ onNavigatePortal }) => {
  const { isEn } = useLanguage();
  const narrationSteps = isEn ? EN_NARRATION_STEPS : NARRATION_STEPS;
  const localizedNodes = useMemo(
    () =>
      MIND_NODES.map((n) =>
        isEn && EN_MIND_NODE_TEXT[n.id]
          ? {
              ...n,
              label: EN_MIND_NODE_TEXT[n.id].label,
              sublabel: EN_MIND_NODE_TEXT[n.id].sublabel,
              summary: EN_MIND_NODE_TEXT[n.id].summary
            }
          : n
      ),
    [isEn]
  );

  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);
  const [selectedId, setSelectedId] = useState<string>('depresyon');
  const [tourMode, setTourMode] = useState<'tour' | 'node'>('tour');
  const [axisFilter, setAxisFilter] = useState<MindAxis>('all');
  const [layerSpread, setLayerSpread] = useState<number>(100);
  const [cameraPreset, setCameraPreset] = useState<'overview' | 'top' | 'profile'>('overview');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [autoTour, setAutoTour] = useState<boolean>(false);
  const [settings, setSettings] = useState<SharedSceneSettings>({
    showLabels: true,
    autoRotate: false,
    simSpeed: 1.0,
    isPaused: false
  });

  const stateRef = useRef({
    selectedId,
    axisFilter,
    layerSpread,
    settings,
    cameraFlying: false,
    camGoal: new THREE.Vector3(10.5, 4.8, 15.5),
    targetGoal: new THREE.Vector3(0, 0, 0)
  });

  useEffect(() => {
    stateRef.current.selectedId = selectedId;
    stateRef.current.axisFilter = axisFilter;
    stateRef.current.layerSpread = layerSpread;
    stateRef.current.settings = settings;
  }, [selectedId, axisFilter, layerSpread, settings]);

  const applyCameraPreset = (preset: 'overview' | 'top' | 'profile') => {
    setCameraPreset(preset);
    if (preset === 'overview') {
      stateRef.current.camGoal.set(10.5, 4.8, 15.5);
      stateRef.current.targetGoal.set(0, 0, 0);
    } else if (preset === 'top') {
      stateRef.current.camGoal.set(0.2, 18.5, 4.5);
      stateRef.current.targetGoal.set(0, 0, 0);
    } else {
      stateRef.current.camGoal.set(18.5, 0.8, 0.2);
      stateRef.current.targetGoal.set(0, 0, 0);
    }
    stateRef.current.cameraFlying = true;
  };

  const applyTourStep = (idx: number) => {
    setActiveStepIndex(idx);
    setTourMode('tour');
    const step = NARRATION_STEPS[idx];
    const ax = step.id as MindAxis;
    setAxisFilter(ax);
    if (ax === 'all') {
      setSelectedId('depresyon');
      stateRef.current.camGoal.set(10.5, 4.8, 15.5);
      stateRef.current.targetGoal.set(0, 0, 0);
    } else if (ax === 'mood') {
      setSelectedId('monoamin_hpa');
      stateRef.current.camGoal.set(-10.5, 4.2, 11.2);
      stateRef.current.targetGoal.set(-3.2, 0.2, 2.5);
    } else if (ax === 'anxiety') {
      setSelectedId('amigdala_cstc');
      stateRef.current.camGoal.set(11.2, 4.2, 9.5);
      stateRef.current.targetGoal.set(4.2, 0.4, 0.6);
    } else {
      setSelectedId('bolme_yansitma');
      stateRef.current.camGoal.set(-9.5, 3.8, -11.2);
      stateRef.current.targetGoal.set(-2.4, 0.2, -3.4);
    }
    stateRef.current.cameraFlying = true;
  };

  useEffect(() => {
    if (!autoTour) return;
    const id = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        const next = (prev + 1) % NARRATION_STEPS.length;
        const ax = NARRATION_STEPS[next].id as MindAxis;
        setAxisFilter(ax);
        if (ax === 'all') setSelectedId('depresyon');
        if (ax === 'mood') setSelectedId('monoamin_hpa');
        if (ax === 'anxiety') setSelectedId('amigdala_cstc');
        if (ax === 'psychodynamic') setSelectedId('bolme_yansitma');
        return next;
      });
    }, 6500);
    return () => window.clearInterval(id);
  }, [autoTour]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let studio: ReturnType<typeof createStudioScene>;
    try {
      studio = createStudioScene(container, {
        backgroundColor: 0xf0f3f7,
        fogDensity: 0.012,
        fov: 45,
        cameraPosition: [10.5, 4.8, 15.5],
        minDistance: 6,
        maxDistance: 34
      });
    } catch {
      setWebglError(true);
      return;
    }

    const { scene, camera, renderer, controls, isSoftwareGl, dispose } = studio;
    controls.target.set(0, 0, 0);

    const onControlsStart = () => {
      stateRef.current.cameraFlying = false;
    };
    controls.addEventListener('start', onControlsStart);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    // Lower stage floor below bottom intervention plane
    const stageFloor = createClinicalStageFloor(14);
    stageFloor.position.y = -4.6;
    scene.add(stageFloor);

    // 3 translucent architectural elevation planes for the 3 clinical layers
    const planeConfigs: { layer: MindLayer; title: string; y: number }[] = [
      {
        layer: 'phenomenology',
        title: isEn ? 'Layer 1 · Clinical Phenomenology' : 'Katman 1 · Klinik Fenomenoloji',
        y: 3.0
      },
      {
        layer: 'mechanism',
        title: isEn ? 'Layer 2 · Neurobiology & Defenses' : 'Katman 2 · Nörobiyoloji & Savunmalar',
        y: 0.0
      },
      {
        layer: 'intervention',
        title: isEn ? 'Layer 3 · Therapeutic Interventions' : 'Katman 3 · Terapötik Müdahale',
        y: -3.0
      }
    ];

    const layerRings = planeConfigs.map((cfg) => {
      const ringGeo = new THREE.RingGeometry(7.8, 7.86, 80);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xaab7c4,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = cfg.y;
      scene.add(ring);

      const label = createNodeLabelSprite(cfg.title, undefined, renderer, {
        bg: 'rgba(233, 238, 243, 0.9)',
        border: '#C9D4E0',
        textColor: '#1B2A41',
        scale: 0.011
      });
      label.position.set(-7.6, cfg.y + 0.35, -3.5);
      scene.add(label);

      return { ...cfg, ring, label };
    });

    // Build Mind Map Nodes
    const hitProxies: THREE.Mesh[] = [];
    const nodeEntries = new Map<
      string,
      {
        def: MindNodeDef;
        group: THREE.Group;
        coreMesh: THREE.Mesh;
        ringMesh: THREE.Mesh;
        label: THREE.Sprite;
        currentY: number;
      }
    >();

    localizedNodes.forEach((def) => {
      const comp = createCompositeNodeGroup({
        colorHex: def.color,
        ringColorHex: 0xaab7c4,
        radius: 0.48,
        isHub: def.layer === 'mechanism'
      });
      comp.group.position.set(def.basePos[0], def.basePos[1], def.basePos[2]);
      comp.hitProxy.userData = { nodeId: def.id };
      hitProxies.push(comp.hitProxy);
      scene.add(comp.group);

      const label = createNodeLabelSprite(def.label, undefined, renderer, {
        scale: 0.0135
      });
      label.position.set(def.basePos[0], def.basePos[1] + 0.92, def.basePos[2]);
      scene.add(label);

      nodeEntries.set(def.id, {
        def,
        group: comp.group,
        coreMesh: comp.coreMesh,
        ringMesh: comp.ringMesh,
        label,
        currentY: def.basePos[1]
      });
    });

    // Dynamic Straight/Curved Link Lines (updated smoothly as layerSpread changes)
    const linkEntries = MIND_LINKS.map((link) => {
      const pts = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: 0x1b2a41,
        transparent: true,
        opacity: 0.65
      });
      const line = new THREE.Line(geo, mat);
      scene.add(line);
      return { link, line, geo, mat };
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData?.nodeId as string | undefined;
        if (id) {
          setSelectedId(id);
          setTourMode('node');
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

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

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    const registerTimer = (id: number) => {
      frameId = id;
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.08);
      const st = stateRef.current;
      const spreadFactor = st.layerSpread / 100;

      if (st.cameraFlying) {
        const k = 4.5;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, st.camGoal.x, k, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, st.camGoal.y, k, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, st.camGoal.z, k, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, st.targetGoal.x, k, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, st.targetGoal.y, k, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, st.targetGoal.z, k, dt);
        if (camera.position.distanceTo(st.camGoal) < 0.08) {
          st.cameraFlying = false;
        }
      }
      controls.autoRotate = st.settings.autoRotate;
      controls.autoRotateSpeed = 0.75 * st.settings.simSpeed;
      controls.update();

      // Update architectural plane rings smoothly
      layerRings.forEach((lr) => {
        const targetY = lr.y * spreadFactor;
        lr.ring.position.y = THREE.MathUtils.damp(lr.ring.position.y, targetY, 7, dt);
        lr.label.position.y = lr.ring.position.y + 0.35;
        lr.label.visible = st.settings.showLabels;
      });

      // Connected neighbors of selected node
      const connected = new Set<string>([st.selectedId]);
      MIND_LINKS.forEach((l) => {
        if (l.from === st.selectedId) connected.add(l.to);
        if (l.to === st.selectedId) connected.add(l.from);
      });

      nodeEntries.forEach((entry, id) => {
        const targetY = entry.def.basePos[1] * spreadFactor;
        entry.currentY = THREE.MathUtils.damp(entry.currentY, targetY, 7, dt);
        entry.group.position.y = entry.currentY;
        if (!st.settings.isPaused) {
          entry.ringMesh.rotation.z += dt * 0.32 * st.settings.simSpeed;
        }

        const axisOk = st.axisFilter === 'all' || entry.def.axis === st.axisFilter;
        const isSel = id === st.selectedId;
        const isLinked = connected.has(id);

        const targetScale = isSel ? 1.28 : isLinked && axisOk ? 1.04 : axisOk ? 0.92 : 0.65;
        const nextScale = THREE.MathUtils.damp(entry.group.scale.x, targetScale, 8, dt);
        entry.group.scale.setScalar(nextScale);
        entry.label.position.y = entry.currentY + 0.92 * nextScale;
        entry.label.visible = st.settings.showLabels;

        const mat = entry.coreMesh.material as THREE.MeshPhysicalMaterial;
        const activeVisible = isLinked || (axisOk && st.axisFilter !== 'all');
        mat.transparent = !activeVisible;
        mat.opacity = activeVisible ? 1.0 : 0.38;
        (entry.label.material as THREE.SpriteMaterial).opacity = activeVisible ? 1.0 : 0.32;
      });

      // Update connector lines
      linkEntries.forEach((item) => {
        const a = nodeEntries.get(item.link.from);
        const b = nodeEntries.get(item.link.to);
        if (!a || !b) return;

        const isHighlighted = item.link.from === st.selectedId || item.link.to === st.selectedId;
        item.mat.opacity = isHighlighted ? 0.92 : 0.16;
        item.mat.color.setHex(isHighlighted ? 0x1b2a41 : 0x9aa9b8);

        const posAttr = item.geo.getAttribute('position') as THREE.BufferAttribute;
        const pA = a.group.position;
        const pB = b.group.position;
        posAttr.setXYZ(0, pA.x, pA.y, pA.z);
        posAttr.setXYZ(1, (pA.x + pB.x) * 0.5, (pA.y + pB.y) * 0.5 + 0.35, (pA.z + pB.z) * 0.5);
        posAttr.setXYZ(2, pB.x, pB.y, pB.z);
        posAttr.needsUpdate = true;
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
  }, [localizedNodes]);

  const activeNode = localizedNodes.find((n) => n.id === selectedId) || localizedNodes[0];
  const activeLinks = useMemo(() => {
    return MIND_LINKS.filter((l) => l.from === selectedId || l.to === selectedId).map((l) => {
      const peerId = l.from === selectedId ? l.to : l.from;
      const peer = localizedNodes.find((n) => n.id === peerId);
      return { peer, relation: l.relation };
    });
  }, [selectedId, localizedNodes]);

  if (webglError) {
    return (
      <div className="p-8 bg-white border border-[#D5DEE7] rounded-2xl text-center space-y-2">
        <ShieldAlert className="w-8 h-8 text-[#1B2A41] mx-auto" />
        <p className="text-sm text-[#4E616E]">
          {isEn
            ? '3D Mind Map could not be initialized (WebGL support required).'
            : '3D Zihin Haritası başlatılamadı (WebGL desteği gerekiyor).'}
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[600px] sm:h-[660px] rounded-2xl border border-[#D5DEE7] bg-[#F0F3F7] overflow-hidden select-none">
      <div ref={mountRef} className="w-full h-full" />

      <ExperimentalHud
        steps={narrationSteps}
        activeStepIndex={activeStepIndex}
        onSelectStep={applyTourStep}
        autoTour={autoTour}
        onToggleAutoTour={() => setAutoTour((v) => !v)}
        selectedInspection={
          tourMode === 'node'
            ? {
                eyebrow: isEn
                  ? `Conceptual Map · ${activeNode.sublabel}`
                  : `Kavramsal Harita · ${activeNode.sublabel}`,
                title: activeNode.label,
                description: activeNode.summary,
                onClear: () => setTourMode('tour')
              }
            : null
        }
        settings={settings}
        onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
        onResetCamera={() => {
          setLayerSpread(100);
          setAxisFilter('all');
          setSelectedId('depresyon');
          setTourMode('tour');
          setActiveStepIndex(0);
          applyCameraPreset('overview');
        }}
        footerAction={
          <div className="border-t border-[#D5DEE7] pt-2 space-y-2">
            <div className="text-[11px] font-medium text-[#566A77]">
              {isEn ? `${activeNode.label} — Connected Nodes` : `${activeNode.label} — İlişkili Düğümler`}
            </div>
            <div className="flex flex-wrap gap-1">
              {activeLinks.map(
                (item, idx) =>
                  item.peer && (
                    <button
                      key={`${item.peer.id}-${idx}`}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.peer!.id);
                        setTourMode('node');
                      }}
                      className="px-2 py-1 text-[11px] font-medium bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border border-[#D5DEE7] rounded-md cursor-pointer transition-colors"
                    >
                      {item.peer.label}
                    </button>
                  )
              )}
            </div>

            {activeNode.portalTarget && onNavigatePortal && (
              <button
                type="button"
                onClick={() =>
                  onNavigatePortal(
                    activeNode.portalTarget!.portal,
                    activeNode.portalTarget!.section,
                    activeNode.portalTarget!.targetId
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B2A41] hover:underline underline-offset-4 cursor-pointer"
              >
                <span>{isEn ? `Open ${activeNode.label} guide` : `${activeNode.label} rehberini aç`}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        }
        parameterControls={
          <>
            <div className="flex items-center gap-1 bg-[#F7F8F6] p-1 rounded-lg border border-[#D5DEE7] overflow-x-auto max-w-full">
              {(
                [
                  { id: 'all', label: isEn ? 'All' : 'Tümü' },
                  { id: 'mood', label: isEn ? 'Mood' : 'Duygudurum' },
                  { id: 'anxiety', label: isEn ? 'Anxiety & OCD' : 'Kaygı & OKB' },
                  { id: 'psychodynamic', label: isEn ? 'Psychodynamic' : 'Psikodinamik' },
                  { id: 'treatment', label: isEn ? 'Treatments' : 'Tedaviler' }
                ] as const
              ).map((ax) => (
                <button
                  key={ax.id}
                  type="button"
                  onClick={() => {
                    setAxisFilter(ax.id);
                    const idx = narrationSteps.findIndex((s) => s.id === ax.id);
                    if (idx >= 0) setActiveStepIndex(idx);
                  }}
                  className={`px-2 py-1 text-[11px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                    axisFilter === ax.id ? 'bg-[#1B2A41] text-white' : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  {ax.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
              <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                {isEn ? `Layer Separation (${layerSpread}%)` : `Katman Ayrışımı (${layerSpread}%)`}
              </span>
              <input
                type="range"
                min={0}
                max={135}
                value={layerSpread}
                onChange={(e) => setLayerSpread(Number(e.target.value))}
                className="w-24 accent-[#1B2A41] cursor-pointer"
              />
            </div>
          </>
        }
        extraVisualControls={
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'overview', label: isEn ? '3D Perspective' : '3D Perspektif' },
                { id: 'top', label: isEn ? 'Top Network' : 'Üstten Ağ' },
                { id: 'profile', label: isEn ? 'Layer Profile' : 'Katman Profili' }
              ] as const
            ).map((cam) => (
              <button
                key={cam.id}
                type="button"
                onClick={() => applyCameraPreset(cam.id)}
                className={`px-2 py-1 text-[11px] font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  cameraPreset === cam.id
                    ? 'bg-[#E9EEF3] text-[#1B2A41] border-[#1B2A41]/40 font-semibold'
                    : 'bg-[#F7F8F6] text-[#4E616E] border-[#D5DEE7] hover:text-[#0F1C2E]'
                }`}
              >
                {cam.label}
              </button>
            ))}
          </div>
        }
      />
    </div>
  );
};
