import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShieldAlert } from 'lucide-react';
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
import { useLanguage } from '../../i18n/LanguageContext';

type CircuitState = 'healthy' | 'depression' | 'anxiety' | 'ocd';

interface BrainRegionMeta {
  id: string;
  name: string;
  role: string;
  clinicalNote: string;
  focusCam: [number, number, number];
  focusTarget: [number, number, number];
}

const REGIONS: Record<string, BrainRegionMeta> = {
  pfc: {
    id: 'pfc',
    name: 'Prefrontal Korteks (DLPFC / vmPFC)',
    role: 'Yürütücü işlevler, dürtü kontrolü ve limbik tehdit sinyallerinin yukarıdan aşağı (top-down) frenlenmesi.',
    clinicalNote: 'Depresyon ve yoğun kaygıda PFC metabolik aktivitesi azalır; rTMS ve BDT bu bölgeyi yeniden güçlendirir.',
    focusCam: [0, 3.8, 10.5],
    focusTarget: [0, 1.4, 2.3]
  },
  amygdala: {
    id: 'amygdala',
    name: 'Amigdala (Bilateral Tehdit Merkezi)',
    role: 'Duygusal belirginlik, korku koşullaması ve akut otonomik alarm tepkilerinin tetikleyicisi.',
    clinicalNote: 'Panik ve TSSB’de hiperaktif amigdala, PFC frenini aşarak sürekli yanlış alarm üretir.',
    focusCam: [5.5, 2.5, 7.5],
    focusTarget: [0, 0.3, 0.1]
  },
  hippocampus: {
    id: 'hippocampus',
    name: 'Hipokampus (Bağlamsal Bellek)',
    role: 'Anıların zaman-mekan bağlamına yerleştirilmesi ve HPA stres ekseninin geri bildirimle durdurulması.',
    clinicalNote: 'Kronik kortizol nörogenezi baskılar; antidepresanlar BDNF artışıyla hipokampal plastisiteyi destekler.',
    focusCam: [-6.4, 2.8, 7.2],
    focusTarget: [0, 0.1, -0.7]
  },
  cstc: {
    id: 'cstc',
    name: 'Striatum & Talamus (CSTC Döngüsü)',
    role: 'Alışkanlık, motor planlama ve zihinsel filtreleme (Kortiko-Striato-Talamo-Kortikal kapı).',
    clinicalNote: 'OKB’de orbitofrontal korteks ile striatum arasındaki döngü kilitlenerek takıntılı düşünceleri sürekli yineler.',
    focusCam: [0, 6.2, 8.8],
    focusTarget: [0, 0.8, -0.1]
  }
};

const NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'healthy',
    title: 'Yukarıdan Aşağı Limbik Regülasyon (Kavramsal Model)',
    subtitle: 'Sağlıklı Prefrontal – Amigdala Dengesi · Eğitim Simülasyonu',
    body: 'Prefrontal korteks, amigdaladan gelen ham tehdit sinyallerini değerlendirip frenler; hipokampus ise güvenli bağlamı hatırlatır.',
    clinicalNote: 'Eğitim amaçlı kavramsal ağ modelidir; psikiyatrik bozukluklar tek bir beyin bölgesine indirgenemez ve tanısal görüntüleme yerine geçmez.'
  },
  {
    id: 'depression',
    title: 'Depresyonda Ağ Asimetrisi',
    subtitle: 'DLPFC Hipoaktivitesi & Limbik Yük',
    body: 'Majör depresyonda Sol DLPFC aktivasyonu düşerken subgenual singulat ve amigdala aktivitesi uzamış ruminasyona girer.',
    clinicalNote: 'Antidepresanlar ve psikoterapi zamanla prefrontal kontrol yolaklarını yeniden kalibre eder.'
  },
  {
    id: 'anxiety',
    title: 'Panik & Anksiyete Döngüsü',
    subtitle: 'Amigdala Hiperreaktivitesi',
    body: 'Bilateral amigdala eşiği düştüğünde belirsiz uyaranlar bile yüksek frekanslı tehdit sinyali olarak beyin sapına iletilir.',
    clinicalNote: 'Kırmızı yüksek hızlı sinyal darbeleri sempatik alarmın prefrontal freni nasıl aştığını gösterir.'
  },
  {
    id: 'ocd',
    title: 'OKB ve CSTC Geri Besleme Kilidi',
    subtitle: 'Kortiko – Striato – Talamo – Kortikal Döngü',
    body: 'Orbitofrontal bölge, striatum ve talamus arasındaki hata sinyali sönümlenemediğinde kişi zihinsel şüphe döngüsünde sıkışır.',
    clinicalNote: 'Yüksek doz SSRI ve Maruz Bırakma-Tepki Önleme (ERP) bu hiperaktif döngüyü söndürür.'
  }
];

