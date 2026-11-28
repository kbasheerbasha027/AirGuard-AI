import test from 'node:test';
import assert from 'node:assert/strict';
import { z } from 'zod';
import {
  calculateCigaretteEquivalent,
  calculateCigarettesAvoided,
  calculateExposureAvoided,
  calculateTransportCo2Saved,
  calculateMoneySavedInr,
  calculateBreathBudgetScore,
  detectAtmosphericInversion,
  getAqiCategory,
} from '../src/utils/formulas.ts';

test('Berkeley Earth Cigarette Equivalence Formula', () => {
  // 22 µg/m³ PM2.5 over 24h = exactly 1.0 cigarette
  const eq1 = calculateCigaretteEquivalent(22, 24);
  assert.equal(eq1, 1.0);

  // 220 µg/m³ PM2.5 over 24h = 10.0 cigarettes
  const eq10 = calculateCigaretteEquivalent(220, 24);
  assert.equal(eq10, 10.0);

  // 0 or negative
  assert.equal(calculateCigaretteEquivalent(0, 24), 0);
  assert.equal(calculateCigaretteEquivalent(-10, 24), 0);
});

test('Avoided Inhaled Dosage & Cigarettes Avoided', () => {
  // 200 µg/m³ ambient, N95 80% practical reduction over 24h
  // Avoided concentration: 160 µg/m³. 160 / 22 = 7.3 cigs
  const avoidedCigs = calculateCigarettesAvoided(200, 80, 24);
  assert.equal(avoidedCigs, 7.3);

  // Exposure avoided dosage: 200 baseline - 40 mitigated = 160 * 2 hours = 320 µg/m³·h
  const dosage = calculateExposureAvoided(200, 40, 2);
  assert.equal(dosage, 320);
});

test('Transport Modal Shift CO2 and Cost Savings', () => {
  // 20 km on Metro instead of solo car (saves 0.135 kg/km)
  const co2 = calculateTransportCo2Saved(20, 'metro');
  assert.equal(co2, 2.7);

  // 20 km savings in INR (saves ₹8/km)
  const inr = calculateMoneySavedInr(20, 'metro');
  assert.equal(inr, 160);
});

test('Breath Budget Score Physics & Behavior Bounds', () => {
  // Pristine air day with no outdoor exposure
  const optimal = calculateBreathBudgetScore({
    ambientAqi: 30,
    outdoorHoursUnprotected: 0,
    hasPurifier: true,
    isSmokerOrWoodCooking: false,
    completedCleanActionsCount: 3,
  });
  assert.ok(optimal.score >= 90);
  assert.equal(optimal.status, 'Optimal');

  // Severe smog day (AQI 420), 2 hours unprotected outdoor exposure, no purifier
  const severe = calculateBreathBudgetScore({
    ambientAqi: 420,
    outdoorHoursUnprotected: 2,
    hasPurifier: false,
    isSmokerOrWoodCooking: true,
    completedCleanActionsCount: 0,
  });
  assert.ok(severe.score <= 35);
  assert.ok(severe.status === 'Compromised' || severe.status === 'Hazardous');
});

test('Atmospheric Inversion & Stagnation Detection', () => {
  // Cold, calm, humid smog conditions (Delhi winter peak)
  const inversion = detectAtmosphericInversion(12, 85, 3.2, 380);
  assert.equal(inversion.isInversion, true);
  assert.ok(inversion.stagnationScore >= 80);
  assert.match(inversion.reason, /thermal inversion ceiling/i);

  // Warm, breezy day (Shimla or coastal breeze)
  const clearDay = detectAtmosphericInversion(26, 45, 18, 25);
  assert.equal(clearDay.isInversion, false);
  assert.ok(clearDay.stagnationScore <= 40);
});

test('AQI Level Categorization', () => {
  assert.equal(getAqiCategory(35).level, 'good');
  assert.equal(getAqiCategory(85).level, 'moderate');
  assert.equal(getAqiCategory(160).level, 'poor');
  assert.equal(getAqiCategory(250).level, 'unhealthy');
  assert.equal(getAqiCategory(420).level, 'severe');
});

test('Zod Schema Validation for GenAI Protocol Plan', () => {
  const GenAiPlanSchema = z.object({
    summary: z.string(),
    risk_level: z.enum(['Low', 'Moderate', 'High', 'Severe', 'Critical']),
    per_member_advice: z.array(
      z.object({
        member_id: z.string(),
        member_name: z.string(),
        advisory: z.string(),
        safe_hours: z.string(),
        mask_required: z.boolean(),
      })
    ),
    routine_timeline: z.array(
      z.object({
        hour: z.string(),
        activity: z.string(),
        category: z.enum(['ventilate', 'exercise', 'commute', 'school', 'cook', 'indoor']),
        advice: z.string(),
        impact_reason: z.string(),
      })
    ),
    indoor_hacks: z.array(
      z.object({
        title: z.string(),
        action: z.string(),
        why_this_helps: z.string(),
        quantified_impact: z.string(),
      })
    ),
    sustainable_swaps: z.array(
      z.object({
        swap: z.string(),
        benefit: z.string(),
        quantified_co2_pm: z.string(),
      })
    ),
    avoid_list: z.array(z.string()),
    confidence_note: z.string(),
  });

  const validSample = {
    summary: 'High particulate conditions in Delhi.',
    risk_level: 'Critical',
    per_member_advice: [
      {
        member_id: 'm1',
        member_name: 'Aarav',
        advisory: 'Stay indoors with HEPA running.',
        safe_hours: 'None',
        mask_required: true,
      },
    ],
    routine_timeline: [
      {
        hour: '07:00 AM',
        activity: 'School Bus Transit',
        category: 'school',
        advice: 'Wear well-fitted N95.',
        impact_reason: 'Cuts 85% particulate inhalation.',
      },
    ],
    indoor_hacks: [
      {
        title: 'Corsi-Rosenthal Box',
        action: 'Assemble fan and 4 MERV-13 filters.',
        why_this_helps: 'High CADR volume.',
        quantified_impact: 'Removes 85% particles.',
      },
    ],
    sustainable_swaps: [
      {
        swap: 'Metro commute',
        benefit: 'Zero tailpipe emissions.',
        quantified_co2_pm: 'Saves 2.4 kg CO2.',
      },
    ],
    avoid_list: ['Dry sweeping floor'],
    confidence_note: 'Verified with atmospheric inputs.',
  };

  const parsed = GenAiPlanSchema.safeParse(validSample);
  assert.equal(parsed.success, true);

  // Invalid test: missing required fields
  const invalidSample = { summary: 'Missing fields' };
  const failed = GenAiPlanSchema.safeParse(invalidSample);
  assert.equal(failed.success, false);
});

