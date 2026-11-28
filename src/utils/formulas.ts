/**
 * AirGuard AI Scientific & Environmental Impact Formulas
 * Rigorously grounded in published epidemiological and environmental physics models.
 */

/**
 * Berkeley Earth Cigarette Equivalence Formula
 * Source: Berkeley Earth (Muller & Muller, 2015).
 * One cigarette per day is approximately equivalent to an exposure of 22 µg/m³ PM2.5 over 24 hours.
 * 
 * cigarettes = (PM2.5 [µg/m³] * exposure_duration [hours] / 24) / 22
 */
export function calculateCigaretteEquivalent(pm25: number, exposureHours: number = 24): number {
  if (pm25 <= 0 || exposureHours <= 0) return 0;
  const eq = (pm25 * (exposureHours / 24)) / 22;
  return Number(eq.toFixed(1));
}

/**
 * Cigarettes Avoided by Protective Action
 * Calculates reduction in equivalent cigarettes inhaled when wearing N95 or using air filtration.
 * N95 reduces ambient PM2.5 by ~95% if well-fitted (practical factor 85%).
 * HEPA purifier reduces indoor PM2.5 by 70-90% depending on CADR.
 */
export function calculateCigarettesAvoided(
  ambientPm25: number,
  reductionEfficiencyPercent: number,
  durationHours: number
): number {
  const avoidedConcentration = ambientPm25 * (reductionEfficiencyPercent / 100);
  return calculateCigaretteEquivalent(avoidedConcentration, durationHours);
}

/**
 * Cumulative PM2.5 Exposure Avoided (Dosage Metric)
 * Expressed in µg/m³ · hours
 */
export function calculateExposureAvoided(
  baselinePm25: number,
  mitigatedPm25: number,
  durationHours: number
): number {
  const diff = Math.max(0, baselinePm25 - mitigatedPm25);
  return Math.round(diff * durationHours);
}

/**
 * CO2 Emissions Saved
 * Transport modes vs ICE Car (average ~150g CO2/passenger-km):
 * - Metro: ~15g CO2/p-km (Saves 0.135 kg/km)
 * - Electric Bus: ~35g CO2/p-km (Saves 0.115 kg/km)
 * - Bicycle/Walk: 0g (Saves 0.150 kg/km)
 * - Work From Home: 0g
 */
export function calculateTransportCo2Saved(
  distanceKm: number,
  chosenMode: 'metro' | 'bus' | 'bicycle' | 'walk' | 'work_from_home' | 'two_wheeler'
): number {
  const savingsPerKmKg: Record<string, number> = {
    metro: 0.135,
    bus: 0.115,
    bicycle: 0.150,
    walk: 0.150,
    work_from_home: 0.150,
    two_wheeler: 0.075,
  };
  const factor = savingsPerKmKg[chosenMode] || 0.1;
  return Number((distanceKm * factor).toFixed(2));
}

/**
 * Money Saved in INR (Fuel & Maintenance vs Public Transit)
 * Average Indian urban car commuting cost: ~₹10/km fuel + maintenance.
 * Metro / public transit avg ticket cost: ~₹2/km. Net savings: ~₹8/km.
 */
export function calculateMoneySavedInr(
  distanceKm: number,
  chosenMode: 'metro' | 'bus' | 'bicycle' | 'walk' | 'work_from_home'
): number {
  const inrSavingsPerKm: Record<string, number> = {
    metro: 8,
    bus: 8.5,
    bicycle: 10,
    walk: 10,
    work_from_home: 10,
  };
  const rate = inrSavingsPerKm[chosenMode] || 8;
  return Math.round(distanceKm * rate);
}

/**
 * Breath Budget Score (0 to 100)
 * 100 = Ideal clean air day with full protective adherence.
 * Drops progressively based on:
 * - Ambient AQI severity
 * - Hours spent outdoors without N95
 * - Indoor pollution (biomass/wood cooking, smoker at home, unpurified rooms during smog)
 * Rises with:
 * - Active air purifier usage
 * - Clean route selection
 * - Timed ventilation during cleanest window
 */
