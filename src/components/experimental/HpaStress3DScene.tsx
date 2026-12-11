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

type HpaScenario = 'acute' | 'chronic' | 'ptsd' | 'recovery';

const HPA_SCENARIOS: Record<
  HpaScenario,
  { label: string; defaultStress: number; defaultFeedback: number; note: string }
> = {
  acute: {
    label: 'Akut Stres Yanıtı',
    defaultStress: 72,
    defaultFeedback: 88,
    note: 'Kısa süreli tehdit karşısında CRH → ACTH → Kortizol hızla yükselir, ardından sağlıklı hipokampal geri bildirim sistemi kapatır.'
  },
  chronic: {
    label: 'Kronik Stres & Depresyon',
    defaultStress: 88,
    defaultFeedback: 32,
    note: 'Sürekli kortizol maruziyeti glukokortikoid reseptörlerini (GR) duyarsızlaştırır; negatif geri bildirim freni bozulur.'
  },
  ptsd: {
    label: 'TSSB (Aşırı Duyarlı Fren)',
    defaultStress: 60,
    defaultFeedback: 100,
    note: 'TSSB’de hipofiz GR reseptörleri aşırı duyarlıdır; yüksek CRH aktivitesine rağmen bazal kortizol düşük kalabilir.'
  },
  recovery: {
    label: 'Tedavi & Toparlanma',
    defaultStress: 28,
    defaultFeedback: 92,
    note: 'SSRI ve stres regülasyonu ile hipokampal BDNF artar, negatif geri bildirim kemeri yeniden aktifleşir.'
  }
};

const NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'acute',
    title: '1. Hipotalamik Alarm: CRH Salınımı',
    subtitle: 'PVN Çekirdeği → Ön Hipofiz İletimi',
    body: 'Amigdala stres uyaranı gönderdiğinde Hipotalamus paraventriküler çekirdekten CRH salgılayarak kaskadı başlatır.',
    clinicalNote: 'Akut dönemde bu enerji mobilizasyonu hayatta kalmak için adaptiftir.'
  },
  {
    id: 'pituitary',
    title: '2. Hipofiz → Adrenal Korteks (ACTH → Kortizol)',
    subtitle: 'Sistemik Stres Hormonu Dalgası',
    body: 'Ön hipofizden kana karışan ACTH, böbreküstü bezi korteksini uyararak kortizol üretimini tetikler.',
    clinicalNote: 'Kısa süreli kortizol artışı dikkati keskinleştirir; ancak kronik yüksekliği metabolik ve bilişsel yıkım getirir.'
  },
  {
    id: 'chronic',
    title: '3. Kronik Stres & Geri Bildirim Kırılması',
    subtitle: 'Allostatik Yük & Hipokampal Baskılanma',
    body: 'Haftalarca süren kortizol dalgası hipokampus dendritlerini zayıflatır ve yükselmiş kortizolü durdurması gereken fren kemerini tıkar.',
    clinicalNote: 'Majör depresyon olgularının önemli bir alt grubunda (özellikle ağır veya melankolik özellikli tablolarda) HPA aksı düzensizliği ve kortizol geri bildirim zayıflaması gözlenebilir (tanısal test değildir).'
  },
  {
    id: 'recovery',
    title: '4. Negatif Geri Bildirimin Onarılması',
    subtitle: 'BDNF, Psikoterapi & Nöroendokrin Denge',
    body: 'Stres yükü azalıp GR duyarlılığı onarıldığında, yeşil/lacivert dönüş kemeri tekrar açılarak CRH salınımını dengeler.',
    clinicalNote: 'Aşağıdaki "Stres Yükü" ve "Geri Bildirim Freni" sürgüleriyle eksenin tüm dengesini canlı test edebilirsiniz.'
  }
];

const EN_HPA_SCENARIOS: Record<
  HpaScenario,
  { label: string; defaultStress: number; defaultFeedback: number; note: string }
> = {
  acute: {
    label: 'Acute Stress Response',
    defaultStress: 72,
    defaultFeedback: 88,
    note: 'Under brief threat, CRH → ACTH → Cortisol surges rapidly, after which healthy hippocampal negative feedback shuts down the cascade.'
  },
  chronic: {
    label: 'Chronic Stress & Depression',
    defaultStress: 88,
    defaultFeedback: 32,
    note: 'Sustained cortisol exposure desensitizes glucocorticoid receptors (GR), impairing the negative feedback brake.'
  },
  ptsd: {
    label: 'PTSD (Hypersensitive Brake)',
    defaultStress: 60,
    defaultFeedback: 100,
    note: 'In PTSD, pituitary GR receptors are hypersensitive; despite high CRH drive, basal cortisol can remain low.'
  },
  recovery: {
    label: 'Treatment & Recovery',
    defaultStress: 28,
    defaultFeedback: 92,
    note: 'With SSRIs and stress regulation, hippocampal BDNF increases and the negative feedback arch restores equilibrium.'
  }
};

