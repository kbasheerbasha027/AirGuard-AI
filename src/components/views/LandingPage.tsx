import React from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Wind,
  Bot,
  Route,
  Activity,
  ArrowRight,
  CheckCircle2,
  Users,
  Sliders,
  Sparkles,
  MapPin,
  ChevronRight,
  TrendingDown,
  Layers,
  HeartPulse,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AqiGauge } from '../common/AqiGauge';
import { calculateCigarettesAvoided } from '../../utils/formulas';

export const LandingPage: React.FC = () => {
  const { setActiveView, currentLocation, airData, breathBudget } = useApp();

  const cigAvoided = calculateCigarettesAvoided(airData.pm25, 80, 24);

  return (
    <div className="relative overflow-hidden bg-[#F6F9F7] dark:bg-[#0C1B18] text-forest-900 dark:text-white transition-colors">
      {/* Subtle ambient gradient mesh */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[550px] bg-gradient-to-b from-emerald-500/10 via-emerald-600/5 to-transparent pointer-events-none rounded-full blur-3xl -z-10" />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-100 dark:bg-forest-900/60 border border-emerald-300/40 text-forest-800 dark:text-mint-100 text-xs font-semibold shadow-subtle mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>PromptWars Challenge 6: Urban Air Quality Assistant</span>
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <span className="text-emerald-700 dark:text-emerald-300 font-bold">Breathe Smart. Stay Protected.</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-forest-900 dark:text-white max-w-4xl leading-[1.1]"
          >
            Your Air. Your Health.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-400">
              Our Intelligence.
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-forest-700 dark:text-gray-300 max-w-2xl font-normal leading-relaxed"
          >
            Understand the air around you, discover cleaner low-exposure travel routes, and protect the people who matter most with GenAI-powered environmental intelligence.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={() => setActiveView('overview')}
              className="flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-card hover:shadow-elevated transition-all transform hover:-translate-y-0.5"
            >
              <span>Explore Air Quality Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveView('assistant')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-forest-900/60 border border-surface-light-border dark:border-surface-dark-border text-forest-900 dark:text-white font-semibold text-sm hover:bg-forest-50 dark:hover:bg-forest-800/40 shadow-subtle transition-all"
            >
              <Bot className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Meet Your AI Assistant</span>
            </button>
          </motion.div>

          {/* Live Telemetry Teaser Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-14 w-full max-w-4xl p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-surface-dark-card/90 border border-surface-light-border dark:border-surface-dark-border shadow-elevated backdrop-blur-md"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Left: Gauge */}
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-gray-500">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Real-Time Sensor Feed: {currentLocation.name}</span>
                </div>
                <AqiGauge aqi={airData.aqi} size={180} />
              </div>

              {/* Right: Key Intelligence Highlights */}
              <div className="flex-1 text-left space-y-4">
                <div className="flex items-center justify-between border-b border-surface-light-border dark:border-surface-dark-border pb-3">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-forest-600 dark:text-mint-100">
                      Atmospheric State
                    </span>
                    <h3 className="text-lg font-bold text-forest-900 dark:text-white">
                      {airData.isInversion ? 'Thermal Inversion Trap Active' : 'Normal Wind Ventilation'}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-100 dark:bg-forest-800 text-emerald-800 dark:text-emerald-300">
                    PM2.5: {airData.pm25} µg/m³
                  </span>
                </div>

                <p className="text-xs text-forest-700 dark:text-gray-300 leading-relaxed">
                  {airData.inversionReason}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border">
                    <span className="text-[10px] font-semibold text-gray-400 block uppercase">Breath Budget</span>
                    <span className="text-base font-extrabold text-forest-900 dark:text-white">{breathBudget.score}/100</span>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border">
                    <span className="text-[10px] font-semibold text-gray-400 block uppercase">Cigarette Equiv.</span>
                    <span className="text-base font-extrabold text-amber-600 dark:text-amber-400">~{cigAvoided} cig/day</span>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border col-span-2 sm:col-span-1">
                    <span className="text-[10px] font-semibold text-gray-400 block uppercase">Clean Window</span>
                    <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">1:00 – 3:30 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Signature Features Showcase */}
      <section className="py-20 border-t border-surface-light-border dark:border-surface-dark-border bg-white/60 dark:bg-surface-dark/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-extrabold tracking-widest text-emerald-600 dark:text-emerald-400">
              Beyond Ordinary AQI Dashboards
            </h2>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-forest-900 dark:text-white tracking-tight">
              Three Breakthrough Capabilities
            </p>
            <p className="mt-3 text-sm text-forest-700 dark:text-gray-400">
              Existing dashboards display numbers without action. AirGuard AI provides hyper-personalized protocols, clean air route navigation, and predictive family safeguards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 1. Clean Air Route Planner */}
            <div
              onClick={() => setActiveView('routes')}
              className="p-7 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-card hover:shadow-elevated transition-all group cursor-pointer hover:border-emerald-500/40"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-forest-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                <Route className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-forest-900 dark:text-white mb-2 flex items-center justify-between">
                <span>AI Clean Air Route Planner</span>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-forest-700 dark:text-gray-400 leading-relaxed mb-4">
                Samples real-time particulate density across road corridors. Compare Fastest vs Shortest vs Clean Air routes with quantified lung exposure trade-offs.
              </p>
              <div className="p-2.5 rounded-xl bg-forest-50 dark:bg-forest-950/40 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                🌱 Up to 45% lower inhaled PM2.5 dosage
              </div>
            </div>

            {/* 2. Family Air Guardian */}
            <div
              onClick={() => setActiveView('family')}
              className="p-7 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-card hover:shadow-elevated transition-all group cursor-pointer hover:border-emerald-500/40"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-forest-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-forest-900 dark:text-white mb-2 flex items-center justify-between">
                <span>Family Air Guardian</span>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-forest-700 dark:text-gray-400 leading-relaxed mb-4">
                Per-member health thresholds for infants, elders, and asthma patients. Generates hour-by-hour routines with an interactive "AI Under the Hood" inspection panel.
              </p>
              <div className="p-2.5 rounded-xl bg-forest-50 dark:bg-forest-950/40 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                🧬 Strict Zod-validated JSON protocols
              </div>
            </div>

            {/* 3. What-If Impact Simulator */}
            <div
              onClick={() => setActiveView('simulator')}
              className="p-7 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-card hover:shadow-elevated transition-all group cursor-pointer hover:border-emerald-500/40"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-forest-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                <Sliders className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-forest-900 dark:text-white mb-2 flex items-center justify-between">
                <span>What-If Impact Simulator</span>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-forest-700 dark:text-gray-400 leading-relaxed mb-4">
                Simulate city-level policy levers (traffic curbs, dust suppression) and household choices (metro vs car, induction vs wood) with live Breath Budget recomputation.
              </p>
              <div className="p-2.5 rounded-xl bg-forest-50 dark:bg-forest-950/40 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                📊 Instant before/after comparative curves
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Scientific Rigor Banner */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-3xl bg-forest-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2">
            <span className="text-xs font-bold text-mint-100 tracking-wider uppercase">Epidemiology & Physics</span>
            <h3 className="text-2xl font-bold">100% Transparent Impact Formulas</h3>
            <p className="text-xs text-forest-100 max-w-xl">
              Every cigarette avoided, gram of PM2.5 uninhaled, and kilogram of CO2 saved is computed using the Berkeley Earth rule and published transport emission inventories.
            </p>
          </div>
          <button
            onClick={() => setActiveView('overview')}
            className="px-6 py-3 rounded-2xl bg-emerald-500 text-forest-950 font-bold text-sm hover:bg-emerald-400 transition-colors shrink-0"
          >
            Launch Live Platform
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-light-border dark:border-surface-dark-border py-10 px-4 sm:px-6 text-xs text-forest-700 dark:text-gray-400 text-center">
        <p className="font-semibold text-forest-900 dark:text-white mb-1">
          AirGuard AI — Urban Air Quality Intelligence Platform
        </p>
        <p className="max-w-xl mx-auto mb-4">
          Data powered by Open-Meteo Air Quality & Weather API, OpenStreetMap, OSRM Corridor Engine, and Google Gemini AI Studio.
        </p>
        <p className="text-[11px] text-gray-400">
          Disclaimer: Environmental health estimates provided are strictly informational and do not constitute clinical diagnosis or medical advice.
        </p>
      </footer>
    </div>
  );
};

