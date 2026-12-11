import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShieldAlert } from 'lucide-react';
import {
  createStudioScene,
  createClinicalStageFloor,
  createNodeLabelSprite,
  scheduleAfterDraw
} from './threeUtils';
import {
  ExperimentalHud,
  NarrationStep,
  SharedSceneSettings
} from './ExperimentalHud';
import { useLanguage } from '../../i18n/LanguageContext';

type PkDrugKey = 'sertraline' | 'fluoxetine' | 'venlafaxine' | 'lithium';

interface PkDrugProfile {
  label: string;
  halfLifeHours: number;
  defaultDoseMg: number;
  minDose: number;
  maxDose: number;
  stepDose: number;
  unit: string;
  therapeuticLow: number;
  therapeuticHigh: number;
  toxicThreshold: number;
  cypPath: string;
  note: string;
}

const PK_DRUGS: Record<PkDrugKey, PkDrugProfile> = {
  sertraline: {
    label: 'Sertralin (t½ 26s)',
    halfLifeHours: 26,
    defaultDoseMg: 100,
    minDose: 25,
    maxDose: 200,
    stepDose: 25,
    unit: 'mg',
    therapeuticLow: 0.35,
    therapeuticHigh: 0.78,
    toxicThreshold: 0.92,
    cypPath: 'CYP2B6 / CYP2C19',
    note: '26 saatlik yarı ömürle günde tek dozda yaklaşık 5-7 günde kararlı plazma düzeyine (Steady-State) ulaşır.'
  },
  fluoxetine: {
    label: 'Fluoksetin (t½ 96s+)',
    halfLifeHours: 96,
    defaultDoseMg: 20,
    minDose: 10,
    maxDose: 80,
    stepDose: 10,
    unit: 'mg',
    therapeuticLow: 0.35,
    therapeuticHigh: 0.78,
    toxicThreshold: 0.92,
    cypPath: 'CYP2D6 (Güçlü İnhibitör)',
    note: 'Ana bileşiğin yarı ömrü yaklaşık 1–4 gün iken aktif metaboliti norfluoksetin 4–16 gün yarı ömürlüdür; kesilme belirtisi en azdır ancak ilaç etkileşimi haftalarca sürebilir.'
  },
  venlafaxine: {
    label: 'Venlafaksin (t½ 5-11s)',
    halfLifeHours: 9,
    defaultDoseMg: 150,
    minDose: 37.5,
    maxDose: 300,
    stepDose: 37.5,
    unit: 'mg',
    therapeuticLow: 0.35,
    therapeuticHigh: 0.78,
    toxicThreshold: 0.90,
    cypPath: 'CYP2D6 → O-Desmetilvenlafaksin',
    note: 'Kısa yarı ömür nedeniyle tek doz atlandığında bile plazma seviyesi hızla düşer ve baş dönmesi/elektrik çarpması hissi gelişebilir.'
  },
  lithium: {
    label: 'Lityum (Dar Terapötik)',
    halfLifeHours: 24,
    defaultDoseMg: 900,
    minDose: 300,
    maxDose: 1500,
    stepDose: 150,
    unit: 'mg',
    therapeuticLow: 0.42,
    therapeuticHigh: 0.68,
    toxicThreshold: 0.76,
    cypPath: 'Renal Atılım (%100 Böbrek)',
    note: 'Terapötik aralığı çok dardır (0.6–1.2 mEq/L). NSAİİ veya dehidratasyon klirensi düşürerek hızla toksik eşiğe çıkarır.'
  }
};

const NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'absorption',
    title: '1. İlk Doz & Emilim Fazı',
    subtitle: 'GI Kanal → Portal Dolaşım → Plazma',
    body: 'İlk tablet alındıktan sonra ilaç plazmaya geçer ancak henüz terapötik pencerenin altındadır. Tek seferlik doz kalıcı klinik etki başlatmaz.',
    clinicalNote: 'Antidepresanların ilk günlerde belirtileri hemen geçirmemesinin ilk farmakokinetik nedeni birikim süresidir.'
  },
  {
    id: 'accumulation',
    title: '2. Yarı Ömür (t½) ve Birikim',
    subtitle: 'Atılımdan Hızlı Dozlama = Kademeli Yükseliş',
    body: 'Bir önceki doz vücuttan tamamen temizlenmeden yeni doz geldiğinde plazma konsantrasyonu basamak basamak yükselir.',
    clinicalNote: 'Venlafaksin gibi kısa yarı ömürlü ilaçlarda dalgalanma (tepe-vadi farkı) yüksekken, Fluoksetin çok yavaş yükselir.'
  },
  {
    id: 'steadystate',
    title: '3. Kararlı Durum (Steady-State: 4–5 × t½)',
    subtitle: 'Alınan Miktar = Atılan Miktar Dengesi',
    body: '4 ila 5 yarı ömür sonrasında plazma eğrisi yeşil terapötik pencere içine oturur. Artık kan düzeyi günlük kararlılık kazanmıştır.',
    clinicalNote: 'Lityum veya Klozapin kan düzeyi bakılacaksa kararlı durum beklendikten sonra sabah ilk dozdan hemen önce (vadi düzey) alınmalıdır.'
  },
  {
    id: 'toxicity',
    title: '4. CYP İnhibisyonu & Toksik Eşik Riski',
    subtitle: 'Metabolizma Yavaşladığında Plazma Taşması',
    body: 'Karaciğer CYP enzimleri başka bir ilaçla bloke edilirse veya Lityumda böbrek klirensi düşerse, aynı doz toksik eşiği aşar.',
    clinicalNote: 'Ayarlardan "CYP / Klirens Hızı" sürgüsünü %50’ye düşürerek 3D eğrinin kırmızı toksik banda tırmanışını izleyin.'
  }
];

const EN_PK_DRUGS: Record<PkDrugKey, PkDrugProfile> = {
  sertraline: {
    label: 'Sertraline (t½ 26h)',
    halfLifeHours: 26,
    defaultDoseMg: 100,
    minDose: 25,
    maxDose: 200,
    stepDose: 25,
    unit: 'mg',
    therapeuticLow: 0.35,
    therapeuticHigh: 0.78,
    toxicThreshold: 0.92,
    cypPath: 'CYP2B6 / CYP2C19',
    note: 'With a 26-hour half-life, once-daily dosing reaches steady-state plasma levels in approximately 5–7 days.'
  },
  fluoxetine: {
    label: 'Fluoxetine (t½ 96h+)',
    halfLifeHours: 96,
    defaultDoseMg: 20,
    minDose: 10,
    maxDose: 80,
    stepDose: 10,
    unit: 'mg',
    therapeuticLow: 0.35,
    therapeuticHigh: 0.78,
    toxicThreshold: 0.92,
    cypPath: 'CYP2D6 (Potent Inhibitor)',
    note: 'While the parent compound half-life is 1–4 days, its active metabolite norfluoxetine has a 4–16 day half-life; discontinuation symptoms are minimal, but drug interactions persist for weeks.'
  },
  venlafaxine: {
    label: 'Venlafaxine (t½ 5–11h)',
    halfLifeHours: 9,
    defaultDoseMg: 150,
    minDose: 37.5,
    maxDose: 300,
    stepDose: 37.5,
    unit: 'mg',
    therapeuticLow: 0.35,
    therapeuticHigh: 0.78,
    toxicThreshold: 0.90,
    cypPath: 'CYP2D6 → O-Desmethylvenlafaxine',
    note: 'Because of its short half-life, plasma levels drop rapidly even after a single missed dose, which can trigger dizziness or electric-shock sensations.'
  },
  lithium: {
    label: 'Lithium (Narrow Index)',
    halfLifeHours: 24,
    defaultDoseMg: 900,
    minDose: 300,
    maxDose: 1500,
    stepDose: 150,
    unit: 'mg',
    therapeuticLow: 0.42,
    therapeuticHigh: 0.68,
    toxicThreshold: 0.76,
    cypPath: 'Renal Elimination (100% Kidney)',
    note: 'Has a very narrow therapeutic window (0.6–1.2 mEq/L). NSAIDs or dehydration reduce clearance and quickly push levels toward toxicity.'
  }
};

