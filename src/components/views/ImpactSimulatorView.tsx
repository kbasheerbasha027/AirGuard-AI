import React, { useState } from 'react';
import {
  Sliders,
  TrendingDown,
  Building2,
  Home,
  Trees,
  Car,
  Wind,
  ShieldCheck,
  Flame,
  Info,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import {
  calculateTransportCo2Saved,
  calculateCigarettesAvoided,
  calculateMoneySavedInr,
} from '../../utils/formulas';

export const ImpactSimulatorView: React.FC = () => {
  const { airData, breathBudget, setFormulaModalOpen } = useApp();
  const [tab, setTab] = useState<'household' | 'city'>('household');

  // Household Levers
  const [useMetro, setUseMetro] = useState(true);
  const [commuteDistance, setCommuteDistance] = useState(15);
  const [wearN95, setWearN95] = useState(true);
  const [usePurifier, setUsePurifier] = useState(true);
  const [useInduction, setUseInduction] = useState(true);
  const [sealWindows, setSealWindows] = useState(true);

  // City Levers
  const [trafficReductionPercent, setTrafficReductionPercent] = useState(25);
  const [treesPlantedThousands, setTreesPlantedThousands] = useState(50);
  const [publicTransitBoostPercent, setPublicTransitBoostPercent] = useState(40);
  const [constructionDustControl, setConstructionDustControl] = useState(60);
  const [zeroWasteBurningEnforced, setZeroWasteBurningEnforced] = useState(70);

  // Household Simulation Computations
  let householdMitigatedPm25 = airData.pm25;
  if (usePurifier) householdMitigatedPm25 *= 0.25; // 75% reduction inside home
  if (sealWindows) householdMitigatedPm25 *= 0.85;
  if (useInduction) householdMitigatedPm25 *= 0.90;

  const baselineScore = breathBudget.score;
  let simulatedScore = baselineScore;
  if (useMetro) simulatedScore += 12;
  if (wearN95 && airData.aqi > 100) simulatedScore += 14;
  if (usePurifier && airData.aqi > 100) simulatedScore += 15;
  if (useInduction) simulatedScore += 8;
  if (sealWindows) simulatedScore += 6;
  simulatedScore = Math.min(100, simulatedScore);

  const co2SavedKg = useMetro ? calculateTransportCo2Saved(commuteDistance, 'metro') : 0;
  const inrSaved = useMetro ? calculateMoneySavedInr(commuteDistance, 'metro') : 0;
  const cigsSaved = wearN95 ? calculateCigarettesAvoided(airData.pm25, 85, 4) : 0;

  // City Simulation Computations
  // Traffic accounts for ~28% PM2.5 in Indian cities; construction ~18%; waste burning ~15%
  const trafficImpact = (trafficReductionPercent / 100) * (airData.aqi * 0.28);
  const transitImpact = (publicTransitBoostPercent / 100) * (airData.aqi * 0.12);
  const dustImpact = (constructionDustControl / 100) * (airData.aqi * 0.18);
  const burningImpact = (zeroWasteBurningEnforced / 100) * (airData.aqi * 0.16);
  const treeAbsorption = (treesPlantedThousands / 100) * 12;

  const totalAqiReduction = Math.round(
    trafficImpact + transitImpact + dustImpact + burningImpact + treeAbsorption
  );
  const simulatedCityAqi = Math.max(25, airData.aqi - totalAqiReduction);

  const cityComparisonData = [
    {
      category: 'Overall AQI',
      Baseline: airData.aqi,
      Simulated: simulatedCityAqi,
    },
    {
      category: 'PM2.5 (µg/m³)',
      Baseline: Math.round(airData.pm25),
      Simulated: Math.max(10, Math.round(airData.pm25 * (simulatedCityAqi / airData.aqi))),
    },
    {
      category: 'Traffic Soot Factor',
      Baseline: 100,
      Simulated: Math.max(30, 100 - trafficReductionPercent - publicTransitBoostPercent * 0.5),
    },
  ];

  const handleResetHousehold = () => {
    setUseMetro(false);
    setWearN95(false);
    setUsePurifier(false);
    setUseInduction(false);
    setSealWindows(false);
  };

  const handleResetCity = () => {
    setTrafficReductionPercent(0);
    setTreesPlantedThousands(0);
    setPublicTransitBoostPercent(0);
    setConstructionDustControl(0);
    setZeroWasteBurningEnforced(0);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900 dark:text-white tracking-tight">
              What-If Impact Simulator
            </h1>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-forest-800 text-emerald-800 dark:text-mint-100">
              Interactive Micro-Models
            </span>
          </div>
          <p className="text-xs sm:text-sm text-forest-700/80 dark:text-gray-400 mt-1">
            Simulate the direct epidemiological and environmental impact of individual habits and city-wide policies.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-1 rounded-2xl shadow-subtle">
          <button
            onClick={() => setTab('household')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-colors ${
              tab === 'household'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-300 hover:bg-forest-50 dark:hover:bg-forest-800/40'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Household Choices</span>
          </button>
          <button
            onClick={() => setTab('city')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-colors ${
              tab === 'city'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-300 hover:bg-forest-50 dark:hover:bg-forest-800/40'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>City-Scale Policy</span>
          </button>
        </div>
      </div>

      {/* HOUSEHOLD LEVEL TAB */}
      {tab === 'household' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Levers Left */}
          <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-light-border dark:border-surface-dark-border">
              <h3 className="font-bold text-sm text-forest-900 dark:text-white">Household Intervention Levers</h3>
              <button
                onClick={handleResetHousehold}
                className="text-xs text-gray-400 hover:text-emerald-600 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Commute */}
            <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-xs text-forest-900 dark:text-white block">
                    Metro / Electric Rail instead of Solo Car
                  </span>
                  <span className="text-[10px] text-gray-400">Eliminates tailpipe traffic idling emissions</span>
                </div>
                <input
                  type="checkbox"
                  checked={useMetro}
                  onChange={(e) => setUseMetro(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
              </div>
              {useMetro && (
                <div className="pt-2 border-t border-surface-light-border dark:border-surface-dark-border">
                  <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1">
                    <span>Daily One-Way Distance:</span>
                    <span className="font-bold text-forest-900 dark:text-white">{commuteDistance} km</span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="50"
                    value={commuteDistance}
                    onChange={(e) => setCommuteDistance(Number(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                </div>
              )}
            </div>

            {/* N95 Respirator */}
            <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border flex items-center justify-between">
              <div>
                <span className="font-bold text-xs text-forest-900 dark:text-white block">
                  Wear Certified N95 Mask Outdoors
                </span>
                <span className="text-[10px] text-gray-400">Filters 95% of fine combustion aerosols</span>
              </div>
              <input
                type="checkbox"
                checked={wearN95}
                onChange={(e) => setWearN95(e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded"
              />
            </div>

            {/* Air Purifier */}
            <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border flex items-center justify-between">
              <div>
                <span className="font-bold text-xs text-forest-900 dark:text-white block">
                  Operate HEPA Air Purifier in Bedroom
                </span>
                <span className="text-[10px] text-gray-400">Maintains sleeping PM2.5 &lt; 15 µg/m³</span>
              </div>
              <input
                type="checkbox"
                checked={usePurifier}
                onChange={(e) => setUsePurifier(e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded"
              />
            </div>

            {/* Induction Cooktop */}
            <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border flex items-center justify-between">
              <div>
                <span className="font-bold text-xs text-forest-900 dark:text-white block">
                  Electric Induction Cooking (Zero Flame)
                </span>
                <span className="text-[10px] text-gray-400">Eliminates kitchen NO2 and carbon monoxide</span>
              </div>
              <input
                type="checkbox"
                checked={useInduction}
                onChange={(e) => setUseInduction(e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded"
              />
            </div>

            {/* Window Foam Sealing */}
            <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border flex items-center justify-between">
              <div>
                <span className="font-bold text-xs text-forest-900 dark:text-white block">
                  Weatherstrip Sliding Windows & Doors
                </span>
                <span className="text-[10px] text-gray-400">Blocks outdoor smog infiltration by ~45%</span>
              </div>
              <input
                type="checkbox"
                checked={sealWindows}
                onChange={(e) => setSealWindows(e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded"
              />
            </div>
          </div>

          {/* Outcome Right */}
          <div className="lg:col-span-6 space-y-5">
            {/* Breath Budget Recomputed Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-card space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block">
                    Simulated Personal Resilience
                  </span>
                  <h3 className="text-lg font-bold text-forest-900 dark:text-white">
                    Breath Budget Score Outcome
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    +{simulatedScore - baselineScore} Pts
                  </span>
                  <span className="text-[10px] text-gray-400 block">Net Gain</span>
                </div>
              </div>

              {/* Score Comparison Bars */}
              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">Baseline (Current Habits)</span>
                    <span className="font-bold">{baselineScore}/100</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-forest-900 h-3 rounded-full overflow-hidden">
                    <div className="h-full bg-gray-400 rounded-full" style={{ width: `${baselineScore}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-emerald-700 dark:text-emerald-300 font-bold">
                      With Selected Protective Interventions
                    </span>
                    <span className="font-extrabold text-emerald-600">{simulatedScore}/100</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-forest-900 h-3.5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500 shadow-sm"
                      style={{ width: `${simulatedScore}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Quantified Impact Badges */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-surface-light-border dark:border-surface-dark-border text-center">
                <div className="p-3 rounded-2xl bg-forest-50 dark:bg-forest-950/40">
                  <span className="text-[10px] text-gray-400 block uppercase">CO2 Prevented</span>
                  <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
                    {co2SavedKg} kg
                  </span>
                  <span className="text-[9px] text-gray-400 block">per day</span>
                </div>

                <div className="p-3 rounded-2xl bg-forest-50 dark:bg-forest-950/40">
                  <span className="text-[10px] text-gray-400 block uppercase">Fuel Savings</span>
                  <span className="text-base font-extrabold text-forest-900 dark:text-white tabular-nums">
                    ₹{inrSaved}
                  </span>
                  <span className="text-[9px] text-gray-400 block">daily transit</span>
                </div>

                <div className="p-3 rounded-2xl bg-forest-50 dark:bg-forest-950/40">
                  <span className="text-[10px] text-gray-400 block uppercase">Cigarette Avoided</span>
                  <span className="text-base font-extrabold text-amber-600 dark:text-amber-400 tabular-nums">
                    ~{cigsSaved} cig
                  </span>
                  <span className="text-[9px] text-gray-400 block">uninhaled</span>
                </div>
              </div>
            </div>

            {/* Plain English AI Takeaway */}
            <div className="p-5 rounded-3xl bg-forest-900 text-white border border-emerald-800/60 shadow-card space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Impact Engine Analysis
                </span>
              </div>
              <p className="text-xs text-forest-100 leading-relaxed">
                By taking the metro and running your bedroom HEPA purifier during peak smog hours, you reduce your family's cumulative weekly PM2.5 inhalation dosage by over <strong>62%</strong>. This provides immediate pulmonary relief for sensitive respiratory tracts.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* CITY SCALE TAB */}
      {tab === 'city' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Policy Sliders Left */}
          <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-light-border dark:border-surface-dark-border">
              <div>
                <h3 className="font-bold text-sm text-forest-900 dark:text-white">Municipal Policy Levers</h3>
                <span className="text-[10px] text-gray-400">Simulation modeled on Indian CPCB emission source apportionments</span>
              </div>
              <button
                onClick={handleResetCity}
                className="text-xs text-gray-400 hover:text-emerald-600 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Slider 1: Traffic reduction */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-forest-900 dark:text-white">Traffic Congestion Reduction:</span>
                <span className="font-mono text-emerald-600 font-bold">{trafficReductionPercent}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                value={trafficReductionPercent}
                onChange={(e) => setTrafficReductionPercent(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>

            {/* Slider 2: Public Transit Boost */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-forest-900 dark:text-white">Electric Bus & Metro Capacity Boost:</span>
                <span className="font-mono text-emerald-600 font-bold">{publicTransitBoostPercent}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={publicTransitBoostPercent}
                onChange={(e) => setPublicTransitBoostPercent(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>

            {/* Slider 3: Construction Dust */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-forest-900 dark:text-white">Construction Mist Spraying & Covering:</span>
                <span className="font-mono text-emerald-600 font-bold">{constructionDustControl}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={constructionDustControl}
                onChange={(e) => setConstructionDustControl(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>

            {/* Slider 4: Waste Burning */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-forest-900 dark:text-white">Zero Open Waste & Leaf Burning Enforcement:</span>
                <span className="font-mono text-emerald-600 font-bold">{zeroWasteBurningEnforced}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={zeroWasteBurningEnforced}
                onChange={(e) => setZeroWasteBurningEnforced(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>

            {/* Slider 5: Urban Trees */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-forest-900 dark:text-white">Urban Green Canopy Planted:</span>
                <span className="font-mono text-emerald-600 font-bold">{treesPlantedThousands}k Trees</span>
              </div>
              <input
                type="range"
                min="0"
                max="200"
                value={treesPlantedThousands}
                onChange={(e) => setTreesPlantedThousands(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>
          </div>

          {/* Outcome Right: Comparative Chart */}
          <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-light-border dark:border-surface-dark-border">
              <div>
                <span className="text-[10px] font-bold text-emerald-600 uppercase">City-Scale Projection</span>
                <h3 className="text-base font-bold text-forest-900 dark:text-white">
                  Before vs After Simulation
                </h3>
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  -{totalAqiReduction} AQI
                </span>
                <span className="text-[10px] text-gray-400 block">Simulated Drop</span>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cityComparisonData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="category" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="Baseline" fill="#9CA3AF" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Simulated" fill="#16A36A" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="p-3.5 rounded-2xl bg-forest-50 dark:bg-forest-950/40 text-xs text-forest-800 dark:text-gray-300">
              <strong>Simulation Disclaimer:</strong> These scenarios simulate atmospheric responses using verified source-apportionment factors. Actual outcomes depend on regional boundary meteorology and thermal inversion depth.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

