import React, { useEffect, useRef, useState } from 'react';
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

type DefenseTier = 'primitive' | 'neurotic' | 'mature' | 'integrated';

interface DefenseShieldInfo {
  id: string;
  label: string;
  tier: Exclude<DefenseTier, 'integrated'>;
  role: string;
  clinicalNote: string;
}

const DEFENSE_SHIELDS: DefenseShieldInfo[] = [
  {
    id: 'splitting',
    label: 'Bölme (Splitting)',
    tier: 'primitive',
    role: 'İnsanları ve benliği ya tamamen kusursuz iyi ya tamamen kötü olarak iki kutba ayırma.',
    clinicalNote: 'Kırılganlık ve terk edilme kaygısına karşı hızlı ama ilişkilerde keskin kopuşlar yaratan ilkel kalkandır.'
  },
  {
    id: 'projection',
    label: 'Yansıtma & Yansıtmalı Özdeşim',
    tier: 'primitive',
    role: 'İçeride katlanılamayan öfke, utanç veya hasedi karşı tarafa aitmiş gibi dışarı yansıtma.',
    clinicalNote: 'Kişi kendi içindeki saldırganlıkla yüzleşmek yerine dış dünyada sürekli suçlayıcı bir nesne görür.'
  },
  {
    id: 'denial',
    label: 'İnkar & Manik Savunma',
    tier: 'primitive',
    role: 'Acı veren gerçekliği veya kaybı hiç yaşanmamış gibi yok sayma ya da aşırı neşeyle örtme.',
    clinicalNote: 'Kısa vadede şoktan korusa da yas sürecini ve gerçekçi problem çözmeyi dondurur.'
  },
  {
    id: 'repression',
    label: 'Bastırma (Represyon)',
    tier: 'neurotic',
    role: 'Kaygı uyandıran dürtü ve anıları bilinçdışının derinliklerine iterek farkındalıktan uzak tutma.',
    clinicalNote: 'Bastırılan duygu yok olmaz; rüyalar, dil sürçmeleri veya açıklanamayan bedensel gerginliklerle döner.'
  },
  {
    id: 'intellectualization',
    label: 'Entelektüalizasyon',
    tier: 'neurotic',
    role: 'Yoğun duygusal acıyı hissetmemek için her şeyi soğuk mantık, teori ve analizlere boğma.',
    clinicalNote: 'Terapide "duyguyu yaşamak yerine duygu hakkında konuşma" direnci olarak sık görülür.'
  },
  {
    id: 'sublimation',
    label: 'Yüceltme (Sublimasyon)',
    tier: 'mature',
    role: 'Ham dürtüsel enerjiyi ve acıyı sanat, bilim, üretim ve yaratıcılığa dönüştürme.',
    clinicalNote: 'En sağlıklı benlik mekanizmalarındandır; içsel gerilimi hem benlik hem toplum için yapıcı bir kanala aktarır.'
  },
  {
    id: 'humor',
    label: 'Mizah & Öz-Gözlem',
    tier: 'mature',
    role: 'İnsanın kendi kusurları ve yaşamın çelişkileriyle yıkılmadan, şefkatli bir mesafeden gülümseyebilmesi.',
    clinicalNote: 'İnkardan farklı olarak acı gerçeği görür ama ona katlanılabilir bir nefes alanı açar.'
  },
  {
    id: 'altruism',
    label: 'Özgecilik & Zihinselleştirme',
    tier: 'mature',
    role: 'Kendi kırılganlığını inkar etmeden başkasının zihnini anlayabilme ve onarıcı katkı sunabilme.',
    clinicalNote: 'Psikodinamik terapide hedef kalkanları tamamen yıkmak değil, ilkel kalkanlardan olgun esnekliğe geçmektir.'
  }
];

const TIER_META: Record<
  DefenseTier,
  { label: string; conflictDefault: number; superegoDefault: number; note: string }