const EN_NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'absorption',
    title: '1. First Dose & Absorption Phase',
    subtitle: 'GI Tract → Portal Circulation → Plasma',
    body: 'After the first tablet is swallowed, the drug enters plasma but remains below the therapeutic window. A single dose does not initiate sustained clinical effect.',
    clinicalNote: 'Accumulation time is the first pharmacokinetic reason antidepressants do not relieve symptoms in the first few days.'
  },
  {
    id: 'accumulation',
    title: '2. Half-Life (t½) & Accumulation',
    subtitle: 'Dosing Faster Than Elimination = Stepwise Rise',
    body: 'When the next dose arrives before the previous dose is fully cleared, plasma concentration rises in stepwise increments.',
    clinicalNote: 'Short half-life agents like venlafaxine show larger peak–trough swings, whereas fluoxetine accumulates very gradually.'
  },
  {
    id: 'steadystate',
    title: '3. Steady State (4–5 × t½)',
    subtitle: 'Intake Equals Elimination Balance',
    body: 'After 4 to 5 half-lives, the plasma curve settles inside the green therapeutic window and daily levels stabilize.',
    clinicalNote: 'Serum lithium or clozapine trough levels should be drawn just before the morning dose once steady state is reached.'
  },
  {
    id: 'toxicity',
    title: '4. CYP Inhibition & Toxicity Risk',
    subtitle: 'Plasma Overflow When Metabolism Slows',
    body: 'If hepatic CYP enzymes are inhibited by another drug—or renal lithium clearance falls—the exact same dose exceeds the toxic threshold.',
    clinicalNote: 'Lower the "CYP / Clearance" slider to 50% in the controls to watch the 3D curve climb into the red toxic band.'
  }
];

const _camGoal = new THREE.Vector3(1.5, 4.8, 13.5);
const _targetGoal = new THREE.Vector3(0, 1.2, 0);
const _mat4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3(1, 1, 1);