const EN_NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'acute',
    title: '1. Hypothalamic Alarm: CRH Release',
    subtitle: 'PVN Nucleus → Anterior Pituitary Signaling',
    body: 'When the amygdala sends a threat signal, the hypothalamic paraventricular nucleus secretes CRH to initiate the cascade.',
    clinicalNote: 'Acutely, this energy mobilization is adaptive for survival.'
  },
  {
    id: 'pituitary',
    title: '2. Pituitary → Adrenal Cortex (ACTH → Cortisol)',
    subtitle: 'Systemic Stress Hormone Surge',
    body: 'ACTH entering the bloodstream stimulates the adrenal cortex to synthesize and release cortisol.',
    clinicalNote: 'Short-term cortisol sharpens attention, whereas chronic elevation drives metabolic and cognitive strain.'
  },
  {
    id: 'chronic',
    title: '3. Chronic Stress & Feedback Breakdown',
    subtitle: 'Allostatic Load & Hippocampal Suppression',
    body: 'Weeks of elevated cortisol remodel hippocampal dendrites and weaken the feedback loop meant to halt excess secretion.',
    clinicalNote: 'A substantial subgroup of major depression cases (especially severe or melancholic) show HPA dysregulation and blunted feedback (not a diagnostic test).'
  },
  {
    id: 'recovery',
    title: '4. Restoring Negative Feedback',
    subtitle: 'BDNF, Psychotherapy & Neuroendocrine Balance',
    body: 'As stress load falls and GR sensitivity recovers, the return arch reopens to stabilize CRH signaling.',
    clinicalNote: 'Use the "Stress Load" and "Feedback" sliders below to test the axis balance live.'
  }
];

const _camGoal = new THREE.Vector3(0, 4.4, 13.5);
const _targetGoal = new THREE.Vector3(0, 1.4, 0);

