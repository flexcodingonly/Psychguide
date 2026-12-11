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

type NeuroModality = 'rtms_left' | 'rtms_right' | 'tdcs' | 'ect';

const MODALITY_META: Record<
  NeuroModality,
  { label: string; freqHz: number; intensityPct: number; targetName: string; note: string }
> = {
  rtms_left: {
    label: 'rTMS (Sol DLPFC · 10 Hz)',
    freqHz: 10,
    intensityPct: 80,
    targetName: 'Sol Dorsolateral Prefrontal Korteks',
    note: 'Yüksek frekanslı (10 Hz) veya iTBS manyetik darbeler hipoaktif Sol DLPFC’yi uyarır ve subgenual ACC hiperaktivitesini azaltır.'
  },
  rtms_right: {
    label: 'rTMS (Sağ DLPFC · 1 Hz)',
    freqHz: 1,
    intensityPct: 70,
    targetName: 'Sağ DLPFC & Anksiyete Ağları',
    note: 'Düşük frekanslı (1 Hz) sürekli darbeler aşırı uyarılmış sağ prefrontal ve amigdala devrelerini inhibitör olarak yatıştırır.'
  },
  tdcs: {
    label: 'tDCS (2 mA Anodal)',
    freqHz: 0,
    intensityPct: 45,
    targetName: 'Anot (F3) → Katot (F4) Akımı',
    note: 'Düşük şiddette doğru akım (1–2 mA), doğrudan aksiyon potansiyeli tetiklemez ancak nöron zar eşiğini kolaylaştırarak nöroplastisiteyi destekler.'
  },
  ect: {
    label: 'EKT (RUL / Bitemporal)',
    freqHz: 60,
    intensityPct: 100,
    targetName: 'Yaygın Kortikal–Limbik Senkronizasyon',
    note: 'Seçilmiş dirençli ağır depresyon, katatoni ve akut intihar riskinde en hızlı ve en yüksek yanıt oranları bildirilen nöromodülasyon yöntemlerindendir.'
  }
};

const NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'rtms_left',
    title: '1. Sekiz-Bobin (Figure-8) Manyetik Odaklama',
    subtitle: 'Sol DLPFC Hedefleme (5 cm / Beam F3)',
    body: 'Kafatası yüzeyine temas eden 8 biçimli bobin, 2–3 cm derinliğe kadar ağrısız manyetik alan geçirerek alttaki kortikal nöronları depolarize eder.',
    clinicalNote: 'Hasta seans boyunca uyanıktır, anestezi gerekmez ve günlük yaşamına hemen dönebilir.'
  },
  {
    id: 'cascade',
    title: '2. Subgenual ACC’ye Derin Bağlantı Etkisi',
    subtitle: 'Yüzeyden Derin Limbik Ağa Yayılım',
    body: 'Manyetik alan doğrudan derine inemese de DLPFC ile bağlantılı subgenual singulat korteksi (sgACC) dolaylı olarak normalize eder.',
    clinicalNote: 'Aşağıdaki "Kafatası Şeffaflığı" ayarını artırarak derin sgACC düğümüne inen aksonal aktivasyonu inceleyin.'
  },
  {
    id: 'tdcs',
    title: '3. tDCS: Zar Eşiği Modülasyonu',
    subtitle: 'Anodal Eksitasyon & Katodal İnhibisyon',
    body: 'Sol ön lob üzerine yerleştirilen pozitif (Anot) sünger elektrot sinaptik LTP’yi kolaylaştırır; bilişsel eğitim veya BDT ile birleştirildiğinde etkisi artar.',
    clinicalNote: 'Seans başına 20–30 dakika süren 1–2 mA akım yalnızca hafif karıncalanma hissi oluşturur.'
  },
  {
    id: 'ect',
    title: '4. EKT: Küresel Nörotrofik Reset (BDNF)',
    subtitle: 'Katatoni ve Ağır Melankolide Hayat Kurtarıcı',
    body: 'Kısa genel anestezi altında uygulanan kontrollü elektriksel uyarı yaygın BDNF artışı ve nörokimyasal yeniden dengeleme başlatır.',
    clinicalNote: 'Modern anestezi ve kas gevşetici altında uygulanır; gebelikte ağır/hayatı tehdit eden klinik durumlarda psikiyatri, anestezi ve kadın-doğum (obstetri) multidisipliner eşgüdümüyle değerlendirilebilen önemli bir seçenektir.'
  }
];