export const Pharmacokinetics3DScene: React.FC = () => {
  const { isEn } = useLanguage();
  const pkDrugs = isEn ? EN_PK_DRUGS : PK_DRUGS;
  const narrationSteps = isEn ? EN_NARRATION_STEPS : NARRATION_STEPS;

  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  const [drugKey, setDrugKey] = useState<PkDrugKey>('sertraline');
  const [doseMg, setDoseMg] = useState<number>(PK_DRUGS.sertraline.defaultDoseMg);
  const [clearancePct, setClearancePct] = useState<number>(100);
  const [showWindowPlanes, setShowWindowPlanes] = useState(true);
  const [activeStepIndex, setActiveStepIndex] = useState(2);
  const [autoTour, setAutoTour] = useState(false);
  const [settings, setSettings] = useState<SharedSceneSettings>({
    showLabels: true,
    autoRotate: false,
    simSpeed: 1.0,
    isPaused: false
  });

  const drug = pkDrugs[drugKey];

  // Compute steady-state metric for live readout
  const pkSummary = useMemo(() => {
    const doseRatio = doseMg / drug.defaultDoseMg;
    const clFactor = 100 / Math.max(clearancePct, 35);
    const normalizedCss = 0.56 * doseRatio * clFactor;
    const steadyDays = ((drug.halfLifeHours * 5) / 24).toFixed(1);
    const status =
      normalizedCss >= drug.toxicThreshold
        ? isEn
          ? 'Toxic Risk (Upper Threshold Exceeded)'
          : 'Toksik Risk (Üst Eşik Aşıldı)'
        : normalizedCss >= drug.therapeuticLow
          ? isEn
            ? 'Within Therapeutic Window'
            : 'Terapötik Pencere İçinde'
          : isEn
            ? 'Subtherapeutic (Low Level)'
            : 'Subterapötik (Düşük Düzey)';
    return { normalizedCss, steadyDays, status };
  }, [doseMg, clearancePct, drug, isEn]);

  const stateRef = useRef({
    drugKey,
    doseMg,
    clearancePct,
    showWindowPlanes,
    settings,
    cameraFly: false
  });

  useEffect(() => {
    stateRef.current.drugKey = drugKey;
    stateRef.current.doseMg = doseMg;
    stateRef.current.clearancePct = clearancePct;
    stateRef.current.showWindowPlanes = showWindowPlanes;
    stateRef.current.settings = settings;
  }, [drugKey, doseMg, clearancePct, showWindowPlanes, settings]);

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    if (idx === 0) {
      setClearancePct(100);
      _camGoal.set(-4.8, 3.8, 10.5);
      _targetGoal.set(-3.2, 1.0, 0);
    } else if (idx === 1) {
      setClearancePct(100);
      _camGoal.set(-0.6, 4.4, 12.2);
      _targetGoal.set(-0.5, 1.4, 0);
    } else if (idx === 2) {
      setClearancePct(100);
      _camGoal.set(3.2, 4.6, 11.4);
      _targetGoal.set(1.8, 1.8, 0);
    } else {
      setClearancePct(50);
      _camGoal.set(4.5, 5.2, 10.8);
      _targetGoal.set(2.2, 2.3, 0);
    }
    stateRef.current.cameraFly = true;
  };

  const autoTourStateRef = useRef({ activeStepIndex, handleSelectStep });
  autoTourStateRef.current = { activeStepIndex, handleSelectStep };

  useEffect(() => {
    if (!autoTour) return;
    const id = window.setInterval(() => {
      const { activeStepIndex: currIdx, handleSelectStep: selectStep } = autoTourStateRef.current;
      selectStep((currIdx + 1) % NARRATION_STEPS.length);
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
        fov: 42,
        cameraPosition: [1.5, 4.8, 13.5],
        minDistance: 6,
        maxDistance: 28
      });
    } catch {
      setWebglError(true);
      return;
    }

    const { scene, camera, renderer, controls, isSoftwareGl, dispose } = studio;
    controls.target.set(0, 1.2, 0);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    const onControlStart = () => {
      stateRef.current.cameraFly = false;
    };
    controls.addEventListener('start', onControlStart);

    const floor = createClinicalStageFloor(14);
    floor.position.y = -0.35;
    scene.add(floor);

    // 1. Therapeutic Window & Toxic Threshold Translucent Architectural Planes
    const windowGroup = new THREE.Group();
    scene.add(windowGroup);

    const planeGeo = new THREE.BoxGeometry(10.5, 0.04, 2.2);
    const lowPlane = new THREE.Mesh(
      planeGeo,
      new THREE.MeshBasicMaterial({ color: 0x2f855a, transparent: true, opacity: 0.25 })
    );
    const highPlane = new THREE.Mesh(
      planeGeo,
      new THREE.MeshBasicMaterial({ color: 0x2f855a, transparent: true, opacity: 0.25 })
    );
    const toxicPlane = new THREE.Mesh(
      planeGeo,
      new THREE.MeshBasicMaterial({ color: 0x9b2c2c, transparent: true, opacity: 0.34 })
    );
    windowGroup.add(lowPlane, highPlane, toxicPlane);

    // Volume block between low & high therapeutic levels
    const bandGeo = new THREE.BoxGeometry(10.5, 1.0, 2.2);
    const bandMat = new THREE.MeshBasicMaterial({
      color: 0x38a169,
      transparent: true,
      opacity: 0.08,
      depthWrite: false
    });
    const bandMesh = new THREE.Mesh(bandGeo, bandMat);
    windowGroup.add(bandMesh);

    // 2. Dynamic 3D Pharmacokinetic Concentration Pillars (48 time-steps over 10 days)
    const BAR_COUNT = 48;
    const barGeo = new THREE.BoxGeometry(0.16, 1, 0.72);
    barGeo.translate(0, 0.5, 0); // bottom pivot!
    const barMat = new THREE.MeshPhysicalMaterial({
      color: 0x1b2a41,
      roughness: 0.28,
      metalness: 0.16,
      clearcoat: 0.45
    });
    const barsMesh = new THREE.InstancedMesh(barGeo, barMat, BAR_COUNT);
    barsMesh.frustumCulled = false;
    barsMesh.castShadow = true;
    scene.add(barsMesh);

    // Color buffer for bars
    const _barColor = new THREE.Color();
    for (let i = 0; i < BAR_COUNT; i++) {
      barsMesh.setColorAt(i, _barColor.setHex(0x1b2a41));
    }

    // 3. Organ Flow Capsules along front Z=+2.4 (Emilim -> CYP Karaciğer -> Beyin BBB)
    const labels: THREE.Sprite[] = [];
    const compDefs: { x: number; label: string; sub: string; color: number }[] = [
      {
        x: -3.8,
        label: isEn ? 'Oral Absorption' : 'Oral Emilim',
        sub: isEn ? 'Dose Entry' : 'Doz Girişi',
        color: 0x2c4a6b
      },
      {
        x: 0,
        label: isEn ? 'CYP450 / Clearance' : 'CYP450 / Klirens',
        sub: isEn ? 'Metabolism' : 'Metabolizma',
        color: 0x1b2a41
      },
      {
        x: 3.8,
        label: isEn ? 'Brain BBB' : 'Beyin BBB',
        sub: isEn ? 'Target Receptor' : 'Hedef Reseptör',
        color: 0x385878
      }
    ];
    compDefs.forEach((c) => {
      const grp = new THREE.Group();
      grp.position.set(c.x, 0.35, 2.35);
      const cyl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.62, 0.7, 24),
        new THREE.MeshStandardMaterial({ color: c.color, roughness: 0.32, metalness: 0.35 })
      );
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.6, 0.05, 10, 32),
        new THREE.MeshStandardMaterial({ color: 0xaab7c4, roughness: 0.22, metalness: 0.8 })
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.35;
      grp.add(cyl, rim);
      const lbl = createNodeLabelSprite(c.label, c.sub, renderer, { scale: 0.0115 });
      lbl.position.set(0, 0.95, 0);
      grp.add(lbl);
      labels.push(lbl);
      scene.add(grp);
    });

    // Traveling molecular stream along organ compartments
    const FLOW_COUNT = 28;
    const flowGeo = new THREE.SphereGeometry(0.085, 10, 10);
    const flowMat = new THREE.MeshStandardMaterial({ color: 0x1b2a41, roughness: 0.22, metalness: 0.3 });
    const flowInstanced = new THREE.InstancedMesh(flowGeo, flowMat, FLOW_COUNT);
    flowInstanced.frustumCulled = false;
    scene.add(flowInstanced);

    const flowCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.2, 0.5, 2.35),
      new THREE.Vector3(-1.8, 0.85, 2.35),
      new THREE.Vector3(0, 0.55, 2.35),
      new THREE.Vector3(2.0, 0.95, 2.35),
      new THREE.Vector3(4.1, 0.6, 2.35)
    ]);

    const t0Lbl = createNodeLabelSprite(isEn ? 'Day 1 (First Dose)' : '1. Gün (İlk Doz)', undefined, renderer, { scale: 0.0105 });
    t0Lbl.position.set(-4.6, 0.4, -1.4);
    const tEndLbl = createNodeLabelSprite(isEn ? 'Steady State (5 × t½)' : 'Kararlı Durum (5 × t½)', undefined, renderer, { scale: 0.0105 });
    tEndLbl.position.set(3.8, 0.4, -1.4);
    labels.push(t0Lbl, tEndLbl);
    scene.add(t0Lbl, tEndLbl);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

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
    const barHeights = new Float32Array(BAR_COUNT);
    const registerTimer = (id: number) => {
      frameId = id;
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.08);
      const st = stateRef.current;
      const prof = PK_DRUGS[st.drugKey];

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

      labels.forEach((l) => {
        l.visible = st.settings.showLabels;
      });
      windowGroup.visible = st.showWindowPlanes;

      // Therapeutic window levels in 3D units (height scale = 4.5)
      const H_SCALE = 4.2;
      lowPlane.position.y = prof.therapeuticLow * H_SCALE;
      highPlane.position.y = prof.therapeuticHigh * H_SCALE;
      toxicPlane.position.y = prof.toxicThreshold * H_SCALE;
      bandMesh.position.y = ((prof.therapeuticLow + prof.therapeuticHigh) * 0.5) * H_SCALE;
      bandMesh.scale.y = (prof.therapeuticHigh - prof.therapeuticLow) * H_SCALE;

      // Compute plasma accumulation curve across 48 steps (10 days -> 240h)
      const doseFactor = st.doseMg / prof.defaultDoseMg;
      const effHalfLife = prof.halfLifeHours * (100 / Math.max(st.clearancePct, 35));
      const ke = Math.LN2 / effHalfLife;

      for (let i = 0; i < BAR_COUNT; i++) {
        const hour = (i / (BAR_COUNT - 1)) * 216; // 0 to 9 days
        const steadyFrac = 1 - Math.exp(-ke * hour);
        // Sawtooth peak/trough oscillation every 24h
        const cyclePos = (hour % 24) / 24;
        const swingAmp = Math.min(0.24, (24 / effHalfLife) * 0.14);
        const oscillation = (1 - cyclePos) * swingAmp - swingAmp * 0.4;
        const targetNorm = Math.max(0.06, 0.56 * doseFactor * (100 / Math.max(st.clearancePct, 35)) * steadyFrac + oscillation * steadyFrac);
        const targetH = Math.min(4.8, targetNorm * H_SCALE);

        barHeights[i] = THREE.MathUtils.damp(barHeights[i] || 0.1, targetH, 7, dt);
        const x = -5.0 + (i / (BAR_COUNT - 1)) * 10.0;
        _pos.set(x, -0.3, 0);
        _scale.set(1, barHeights[i], 1);
        _mat4.compose(_pos, _quat, _scale);
        barsMesh.setMatrixAt(i, _mat4);

        if (targetNorm >= prof.toxicThreshold) {
          _barColor.setHex(0x9b2c2c);
        } else if (targetNorm >= prof.therapeuticLow) {
          _barColor.setHex(0x1b2a41);
        } else {
          _barColor.setHex(0x7c90a6);
        }
        barsMesh.setColorAt(i, _barColor);
      }
      barsMesh.instanceMatrix.needsUpdate = true;
      if (barsMesh.instanceColor) barsMesh.instanceColor.needsUpdate = true;

      // Organ molecular flow particles (speed reflects clearancePct)
      const flowSpeed = 0.28 * (st.clearancePct / 100);
      for (let i = 0; i < FLOW_COUNT; i++) {
        const t = (simTime * flowSpeed + i / FLOW_COUNT) % 1;
        flowCurve.getPointAt(t, _pos);
        _pos.z += Math.sin(simTime * 2 + i) * 0.14;
        _scale.setScalar(0.85 + Math.sin(i) * 0.15);
        _mat4.compose(_pos, _quat, _scale);
        flowInstanced.setMatrixAt(i, _mat4);
      }
      flowInstanced.instanceMatrix.needsUpdate = true;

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
      dispose();
    };
  }, [isEn]);

  return webglError ? (
    <div className="p-8 bg-white border border-[#D5DEE7] rounded-2xl text-center space-y-2">
      <ShieldAlert className="w-8 h-8 text-[#1B2A41] mx-auto" />
      <p className="text-sm text-[#4E616E]">
        {isEn
          ? '3D Pharmacokinetics Laboratory could not be initialized (WebGL support required).'
          : '3D Farmakokinetik Laboratuvarı başlatılamadı (WebGL desteği gerekiyor).'}
      </p>
    </div>
  ) : (
    <div className="relative w-full h-[600px] sm:h-[660px] rounded-2xl border border-[#D5DEE7] bg-[#F0F3F7] overflow-hidden select-none">
      <div ref={mountRef} className="w-full h-full" />

      <ExperimentalHud
        steps={narrationSteps}
        activeStepIndex={activeStepIndex}
        onSelectStep={handleSelectStep}
        autoTour={autoTour}
        onToggleAutoTour={() => setAutoTour((v) => !v)}
        selectedInspection={{
          eyebrow: isEn
            ? `${drug.label} · ${drug.cypPath} · Conceptual 1-Compartment Model`
            : `${drug.label} · ${drug.cypPath} · Kavramsal 1-Kompartman Modeli`,
          title: isEn
            ? `${doseMg} ${drug.unit}/day · ${pkSummary.status}`
            : `${doseMg} ${drug.unit}/gün · ${pkSummary.status}`,
          description: isEn
            ? `${drug.note} (Educational illustration; does not replace real patient serum assays, renal/hepatic dosing, or toxicity assessment. ~${pkSummary.steadyDays} days to steady state · Simulated Clearance: ${clearancePct}%)`
            : `${drug.note} (Eğitim illüstrasyonudur; gerçek hasta kan düzeyi, renal/hepatik doz veya toksisite hesabı yerine geçmez. ~${pkSummary.steadyDays} gün kararlı durum · Simüle Klirens: %${clearancePct})`,
          highlightNote: narrationSteps[activeStepIndex].clinicalNote
        }}
        settings={settings}
        onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
        onResetCamera={() => {
          setDoseMg(drug.defaultDoseMg);
          setClearancePct(100);
          _camGoal.set(1.5, 4.8, 13.5);
          _targetGoal.set(0, 1.2, 0);
          stateRef.current.cameraFly = true;
        }}
        parameterControls={
          <>
            <div className="flex items-center gap-1 bg-[#F7F8F6] p-1 rounded-lg border border-[#D5DEE7] overflow-x-auto max-w-full">
              {(Object.keys(pkDrugs) as PkDrugKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setDrugKey(key);
                    setDoseMg(pkDrugs[key].defaultDoseMg);
                  }}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                    drugKey === key
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  {pkDrugs[key].label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn ? `Dose (${doseMg} ${drug.unit})` : `Doz (${doseMg} ${drug.unit})`}
                </span>
                <input
                  type="range"
                  min={drug.minDose}
                  max={drug.maxDose}
                  step={drug.stepDose}
                  value={doseMg}
                  onChange={(e) => setDoseMg(Number(e.target.value))}
                  className="w-20 accent-[#1B2A41] cursor-pointer"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn ? `CYP / Clearance (${clearancePct}%)` : `CYP / Klirens (%${clearancePct})`}
                </span>
                <input
                  type="range"
                  min={45}
                  max={145}
                  step={5}
                  value={clearancePct}
                  onChange={(e) => setClearancePct(Number(e.target.value))}
                  className="w-20 accent-[#1B2A41] cursor-pointer"
                />
              </div>
            </div>
          </>
        }
        extraVisualControls={
          <button
            type="button"
            onClick={() => setShowWindowPlanes((v) => !v)}
            className={`px-2.5 py-1.5 text-[11px] font-medium rounded-lg border transition-colors cursor-pointer ${
              showWindowPlanes
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-[#F7F8F6] text-[#4E616E] border-[#D5DEE7]'
            }`}
          >
            {isEn
              ? `Therapeutic Bands: ${showWindowPlanes ? 'On' : 'Off'}`
              : `Terapötik Bantlar: ${showWindowPlanes ? 'Açık' : 'Kapalı'}`}
          </button>
        }
      />
    </div>
  );
};