> = {
  primitive: {
    label: 'İlkel Savunmalar',
    conflictDefault: 85,
    superegoDefault: 82,
    note: 'Katı kalkanlar içsel kaygıyı işlemeden dışarı sektirir; çatışma büyüdükçe kalkan panelleri savrulur.'
  },
  neurotic: {
    label: 'Nevrotik Savunmalar',
    conflictDefault: 60,
    superegoDefault: 74,
    note: 'Bastırma ve mantığa bürüme enerjiyi içeride hapseder; sert süperego halkası benliği daraltır.'
  },
  mature: {
    label: 'Olgun Savunmalar',
    conflictDefault: 40,
    superegoDefault: 38,
    note: 'Esnek paneller duygusal enerjiyi süzerek yaratıcı ve onarıcı dış akışa (yüceltme/mizah) dönüştürür.'
  },
  integrated: {
    label: 'Bütünleşik Spektrum',
    conflictDefault: 52,
    superegoDefault: 50,
    note: 'Tüm savunma katmanları aynı benlik mimarisi içinde görülür; tıklayarak tekil mekanizmayı inceleyin.'
  }
};

const NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'integrated',
    title: '1. Benlik (Ego) Mimarisi: Kuramsal Metafor',
    subtitle: 'Freudian / Kernbergian Klasik Psikodinamik Model',
    body: 'Bu şema beyin anatomisini değil, klasik psikodinamik kuramdaki benlik (ego) organizasyonunu simgeler: merkez ham duygusal dürtüleri, dış halka ise içselleştirilmiş Süperego baskısını temsil eder.',
    clinicalNote: 'Eğitim amaçlı kavramsal metafordur; psikodinamik formülasyonda ego, içsel çatışmalar ve dış gerçeklik arasında esnek denge kurmayı hedefler.'
  },
  {
    id: 'primitive',
    title: '2. İlkel Savunmalar: Bölme & Yansıtma',
    subtitle: 'Çatışma Altında Dışarı Sektirme',
    body: 'Kaygı eşiği aşıldığında ilkel savunmalar acıyı içeride tutamaz; duygular dış dünyaya "yansıtılır" veya siyah-beyaz bölünür.',
    clinicalNote: 'Aşağıdaki "İçsel Kaygı" sürgüsünü artırdığınızda ilkel kalkanların dışarı doğru açılıp savrulduğunu görebilirsiniz.'
  },
  {
    id: 'neurotic',
    title: '3. Nevrotik Savunmalar: Bastırma & Entelektüalizasyon',
    subtitle: 'Sert Süperego Altında İçsel Sıkışma',
    body: 'Süperego halkası daraldığında benlik yasak duyguları bastırır ya da aşırı rasyonel analizlerin arkasına saklar.',
    clinicalNote: 'Bu savunmalar dış uyumu korusa da içeride kronik tükenmişlik ve psikosomatik yük biriktirir.'
  },
  {
    id: 'mature',
    title: '4. Terapötik Olgunlaşma: Yüceltme & Esneklik',
    subtitle: 'Katı Zırhtan Esnek Süzgece Geçiş',
    body: 'Psikodinamik çalışmayla süperego yumuşadıkça enerji çarpışmak yerine yapıcı ilişkilere, mizaha ve yaratıcı üretime dönüşür.',
    clinicalNote: 'Savunmaların her biri bir zamanlar ruhu korumak için kurulmuştur; amaç yargılamak değil, dönüştürmektir.'
  }
];

