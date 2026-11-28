import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const FormulaModal: React.FC = () => {
  const { formulaModalOpen, setFormulaModalOpen } = useApp();

  if (!formulaModalOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-2xl text-forest-900 dark:text-white"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-surface-light-border dark:border-surface-dark-border">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-forest-100 dark:bg-forest-800 text-forest-700 dark:text-mint-100">
                <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold">Scientific Methodology & Formulas</h2>
                <p className="text-xs text-forest-700/80 dark:text-gray-400">
                  Peer-reviewed environmental epidemiology & physics foundations
                </p>
              </div>
            </div>
            <button
              onClick={() => setFormulaModalOpen(false)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-forest-800/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Formulas Content */}
          <div className="mt-5 space-y-5 text-sm">
            {/* 1. Cigarette Equivalence */}
            <div className="p-4 rounded-xl bg-forest-50 dark:bg-forest-900/40 border border-forest-100 dark:border-forest-800/50">
              <div className="flex items-center gap-2 font-bold text-forest-900 dark:text-mint-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>1. Berkeley Earth Cigarette Equivalence Rule</span>
              </div>
              <p className="mt-1 text-xs text-forest-800/90 dark:text-gray-300">
                Source: <em>Muller & Muller (Berkeley Earth, 2015)</em>. Inhaling 22 µg/m³ of PM2.5 over 24 hours transfers an equivalent particulate and heavy metal lung toxicity burden comparable to smoking one commercial cigarette.
              </p>
              <div className="mt-2.5 p-2.5 bg-white dark:bg-forest-950 rounded-lg font-mono text-xs text-emerald-800 dark:text-emerald-300 border border-forest-200 dark:border-forest-800">
                Cigarettes = (PM2.5 [µg/m³] × (Hours / 24)) / 22
              </div>
            </div>

            {/* 2. Cumulative Particulate Dosage Avoided */}
            <div className="p-4 rounded-xl bg-forest-50 dark:bg-forest-900/40 border border-forest-100 dark:border-forest-800/50">
              <div className="flex items-center gap-2 font-bold text-forest-900 dark:text-mint-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>2. Avoided Respiratory Dosage (Dosage Metric)</span>
              </div>
              <p className="mt-1 text-xs text-forest-800/90 dark:text-gray-300">
                Quantifies the volumetric mass of PM2.5 prevented from settling in the lower respiratory bronchioles when choosing a clean route, wearing an N95 (85% practical sealed efficiency), or operating indoor HEPA filtration (80% CADR reduction).
              </p>
              <div className="mt-2.5 p-2.5 bg-white dark:bg-forest-950 rounded-lg font-mono text-xs text-emerald-800 dark:text-emerald-300 border border-forest-200 dark:border-forest-800">
                Dosage Avoided [µg/m³·h] = (Baseline PM2.5 - Mitigated PM2.5) × Exposure Duration [h]
              </div>
            </div>

            {/* 3. Transport CO2 & Fuel Savings */}
            <div className="p-4 rounded-xl bg-forest-50 dark:bg-forest-900/40 border border-forest-100 dark:border-forest-800/50">
              <div className="flex items-center gap-2 font-bold text-forest-900 dark:text-mint-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>3. Modal Shift Emissions & Cost Reductions</span>
              </div>
              <p className="mt-1 text-xs text-forest-800/90 dark:text-gray-300">
                Based on Indian urban passenger transport emission inventories (CPCB & ARAI). Shifting from solo petrol/diesel car (150g CO2/km) to Delhi/Hyderabad Metro (~15g CO2/km) saves 0.135 kg CO2/km and ₹8/km in fuel & maintenance.
              </p>
              <div className="mt-2.5 p-2.5 bg-white dark:bg-forest-950 rounded-lg font-mono text-xs text-emerald-800 dark:text-emerald-300 border border-forest-200 dark:border-forest-800">
                CO2 Saved [kg] = Distance [km] × 0.135 | Fuel Saved [₹] = Distance [km] × ₹8
              </div>
            </div>

            {/* 4. Winter Inversion & Stagnation Index */}
            <div className="p-4 rounded-xl bg-forest-50 dark:bg-forest-900/40 border border-forest-100 dark:border-forest-800/50">
              <div className="flex items-center gap-2 font-bold text-forest-900 dark:text-mint-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>4. Atmospheric Inversion & Ventilation Stagnation</span>
              </div>
              <p className="mt-1 text-xs text-forest-800/90 dark:text-gray-300">
                Calculated using boundary layer planetary meteorology: calm wind (&lt;6 km/h) + low temperature (&lt;15°C) + high humidity (&gt;75%) creates negative buoyancy, sealing combustion smoke at breathing height like an impermeable ceiling.
              </p>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={() => setFormulaModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors shadow-sm"
            >
              Understood
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