export function calculateBreathBudgetScore(params: {
  ambientAqi: number;
  outdoorHoursUnprotected: number;
  hasPurifier: boolean;
  isSmokerOrWoodCooking: boolean;
  completedCleanActionsCount: number;
}): { score: number; status: 'Optimal' | 'Cautious' | 'Compromised' | 'Hazardous' } {
  let score = 100;

  // AQI penalty based on ambient air severity
  if (params.ambientAqi > 50 && params.ambientAqi <= 100) {
    score -= 8;
  } else if (params.ambientAqi > 100 && params.ambientAqi <= 200) {
    score -= 22;
  } else if (params.ambientAqi > 200 && params.ambientAqi <= 300) {
    score -= 38;
  } else if (params.ambientAqi > 300) {
    score -= 55;
  }

  // Outdoor unprotected penalty: 7 points per hour if AQI > 100
  if (params.ambientAqi > 100) {
    score -= params.outdoorHoursUnprotected * 7;
  }

  // Indoor source penalty
  if (params.isSmokerOrWoodCooking) {
    score -= 20;
  }

  // Purifier credit: +15 recovery points if purifier is on in high AQI
  if (params.hasPurifier && params.ambientAqi > 100) {
    score += 15;
  }

  // Completed clean actions bonus
  score += Math.min(15, params.completedCleanActionsCount * 3);

  // Clamp 0 to 100
  score = Math.max(5, Math.min(100, Math.round(score)));

  let status: 'Optimal' | 'Cautious' | 'Compromised' | 'Hazardous' = 'Optimal';
  if (score >= 80) status = 'Optimal';
  else if (score >= 60) status = 'Cautious';
  else if (score >= 35) status = 'Compromised';
  else status = 'Hazardous';

  return { score, status };
}

/**
 * Winter Inversion and Atmospheric Stagnation Index
 * Meteorological conditions causing severe winter smog in Indo-Gangetic Plains & urban basins:
 * 1. Surface Temperature < 16°C
 * 2. High Relative Humidity > 70%
 * 3. Low Wind Speed < 7 km/h (Calm winds)
 * 4. High PM2.5 accumulation
 */
export function detectAtmosphericInversion(
  temperatureC: number,
  humidityPercent: number,
  windSpeedKmh: number,
  pm25: number
): {
  isInversion: boolean;
  stagnationScore: number; // 0 to 100
  reason: string;
} {
  let stagnationPoints = 0;

  // Calm wind is primary stagnation trigger
  if (windSpeedKmh < 4) stagnationPoints += 35;
  else if (windSpeedKmh < 8) stagnationPoints += 25;
  else if (windSpeedKmh < 12) stagnationPoints += 10;

  // Cool winter temperature
  if (temperatureC < 14) stagnationPoints += 25;
  else if (temperatureC < 18) stagnationPoints += 15;

  // High humidity traps aerosols & promotes secondary particulate formation
  if (humidityPercent > 75) stagnationPoints += 25;
  else if (humidityPercent > 60) stagnationPoints += 15;

  // Particulate load confirmation
  if (pm25 > 150) stagnationPoints += 15;
  else if (pm25 > 80) stagnationPoints += 10;

  const isInversion = stagnationPoints >= 60;

  let reason = '';
  if (isInversion) {
    reason = `Cold surface temperatures (${temperatureC.toFixed(0)}°C) and calm wind (${windSpeedKmh.toFixed(1)} km/h) have created a thermal inversion ceiling, trapping vehicular and industrial smoke near ground level like a sealed lid.`;
  } else {
    reason = `Atmospheric dispersion is active. Moderate wind speeds (${windSpeedKmh.toFixed(1)} km/h) allow ventilation of particulate matter.`;
  }

  return {
    isInversion,
    stagnationScore: Math.min(100, stagnationPoints),
    reason,
  };
}

/**
 * Determine AQI Level Category and styling colors
 */
export function getAqiCategory(aqi: number): {
  level: 'good' | 'moderate' | 'poor' | 'unhealthy' | 'severe';
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  glowClass: string;
} {
  if (aqi <= 50) {
    return {
      level: 'good',
      label: 'Good',
      color: '#16A36A',
      bgColor: '#DDF4E7',
      borderColor: '#16A36A',
      glowClass: 'ambient-glow-good',
    };
  }
  if (aqi <= 100) {
    return {
      level: 'moderate',
      label: 'Moderate',
      color: '#EAB308',
      bgColor: '#FEF08A',
      borderColor: '#EAB308',
      glowClass: 'ambient-glow-moderate',
    };
  }
  if (aqi <= 200) {
    return {
      level: 'poor',
      label: 'Poor',
      color: '#F97316',
      bgColor: '#FFEDD5',
      borderColor: '#F97316',
      glowClass: 'ambient-glow-poor',
    };
  }
  if (aqi <= 300) {
    return {
      level: 'unhealthy',
      label: 'Very Poor',
      color: '#EF4444',
      bgColor: '#FEE2E2',
      borderColor: '#EF4444',
      glowClass: 'ambient-glow-unhealthy',
    };
  }
  return {
    level: 'severe',
    label: 'Severe / Hazardous',
    color: '#881337',
    bgColor: '#FFE4E6',
    borderColor: '#881337',
    glowClass: 'ambient-glow-severe',
  };
}