const EN_MODALITY_META: Record<
  NeuroModality,
  { label: string; freqHz: number; intensityPct: number; targetName: string; note: string }
> = {
  rtms_left: {
    label: 'rTMS (Left DLPFC · 10 Hz)',
    freqHz: 10,
    intensityPct: 80,
    targetName: 'Left Dorsolateral Prefrontal Cortex',
    note: 'High-frequency (10 Hz) or iTBS magnetic pulses stimulate hypoactive left DLPFC and dampen subgenual ACC hyperactivity.'
  },
  rtms_right: {
    label: 'rTMS (Right DLPFC · 1 Hz)',
    freqHz: 1,
    intensityPct: 70,
    targetName: 'Right DLPFC & Anxiety Networks',
    note: 'Low-frequency (1 Hz) continuous pulses exert an inhibitory effect to calm hyperactive right prefrontal and amygdala circuits.'
  },
  tdcs: {
    label: 'tDCS (2 mA Anodal)',
    freqHz: 0,
    intensityPct: 45,
    targetName: 'Anode (F3) → Cathode (F4) Current',
    note: 'Low-intensity direct current (1–2 mA) does not directly trigger action potentials but lowers neuronal threshold to facilitate neuroplasticity.'
  },
  ect: {
    label: 'ECT (RUL / Bitemporal)',
    freqHz: 60,
    intensityPct: 100,
    targetName: 'Widespread Cortical–Limbic Synchronization',
    note: 'Among the fastest and highest-response neuromodulation treatments for selected treatment-resistant depression, catatonia, and acute suicide risk.'
  }
};

const EN_NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'rtms_left',
    title: '1. Figure-8 Coil Magnetic Focusing',
    subtitle: 'Left DLPFC Targeting (5 cm / Beam F3)',
    body: 'Placed against the scalp, the figure-8 coil delivers painless magnetic pulses 2–3 cm deep to depolarize underlying cortical neurons.',
    clinicalNote: 'The patient remains awake throughout the session without anesthesia and can return to daily routines immediately.'
  },
  {
    id: 'cascade',
    title: '2. Deep Connectivity to Subgenual ACC',
    subtitle: 'Propagating from Surface Cortex to Deep Limbic Network',
    body: 'Although the magnetic field does not reach deep structures directly, it indirectly normalizes functionally connected subgenual cingulate cortex (sgACC).',
    clinicalNote: 'Increase "Skull Transparency" below to inspect axonal activation cascading down to the deep sgACC node.'
  },
  {
    id: 'tdcs',
    title: '3. tDCS: Membrane Threshold Modulation',
    subtitle: 'Anodal Excitation & Cathodal Inhibition',
    body: 'A positive (anodal) sponge electrode over the left frontal lobe facilitates synaptic LTP, especially when paired with cognitive training or CBT.',
    clinicalNote: 'A 20–30 minute session at 1–2 mA typically causes only mild scalp tingling.'
  },
  {
    id: 'ect',
    title: '4. ECT: Global Neurotrophic Reset (BDNF)',
    subtitle: 'Life-Saving in Catatonia & Severe Melancholia',
    body: 'Controlled electrical stimulation under brief general anesthesia triggers widespread BDNF elevation and neurochemical recalibration.',
    clinicalNote: 'Delivered with modern anesthesia and muscle relaxation; in severe or life-threatening perinatal illness, it is an important option coordinated across psychiatry, anesthesia, and obstetrics.'
  }
];

const _camGoal = new THREE.Vector3(-4.2, 4.6, 11.8);
const _targetGoal = new THREE.Vector3(0, 1.0, 0);

