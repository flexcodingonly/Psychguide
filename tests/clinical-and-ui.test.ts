import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { calculateLithiumDoseEstimate } from '../src/utils/lithiumCalculator';
import { ErrorBoundary } from '../src/components/ErrorBoundary';

const ROOT = process.cwd();

test('Lithium calculator starts blocked on blank inputs and requires both safety confirmations', () => {
  const initial = calculateLithiumDoseEstimate({
    currentDoseRaw: '',
    currentLevelRaw: '',
    targetLevel: 0.8,
    steadyStateConfirmed: false,
    troughRenalConfirmed: false
  });
  assert.equal(initial.isBlank, true);
  assert.equal(initial.guardrailBlocked, true);
  assert.equal(initial.predictedRounded, null);

  const missingConfirm1 = calculateLithiumDoseEstimate({
    currentDoseRaw: '900',
    currentLevelRaw: '0.55',
    targetLevel: 0.8,
    steadyStateConfirmed: false,
    troughRenalConfirmed: true
  });
  assert.equal(missingConfirm1.guardrailBlocked, true);
  assert.equal(missingConfirm1.predictedRounded, null);

  const missingConfirm2 = calculateLithiumDoseEstimate({
    currentDoseRaw: '900',
    currentLevelRaw: '0.55',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: false
  });
  assert.equal(missingConfirm2.guardrailBlocked, true);
  assert.equal(missingConfirm2.predictedRounded, null);
});

test('Lithium calculator enforces >=1.2 mEq/L toxicity guardrail and keeps unvalidated numeric dose disabled', () => {
  const toxic = calculateLithiumDoseEstimate({
    currentDoseRaw: '900',
    currentLevelRaw: '1.2',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: true
  });
  assert.equal(toxic.toxicityGuard, true);
  assert.equal(toxic.guardrailBlocked, true);
  assert.equal(toxic.doseRecommendationDisabled, true);
  assert.equal(toxic.rawPredicted, null);
  assert.equal(toxic.predictedRounded, null);

  const valid = calculateLithiumDoseEstimate({
    currentDoseRaw: '900',
    currentLevelRaw: '0.55',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: true
  });
  assert.equal(valid.toxicityGuard, false);
  assert.equal(valid.guardrailBlocked, false);
  assert.equal(valid.inputError, null);
  assert.equal(valid.doseRecommendationDisabled, true);
  assert.equal(valid.rawPredicted, null);
  assert.equal(valid.predictedRounded, null);

  const outOfRange = calculateLithiumDoseEstimate({
    currentDoseRaw: '50',
    currentLevelRaw: '0.55',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: true,
    isEn: true
  });
  assert.equal(outOfRange.guardrailBlocked, true);
  assert.ok(outOfRange.inputError?.includes('150 and 3000'));
});

test('ErrorBoundary captures render and dynamic-import chunk errors without exposing stack internals', () => {
  const renderErrState = ErrorBoundary.getDerivedStateFromError(new Error('Internal clinical detail leak'));
  assert.equal(renderErrState.hasError, true);
  assert.equal(renderErrState.isChunkError, false);

  const chunkErrState = ErrorBoundary.getDerivedStateFromError(
    new Error('Failed to fetch dynamically imported module: /assets/ExperimentalLabView-123.js')
  );
  assert.equal(chunkErrState.hasError, true);
  assert.equal(chunkErrState.isChunkError, true);

  const normalHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(ErrorBoundary, { lang: 'en', resetKey: 'ok' }, React.createElement('span', null, 'Safe child'))
  );
  assert.ok(normalHtml.includes('Safe child'));

  const boundary = new ErrorBoundary({
    lang: 'tr',
    compact: true,
    children: React.createElement('span', null, 'Child')
  });
  boundary.state = { hasError: true, isChunkError: false };
  const fallbackMarkup = ReactDOMServer.renderToStaticMarkup(boundary.render() as React.ReactElement);
  assert.ok(fallbackMarkup.includes('KURTARMA BİLDİRİMİ'));
  assert.equal(fallbackMarkup.includes('Internal clinical detail leak'), false);
});

test('SafetyPlanBuilder disables silent localStorage auto-save and Lithium defaults start blank/unconfirmed', () => {
  const safetySrc = fs.readFileSync(path.resolve(ROOT, 'src/components/SafetyPlanBuilder.tsx'), 'utf-8');
  assert.equal(safetySrc.includes('localStorage.setItem'), false, 'Silent localStorage.setItem must be removed');
  assert.ok(safetySrc.includes('structuredClone(DEFAULT_PLAN)'), 'Must initialize from structuredClone');

  const calcSrc = fs.readFileSync(path.resolve(ROOT, 'src/components/ClinicalCalculators.tsx'), 'utf-8');
  assert.ok(calcSrc.includes("useState<string>('')"));
  assert.ok(calcSrc.includes('resetLithiumConfirmations'));
});