const STATE_CONFIG: Record<
  CircuitState,
  { label: string; pfcScale: number; amygScale: number; pulseSpeed: number; pathColor: number }
> = {
  healthy: { label: 'Sağlıklı Denge', pfcScale: 1.08, amygScale: 0.92, pulseSpeed: 0.65, pathColor: 0x1b2a41 },
  depression: { label: 'Depresyon Modeli', pfcScale: 0.78, amygScale: 1.24, pulseSpeed: 0.42, pathColor: 0x3b5b84 },
  anxiety: { label: 'Anksiyete / Panik', pfcScale: 0.88, amygScale: 1.42, pulseSpeed: 1.45, pathColor: 0x9b2c2c },
  ocd: { label: 'OKB (CSTC Kilidi)', pfcScale: 1.05, amygScale: 1.15, pulseSpeed: 1.75, pathColor: 0xb45309 }
};

const EN_REGIONS: Record<string, BrainRegionMeta> = {
  pfc: {
    id: 'pfc',
    name: 'Prefrontal Cortex (DLPFC / vmPFC)',
    role: 'Executive functions, impulse control, and top-down inhibition of limbic threat signals.',
    clinicalNote: 'PFC metabolic activity decreases in depression and severe anxiety; rTMS and CBT strengthen this top-down control.',
    focusCam: [0, 3.8, 10.5],
    focusTarget: [0, 1.4, 2.3]
  },
  amygdala: {
    id: 'amygdala',
    name: 'Amygdala (Bilateral Threat Hub)',
    role: 'Emotional salience, fear conditioning, and trigger of acute autonomic alarm responses.',
    clinicalNote: 'In panic disorder and PTSD, a hyperactive amygdala overrides PFC inhibition and generates persistent false alarms.',
    focusCam: [5.5, 2.5, 7.5],
    focusTarget: [0, 0.3, 0.1]
  },
  hippocampus: {
    id: 'hippocampus',
    name: 'Hippocampus (Contextual Memory)',
    role: 'Anchoring memories in time-space context and terminating the HPA stress axis via negative feedback.',
    clinicalNote: 'Chronic cortisol suppresses neurogenesis; antidepressants support hippocampal plasticity through increased BDNF.',
    focusCam: [-6.4, 2.8, 7.2],
    focusTarget: [0, 0.1, -0.7]
  },
  cstc: {
    id: 'cstc',
    name: 'Striatum & Thalamus (CSTC Loop)',
    role: 'Habit formation, motor planning, and cognitive gating (cortico-striato-thalamo-cortical filter).',
    clinicalNote: 'In OCD, the orbitofrontal–striatal loop locks into a reverberating cycle that repeatedly drives intrusive doubt.',
    focusCam: [0, 6.2, 8.8],
    focusTarget: [0, 0.8, -0.1]
  }
};