export const HpaStress3DScene: React.FC = () => {
  const { isEn } = useLanguage();
  const hpaScenarios = isEn ? EN_HPA_SCENARIOS : HPA_SCENARIOS;
  const narrationSteps = isEn ? EN_NARRATION_STEPS : NARRATION_STEPS;

  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  const [scenario, setScenario] = useState<HpaScenario>('acute');
  const [stressLoad, setStressLoad] = useState<number>(72);
  const [feedbackSensitivity, setFeedbackSensitivity] = useState<number>(88);
  const [tierSpread, setTierSpread] = useState<number>(20);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [autoTour, setAutoTour] = useState(false);
  const [settings, setSettings] = useState<SharedSceneSettings>({
    showLabels: true,
    autoRotate: false,
    simSpeed: 1.0,
    isPaused: false
  });

  const stateRef = useRef({
    scenario,
    stressLoad,
    feedbackSensitivity,
    tierSpread,
    settings,
    cameraFly: false
  });

  useEffect(() => {
    stateRef.current.scenario = scenario;
    stateRef.current.stressLoad = stressLoad;
    stateRef.current.feedbackSensitivity = feedbackSensitivity;
    stateRef.current.tierSpread = tierSpread;
    stateRef.current.settings = settings;
  }, [scenario, stressLoad, feedbackSensitivity, tierSpread, settings]);

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    if (idx === 0) {
      setScenario('acute');
      setStressLoad(72);
      setFeedbackSensitivity(88);
      _camGoal.set(0, 5.8, 10.5);
      _targetGoal.set(0, 3.2, 0);
    } else if (idx === 1) {
      _camGoal.set(4.5, 3.5, 11.2);
      _targetGoal.set(0, 1.2, 0);
    } else if (idx === 2) {
      setScenario('chronic');
      setStressLoad(88);
      setFeedbackSensitivity(32);
      _camGoal.set(-5.8, 3.6, 11.2);
      _targetGoal.set(-1.2, 1.8, 0);
    } else {
      setScenario('recovery');
      setStressLoad(28);
      setFeedbackSensitivity(92);
      _camGoal.set(0, 4.4, 13.5);
      _targetGoal.set(0, 1.4, 0);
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
        cameraPosition: [0, 4.4, 13.5],
        minDistance: 5,
        maxDistance: 28
      });
    } catch {
      setWebglError(true);
      return;
    }

    const { scene, camera, renderer, controls, isSoftwareGl, dispose } = studio;
    controls.target.set(0, 1.4, 0);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    const onControlStart = () => {
      stateRef.current.cameraFly = false;
    };
    controls.addEventListener('start', onControlStart);

    const floor = createClinicalStageFloor(12);
    floor.position.y = -1.6;
    scene.add(floor);

    const labels: THREE.Sprite[] = [];

    // 3 Endocrine Tier Composite Nodes: Hypothalamus -> Pituitary -> Adrenal
    const hypo = createCompositeNodeGroup({ colorHex: 0x1b2a41, ringColorHex: 0x8ea2b8, radius: 0.65, isHub: true });
    hypo.group.position.set(0, 3.8, 0);
    scene.add(hypo.group);
    const hypoLbl = createNodeLabelSprite(
      isEn ? 'Hypothalamus' : 'Hipotalamus',
      isEn ? 'CRH Release' : 'CRH Salgısı',
      renderer,
      { scale: 0.012 }
    );
    hypoLbl.position.set(1.4, 0.3, 0);
    hypo.group.add(hypoLbl);
    labels.push(hypoLbl);

    const pit = createCompositeNodeGroup({ colorHex: 0x2c4a6b, ringColorHex: 0xaab7c4, radius: 0.54 });
    pit.group.position.set(0, 1.6, 0);
    scene.add(pit.group);
    const pitLbl = createNodeLabelSprite(
      isEn ? 'Anterior Pituitary' : 'Ön Hipofiz',
      isEn ? 'ACTH Signal' : 'ACTH Sinyali',
      renderer,
      { scale: 0.012 }
    );
    pitLbl.position.set(1.4, 0.25, 0);
    pit.group.add(pitLbl);
    labels.push(pitLbl);

    const adrenal = createCompositeNodeGroup({ colorHex: 0x8c2d29, ringColorHex: 0xd99b9b, radius: 0.68, isHub: true });
    adrenal.group.position.set(0, -0.7, 0);
    scene.add(adrenal.group);
    const adrLbl = createNodeLabelSprite(
      isEn ? 'Adrenal Cortex' : 'Adrenal Korteks',
      isEn ? 'Cortisol Output' : 'Kortizol Üretimi',
      renderer,
      { scale: 0.012 }
    );
    adrLbl.position.set(1.5, 0.25, 0);
    adrenal.group.add(adrLbl);
    labels.push(adrLbl);

    // Descending Hormone Conduit + Ascending Negative Feedback Return Arch
    const descCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 3.8, 0),
      new THREE.Vector3(0, 1.6, 0),
      new THREE.Vector3(0, -0.7, 0)
    ]);
    const descMat = new THREE.MeshStandardMaterial({ color: 0x1b2a41, roughness: 0.35, metalness: 0.3 });
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(descCurve, 24, 0.075, 10, false), descMat));

    const feedbackCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.4, -0.7, 0),
      new THREE.Vector3(-3.3, 0.6, 0.3),
      new THREE.Vector3(-3.3, 2.8, 0.2),
      new THREE.Vector3(-0.5, 3.8, 0)
    ]);
    const feedbackMat = new THREE.MeshStandardMaterial({
      color: 0x2f855a,
      roughness: 0.3,
      metalness: 0.35,
      transparent: true,
      opacity: 0.82
    });
    const feedbackTube = new THREE.Mesh(new THREE.TubeGeometry(feedbackCurve, 36, 0.085, 10, false), feedbackMat);
    scene.add(feedbackTube);

    const fbLbl = createNodeLabelSprite(
      isEn ? 'Negative Feedback' : 'Negatif Geri Bildirim',
      isEn ? 'Hippocampal Brake' : 'Hipokampal Fren',
      renderer,
      { scale: 0.0115 }
    );
    fbLbl.position.set(-3.9, 1.75, 0.2);
    labels.push(fbLbl);
    scene.add(fbLbl);

    // Hormone Signal Beads (CRH/ACTH down + Cortisol feedback up)
    const downBeadGeo = new THREE.SphereGeometry(0.14, 12, 12);
    const downBeadMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.2 });
    const downBeads = [0, 0.33, 0.66].map((offset) => {
      const m = new THREE.Mesh(downBeadGeo, downBeadMat);
      scene.add(m);
      return { mesh: m, offset };
    });

    const fbBeadMat = new THREE.MeshStandardMaterial({ color: 0x2f855a, roughness: 0.2 });
    const fbBeads = [0, 0.5].map((offset) => {
      const m = new THREE.Mesh(downBeadGeo, fbBeadMat);
      scene.add(m);
      return { mesh: m, offset };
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

      // Vertical tier separation
      const spread = (st.tierSpread / 100) * 1.1;
      hypo.group.position.y = THREE.MathUtils.damp(hypo.group.position.y, 3.6 + spread, 7, dt);
      adrenal.group.position.y = THREE.MathUtils.damp(adrenal.group.position.y, -0.5 - spread * 0.7, 7, dt);

      // Cortisol output scale & speed
      const effectiveDrive = Math.max(0.25, (st.stressLoad / 100) * (1.35 - (st.feedbackSensitivity / 100) * 0.5));
      const adrScale = 0.85 + effectiveDrive * 0.45;
      adrenal.group.scale.setScalar(THREE.MathUtils.damp(adrenal.group.scale.x, adrScale, 7, dt));
      hypo.ringMesh.rotation.z += dt * (0.4 + effectiveDrive) * st.settings.simSpeed;
      adrenal.ringMesh.rotation.z -= dt * (0.4 + effectiveDrive) * st.settings.simSpeed;

      // Feedback loop strength visualization
      const fbStrength = st.feedbackSensitivity / 100;
      feedbackMat.opacity = 0.25 + fbStrength * 0.65;
      feedbackMat.color.setHex(fbStrength < 0.45 ? 0x9b2c2c : 0x2f855a);
      fbBeadMat.color.setHex(fbStrength < 0.45 ? 0x9b2c2c : 0x2f855a);

      downBeads.forEach((b) => {
        const t = (simTime * (0.45 + effectiveDrive * 0.6) + b.offset) % 1;
        descCurve.getPointAt(t, b.mesh.position);
      });
      fbBeads.forEach((b) => {
        const t = (simTime * (0.25 + fbStrength * 0.75) + b.offset) % 1;
        feedbackCurve.getPointAt(t, b.mesh.position);
        b.mesh.scale.setScalar(0.5 + fbStrength * 0.6);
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

  return webglError ? (
    <div className="p-8 bg-white border border-[#D5DEE7] rounded-2xl text-center space-y-2">
      <ShieldAlert className="w-8 h-8 text-[#1B2A41] mx-auto" />
      <p className="text-sm text-[#4E616E]">
        {isEn
          ? '3D HPA Stress Axis scene could not be initialized (WebGL support required).'
          : '3D HPA Stres Ekseni sahnesi başlatılamadı (WebGL desteği gerekiyor).'}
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
            ? `Simulated Conceptual Model · Stress Load: ${stressLoad}% · Feedback: ${feedbackSensitivity}%`
            : `Simüle Kavramsal Model · Stres Yükü: %${stressLoad} · Geri Bildirim: %${feedbackSensitivity}`,
          title: hpaScenarios[scenario].label,
          description: hpaScenarios[scenario].note,
          highlightNote: narrationSteps[activeStepIndex].clinicalNote
        }}
        settings={settings}
        onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
        onResetCamera={() => {
          setScenario('acute');
          setStressLoad(72);
          setFeedbackSensitivity(88);
          setTierSpread(20);
          _camGoal.set(0, 4.4, 13.5);
          _targetGoal.set(0, 1.4, 0);
          stateRef.current.cameraFly = true;
        }}
        parameterControls={
          <>
            <div className="flex items-center gap-1 bg-[#F7F8F6] p-1 rounded-lg border border-[#D5DEE7] overflow-x-auto max-w-full">
              {(Object.keys(hpaScenarios) as HpaScenario[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setScenario(key);
                    setStressLoad(hpaScenarios[key].defaultStress);
                    setFeedbackSensitivity(hpaScenarios[key].defaultFeedback);
                  }}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                    scenario === key
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  {hpaScenarios[key].label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn ? `Stress Load (${stressLoad}%)` : `Stres Yükü (%${stressLoad})`}
                </span>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={stressLoad}
                  onChange={(e) => setStressLoad(Number(e.target.value))}
                  className="w-20 accent-[#1B2A41] cursor-pointer"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn ? `Feedback (${feedbackSensitivity}%)` : `Geri Bildirim (%${feedbackSensitivity})`}
                </span>
                <input
                  type="range"
                  min={15}
                  max={100}
                  value={feedbackSensitivity}
                  onChange={(e) => setFeedbackSensitivity(Number(e.target.value))}
                  className="w-20 accent-[#1B2A41] cursor-pointer"
                />
              </div>
            </div>
          </>
        }
        extraVisualControls={
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
              {isEn ? `Tier Separation (${tierSpread}%)` : `Katman Ayrışımı (${tierSpread}%)`}
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={tierSpread}
              onChange={(e) => setTierSpread(Number(e.target.value))}
              className="w-20 accent-[#1B2A41] cursor-pointer"
            />
          </div>
        }
      />
    </div>
  );
};
