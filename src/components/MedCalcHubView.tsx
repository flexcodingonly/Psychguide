import React, { useMemo, useState, useEffect } from 'react';
import {
  Calculator,
  Search,
  RotateCcw,
  Copy,
  Check,
  Bookmark,
  ArrowUpRight,
  AlertTriangle,
  ShieldCheck,
  BookOpen,
  ChevronRight,
  Info,
  Activity,
  Droplets,
  HeartPulse,
  FlaskConical,
  TestTubes,
  Pill
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { NavSection, UserPortalMode } from '../types';
import { MEDCALC_META_ITEMS, type MedCalcCategoryId, type MedCalcMetaItem } from '../data/medCalcMeta';
import {
  EXISTING_PSYCH_CALCULATORS,
  MEDCALC_CATEGORIES,
  MEDCALC_DETAILS_BY_ID
} from '../data/medCalcRegistry';
import {
  calculateAbsoluteEgfr,
  calculateAnionGap,
  calculateApri,
  calculateAstAltRatio,
  calculateBsaMosteller,
  calculateChildPugh,
  calculateCkdEpi2021,
  calculateCorrectedCalcium,
  calculateCorrectedSodium,
  calculateEstimatedLdl,
  calculateFib4,
  calculateHba1cEag,
  calculateHomaB,
  calculateHomaIr,
  calculateMap,
  calculateNonHdl,
  calculateOrthostaticBp,
  calculatePackYears,
  calculateSerumOsmolality,
  calculateUacr
} from '../utils/medCalcEngine';
import { copyToClipboard } from '../utils/clipboard';
import { isFavorite, toggleFavorite } from '../utils/userPreferences';
import { getConnectionHref, getConnectionLabel, type ClinicalConnectionLink } from '../data/clinicalConnections';

interface MedCalcHubViewProps {
  initialTargetSlug?: string;
  onSyncTarget?: (slug?: string) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClinicalTool: (toolId: string) => void;
  onOpenPrescribingMedication?: (medId?: string) => void;
}

type CalcState = Record<string, string>;

const DEFAULT_STATES: Record<string, CalcState> = {
  'ckd-epi-2021': { age: '54', cr: '1.05', crUnit: 'mg_dl', sex: 'male' },
  'bsa-mosteller': { height: '172', weight: '74' },
  'absolute-egfr': { egfr: '58', height: '160', weight: '50' },
  uacr: { albumin: '42', albuminUnit: 'mg_l', cr: '1.1', crUnit: 'g_l' },
  'child-pugh': {
    bili: '1.4',
    biliUnit: 'mg_dl',
    alb: '3.6',
    albUnit: 'g_dl',
    inr: '1.2',
    ascites: 'none',
    enceph: 'none'
  },
  'fib-4': { age: '52', ast: '44', alt: '38', plt: '195' },
  apri: { ast: '48', uln: '40', plt: '170' },
  'ast-alt-ratio': { ast: '110', alt: '48' },
  map: { sbp: '124', dbp: '78' },
  'orthostatic-bp': {
    sSbp: '128',
    sDbp: '78',
    stSbp: '104',
    stDbp: '68',
    sHr: '72',
    stHr: '94'
  },
  'homa-ir': { glucose: '104', glucoseUnit: 'mg_dl', insulin: '14.5', insulinUnit: 'uiu_ml' },
  'homa-b': { glucose: '98', glucoseUnit: 'mg_dl', insulin: '12', insulinUnit: 'uiu_ml' },
  'estimated-ldl': { tc: '215', hdl: '44', tg: '240', unit: 'mg_dl' },
  'non-hdl-c': { tc: '215', hdl: '44', unit: 'mg_dl' },
  'hba1c-eag': { a1c: '6.2' },
  'corrected-sodium': { na: '129', glucose: '460', glucoseUnit: 'mg_dl' },
  'corrected-calcium': { ca: '8.1', caUnit: 'mg_dl', alb: '2.8', albUnit: 'g_dl' },
  'anion-gap': { na: '140', cl: '104', hco3: '24', k: '4.1', alb: '3.2', albUnit: 'g_dl' },
  'serum-osmolality': {
    na: '132',
    glucose: '108',
    glucoseUnit: 'mg_dl',
    nitrogen: '14',
    nitrogenKind: 'bun_mg_dl',
    measuredOsm: ''
  },
  'smoking-pack-years': { cigs: '20', years: '15' }
};

function resolveCalcIdFromSlug(slug?: string): string {
  if (!slug) return 'ckd-epi-2021';
  const clean = slug.trim().toLowerCase();
  const match = MEDCALC_META_ITEMS.find(
    (m) =>
      m.id.toLowerCase() === clean ||
      m.trSlug.toLowerCase() === clean ||
      m.enSlug.toLowerCase() === clean
  );
  return match?.id || 'ckd-epi-2021';
}

export const MedCalcHubView: React.FC<MedCalcHubViewProps> = ({
  initialTargetSlug,
  onSyncTarget,
  onNavigatePortal,
  onOpenClinicalTool,
  onOpenPrescribingMedication
}) => {
  const { lang, isEn } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | MedCalcCategoryId>('all');
  const [activeCalcId, setActiveCalcId] = useState<string>(() => resolveCalcIdFromSlug(initialTargetSlug));
  const [formStates, setFormStates] = useState<Record<string, CalcState>>(() => ({
    ...DEFAULT_STATES
  }));
  const [copiedResult, setCopiedResult] = useState(false);
  const [favTick, setFavTick] = useState(0);

  useEffect(() => {
    if (initialTargetSlug) {
      setActiveCalcId(resolveCalcIdFromSlug(initialTargetSlug));
    }
  }, [initialTargetSlug]);

  const activeMeta: MedCalcMetaItem =
    MEDCALC_META_ITEMS.find((m) => m.id === activeCalcId) || MEDCALC_META_ITEMS[0];
  const activeDetail = MEDCALC_DETAILS_BY_ID[activeMeta.id];
  const activeState = formStates[activeMeta.id] || DEFAULT_STATES[activeMeta.id] || {};

  const updateField = (field: string, value: string) => {
    setFormStates((prev) => ({
      ...prev,
      [activeMeta.id]: {
        ...(prev[activeMeta.id] || DEFAULT_STATES[activeMeta.id] || {}),
        [field]: value
      }
    }));
  };

  const resetActiveCalc = () => {
    setFormStates((prev) => ({
      ...prev,
      [activeMeta.id]: { ...(DEFAULT_STATES[activeMeta.id] || {}) }
    }));
  };

  const selectCalc = (item: MedCalcMetaItem) => {
    setActiveCalcId(item.id);
    onSyncTarget?.(isEn ? item.enSlug : item.trSlug);
  };

  const filteredCalculators = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MEDCALC_META_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && selectedCategory !== 'psychiatry_existing' && item.category !== selectedCategory) {
        return false;
      }
      if (selectedCategory === 'psychiatry_existing') return false;
      if (!q) return true;
      const hay = [
        item.titleTr,
        item.titleEn,
        item.shortDescTr,
        item.shortDescEn,
        ...item.keywordsTr,
        ...item.keywordsEn
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery, selectedCategory]);

  const filteredExistingPsych = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (selectedCategory !== 'all' && selectedCategory !== 'psychiatry_existing') return [];
    return EXISTING_PSYCH_CALCULATORS.filter((item) => {
      if (!q) return true;
      return `${item.titleTr} ${item.titleEn} ${item.descTr} ${item.descEn}`.toLowerCase().includes(q);
    });
  }, [searchQuery, selectedCategory]);

  const computed = useMemo(() => {
    const s = activeState;
    switch (activeMeta.id) {
      case 'ckd-epi-2021': {
        const res = calculateCkdEpi2021({
          ageRaw: s.age || '',
          creatinineRaw: s.cr || '',
          creatinineUnit: (s.crUnit as 'mg_dl' | 'umol_l') || 'mg_dl',
          sex: (s.sex as 'male' | 'female') || 'male'
        });
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Race-Free eGFR (CKD-EPI 2021)' : 'Irksız eGFR (CKD-EPI 2021)',
          primaryValue: `${res.egfr} mL/min/1.73m²`,
          badges: [`KDIGO ${res.stageCode}`, `SCr ${res.creatinineMgDl} mg/dL`],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'bsa-mosteller': {
        const res = calculateBsaMosteller(s.height || '', s.weight || '');
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Body Surface Area (Mosteller)' : 'Vücut Yüzey Alanı (Mosteller)',
          primaryValue: `${res.bsaM2} m²`,
          badges: [isEn ? `Ref ratio: ${(res.bsaM2 / 1.73).toFixed(2)}×` : `Ref oranı: ${(res.bsaM2 / 1.73).toFixed(2)}×`],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'absolute-egfr': {
        const res = calculateAbsoluteEgfr(s.egfr || '', s.height || '', s.weight || '');
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Absolute / De-indexed eGFR' : 'Mutlak (De-endekslenmiş) eGFR',
          primaryValue: `${res.absoluteEgfrMlMin} mL/min`,
          badges: [`BSA ${res.bsaM2} m²`, `Δ ${res.deltaPercent > 0 ? '+' : ''}${res.deltaPercent}%`],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'uacr': {
        const res = calculateUacr({
          albuminRaw: s.albumin || '',
          albuminUnit: (s.albuminUnit as 'mg_l' | 'mg_dl') || 'mg_l',
          creatinineRaw: s.cr || '',
          creatinineUnit: (s.crUnit as 'mg_dl' | 'g_l' | 'mmol_l') || 'g_l'
        });
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Urine Albumin-to-Creatinine Ratio' : 'İdrar Albümin/Kreatinin Oranı (uACR)',
          primaryValue: `${res.uacrMgPerG} mg/g`,
          badges: [`KDIGO ${res.category}`, `${res.uacrMgPerMmol} mg/mmol`],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'child-pugh': {
        const res = calculateChildPugh({
          bilirubinRaw: s.bili || '',
          bilirubinUnit: (s.biliUnit as 'mg_dl' | 'umol_l') || 'mg_dl',
          albuminRaw: s.alb || '',
          albuminUnit: (s.albUnit as 'g_dl' | 'g_l') || 'g_dl',
          inrRaw: s.inr || '',
          ascites: (s.ascites as 'none' | 'mild' | 'moderate_severe') || 'none',
          encephalopathy: (s.enceph as 'none' | 'grade_1_2' | 'grade_3_4') || 'none'
        });
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Child-Pugh Classification' : 'Child-Pugh Sınıflaması',
          primaryValue: `${isEn ? 'Class' : 'Sınıf'} ${res.childClass} (${res.totalScore}/15)`,
          badges: [
            `Bili ${res.breakdown.bilirubinPoints}`,
            `Alb ${res.breakdown.albuminPoints}`,
            `INR ${res.breakdown.inrPoints}`
          ],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'fib-4': {
        const res = calculateFib4(s.age || '', s.ast || '', s.alt || '', s.plt || '');
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: 'FIB-4 Index',
          primaryValue: `${res.fib4}`,
          badges: [
            res.riskTier === 'low'
              ? isEn ? 'Low Risk' : 'Düşük Risk'
              : res.riskTier === 'indeterminate'
                ? isEn ? 'Indeterminate' : 'Belirsiz (Ara)'
                : isEn ? 'High Risk' : 'Yüksek Risk'
          ],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'apri': {
        const res = calculateApri(s.ast || '', s.uln || '', s.plt || '');
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'APRI Score' : 'APRI Skoru',
          primaryValue: `${res.apri}`,
          badges: [
            res.tier === 'low'
              ? isEn ? '<0.5 Low' : '<0,5 Düşük'
              : res.tier === 'indeterminate'
                ? '0.5–1.5'
                : isEn ? '>1.5 Elevated' : '>1,5 Yüksek'
          ],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'ast-alt-ratio': {
        const res = calculateAstAltRatio(s.ast || '', s.alt || '');
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'AST/ALT (De Ritis) Ratio' : 'AST/ALT (De Ritis) Oranı',
          primaryValue: `${res.ratio}`,
          badges: [res.ratio >= 2 ? '≥ 2.0' : res.ratio > 1 ? '> 1.0' : '< 1.0'],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'map': {
        const res = calculateMap(s.sbp || '', s.dbp || '');
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Mean Arterial Pressure (MAP)' : 'Ortalama Arter Basıncı (MAP)',
          primaryValue: `${res.mapMmHg} mmHg`,
          badges: [`${isEn ? 'Pulse Pressure' : 'Nabız Basıncı'}: ${res.pulsePressure} mmHg`],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'orthostatic-bp': {
        const res = calculateOrthostaticBp({
          supineSbpRaw: s.sSbp || '',
          supineDbpRaw: s.sDbp || '',
          standingSbpRaw: s.stSbp || '',
          standingDbpRaw: s.stDbp || '',
          supineHrRaw: s.sHr,
          standingHrRaw: s.stHr
        });
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Orthostatic Change (Standing − Supine)' : 'Ortostatik Değişim (Ayakta − Yatarak)',
          primaryValue: `ΔSBP ${res.sbpChange} / ΔDBP ${res.dbpChange} mmHg`,
          badges: [
            res.meetsOrthostaticHypotension
              ? isEn ? 'OH Positive' : 'OH Pozitif'
              : isEn ? 'OH Negative' : 'OH Negatif',
            ...(res.hrChange !== null ? [`ΔHR ${res.hrChange > 0 ? '+' : ''}${res.hrChange} bpm`] : [])
          ],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'homa-ir': {
        const res = calculateHomaIr({
          glucoseRaw: s.glucose || '',
          glucoseUnit: (s.glucoseUnit as 'mg_dl' | 'mmol_l') || 'mg_dl',
          insulinRaw: s.insulin || '',
          insulinUnit: (s.insulinUnit as 'uiu_ml' | 'pmol_l') || 'uiu_ml'
        });
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: 'HOMA-IR',
          primaryValue: `${res.homaIr}`,
          badges: [`Glu ${res.glucoseMmol} mmol/L`, `Ins ${res.insulinUiu} µIU/mL`],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'homa-b': {
        const res = calculateHomaB({
          glucoseRaw: s.glucose || '',
          glucoseUnit: (s.glucoseUnit as 'mg_dl' | 'mmol_l') || 'mg_dl',
          insulinRaw: s.insulin || '',
          insulinUnit: (s.insulinUnit as 'uiu_ml' | 'pmol_l') || 'uiu_ml'
        });
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: 'HOMA-B',
          primaryValue: `${res.homaBPercent}%`,
          badges: [`Glu ${res.glucoseMmol} mmol/L`, `Ins ${res.insulinUiu} µIU/mL`],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'estimated-ldl': {
        const res = calculateEstimatedLdl({
          tcRaw: s.tc || '',
          hdlRaw: s.hdl || '',
          tgRaw: s.tg || '',
          unit: (s.unit as 'mg_dl' | 'mmol_l') || 'mg_dl'
        });
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        const friedewaldLabel =
          res.friedewaldMgDl !== null
            ? `Friedewald: ${res.friedewaldMgDl} mg/dL`
            : isEn ? 'Friedewald: Blocked (TG ≥400)' : 'Friedewald: Engellendi (TG ≥400)';
        const sampsonLabel =
          res.sampsonMgDl !== null
            ? `Sampson-NIH: ${res.sampsonMgDl} mg/dL`
            : isEn ? 'Sampson-NIH: Blocked (TG >800)' : 'Sampson-NIH: Engellendi (TG >800)';
        return {
          primaryLabel: isEn ? 'Estimated LDL-C (Sampson-NIH / Friedewald)' : 'Tahmini LDL-K (Sampson-NIH / Friedewald)',
          primaryValue:
            res.sampsonMgDl !== null
              ? `${res.sampsonMgDl} mg/dL (Sampson)`
              : isEn ? 'Direct LDL Required' : 'Direkt LDL Gerekli',
          badges: [friedewaldLabel, sampsonLabel, `Non-HDL: ${res.nonHdlMgDl} mg/dL`],
          extraWarning: res.friedewaldBlockedReasonTr
            ? isEn ? res.friedewaldBlockedReasonEn : res.friedewaldBlockedReasonTr
            : res.sampsonBlockedReasonTr
              ? isEn ? res.sampsonBlockedReasonEn : res.sampsonBlockedReasonTr
              : undefined,
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'non-hdl-c': {
        const res = calculateNonHdl(s.tc || '', s.hdl || '', (s.unit as 'mg_dl' | 'mmol_l') || 'mg_dl');
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Non-HDL Cholesterol' : 'Non-HDL Kolesterol',
          primaryValue: `${res.nonHdlMgDl} mg/dL`,
          badges: [`${res.nonHdlMmol} mmol/L`],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'hba1c-eag': {
        const res = calculateHba1cEag(s.a1c || '');
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Estimated Average Glucose (ADAG eAG)' : 'Tahmini Ortalama Glukoz (ADAG eAG)',
          primaryValue: `${res.eagMgDl} mg/dL`,
          badges: [`${res.eagMmol} mmol/L`],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'corrected-sodium': {
        const res = calculateCorrectedSodium(
          s.na || '',
          s.glucose || '',
          (s.glucoseUnit as 'mg_dl' | 'mmol_l') || 'mg_dl'
        );
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Corrected Sodium (Katz 1.6 / Hillier 2.4)' : 'Düzeltilmiş Sodyum (Katz 1,6 / Hillier 2,4)',
          primaryValue: `Katz ${res.katzNa} / Hillier ${res.hillierNa} mmol/L`,
          badges: [`Glu ${res.glucoseMgDl} mg/dL`],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'corrected-calcium': {
        const res = calculateCorrectedCalcium(
          s.ca || '',
          (s.caUnit as 'mg_dl' | 'mmol_l') || 'mg_dl',
          s.alb || '',
          (s.albUnit as 'g_dl' | 'g_l') || 'g_dl'
        );
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Albumin-Corrected Calcium (Payne)' : 'Albümin-Düzeltilmiş Kalsiyum (Payne)',
          primaryValue: `${res.correctedCaMgDl} mg/dL`,
          badges: [`${res.correctedCaMmol} mmol/L`],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'anion-gap': {
        const res = calculateAnionGap({
          naRaw: s.na || '',
          clRaw: s.cl || '',
          hco3Raw: s.hco3 || '',
          kRaw: s.k,
          albuminRaw: s.alb,
          albuminUnit: (s.albUnit as 'g_dl' | 'g_l') || 'g_dl'
        });
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Serum Anion Gap' : 'Serum Anyon Açığı',
          primaryValue: `${res.anionGap} mEq/L`,
          badges: [
            ...(res.anionGapWithK !== null ? [`+K⁺: ${res.anionGapWithK} mEq/L`] : []),
            ...(res.albuminCorrectedAg !== null
              ? [`${isEn ? 'Figge Alb-Corr' : 'Alb-Düzeltmeli'}: ${res.albuminCorrectedAg} mEq/L`]
              : [])
          ],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'serum-osmolality': {
        const res = calculateSerumOsmolality({
          naRaw: s.na || '',
          glucoseRaw: s.glucose || '',
          glucoseUnit: (s.glucoseUnit as 'mg_dl' | 'mmol_l') || 'mg_dl',
          nitrogenRaw: s.nitrogen || '',
          nitrogenKind: (s.nitrogenKind as 'bun_mg_dl' | 'urea_mg_dl' | 'urea_mmol_l') || 'bun_mg_dl',
          measuredOsmRaw: s.measuredOsm
        });
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Calculated Osmolality & Tonicity' : 'Hesaplanan Ozmolalite & Tonisite',
          primaryValue: `${res.calculatedOsmolality} mOsm/kg`,
          badges: [
            `${isEn ? 'Effective Tonicity' : 'Efektif Tonisite'}: ${res.effectiveOsmolality} mOsm/kg`,
            ...(res.osmolalGap !== null ? [`Osm Gap: ${res.osmolalGap} mOsm/kg`] : [])
          ],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      case 'smoking-pack-years': {
        const res = calculatePackYears(s.cigs || '', s.years || '');
        if ('errorCode' in res) return { error: isEn ? res.errorEn : res.errorTr };
        return {
          primaryLabel: isEn ? 'Cumulative Smoking Exposure' : 'Kümülatif Sigara Maruziyeti',
          primaryValue: `${res.packYears} ${isEn ? 'pack-years' : 'paket-yıl'}`,
          badges: [],
          interpretation: isEn ? res.interpretationEn : res.interpretationTr
        };
      }
      default:
        return { error: isEn ? 'Calculator not found.' : 'Hesaplayıcı bulunamadı.' };
    }
  }, [activeMeta.id, activeState, isEn]);

  const handleCopy = async () => {
    if ('error' in computed && computed.error) return;
    const text = [
      `${isEn ? activeMeta.titleEn : activeMeta.titleTr}`,
      `${computed.primaryLabel}: ${computed.primaryValue}`,
      ...(computed.badges?.length ? [computed.badges.join(' | ')] : []),
      `${computed.interpretation}`
    ].join('\n');
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedResult(true);
      setTimeout(() => setCopiedResult(false), 1800);
    }
  };

  const handleConnectionClick = (e: React.MouseEvent, link: ClinicalConnectionLink) => {
    e.preventDefault();
    if (link.module === 'medcalc') {
      if (link.portal === 'medcalc_hub' && link.targetId) {
        const found = MEDCALC_META_ITEMS.find((m) => m.id === link.id || m.trSlug === link.targetId);
        if (found) {
          selectCalc(found);
          return;
        }
      }
      onOpenClinicalTool(link.id);
      return;
    }
    if (link.module === 'prescribing' && onOpenPrescribingMedication) {
      onOpenPrescribingMedication(link.targetId);
      return;
    }
    onNavigatePortal(link.portal, link.section, link.targetId);
  };

  const favId = `medcalc-${activeMeta.id}`;
  const isFav = useMemo(() => isFavorite(favId), [favId, favTick]);

  const handleToggleFav = () => {
    toggleFavorite({
      id: favId,
      title: isEn ? activeMeta.titleEn : activeMeta.titleTr,
      subtitle: 'MedCalc Hub',
      category: 'clinical',
      portal: 'medcalc_hub',
      targetId: isEn ? activeMeta.enSlug : activeMeta.trSlug
    });
    setFavTick((v) => v + 1);
  };

  const inputClass =
    'w-full px-3 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-sm font-mono text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]';
  const selectClass =
    'px-2.5 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-xs font-semibold text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]';
  const labelClass = 'block text-xs font-semibold text-[#1B2A41] mb-1';

  const renderInputs = () => {
    const s = activeState;
    switch (activeMeta.id) {
      case 'ckd-epi-2021':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Age (18–120 y)' : 'Yaş (18–120 yıl)'}</label>
              <input className={inputClass} value={s.age || ''} onChange={(e) => updateField('age', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Sex' : 'Cinsiyet'}</label>
              <select className={`${selectClass} w-full`} value={s.sex || 'male'} onChange={(e) => updateField('sex', e.target.value)}>
                <option value="male">{isEn ? 'Male' : 'Erkek'}</option>
                <option value="female">{isEn ? 'Female' : 'Kadın'}</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Serum Creatinine' : 'Serum Kreatinin'}</label>
              <div className="flex gap-1.5">
                <input className={inputClass} value={s.cr || ''} onChange={(e) => updateField('cr', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.crUnit || 'mg_dl'} onChange={(e) => updateField('crUnit', e.target.value)}>
                  <option value="mg_dl">mg/dL</option>
                  <option value="umol_l">µmol/L</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 'bsa-mosteller':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Height (cm)' : 'Boy (cm)'}</label>
              <input className={inputClass} value={s.height || ''} onChange={(e) => updateField('height', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Weight (kg)' : 'Vücut Ağırlığı (kg)'}</label>
              <input className={inputClass} value={s.weight || ''} onChange={(e) => updateField('weight', e.target.value)} inputMode="decimal" />
            </div>
          </div>
        );
      case 'absolute-egfr':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Indexed eGFR (mL/min/1.73m²)' : 'Endeksli eGFR (mL/dk/1,73m²)'}</label>
              <input className={inputClass} value={s.egfr || ''} onChange={(e) => updateField('egfr', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Height (cm)' : 'Boy (cm)'}</label>
              <input className={inputClass} value={s.height || ''} onChange={(e) => updateField('height', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Weight (kg)' : 'Ağırlık (kg)'}</label>
              <input className={inputClass} value={s.weight || ''} onChange={(e) => updateField('weight', e.target.value)} inputMode="decimal" />
            </div>
          </div>
        );
      case 'uacr':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Urine Albumin' : 'İdrar Albümin'}</label>
              <div className="flex gap-1.5">
                <input className={inputClass} value={s.albumin || ''} onChange={(e) => updateField('albumin', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.albuminUnit || 'mg_l'} onChange={(e) => updateField('albuminUnit', e.target.value)}>
                  <option value="mg_l">mg/L</option>
                  <option value="mg_dl">mg/dL</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Urine Creatinine' : 'İdrar Kreatinin'}</label>
              <div className="flex gap-1.5">
                <input className={inputClass} value={s.cr || ''} onChange={(e) => updateField('cr', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.crUnit || 'g_l'} onChange={(e) => updateField('crUnit', e.target.value)}>
                  <option value="g_l">g/L</option>
                  <option value="mg_dl">mg/dL</option>
                  <option value="mmol_l">mmol/L</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 'child-pugh':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Total Bilirubin' : 'Total Bilirubin'}</label>
              <div className="flex gap-1.5">
                <input className={inputClass} value={s.bili || ''} onChange={(e) => updateField('bili', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.biliUnit || 'mg_dl'} onChange={(e) => updateField('biliUnit', e.target.value)}>
                  <option value="mg_dl">mg/dL</option>
                  <option value="umol_l">µmol/L</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Serum Albumin' : 'Serum Albümin'}</label>
              <div className="flex gap-1.5">
                <input className={inputClass} value={s.alb || ''} onChange={(e) => updateField('alb', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.albUnit || 'g_dl'} onChange={(e) => updateField('albUnit', e.target.value)}>
                  <option value="g_dl">g/dL</option>
                  <option value="g_l">g/L</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass}>INR</label>
              <input className={inputClass} value={s.inr || ''} onChange={(e) => updateField('inr', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Ascites' : 'Asit'}</label>
              <select className={`${selectClass} w-full`} value={s.ascites || 'none'} onChange={(e) => updateField('ascites', e.target.value)}>
                <option value="none">{isEn ? 'None (1 pt)' : 'Yok (1 puan)'}</option>
                <option value="mild">{isEn ? 'Mild / Controlled (2 pts)' : 'Hafif / Kontrollü (2 puan)'}</option>
                <option value="moderate_severe">{isEn ? 'Moderate–Severe (3 pts)' : 'Orta–Şiddetli (3 puan)'}</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>{isEn ? 'Hepatic Encephalopathy' : 'Hepatik Ensefalopati'}</label>
              <select className={`${selectClass} w-full`} value={s.enceph || 'none'} onChange={(e) => updateField('enceph', e.target.value)}>
                <option value="none">{isEn ? 'None (1 pt)' : 'Yok (1 puan)'}</option>
                <option value="grade_1_2">{isEn ? 'Grade I–II (2 pts)' : 'Evre I–II (2 puan)'}</option>
                <option value="grade_3_4">{isEn ? 'Grade III–IV (3 pts)' : 'Evre III–IV (3 puan)'}</option>
              </select>
            </div>
          </div>
        );
      case 'fib-4':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Age (y)' : 'Yaş (yıl)'}</label>
              <input className={inputClass} value={s.age || ''} onChange={(e) => updateField('age', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>AST (U/L)</label>
              <input className={inputClass} value={s.ast || ''} onChange={(e) => updateField('ast', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>ALT (U/L)</label>
              <input className={inputClass} value={s.alt || ''} onChange={(e) => updateField('alt', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Platelets (×10⁹/L)' : 'Trombosit (×10⁹/L)'}</label>
              <input className={inputClass} value={s.plt || ''} onChange={(e) => updateField('plt', e.target.value)} inputMode="decimal" />
            </div>
          </div>
        );
      case 'apri':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={labelClass}>AST (U/L)</label>
              <input className={inputClass} value={s.ast || ''} onChange={(e) => updateField('ast', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'AST ULN (U/L)' : 'AST Üst Sınır (ULN, U/L)'}</label>
              <input className={inputClass} value={s.uln || ''} onChange={(e) => updateField('uln', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Platelets (×10⁹/L)' : 'Trombosit (×10⁹/L)'}</label>
              <input className={inputClass} value={s.plt || ''} onChange={(e) => updateField('plt', e.target.value)} inputMode="decimal" />
            </div>
          </div>
        );
      case 'ast-alt-ratio':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>AST (U/L)</label>
              <input className={inputClass} value={s.ast || ''} onChange={(e) => updateField('ast', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>ALT (U/L)</label>
              <input className={inputClass} value={s.alt || ''} onChange={(e) => updateField('alt', e.target.value)} inputMode="decimal" />
            </div>
          </div>
        );
      case 'map':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Systolic BP (mmHg)' : 'Sistolik KB (mmHg)'}</label>
              <input className={inputClass} value={s.sbp || ''} onChange={(e) => updateField('sbp', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Diastolic BP (mmHg)' : 'Diyastolik KB (mmHg)'}</label>
              <input className={inputClass} value={s.dbp || ''} onChange={(e) => updateField('dbp', e.target.value)} inputMode="decimal" />
            </div>
          </div>
        );
      case 'orthostatic-bp':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Supine SBP (mmHg)' : 'Yatarak SKB (mmHg)'}</label>
              <input className={inputClass} value={s.sSbp || ''} onChange={(e) => updateField('sSbp', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Supine DBP (mmHg)' : 'Yatarak DKB (mmHg)'}</label>
              <input className={inputClass} value={s.sDbp || ''} onChange={(e) => updateField('sDbp', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Supine HR (opt, bpm)' : 'Yatarak Nabız (ops.)'}</label>
              <input className={inputClass} value={s.sHr || ''} onChange={(e) => updateField('sHr', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Standing SBP (mmHg)' : 'Ayakta SKB (mmHg)'}</label>
              <input className={inputClass} value={s.stSbp || ''} onChange={(e) => updateField('stSbp', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Standing DBP (mmHg)' : 'Ayakta DKB (mmHg)'}</label>
              <input className={inputClass} value={s.stDbp || ''} onChange={(e) => updateField('stDbp', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Standing HR (opt, bpm)' : 'Ayakta Nabız (ops.)'}</label>
              <input className={inputClass} value={s.stHr || ''} onChange={(e) => updateField('stHr', e.target.value)} inputMode="decimal" />
            </div>
          </div>
        );
      case 'homa-ir':
      case 'homa-b':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Fasting Glucose' : 'Açlık Glukozu'}</label>
              <div className="flex gap-1.5">
                <input className={inputClass} value={s.glucose || ''} onChange={(e) => updateField('glucose', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.glucoseUnit || 'mg_dl'} onChange={(e) => updateField('glucoseUnit', e.target.value)}>
                  <option value="mg_dl">mg/dL</option>
                  <option value="mmol_l">mmol/L</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Fasting Insulin' : 'Açlık İnsülini'}</label>
              <div className="flex gap-1.5">
                <input className={inputClass} value={s.insulin || ''} onChange={(e) => updateField('insulin', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.insulinUnit || 'uiu_ml'} onChange={(e) => updateField('insulinUnit', e.target.value)}>
                  <option value="uiu_ml">µIU/mL</option>
                  <option value="pmol_l">pmol/L</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 'estimated-ldl':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Total Cholesterol' : 'Total Kolesterol'}</label>
              <input className={inputClass} value={s.tc || ''} onChange={(e) => updateField('tc', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>HDL-C</label>
              <input className={inputClass} value={s.hdl || ''} onChange={(e) => updateField('hdl', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Triglycerides' : 'Trigliserid'}</label>
              <input className={inputClass} value={s.tg || ''} onChange={(e) => updateField('tg', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Unit' : 'Birim'}</label>
              <select className={`${selectClass} w-full`} value={s.unit || 'mg_dl'} onChange={(e) => updateField('unit', e.target.value)}>
                <option value="mg_dl">mg/dL</option>
                <option value="mmol_l">mmol/L</option>
              </select>
            </div>
          </div>
        );
      case 'non-hdl-c':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Total Cholesterol' : 'Total Kolesterol'}</label>
              <input className={inputClass} value={s.tc || ''} onChange={(e) => updateField('tc', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>HDL-C</label>
              <input className={inputClass} value={s.hdl || ''} onChange={(e) => updateField('hdl', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Unit' : 'Birim'}</label>
              <select className={`${selectClass} w-full`} value={s.unit || 'mg_dl'} onChange={(e) => updateField('unit', e.target.value)}>
                <option value="mg_dl">mg/dL</option>
                <option value="mmol_l">mmol/L</option>
              </select>
            </div>
          </div>
        );
      case 'hba1c-eag':
        return (
          <div className="max-w-xs">
            <label className={labelClass}>HbA1c (% NGSP, 3.5–20.0)</label>
            <input className={inputClass} value={s.a1c || ''} onChange={(e) => updateField('a1c', e.target.value)} inputMode="decimal" />
          </div>
        );
      case 'corrected-sodium':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Measured Sodium (mmol/L)' : 'Ölçülen Sodyum (mmol/L)'}</label>
              <input className={inputClass} value={s.na || ''} onChange={(e) => updateField('na', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Serum Glucose' : 'Serum Glukozu'}</label>
              <div className="flex gap-1.5">
                <input className={inputClass} value={s.glucose || ''} onChange={(e) => updateField('glucose', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.glucoseUnit || 'mg_dl'} onChange={(e) => updateField('glucoseUnit', e.target.value)}>
                  <option value="mg_dl">mg/dL</option>
                  <option value="mmol_l">mmol/L</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 'corrected-calcium':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>{isEn ? 'Total Calcium' : 'Total Kalsiyum'}</label>
              <div className="flex gap-1.5">
                <input className={inputClass} value={s.ca || ''} onChange={(e) => updateField('ca', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.caUnit || 'mg_dl'} onChange={(e) => updateField('caUnit', e.target.value)}>
                  <option value="mg_dl">mg/dL</option>
                  <option value="mmol_l">mmol/L</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Serum Albumin' : 'Serum Albümin'}</label>
              <div className="flex gap-1.5">
                <input className={inputClass} value={s.alb || ''} onChange={(e) => updateField('alb', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.albUnit || 'g_dl'} onChange={(e) => updateField('albUnit', e.target.value)}>
                  <option value="g_dl">g/dL</option>
                  <option value="g_l">g/L</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 'anion-gap':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div>
              <label className={labelClass}>Na⁺ (mmol/L)</label>
              <input className={inputClass} value={s.na || ''} onChange={(e) => updateField('na', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>Cl⁻ (mmol/L)</label>
              <input className={inputClass} value={s.cl || ''} onChange={(e) => updateField('cl', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>HCO₃⁻ (mmol/L)</label>
              <input className={inputClass} value={s.hco3 || ''} onChange={(e) => updateField('hco3', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'K⁺ (opt.)' : 'K⁺ (ops.)'}</label>
              <input className={inputClass} value={s.k || ''} onChange={(e) => updateField('k', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Albumin (opt.)' : 'Albümin (ops.)'}</label>
              <div className="flex gap-1">
                <input className={inputClass} value={s.alb || ''} onChange={(e) => updateField('alb', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.albUnit || 'g_dl'} onChange={(e) => updateField('albUnit', e.target.value)}>
                  <option value="g_dl">g/dL</option>
                  <option value="g_l">g/L</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 'serum-osmolality':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className={labelClass}>Na⁺ (mmol/L)</label>
              <input className={inputClass} value={s.na || ''} onChange={(e) => updateField('na', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Glucose' : 'Glukoz'}</label>
              <div className="flex gap-1.5">
                <input className={inputClass} value={s.glucose || ''} onChange={(e) => updateField('glucose', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.glucoseUnit || 'mg_dl'} onChange={(e) => updateField('glucoseUnit', e.target.value)}>
                  <option value="mg_dl">mg/dL</option>
                  <option value="mmol_l">mmol/L</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass}>BUN / {isEn ? 'Urea' : 'Üre'}</label>
              <div className="flex gap-1.5">
                <input className={inputClass} value={s.nitrogen || ''} onChange={(e) => updateField('nitrogen', e.target.value)} inputMode="decimal" />
                <select className={selectClass} value={s.nitrogenKind || 'bun_mg_dl'} onChange={(e) => updateField('nitrogenKind', e.target.value)}>
                  <option value="bun_mg_dl">BUN mg/dL</option>
                  <option value="urea_mg_dl">{isEn ? 'Urea mg/dL' : 'Üre mg/dL'}</option>
                  <option value="urea_mmol_l">mmol/L</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Measured Osm (opt.)' : 'Ölçülen Osm (ops.)'}</label>
              <input className={inputClass} placeholder="mOsm/kg" value={s.measuredOsm || ''} onChange={(e) => updateField('measuredOsm', e.target.value)} inputMode="decimal" />
            </div>
          </div>
        );
      case 'smoking-pack-years':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
            <div>
              <label className={labelClass}>{isEn ? 'Cigarettes / day' : 'Günlük Sigara Adedi'}</label>
              <input className={inputClass} value={s.cigs || ''} onChange={(e) => updateField('cigs', e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className={labelClass}>{isEn ? 'Years smoked' : 'Kullanım Süresi (yıl)'}</label>
              <input className={inputClass} value={s.years || ''} onChange={(e) => updateField('years', e.target.value)} inputMode="decimal" />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header Bento Card */}
      <section className="bg-gradient-to-br from-[#0F1C2E] to-[#17283C] border border-[#1E334D] rounded-2xl p-6 sm:p-7 text-white shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#AABDD1]">
              TRPSYCH LABS · CLINICAL WORKSPACE
            </div>
            <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-white tracking-tight">
              {isEn ? 'MedCalc Hub — Multidisciplinary Calculators' : 'MedCalc Hub — Multidisipliner Hesaplayıcılar'}
            </h1>
            <p className="text-sm text-[#CBD5E1] max-w-3xl leading-relaxed">
              {isEn
                ? '20 validated multidisciplinary calculators across renal, hepatic, cardiovascular, metabolic, electrolyte, and preventive medicine integrated alongside psychiatry prescribing and rating tools.'
                : 'Böbrek, karaciğer, kardiyovasküler, endokrin, elektrolit ve koruyucu tıp alanlarında 20 klinik hesaplayıcı; mevcut psikiyatri araçlarıyla bütüncül bir çalışma alanında.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={isEn ? '/en/clinical/laboratory' : '/klinik/laboratuvar'}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePortal('lab_atlas');
              }}
              className="px-3.5 py-2 bg-[#1D314A] hover:bg-[#263E5C] border border-[#344B67] rounded-xl text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
            >
              LabAtlas <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={isEn ? '/en/clinical/systemic-medicine' : '/klinik/sistemik-tip'}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePortal('medpsych_nexus');
              }}
              className="px-3.5 py-2 bg-[#1D314A] hover:bg-[#263E5C] border border-[#344B67] rounded-xl text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
            >
              MedPsych Nexus <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={isEn ? '/en/clinical/calculators' : '/klinik/tablolar'}
              onClick={(e) => {
                e.preventDefault();
                onOpenClinicalTool('qtc');
              }}
              className="px-3.5 py-2 bg-white hover:bg-[#F2F3F5] text-[#0F1C2E] rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              {isEn ? 'QTc & Psych Tools' : 'QTc & Psikiyatri Araçları'} <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Quick Specialty Icon Grid */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {[
            { id: 'renal' as MedCalcCategoryId, labelEn: 'Renal', labelTr: 'Böbrek', icon: Droplets },
            { id: 'cardiovascular' as MedCalcCategoryId, labelEn: 'Cardiac', labelTr: 'Kardiyak', icon: HeartPulse },
            { id: 'hepatic' as MedCalcCategoryId, labelEn: 'Hepatic', labelTr: 'Karaciğer', icon: Activity },
            { id: 'endocrinology' as MedCalcCategoryId, labelEn: 'Metabolic', labelTr: 'Metabolik', icon: FlaskConical },
            { id: 'electrolytes' as MedCalcCategoryId, labelEn: 'Electrolytes', labelTr: 'Elektrolit', icon: TestTubes },
            { id: 'psychiatry_existing' as MedCalcCategoryId, labelEn: 'Psychiatry', labelTr: 'Psikiyatri', icon: Pill }
          ].map((tile) => {
            const Icon = tile.icon;
            const active = selectedCategory === tile.id;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(active ? 'all' : tile.id);
                  if (!active && tile.id !== 'psychiatry_existing') {
                    const first = MEDCALC_META_ITEMS.find((m) => m.category === tile.id);
                    if (first) selectCalc(first);
                  }
                }}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-xl px-3 py-3 border text-center transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#0F1C2E] border-white shadow-sm'
                    : 'bg-[#122134] hover:bg-[#192D46] text-white border-[#29405C]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#0F1C2E]' : 'text-[#AABDD1]'}`} />
                <span className="text-xs font-semibold tracking-tight">
                  {isEn ? tile.labelEn : tile.labelTr}
                </span>
              </button>
            );
          })}
        </div>

        {/* Local execution & formula notice */}
        <div className="mt-4 pt-3.5 border-t border-[#263C56] flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#AABDD1]" />
            {isEn
              ? 'All calculations execute locally in your browser; zero patient inputs are stored or transmitted.'
              : 'Tüm hesaplamalar tarayıcınızda yerel olarak yapılır; hiçbir hasta verisi kaydedilmez veya iletilmez.'}
          </span>
          <span className="font-mono text-[11px] text-[#AABDD1]">
            {isEn ? 'Formula · Interpretation · References' : 'Formül · Yorum · Kaynaklar'}
          </span>
        </div>
      </section>

      {/* Search & Category Tabs */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#52677F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search calculators (e.g., eGFR, Child-Pugh, FIB-4, LDL, anion gap, QTc)...'
                  : 'Hesaplayıcı ara (örn. eGFR, Child-Pugh, FIB-4, LDL, anyon açığı, QTc)...'
              }
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D5DEE7] rounded-xl text-sm text-[#0F1C2E] placeholder:text-[#52677F] focus:outline-none focus:border-[#1B2A41]"
            />
          </div>
          <div className="text-xs font-mono text-[#52677F] px-3 py-2 bg-white border border-[#D5DEE7] rounded-xl self-start sm:self-auto">
            {filteredCalculators.length} / {MEDCALC_META_ITEMS.length} {isEn ? 'new' : 'yeni'} · {filteredExistingPsych.length} {isEn ? 'psychiatry' : 'psikiyatri'}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-white text-[#1B2A41] border-[#D5DEE7] hover:bg-[#F7F8F6]'
            }`}
          >
            {isEn ? 'All Categories' : 'Tümü'}
          </button>
          {MEDCALC_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-white text-[#1B2A41] border-[#D5DEE7] hover:bg-[#F7F8F6]'
              }`}
            >
              {isEn ? cat.titleEn : cat.titleTr}
            </button>
          ))}
        </div>
      </section>

      {/* Main Split Workspace: Calculator Directory + Active Reusable Calculator Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar Directory */}
        <aside className="lg:col-span-4 space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
          {filteredCalculators.map((item) => {
            const active = item.id === activeMeta.id;
            const href = isEn ? `/en/clinical/medcalc/${item.enSlug}` : `/klinik/hesaplayicilar/${item.trSlug}`;
            return (
              <a
                key={item.id}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  selectCalc(item);
                }}
                className={`block p-3.5 rounded-2xl border transition-colors ${
                  active
                    ? 'bg-[#0F1C2E] text-white border-[#0F1C2E]'
                    : 'bg-white text-[#0F1C2E] border-[#D5DEE7] hover:border-[#52677F]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-semibold text-sm leading-snug">
                    {isEn ? item.titleEn : item.titleTr}
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 mt-0.5 ${active ? 'text-[#AABDD1]' : 'text-[#52677F]'}`} />
                </div>
                <p className={`mt-1 text-xs leading-relaxed ${active ? 'text-[#CBD5E1]' : 'text-[#52677F]'}`}>
                  {isEn ? item.shortDescEn : item.shortDescTr}
                </p>
              </a>
            );
          })}

          {filteredExistingPsych.length > 0 && (
            <div className="pt-3 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#52677F] px-1">
                {isEn ? 'Integrated Psychiatry Tools' : 'Entegre Psikiyatri Araçları'}
              </div>
              {filteredExistingPsych.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() =>
                    ex.section === 'scales'
                      ? onNavigatePortal('professional', 'scales')
                      : onOpenClinicalTool(ex.toolTarget)
                  }
                  className="w-full text-left p-3.5 rounded-2xl bg-[#F7F8F6] hover:bg-white border border-[#D5DEE7] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#1B2A41]">
                      {isEn ? ex.titleEn : ex.titleTr}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#52677F] shrink-0" />
                  </div>
                  <p className="mt-1 text-[11px] text-[#52677F] leading-relaxed">
                    {isEn ? ex.descEn : ex.descTr}
                  </p>
                </button>
              ))}
            </div>
          )}
        </aside>

        {/* Right Active Calculator Template */}
        <section className="lg:col-span-8 bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#D5DEE7] pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.12em] text-[#52677F]">
                <Calculator className="w-3.5 h-3.5" />
                {MEDCALC_CATEGORIES.find((c) => c.id === activeMeta.category)?.[isEn ? 'titleEn' : 'titleTr']}
              </div>
              <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
                {isEn ? activeMeta.titleEn : activeMeta.titleTr}
              </h2>
              <p className="text-xs text-[#52677F]">
                {isEn ? activeMeta.shortDescEn : activeMeta.shortDescTr}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetActiveCalc}
                className="px-3 py-1.5 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] hover:bg-[#EDF2F7] text-xs font-semibold text-[#1B2A41] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isEn ? 'Reset' : 'Sıfırla'}
              </button>
              <button
                type="button"
                onClick={handleCopy}
                disabled={Boolean(computed.error)}
                className="px-3 py-1.5 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] hover:bg-[#EDF2F7] disabled:opacity-50 text-xs font-semibold text-[#1B2A41] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedResult ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedResult ? (isEn ? 'Copied' : 'Kopyalandı') : isEn ? 'Copy' : 'Kopyala'}
              </button>
              <button
                type="button"
                onClick={handleToggleFav}
                aria-label={isEn ? 'Bookmark calculator' : 'Hesaplayıcıyı yer imlerine ekle'}
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  isFav
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#F7F8F6] text-[#52677F] border-[#D5DEE7] hover:text-[#0F1C2E]'
                }`}
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Input Fields */}
          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#52677F]">
              {isEn ? 'Clinical Inputs (comma or dot decimals accepted)' : 'Klinik Girdiler (virgül veya nokta ondalık desteklenir)'}
            </div>
            {renderInputs()}
          </div>

          {/* Immediate Result Card */}
          <div className="rounded-2xl border border-[#D5DEE7] bg-[#F7F8F6] p-5 space-y-3">
            {computed.error ? (
              <div className="flex items-start gap-2.5 text-sm text-[#8C2D29]">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{computed.error}</span>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-xs font-mono uppercase tracking-[0.1em] text-[#52677F]">
                    {computed.primaryLabel}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {computed.badges?.map((b) => (
                      <span
                        key={b}
                        className="px-2.5 py-0.5 rounded-lg bg-white border border-[#D5DEE7] text-[11px] font-mono font-semibold text-[#1B2A41]"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-mono font-bold text-[#0F1C2E]">
                  {computed.primaryValue}
                </div>
                {computed.extraWarning && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-white border border-[#D5DEE7] text-xs font-medium text-[#1B2A41]">
                    <AlertTriangle className="w-4 h-4 text-[#8C2D29] shrink-0 mt-0.5" />
                    <span>{computed.extraWarning}</span>
                  </div>
                )}
                <p className="text-sm text-[#1B2A41] leading-relaxed">{computed.interpretation}</p>
              </>
            )}
          </div>

          {/* Formula, Limitations, Psychiatry Relevance & Cross-links */}
          {activeDetail && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-2">
                <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-[#52677F]" />
                  {isEn ? 'Formula & Methodology' : 'Formül ve Metodoloji'}
                </div>
                <div className="text-xs font-mono bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl p-2.5 text-[#0F1C2E] break-words">
                  {isEn ? activeDetail.formulaEn : activeDetail.formulaTr}
                </div>
                <p className="text-xs text-[#52677F] leading-relaxed">
                  {isEn ? activeDetail.methodologyEn : activeDetail.methodologyTr}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-2">
                <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#52677F]" />
                  {isEn ? 'Psychiatry & Clinical Relevance' : 'Psikiyatri & Klinik Bağlantı'}
                </div>
                <p className="text-xs text-[#1B2A41] leading-relaxed">
                  {isEn ? activeDetail.psychiatryRelevanceEn : activeDetail.psychiatryRelevanceTr}
                </p>
              </div>

              <div className="md:col-span-2 p-4 rounded-2xl border border-[#D5DEE7] bg-[#F7F8F6] space-y-2">
                <div className="text-xs font-semibold text-[#0F1C2E]">
                  {isEn ? 'Limitations & Clinical Precautions' : 'Kısıtlılıklar ve Klinik Uyarılar'}
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-[#52677F]">
                  {(isEn ? activeDetail.limitationsEn : activeDetail.limitationsTr).map((lim, i) => (
                    <li key={i}>{lim}</li>
                  ))}
                </ul>
              </div>

              {activeDetail.connections.length > 0 && (
                <div className="md:col-span-2 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-[0.1em] text-[#52677F]">
                    {isEn ? 'Related Clinical Modules' : 'İlişkili Klinik Modüller'}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeDetail.connections.map((conn) => (
                      <a
                        key={`${conn.module}-${conn.id}`}
                        href={getConnectionHref(conn, lang)}
                        onClick={(e) => handleConnectionClick(e, conn)}
                        className="px-3 py-1.5 rounded-xl border border-[#D5DEE7] bg-white hover:bg-[#F7F8F6] text-xs font-semibold text-[#1B2A41] inline-flex items-center gap-1.5 transition-colors"
                      >
                        {getConnectionLabel(conn, lang)}
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#52677F]" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="md:col-span-2 pt-2 border-t border-[#D5DEE7] space-y-1.5">
                <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#52677F]" />
                  {isEn ? 'Verified Clinical References' : 'Doğrulanmış Klinik Kaynaklar'}
                </div>
                <ul className="space-y-1 text-[11px] text-[#52677F]">
                  {activeDetail.references.map((ref, idx) => (
                    <li key={idx}>• {ref}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