const EN_NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'healthy',
    title: 'Top-Down Limbic Regulation (Conceptual Model)',
    subtitle: 'Healthy Prefrontal–Amygdala Balance · Educational Simulation',
    body: 'The prefrontal cortex evaluates and dampens raw threat signals from the amygdala, while the hippocampus supplies safe contextual memory.',
    clinicalNote: 'Conceptual educational network model; psychiatric disorders cannot be reduced to a single region and this does not substitute for diagnostic neuroimaging.'
  },
  {
    id: 'depression',
    title: 'Network Asymmetry in Depression',
    subtitle: 'DLPFC Hypoactivity & Limbic Load',
    body: 'In major depression, left DLPFC activation decreases while subgenual cingulate and amygdala activity sustain prolonged rumination.',
    clinicalNote: 'Antidepressants and psychotherapy gradually recalibrate prefrontal regulatory pathways.'
  },
  {
    id: 'anxiety',
    title: 'Panic & Anxiety Loop',
    subtitle: 'Amygdala Hyperreactivity',
    body: 'When bilateral amygdala thresholds drop, even ambiguous stimuli trigger high-frequency threat signaling toward the brainstem.',
    clinicalNote: 'Red high-velocity impulse beads illustrate how sympathetic alarm overrides prefrontal braking.'
  },
  {
    id: 'ocd',
    title: 'OCD & CSTC Feedback Lock',
    subtitle: 'Cortico–Striato–Thalamo–Cortical Loop',
    body: 'When error signals across the orbitofrontal cortex, striatum, and thalamus fail to extinguish, the mind remains trapped in compulsive doubt.',
    clinicalNote: 'High-dose SSRIs and Exposure and Response Prevention (ERP) help extinguish this hyperactive loop.'
  }
];

const EN_STATE_LABELS: Record<CircuitState, string> = {
  healthy: 'Healthy Balance',
  depression: 'Depression Model',
  anxiety: 'Anxiety / Panic',
  ocd: 'OCD (CSTC Lock)'
};

const _camGoal = new THREE.Vector3(0, 4.2, 13.5);
const _targetGoal = new THREE.Vector3(0, 0.8, 0);