const EN_DEFENSE_SHIELDS: DefenseShieldInfo[] = [
  {
    id: 'splitting',
    label: 'Splitting',
    tier: 'primitive',
    role: 'Polarizing self and others into extremes of either idealized all-good or devalued all-bad.',
    clinicalNote: 'A rapid primitive shield against vulnerability and abandonment anxiety that creates sharp relational ruptures.'
  },
  {
    id: 'projection',
    label: 'Projection & Projective Id.',
    tier: 'primitive',
    role: 'Attributing intolerable internal anger, shame, or envy outward as though it belongs to the other person.',
    clinicalNote: 'Rather than confronting internal aggression, the individual perceives an accusing external object.'
  },
  {
    id: 'denial',
    label: 'Denial & Manic Defense',
    tier: 'primitive',
    role: 'Disavowing painful reality or loss as if it never happened, or masking it with forced euphoria.',
    clinicalNote: 'Protects from acute shock in the short term, yet freezes mourning and realistic problem-solving.'
  },
  {
    id: 'repression',
    label: 'Repression',
    tier: 'neurotic',
    role: 'Pushing anxiety-provoking impulses and memories out of conscious awareness.',
    clinicalNote: 'Repressed affect does not vanish; it returns through dreams, slips, or unexplained somatic tension.'
  },
  {
    id: 'intellectualization',
    label: 'Intellectualization',
    tier: 'neurotic',
    role: 'Burying intense emotional pain under detached logic, theory, and abstract analysis.',
    clinicalNote: 'Often emerges in therapy as talking about feelings instead of experiencing them.'
  },
  {
    id: 'sublimation',
    label: 'Sublimation',
    tier: 'mature',
    role: 'Channeling raw instinctual energy and pain into art, science, craftsmanship, and creation.',
    clinicalNote: 'One of the healthiest ego mechanisms, redirecting inner tension into personally and socially constructive form.'
  },
  {
    id: 'humor',
    label: 'Humor & Self-Observation',
    tier: 'mature',
    role: 'Smiling with compassionate distance at one’s flaws and life’s contradictions without collapsing.',
    clinicalNote: 'Unlike denial, it faces painful truth while creating tolerable breathing room.'
  },
  {
    id: 'altruism',
    label: 'Altruism & Mentalization',
    tier: 'mature',
    role: 'Understanding another’s mind without denying personal vulnerability and offering reparative care.',
    clinicalNote: 'Psychodynamic therapy does not aim to strip away all shields, but to shift from rigid primitive defenses to mature flexibility.'
  }
];

const EN_TIER_META: Record<
  DefenseTier,
  { label: string; conflictDefault: number; superegoDefault: number; note: string }
> = {
  primitive: {
    label: 'Primitive Defenses',
    conflictDefault: 85,
    superegoDefault: 82,
    note: 'Rigid shields deflect internal anxiety outward without processing; as conflict grows, panels flare outward.'
  },
  neurotic: {
    label: 'Neurotic Defenses',
    conflictDefault: 60,
    superegoDefault: 74,
    note: 'Repression and intellectualization trap energy inside while a harsh superego ring constricts the ego.'
  },
  mature: {
    label: 'Mature Defenses',
    conflictDefault: 40,
    superegoDefault: 38,
    note: 'Flexible panels filter emotional energy into creative and reparative expression (sublimation/humor).'
  },
  integrated: {
    label: 'Integrated Spectrum',
    conflictDefault: 52,
    superegoDefault: 50,
    note: 'All defense layers coexist within one ego architecture; click any panel to inspect an individual mechanism.'
  }
};

const EN_NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'integrated',
    title: '1. Ego Architecture: Theoretical Metaphor',
    subtitle: 'Classical Freudian / Kernbergian Psychodynamic Model',
    body: 'This schematic symbolizes ego organization rather than brain anatomy: the core represents raw affective drives and the outer ring internalized Superego pressure.',
    clinicalNote: 'Educational conceptual metaphor; in psychodynamic formulation, the ego negotiates flexible balance between internal conflict and external reality.'
  },
  {
    id: 'primitive',
    title: '2. Primitive Defenses: Splitting & Projection',
    subtitle: 'External Deflection Under High Conflict',
    body: 'When anxiety exceeds threshold, primitive defenses cannot contain pain internally; affect is projected outward or split into black-and-white extremes.',
    clinicalNote: 'Raise the "Internal Anxiety" slider below to watch the primitive panels flare outward.'
  },
  {
    id: 'neurotic',
    title: '3. Neurotic Defenses: Repression & Intellectualization',
    subtitle: 'Internal Constriction Under a Harsh Superego',
    body: 'As the superego ring tightens, the ego represses forbidden feelings or hides behind hyper-rational analysis.',
    clinicalNote: 'Though preserving outward adaptation, these defenses accumulate chronic exhaustion and psychosomatic strain.'
  },
  {
    id: 'mature',
    title: '4. Therapeutic Maturation: Sublimation & Flexibility',
    subtitle: 'From Rigid Armor to Flexible Filter',
    body: 'As psychodynamic work softens superego severity, energy shifts from collision into constructive relationships, humor, and creative work.',
    clinicalNote: 'Every defense originally formed to protect the psyche; the goal is transformation, not judgment.'
  }
];