export const Neuromodulation3DScene: React.FC = () => {
  const { isEn } = useLanguage();
  const modalityMeta = isEn ? EN_MODALITY_META : MODALITY_META;
  const narrationSteps = isEn ? EN_NARRATION_STEPS : NARRATION_STEPS;

  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  const [modality, setModality] = useState<NeuroModality>('rtms_left');
  const [intensity, setIntensity] = useState<number>(80);
  const [skullTransparency, setSkullTransparency] = useState<number>(38);
  const [showFieldRings, setShowFieldRings] = useState<boolean>(true);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [autoTour, setAutoTour] = useState(false);
  const [settings, setSettings] = useState<SharedSceneSettings>({
    showLabels: true,
    autoRotate: false,
    simSpeed: 1.0,
    isPaused: false
  });

  const stateRef = useRef({
    modality,
    intensity,
    skullTransparency,
    showFieldRings,
    settings,
    cameraFly: false
  });

  useEffect(() => {
    stateRef.current.modality = modality;
    stateRef.current.intensity = intensity;
    stateRef.current.skullTransparency = skullTransparency;
    stateRef.current.showFieldRings = showFieldRings;
    stateRef.current.settings = settings;
  }, [modality, intensity, skullTransparency, showFieldRings, settings]);

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    if (idx === 0) {
      setModality('rtms_left');
      setIntensity(80);
      _camGoal.set(-5.2, 4.8, 10.6);
      _targetGoal.set(-0.8, 1.4, 0.8);
    } else if (idx === 1) {
      setSkullTransparency(18);
      _camGoal.set(0.5, 3.6, 11.4);
      _targetGoal.set(0, 0.8, 0.2);
    } else if (idx === 2) {
      setModality('tdcs');
      setIntensity(45);
      _camGoal.set(0, 5.2, 11.8);
      _targetGoal.set(0, 1.2, 0.5);
    } else {
      setModality('ect');
      setIntensity(100);
      _camGoal.set(5.4, 4.2, 11.2);
      _targetGoal.set(0, 1.0, 0);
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
        fogDensity: 0.013,
        fov: 42,
        cameraPosition: [-4.2, 4.6, 11.8],
        minDistance: 5,
        maxDistance: 26
      });
    } catch {
      setWebglError(true);
      return;
    }

    const { scene, camera, renderer, controls, isSoftwareGl, dispose } = studio;
    controls.target.set(0, 1.0, 0);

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
    floor.position.y = -2.0;
    scene.add(floor);

    const labels: THREE.Sprite[] = [];

    // 1. Cranium / Cortical Shell
    const headRoot = new THREE.Group();
    headRoot.position.set(0, 0.8, 0);
    scene.add(headRoot);

    const skullMat = new THREE.MeshPhysicalMaterial({
      color: 0xd5dee7,
      roughness: 0.35,
      metalness: 0.05,
      transparent: true,
      opacity: 0.38,
      clearcoat: 0.65,
      depthWrite: false
    });
    const skullGeo = new THREE.SphereGeometry(2.55, 36, 28);
    skullGeo.scale(0.88, 0.96, 1.15);
    const skullMesh = new THREE.Mesh(skullGeo, skullMat);
    headRoot.add(skullMesh);

    // Target Nodes: Left DLPFC, Right DLPFC, Subgenual ACC
    const leftDlpfc = createCompositeNodeGroup({ colorHex: 0x1b2a41, ringColorHex: 0x8ea2b8, radius: 0.42, isHub: true });
    leftDlpfc.group.position.set(-1.35, 1.25, 1.45);
    headRoot.add(leftDlpfc.group);
    const lLbl = createNodeLabelSprite(
      isEn ? 'Left DLPFC' : 'Sol DLPFC',
      isEn ? 'F3 Target' : 'F3 Hedef',
      renderer,
      { scale: 0.011 }
    );
    lLbl.position.set(-0.6, 0.78, 0.4);
    leftDlpfc.group.add(lLbl);
    labels.push(lLbl);

    const rightDlpfc = createCompositeNodeGroup({ colorHex: 0x3b5b84, ringColorHex: 0xaab7c4, radius: 0.38 });
    rightDlpfc.group.position.set(1.35, 1.25, 1.45);
    headRoot.add(rightDlpfc.group);
    const rLbl = createNodeLabelSprite(
      isEn ? 'Right DLPFC' : 'Sağ DLPFC',
      isEn ? 'F4 Region' : 'F4 Bölgesi',
      renderer,
      { scale: 0.011 }
    );
    rLbl.position.set(0.6, 0.78, 0.4);
    rightDlpfc.group.add(rLbl);
    labels.push(rLbl);

    const sgAcc = createCompositeNodeGroup({ colorHex: 0x8c2d29, ringColorHex: 0xd99b9b, radius: 0.46, isHub: true });
    sgAcc.group.position.set(0, -0.15, 0.45);
    headRoot.add(sgAcc.group);
    const sgLbl = createNodeLabelSprite(
      'Subgenual ACC',
      isEn ? 'Deep Limbic Network' : 'Derin Limbik Ağ',
      renderer,
      { scale: 0.011 }
    );
    sgLbl.position.set(0, -0.85, 0);
    sgAcc.group.add(sgLbl);
    labels.push(sgLbl);

    // Connection tract from Left DLPFC -> sgACC & Right DLPFC -> sgACC
    const leftTract = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, 1.25, 1.45),
      new THREE.Vector3(-0.7, 0.55, 1.0),
      new THREE.Vector3(0, -0.15, 0.45)
    ]);
    const rightTract = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.35, 1.25, 1.45),
      new THREE.Vector3(0.7, 0.55, 1.0),
      new THREE.Vector3(0, -0.15, 0.45)
    ]);
    const tractMat = new THREE.MeshStandardMaterial({ color: 0x1b2a41, roughness: 0.35, metalness: 0.3 });
    headRoot.add(new THREE.Mesh(new THREE.TubeGeometry(leftTract, 20, 0.05, 8, false), tractMat));
    headRoot.add(new THREE.Mesh(new THREE.TubeGeometry(rightTract, 20, 0.05, 8, false), tractMat));

    // 2. Figure-8 rTMS Coil Assembly (Composite 4-part)
    const coilGroup = new THREE.Group();
    const coilMat = new THREE.MeshStandardMaterial({ color: 0x0f1c2e, roughness: 0.28, metalness: 0.72 });
    const copperMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.22, metalness: 0.85 });
    const loopA = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.11, 14, 36), coilMat);
    loopA.position.x = -0.58;
    const loopB = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.11, 14, 36), coilMat);
    loopB.position.x = 0.58;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 1.4, 16), copperMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(1.5, 0, 0);
    coilGroup.add(loopA, loopB, handle);
    coilGroup.position.set(-1.9, 2.0, 2.1);
    coilGroup.lookAt(-1.35, 1.25, 1.45);
    headRoot.add(coilGroup);

    // 3. tDCS / ECT Pad Electrodes
    const padAnode = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.75, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x9b2c2c, roughness: 0.4, metalness: 0.2 })
    );
    padAnode.position.set(-1.7, 1.6, 1.85);
    padAnode.lookAt(-1.35, 1.25, 1.45);
    const padCathode = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.75, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x1b2a41, roughness: 0.4, metalness: 0.2 })
    );
    padCathode.position.set(1.7, 1.6, 1.85);
    padCathode.lookAt(1.35, 1.25, 1.45);
    headRoot.add(padAnode, padCathode);

    // 4. Concentric Magnetic / Electrical Field Flux Rings
    const fieldGroup = new THREE.Group();
    headRoot.add(fieldGroup);
    const fluxRings = [0, 1, 2, 3].map((i) => {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(0.45 + i * 0.28, 0.03, 8, 36),
        new THREE.MeshBasicMaterial({ color: 0x2b6cb0, transparent: true, opacity: 0.65 })
      );
      fieldGroup.add(m);
      return m;
    });

    // Impulse beads cascading into sgACC
    const beadGeo = new THREE.SphereGeometry(0.11, 12, 12);
    const beadMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.2 });
    const cascadeBeads = [0, 0.33, 0.66].map((off) => {
      const m = new THREE.Mesh(beadGeo, beadMat);
      headRoot.add(m);
      return { mesh: m, off };
    });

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
      skullMat.opacity = st.skullTransparency / 100;
      skullMat.visible = st.skullTransparency > 2;

      const isRtms = st.modality === 'rtms_left' || st.modality === 'rtms_right';
      coilGroup.visible = isRtms;
      padAnode.visible = !isRtms;
      padCathode.visible = !isRtms;

      // Position coil over Left or Right DLPFC smoothly
      const targetCoilX = st.modality === 'rtms_right' ? 1.95 : -1.95;
      coilGroup.position.x = THREE.MathUtils.damp(coilGroup.position.x, targetCoilX, 7, dt);
      coilGroup.lookAt(st.modality === 'rtms_right' ? 1.35 : -1.35, 1.25, 1.45);

      fieldGroup.visible = st.showFieldRings;
      const intensityScale = 0.5 + (st.intensity / 100) * 0.75;
      const pulseSpeed = st.modality === 'rtms_right' ? 1.2 : st.modality === 'ect' ? 6.0 : 3.2;

      fluxRings.forEach((ring, i) => {
        const phase = (simTime * pulseSpeed + i * 0.25) % 1;
        if (st.modality === 'rtms_right') {
          ring.position.set(1.35 + phase * -0.35, 1.25 - phase * 0.35, 1.45 - phase * 0.35);
          ring.lookAt(0, 0, 0);
        } else if (st.modality === 'rtms_left') {
          ring.position.set(-1.35 + phase * 0.45, 1.25 - phase * 0.4, 1.45 - phase * 0.4);
          ring.lookAt(0, 0, 0);
        } else {
          ring.position.set(-1.35 + phase * 2.7, 1.25, 1.45);
          ring.lookAt(1.35, 1.25, 1.45);
        }
        ring.scale.setScalar((0.7 + phase * 0.5) * intensityScale);
        const rm = ring.material as THREE.MeshBasicMaterial;
        rm.opacity = (1 - phase) * 0.75;
        rm.color.setHex(st.modality === 'ect' ? 0xb45309 : 0x2563eb);
      });

      const activeCurve = st.modality === 'rtms_right' ? rightTract : leftTract;
      cascadeBeads.forEach((b) => {
        activeCurve.getPointAt((simTime * (0.4 + (st.intensity / 100) * 0.9) + b.off) % 1, b.mesh.position);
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
      dispose();
    };
  }, [isEn]);

  const modInfo = modalityMeta[modality];

  return webglError ? (
    <div className="p-8 bg-white border border-[#D5DEE7] rounded-2xl text-center space-y-2">
      <ShieldAlert className="w-8 h-8 text-[#1B2A41] mx-auto" />
      <p className="text-sm text-[#4E616E]">
        {isEn
          ? '3D Neuromodulation Laboratory could not be initialized (WebGL support required).'
          : '3D Nöromodülasyon Laboratuvarı başlatılamadı (WebGL desteği gerekiyor).'}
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
          eyebrow: isEn ? `${modInfo.targetName} · Intensity: ${intensity}%` : `${modInfo.targetName} · Şiddet: %${intensity}`,
          title: modInfo.label,
          description: modInfo.note,
          highlightNote: narrationSteps[activeStepIndex].clinicalNote
        }}
        settings={settings}
        onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
        onResetCamera={() => {
          setModality('rtms_left');
          setIntensity(80);
          setSkullTransparency(38);
          _camGoal.set(-4.2, 4.6, 11.8);
          _targetGoal.set(0, 1.0, 0);
          stateRef.current.cameraFly = true;
        }}
        parameterControls={
          <>
            <div className="flex items-center gap-1 bg-[#F7F8F6] p-1 rounded-lg border border-[#D5DEE7] overflow-x-auto max-w-full">
              {(Object.keys(modalityMeta) as NeuroModality[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setModality(key);
                    setIntensity(modalityMeta[key].intensityPct);
                  }}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                    modality === key
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  {modalityMeta[key].label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn ? `Stimulation Intensity (${intensity}%)` : `Uyarı Şiddeti (%${intensity})`}
                </span>
                <input
                  type="range"
                  min={20}
                  max={100}
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-20 accent-[#1B2A41] cursor-pointer"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn ? `Skull Transparency (${skullTransparency}%)` : `Kafatası Şeffaflığı (%${skullTransparency})`}
                </span>
                <input
                  type="range"
                  min={0}
                  max={70}
                  value={skullTransparency}
                  onChange={(e) => setSkullTransparency(Number(e.target.value))}
                  className="w-20 accent-[#1B2A41] cursor-pointer"
                />
              </div>
            </div>
          </>
        }
        extraVisualControls={
          <button
            type="button"
            onClick={() => setShowFieldRings((v) => !v)}
            className={`px-2.5 py-1.5 text-[11px] font-medium rounded-lg border transition-colors cursor-pointer ${
              showFieldRings
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-[#F7F8F6] text-[#4E616E] border-[#D5DEE7]'
            }`}
          >
            {isEn
              ? `Field Rings: ${showFieldRings ? 'On' : 'Off'}`
              : `Alan Halkaları: ${showFieldRings ? 'Açık' : 'Kapalı'}`}
          </button>
        }
      />
    </div>
  );
};