export const BrainCircuits3DScene: React.FC = () => {
  const { isEn } = useLanguage();
  const regions = isEn ? EN_REGIONS : REGIONS;
  const narrationSteps = isEn ? EN_NARRATION_STEPS : NARRATION_STEPS;

  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  const [circuitState, setCircuitState] = useState<CircuitState>('healthy');
  const [cortexOpacity, setCortexOpacity] = useState<number>(28);
  const [explodeSpread, setExplodeSpread] = useState<number>(15);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [autoTour, setAutoTour] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [settings, setSettings] = useState<SharedSceneSettings>({
    showLabels: true,
    autoRotate: false,
    simSpeed: 1.0,
    isPaused: false
  });

  const stateRef = useRef({
    circuitState,
    cortexOpacity,
    explodeSpread,
    selectedRegion,
    settings,
    cameraFly: false
  });

  useEffect(() => {
    stateRef.current.circuitState = circuitState;
    stateRef.current.cortexOpacity = cortexOpacity;
    stateRef.current.explodeSpread = explodeSpread;
    stateRef.current.selectedRegion = selectedRegion;
    stateRef.current.settings = settings;
  }, [circuitState, cortexOpacity, explodeSpread, selectedRegion, settings]);

  useEffect(() => {
    if (!autoTour) return;
    const id = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        const next = (prev + 1) % NARRATION_STEPS.length;
        const stepId = NARRATION_STEPS[next].id as CircuitState;
        setCircuitState(stepId);
        return next;
      });
    }, 6500);
    return () => window.clearInterval(id);
  }, [autoTour]);

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    setSelectedRegion(null);
    const step = NARRATION_STEPS[idx];
    setCircuitState(step.id as CircuitState);
    if (step.id === 'healthy') {
      _camGoal.set(0, 4.2, 13.5);
      _targetGoal.set(0, 0.8, 0);
    } else if (step.id === 'depression') {
      _camGoal.set(-4.8, 3.8, 10.6);
      _targetGoal.set(0, 1.3, 1.4);
    } else if (step.id === 'anxiety') {
      _camGoal.set(6.2, 2.6, 8.8);
      _targetGoal.set(0, 0.4, 0.2);
    } else {
      _camGoal.set(0, 6.8, 9.6);
      _targetGoal.set(0, 0.9, -0.2);
    }
    stateRef.current.cameraFly = true;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let studio: ReturnType<typeof createStudioScene>;
    try {
      studio = createStudioScene(container, {
        backgroundColor: 0xf0f3f7,
        fogDensity: 0.013,
        fov: 42,
        cameraPosition: [0, 4.2, 13.5],
        minDistance: 5,
        maxDistance: 26
      });
    } catch {
      setWebglError(true);
      return;
    }

    const { scene, camera, renderer, controls, isSoftwareGl, dispose } = studio;
    controls.target.set(0, 0.8, 0);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const onControlStart = () => {
      stateRef.current.cameraFly = false;
    };
    controls.addEventListener('start', onControlStart);

    const floor = createClinicalStageFloor(13);
    floor.position.y = -2.2;
    scene.add(floor);

    // 1. Sculptural Translucent Cortical Shell (2 Hemispheres + Corpus Callosum Bridge)
    const brainRoot = new THREE.Group();
    brainRoot.position.y = 0.85;
    scene.add(brainRoot);

    const cortexMat = new THREE.MeshPhysicalMaterial({
      color: 0xd5e0ec,
      roughness: 0.35,
      metalness: 0.04,
      transparent: true,
      opacity: 0.28,
      clearcoat: 0.7,
      depthWrite: false
    });

    const hemiGeo = new THREE.SphereGeometry(2.6, 36, 28);
    hemiGeo.scale(0.68, 0.88, 1.32);

    const leftHemi = new THREE.Mesh(hemiGeo, cortexMat);
    leftHemi.position.set(-1.32, 0.2, 0);
    brainRoot.add(leftHemi);

    const rightHemi = new THREE.Mesh(hemiGeo, cortexMat);
    rightHemi.position.set(1.32, 0.2, 0);
    brainRoot.add(rightHemi);

    // Brainstem pedestal
    const stemGeo = new THREE.CylinderGeometry(0.42, 0.56, 2.2, 20);
    const stemMat = new THREE.MeshStandardMaterial({
      color: 0x9aa9b8,
      roughness: 0.45,
      metalness: 0.15
    });
    const stemMesh = new THREE.Mesh(stemGeo, stemMat);
    stemMesh.position.set(0, -1.75, -0.75);
    stemMesh.rotation.x = 0.22;
    brainRoot.add(stemMesh);

    // Cerebellum twin lobes (accent silhouette)
    const cereGeo = new THREE.SphereGeometry(0.85, 22, 16);
    cereGeo.scale(1.1, 0.72, 0.85);
    const cereMat = new THREE.MeshStandardMaterial({
      color: 0xb7c5d3,
      roughness: 0.55,
      metalness: 0.08
    });
    const cereL = new THREE.Mesh(cereGeo, cereMat);
    cereL.position.set(-0.95, -1.25, -1.75);
    const cereR = new THREE.Mesh(cereGeo, cereMat);
    cereR.position.set(0.95, -1.25, -1.75);
    brainRoot.add(cereL, cereR);

    // 2. Internal Subcortical & Prefrontal Nodes (Composite PBR Groups)
    const labels: THREE.Sprite[] = [];
    const hitProxies: THREE.Mesh[] = [];

    const pfcNode = createCompositeNodeGroup({
      colorHex: 0x1b2a41,
      ringColorHex: 0x8ea2b8,
      radius: 0.52,
      isHub: true
    });
    pfcNode.group.position.set(0, 0.65, 2.35);
    pfcNode.hitProxy.userData = { regionId: 'pfc' };
    brainRoot.add(pfcNode.group);
    hitProxies.push(pfcNode.hitProxy);
    const pfcLabel = createNodeLabelSprite(
      isEn ? 'Prefrontal Cortex' : 'Prefrontal Korteks',
      isEn ? 'Executive Brake' : 'Yürütücü Fren',
      renderer,
      { scale: 0.012 }
    );
    pfcLabel.position.set(0, 0.95, 0);
    pfcNode.group.add(pfcLabel);
    labels.push(pfcLabel);

    const amygLeft = createCompositeNodeGroup({
      colorHex: 0x9b2c2c,
      ringColorHex: 0xd99b9b,
      radius: 0.34
    });
    amygLeft.group.position.set(-1.15, -0.45, 0.2);
    amygLeft.hitProxy.userData = { regionId: 'amygdala' };
    brainRoot.add(amygLeft.group);
    hitProxies.push(amygLeft.hitProxy);

    const amygRight = createCompositeNodeGroup({
      colorHex: 0x9b2c2c,
      ringColorHex: 0xd99b9b,
      radius: 0.34
    });
    amygRight.group.position.set(1.15, -0.45, 0.2);
    amygRight.hitProxy.userData = { regionId: 'amygdala' };
    brainRoot.add(amygRight.group);
    hitProxies.push(amygRight.hitProxy);
    const amygLabel = createNodeLabelSprite(
      isEn ? 'Amygdala' : 'Amigdala',
      isEn ? 'Threat Alarm' : 'Tehdit Alarmı',
      renderer,
      { scale: 0.0115 }
    );
    amygLabel.position.set(0, 0.75, 0);
    amygRight.group.add(amygLabel);
    labels.push(amygLabel);

    const cstcNode = createCompositeNodeGroup({
      colorHex: 0x2c4a6b,
      ringColorHex: 0xaab7c4,
      radius: 0.44,
      isHub: true
    });
    cstcNode.group.position.set(0, 0.15, -0.2);
    cstcNode.hitProxy.userData = { regionId: 'cstc' };
    brainRoot.add(cstcNode.group);
    hitProxies.push(cstcNode.hitProxy);
    const cstcLabel = createNodeLabelSprite(
      isEn ? 'Striatum / Thalamus' : 'Striatum / Talamus',
      isEn ? 'CSTC Gate' : 'CSTC Kapısı',
      renderer,
      { scale: 0.0115 }
    );
    cstcLabel.position.set(0, 0.85, 0);
    cstcNode.group.add(cstcLabel);
    labels.push(cstcLabel);

    const hippoGroup = new THREE.Group();
    const hippoCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.15, -0.45, 0.0),
      new THREE.Vector3(-1.35, -0.55, -0.95),
      new THREE.Vector3(-0.95, 0.15, -1.45)
    ]);
    const hippoCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.15, -0.45, 0.0),
      new THREE.Vector3(1.35, -0.55, -0.95),
      new THREE.Vector3(0.95, 0.15, -1.45)
    ]);
    const hippoMat = new THREE.MeshPhysicalMaterial({
      color: 0x2b6cb0,
      roughness: 0.28,
      metalness: 0.14,
      clearcoat: 0.6
    });
    hippoGroup.add(new THREE.Mesh(new THREE.TubeGeometry(hippoCurveL, 24, 0.16, 10, false), hippoMat));
    hippoGroup.add(new THREE.Mesh(new THREE.TubeGeometry(hippoCurveR, 24, 0.16, 10, false), hippoMat));
    const hippoProxy = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 1.4), new THREE.MeshBasicMaterial({ visible: false }));
    hippoProxy.position.set(0, -0.35, -1.0);
    hippoProxy.layers.set(1);
    hippoProxy.userData = { regionId: 'hippocampus' };
    hippoGroup.add(hippoProxy);
    hitProxies.push(hippoProxy);
    const hippoLabel = createNodeLabelSprite(
      isEn ? 'Hippocampus' : 'Hipokampus',
      isEn ? 'Context & Brake' : 'Bağlam & Fren',
      renderer,
      { scale: 0.0115 }
    );
    hippoLabel.position.set(-1.35, 0.25, -1.3);
    hippoGroup.add(hippoLabel);
    labels.push(hippoLabel);
    brainRoot.add(hippoGroup);

    // 3. Axonal Tracts + Traveling Neural Impulse Beads
    const tractCurves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.65, 2.35),
        new THREE.Vector3(-0.8, 0.4, 1.3),
        new THREE.Vector3(-1.15, -0.45, 0.2)
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.65, 2.35),
        new THREE.Vector3(0.8, 0.4, 1.3),
        new THREE.Vector3(1.15, -0.45, 0.2)
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.65, 2.35),
        new THREE.Vector3(0, 0.85, 1.0),
        new THREE.Vector3(0, 0.15, -0.2)
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.15, -0.2),
        new THREE.Vector3(-0.65, 0.55, 1.1),
        new THREE.Vector3(0, 0.65, 2.35)
      ])
    ];

    const tractMat = new THREE.MeshStandardMaterial({
      color: 0x1b2a41,
      roughness: 0.35,
      metalness: 0.25,
      transparent: true,
      opacity: 0.72
    });
    const beadGeo = new THREE.SphereGeometry(0.11, 12, 12);
    const beadMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.8,
      roughness: 0.2
    });

    const impulses = tractCurves.map((curve, idx) => {
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.045, 8, false), tractMat);
      brainRoot.add(tube);
      const bead = new THREE.Mesh(beadGeo, beadMat);
      brainRoot.add(bead);
      return { curve, bead, offset: idx * 0.25 };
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
        const regId = hits[0].object.userData?.regionId as string | undefined;
        if (regId && REGIONS[regId]) {
          setSelectedRegion(regId);
          _camGoal.set(...REGIONS[regId].focusCam);
          _targetGoal.set(...REGIONS[regId].focusTarget);
          stateRef.current.cameraFly = true;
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
    let simTime = 0;
    const registerTimer = (id: number) => {
      frameId = id;
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.08);
      const st = stateRef.current;
      const cfg = STATE_CONFIG[st.circuitState];

      if (!st.settings.isPaused) {
        simTime += dt * st.settings.simSpeed;
      }

      controls.autoRotate = !isSoftwareGl && st.settings.autoRotate;
      if (st.cameraFly) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoal.x, 5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoal.y, 5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoal.z, 5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetGoal.x, 5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetGoal.y, 5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetGoal.z, 5, dt);
        if (camera.position.distanceTo(_camGoal) < 0.08) {
          st.cameraFly = false;
        }
      }
      controls.update();

      // Update cortical hemisphere separation & transparency
      const spread = (st.explodeSpread / 100) * 1.45;
      leftHemi.position.x = THREE.MathUtils.damp(leftHemi.position.x, -1.32 - spread, 7, dt);
      rightHemi.position.x = THREE.MathUtils.damp(rightHemi.position.x, 1.32 + spread, 7, dt);
      cortexMat.opacity = st.cortexOpacity / 100;
      cortexMat.visible = st.cortexOpacity > 2;

      // Update labels visibility
      labels.forEach((lbl) => {
        lbl.visible = st.settings.showLabels;
      });

      // Region scales reflect clinical activity
      const pfcS = THREE.MathUtils.damp(
        pfcNode.group.scale.x,
        cfg.pfcScale * (st.selectedRegion === 'pfc' ? 1.18 : 1),
        6,
        dt
      );
      pfcNode.group.scale.setScalar(pfcS);
      pfcNode.ringMesh.rotation.z += dt * 0.4 * st.settings.simSpeed;

      const amygTarget =
        cfg.amygScale *
        (st.selectedRegion === 'amygdala' ? 1.18 : 1) *
        (1 + Math.sin(simTime * (st.circuitState === 'anxiety' ? 6 : 2)) * 0.05);
      amygLeft.group.scale.setScalar(THREE.MathUtils.damp(amygLeft.group.scale.x, amygTarget, 8, dt));
      amygRight.group.scale.setScalar(THREE.MathUtils.damp(amygRight.group.scale.x, amygTarget, 8, dt));

      const cstcTarget =
        (st.circuitState === 'ocd' ? 1.26 : 1.0) * (st.selectedRegion === 'cstc' ? 1.16 : 1);
      cstcNode.group.scale.setScalar(THREE.MathUtils.damp(cstcNode.group.scale.x, cstcTarget, 6, dt));
      cstcNode.ringMesh.rotation.z -= dt * (st.circuitState === 'ocd' ? 1.8 : 0.45) * st.settings.simSpeed;

      // Update tract colors and traveling impulse beads
      tractMat.color.setHex(cfg.pathColor);
      beadMat.emissive.setHex(cfg.pathColor);
      impulses.forEach((imp) => {
        const t = (simTime * cfg.pulseSpeed + imp.offset) % 1;
        imp.curve.getPointAt(t, imp.bead.position);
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
      controls.removeEventListener('start', onControlStart);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      dispose();
    };
  }, [isEn]);

  if (webglError) {
    return (
      <div className="p-8 bg-white border border-[#D5DEE7] rounded-2xl text-center space-y-2">
        <ShieldAlert className="w-8 h-8 text-[#1B2A41] mx-auto" />
        <p className="text-sm text-[#4E616E]">
          {isEn
            ? '3D Brain Circuits scene could not be initialized (WebGL support required).'
            : '3D Beyin Devreleri sahnesi başlatılamadı (WebGL desteği gerekiyor).'}
        </p>
      </div>
    );
  }

  const selInfo = selectedRegion ? regions[selectedRegion] : null;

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
          selInfo
            ? {
                eyebrow: isEn ? 'Conceptual Brain Circuit Model' : 'Kavramsal Beyin Devresi Modeli',
                title: selInfo.name,
                description: selInfo.role,
                highlightNote: selInfo.clinicalNote,
                onClear: () => setSelectedRegion(null)
              }
            : null
        }
        settings={settings}
        onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
        onResetCamera={() => {
          setSelectedRegion(null);
          setCortexOpacity(28);
          setExplodeSpread(15);
          _camGoal.set(0, 4.2, 13.5);
          _targetGoal.set(0, 0.8, 0);
          stateRef.current.cameraFly = true;
        }}
        parameterControls={
          <>
            <div className="flex items-center gap-1 bg-[#F7F8F6] p-1 rounded-lg border border-[#D5DEE7] overflow-x-auto max-w-full">
              {(Object.keys(STATE_CONFIG) as CircuitState[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setCircuitState(key);
                    const stepIdx = narrationSteps.findIndex((s) => s.id === key);
                    if (stepIdx >= 0) setActiveStepIndex(stepIdx);
                  }}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                    circuitState === key
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  {isEn ? EN_STATE_LABELS[key] : STATE_CONFIG[key].label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn ? `Hemisphere Separation (${explodeSpread}%)` : `Hemisfer Ayrışımı (${explodeSpread}%)`}
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={explodeSpread}
                  onChange={(e) => setExplodeSpread(Number(e.target.value))}
                  className="w-20 accent-[#1B2A41] cursor-pointer"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn ? `Cortex X-Ray (${cortexOpacity}%)` : `Korteks X-Ray (${cortexOpacity}%)`}
                </span>
                <input
                  type="range"
                  min={0}
                  max={65}
                  value={cortexOpacity}
                  onChange={(e) => setCortexOpacity(Number(e.target.value))}
                  className="w-20 accent-[#1B2A41] cursor-pointer"
                />
              </div>
            </div>
          </>
        }
      />
    </div>
  );
};