const _camGoal = new THREE.Vector3(0, 5.2, 13.5);
const _targetGoal = new THREE.Vector3(0, 1.0, 0);

export const PsychodynamicDefense3DScene: React.FC = () => {
  const { isEn } = useLanguage();
  const defenseShields = isEn ? EN_DEFENSE_SHIELDS : DEFENSE_SHIELDS;
  const tierMeta = isEn ? EN_TIER_META : TIER_META;
  const narrationSteps = isEn ? EN_NARRATION_STEPS : NARRATION_STEPS;

  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  const [tier, setTier] = useState<DefenseTier>('integrated');
  const [conflictIntensity, setConflictIntensity] = useState<number>(52);
  const [superegoPressure, setSuperegoPressure] = useState<number>(50);
  const [layerExplode, setLayerExplode] = useState<number>(22);
  const [selectedShield, setSelectedShield] = useState<string | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [autoTour, setAutoTour] = useState(false);
  const [settings, setSettings] = useState<SharedSceneSettings>({
    showLabels: true,
    autoRotate: true,
    simSpeed: 1.0,
    isPaused: false
  });

  const stateRef = useRef({
    tier,
    conflictIntensity,
    superegoPressure,
    layerExplode,
    selectedShield,
    settings,
    cameraFly: false
  });

  useEffect(() => {
    stateRef.current.tier = tier;
    stateRef.current.conflictIntensity = conflictIntensity;
    stateRef.current.superegoPressure = superegoPressure;
    stateRef.current.layerExplode = layerExplode;
    stateRef.current.selectedShield = selectedShield;
    stateRef.current.settings = settings;
  }, [tier, conflictIntensity, superegoPressure, layerExplode, selectedShield, settings]);

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    setSelectedShield(null);
    const stepTier = NARRATION_STEPS[idx].id as DefenseTier;
    setTier(stepTier);
    setConflictIntensity(TIER_META[stepTier].conflictDefault);
    setSuperegoPressure(TIER_META[stepTier].superegoDefault);
    if (stepTier === 'primitive') {
      _camGoal.set(-5.8, 4.8, 11.4);
    } else if (stepTier === 'neurotic') {
      _camGoal.set(5.8, 4.8, 11.4);
    } else if (stepTier === 'mature') {
      _camGoal.set(0, 6.2, 11.6);
    } else {
      _camGoal.set(0, 5.2, 13.5);
    }
    _targetGoal.set(0, 1.0, 0);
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
        cameraPosition: [0, 5.2, 13.5],
        minDistance: 5,
        maxDistance: 28,
        autoRotate: true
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
    floor.position.y = -1.6;
    scene.add(floor);

    const labels: THREE.Sprite[] = [];
    const hitProxies: THREE.Mesh[] = [];

    // 1. Central Affect / Id Core (Multi-part: glowing icosahedral core + orbital aura)
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 1.0, 0);
    scene.add(coreGroup);

    const idCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.95, 2),
      new THREE.MeshPhysicalMaterial({ color: 0x8c2d29, roughness: 0.28, metalness: 0.14, clearcoat: 0.6 })
    );
    idCore.castShadow = true;
    coreGroup.add(idCore);

    const coreLbl = createNodeLabelSprite(
      isEn ? 'Affect Core' : 'Duygulanım Çekirdeği',
      isEn ? 'Unconscious Drive & Anxiety' : 'Bilinçdışı Dürtü & Kaygı',
      renderer,
      { scale: 0.011 }
    );
    coreLbl.position.set(0, 1.55, 0);
    coreGroup.add(coreLbl);
    labels.push(coreLbl);

    // 2. Superego Constricting Ring
    const superegoRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.12, 14, 56),
      new THREE.MeshStandardMaterial({ color: 0x0f1c2e, roughness: 0.25, metalness: 0.85 })
    );
    superegoRing.rotation.x = Math.PI / 2;
    superegoRing.position.set(0, 1.0, 0);
    scene.add(superegoRing);

    const supLbl = createNodeLabelSprite(
      isEn ? 'Superego Ring' : 'Süperego Halkası',
      isEn ? 'Internal Judgment & Pressure' : 'İçsel Yargı & Baskı',
      renderer,
      { scale: 0.0105 }
    );
    supLbl.position.set(0, 2.35, -2.0);
    labels.push(supLbl);
    scene.add(supLbl);

    // 3. Eight Articulated 3D Defense Shield Panels orbiting Ego boundary
    const shieldEntries: {
      def: DefenseShieldInfo;
      pivot: THREE.Group;
      panel: THREE.Mesh;
      trim: THREE.Mesh;
      angle: number;
    }[] = [];

    const shieldGeo = new THREE.BoxGeometry(1.35, 1.85, 0.18);
    const trimGeo = new THREE.BoxGeometry(1.42, 0.14, 0.22);

    defenseShields.forEach((def, idx) => {
      const angle = (idx / DEFENSE_SHIELDS.length) * Math.PI * 2;
      const pivot = new THREE.Group();
      pivot.position.set(0, 1.0, 0);
      scene.add(pivot);

      const colorHex =
        def.tier === 'primitive' ? 0x8c2d29 : def.tier === 'neurotic' ? 0x3b5b84 : 0x1b2a41;

      const panelMat = new THREE.MeshPhysicalMaterial({
        color: colorHex,
        roughness: 0.28,
        metalness: 0.22,
        clearcoat: 0.65,
        transparent: true,
        opacity: 0.92
      });
      const panel = new THREE.Mesh(shieldGeo, panelMat);
      panel.castShadow = true;

      const trim = new THREE.Mesh(
        trimGeo,
        new THREE.MeshStandardMaterial({ color: 0xaab7c4, roughness: 0.22, metalness: 0.82 })
      );
      trim.position.y = 0.92;
      panel.add(trim);

      const lbl = createNodeLabelSprite(def.label, undefined, renderer, { scale: 0.0108 });
      lbl.position.set(0, 1.45, 0);
      panel.add(lbl);
      labels.push(lbl);

      const hit = new THREE.Mesh(new THREE.BoxGeometry(1.65, 2.2, 0.6), new THREE.MeshBasicMaterial({ visible: false }));
      hit.layers.set(1);
      hit.userData = { shieldId: def.id };
      panel.add(hit);
      hitProxies.push(hit);

      pivot.add(panel);
      shieldEntries.push({ def, pivot, panel, trim, angle });
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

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
        const sid = hits[0].object.userData?.shieldId as string | undefined;
        if (sid) setSelectedShield(sid);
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

      // Core intensity breathing
      const conflictFactor = st.conflictIntensity / 100;
      const coreBeat = 0.8 + conflictFactor * 0.45 + Math.sin(simTime * (2.5 + conflictFactor * 4)) * (0.04 + conflictFactor * 0.07);
      idCore.scale.setScalar(coreBeat);

      // Superego ring tightens as pressure rises
      const supScale = 1.25 - (st.superegoPressure / 100) * 0.48;
      superegoRing.scale.setScalar(THREE.MathUtils.damp(superegoRing.scale.x, supScale, 7, dt));
      superegoRing.position.y = 1.0 + Math.sin(simTime * 1.4) * 0.12;

      // Shield panels respond to tier filter, conflict outward push, and selection
      const baseRadius = 3.2 + (st.layerExplode / 100) * 1.65;
      shieldEntries.forEach((entry, idx) => {
        const matchesTier = st.tier === 'integrated' || st.tier === entry.def.tier;
        const isSel = st.selectedShield === entry.def.id;
        const mat = entry.panel.material as THREE.MeshPhysicalMaterial;
        mat.opacity = matchesTier ? (isSel ? 1.0 : 0.88) : 0.22;

        const targetR = baseRadius + (entry.def.tier === 'primitive' ? conflictFactor * 0.75 : 0) + (isSel ? 0.55 : 0);
        const curR = Math.hypot(entry.panel.position.x, entry.panel.position.z) || baseRadius;
        const nextR = THREE.MathUtils.damp(curR, targetR, 7, dt);

        entry.panel.position.set(Math.cos(entry.angle) * nextR, 0, Math.sin(entry.angle) * nextR);
        entry.panel.lookAt(0, 1.0, 0);

        // Primitive shields tilt outward under high anxiety; mature shields stay gently aligned
        const tilt =
          entry.def.tier === 'primitive'
            ? conflictFactor * 0.35 * Math.sin(simTime * 2 + idx)
            : 0;
        entry.panel.rotation.x += tilt;
        entry.panel.scale.setScalar(THREE.MathUtils.damp(entry.panel.scale.x, isSel ? 1.16 : 1.0, 8, dt));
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
  }, [defenseShields, isEn]);

  const selShieldObj = selectedShield
    ? defenseShields.find((d) => d.id === selectedShield) || null
    : null;

  return webglError ? (
    <div className="p-8 bg-white border border-[#D5DEE7] rounded-2xl text-center space-y-2">
      <ShieldAlert className="w-8 h-8 text-[#1B2A41] mx-auto" />
      <p className="text-sm text-[#4E616E]">
        {isEn
          ? '3D Defense Mechanisms scene could not be initialized (WebGL support required).'
          : '3D Savunma Mekanizmaları sahnesi başlatılamadı (WebGL desteği gerekiyor).'}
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
        selectedInspection={
          selShieldObj
            ? {
                eyebrow: isEn
                  ? `Classical Psychodynamic Metaphor · ${tierMeta[selShieldObj.tier].label}`
                  : `Klasik Psikodinamik Metafor · ${tierMeta[selShieldObj.tier].label}`,
                title: selShieldObj.label,
                description: selShieldObj.role,
                highlightNote: selShieldObj.clinicalNote,
                onClear: () => setSelectedShield(null)
              }
            : null
        }
        settings={settings}
        onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
        onResetCamera={() => {
          setSelectedShield(null);
          setTier('integrated');
          setConflictIntensity(52);
          setSuperegoPressure(50);
          setLayerExplode(22);
          _camGoal.set(0, 5.2, 13.5);
          _targetGoal.set(0, 1.0, 0);
          stateRef.current.cameraFly = true;
        }}
        parameterControls={
          <>
            <div className="flex items-center gap-1 bg-[#F7F8F6] p-1 rounded-lg border border-[#D5DEE7] overflow-x-auto max-w-full">
              {(Object.keys(tierMeta) as DefenseTier[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setTier(key);
                    setConflictIntensity(tierMeta[key].conflictDefault);
                    setSuperegoPressure(tierMeta[key].superegoDefault);
                  }}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                    tier === key
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  {tierMeta[key].label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn ? `Internal Anxiety (${conflictIntensity}%)` : `İçsel Kaygı (%${conflictIntensity})`}
                </span>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={conflictIntensity}
                  onChange={(e) => setConflictIntensity(Number(e.target.value))}
                  className="w-20 accent-[#8C2D29] cursor-pointer"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn ? `Superego Pressure (${superegoPressure}%)` : `Süperego Baskısı (%${superegoPressure})`}
                </span>
                <input
                  type="range"
                  min={15}
                  max={100}
                  value={superegoPressure}
                  onChange={(e) => setSuperegoPressure(Number(e.target.value))}
                  className="w-20 accent-[#1B2A41] cursor-pointer"
                />
              </div>
            </div>
          </>
        }
        extraVisualControls={
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
              {isEn ? `Shield Separation (${layerExplode}%)` : `Kalkan Ayrışımı (%${layerExplode})`}
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={layerExplode}
              onChange={(e) => setLayerExplode(Number(e.target.value))}
              className="w-20 accent-[#1B2A41] cursor-pointer"
            />
          </div>
        }
      />
    </div>
  );
};
