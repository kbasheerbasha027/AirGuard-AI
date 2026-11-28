import React, { useState } from 'react';
import {
  Activity,
  Zap,
  Info,
  ChevronRight,
  Share2,
  Bot,
  MapPin,
  Sparkles,
  Wind,
  ShieldCheck,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OutdoorVsIndoorChart } from '../common/OutdoorVsIndoorChart';
import { RoomGrid } from '../common/RoomGrid';
import { AqiGauge } from '../common/AqiGauge';
import { BreathBudgetRing } from '../common/BreathBudgetRing';
import { calculateCigarettesAvoided, calculateCigaretteEquivalent } from '../../utils/formulas';

export const OverviewView: React.FC = () => {
  const {
    currentLocation,
    airData,
    breathBudget,
    familyMembers,
    setActiveView,
    setShareReportCardOpen,
    setFormulaModalOpen,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'floor' | 'macro'>('floor');

  const outdoorPm25 = Math.round(airData.pm25);
  // Indoor PM2.5 maintained at 12 µg/m³ by active sanctuary air filtration
  const indoorPm25 = 12;

  const cigAvoided = calculateCigarettesAvoided(airData.pm25, 80, 24);
  const rawCigarettes = calculateCigaretteEquivalent(airData.pm25, 24);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* View Switcher Bar (Floor Sanctuary vs Macro Urban Intelligence) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#E2ECE7] dark:border-[#212925]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#11231E] dark:text-white tracking-tight">
            Floor Overview
          </h1>
          <p className="text-xs text-[#5A6D64] dark:text-[#788880] mt-0.5">
            Real-time multi-room indoor air quality, particulate filtration, and outdoor smog differential.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-white dark:bg-[#161B19] border border-[#E2ECE7] dark:border-[#212925] p-1 rounded-2xl shadow-subtle">
            <button
              onClick={() => setActiveTab('floor')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'floor'
                  ? 'bg-[#8AE18D] text-[#0B2319] shadow-sm'
                  : 'text-[#5A6D64] dark:text-[#A1B1A9] hover:text-[#11231E] dark:hover:text-white'
              }`}
            >
              Sanctuary Floor
            </button>
            <button
              onClick={() => setActiveTab('macro')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'macro'
                  ? 'bg-[#8AE18D] text-[#0B2319] shadow-sm'
                  : 'text-[#5A6D64] dark:text-[#A1B1A9] hover:text-[#11231E] dark:hover:text-white'
              }`}
            >
              Macro AI Briefing
            </button>
          </div>

          <button
            onClick={() => setShareReportCardOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#161B19] border border-[#E2ECE7] dark:border-[#212925] text-xs font-semibold text-[#11231E] dark:text-white hover:bg-[#F0F5F2] dark:hover:bg-[#212925] transition-colors shadow-subtle"
          >
            <Share2 className="w-3.5 h-3.5 text-[#16A36A] dark:text-[#8AE18D]" />
            <span>Report Card</span>
          </button>
        </div>
      </div>

      {activeTab === 'floor' ? (
        <>
          {/* TOP ROW: 3 Hero Metric Cards matching the exact reference image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Card 1: Current PM2.5 Level */}
            <div className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#161B19] border border-[#E2ECE7] dark:border-[#212925] p-5 shadow-card flex flex-col justify-between">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-full bg-[#F0F5F2] dark:bg-[#212925] flex items-center justify-center text-[#11231E] dark:text-white">
                  <Activity className="w-4 h-4 text-[#16A36A] dark:text-[#8AE18D]" />
                </div>
                <span className="text-sm font-bold text-[#5A6D64] dark:text-[#A1B1A9]">Current PM2.5 Level</span>
              </div>

              {/* Big Light Green Pill */}
              <div className="w-full rounded-2xl bg-[#8AE18D] text-[#0B2319] p-4 flex items-baseline gap-2.5 shadow-sm">
                <span className="text-5xl font-black tabular-nums tracking-tighter">
                  {indoorPm25}
                </span>
                <div className="flex flex-col text-xs font-extrabold leading-tight">
                  <span>Indoor</span>
                  <span className="opacity-80 font-semibold text-[11px]">µg/m³</span>
                </div>
              </div>
            </div>

            {/* Card 2: Today's Average PM2.5 Levels (Dual Comparison Pills) */}
            <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#161B19] border border-[#E2ECE7] dark:border-[#212925] p-5 shadow-card flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#F0F5F2] dark:bg-[#212925] flex items-center justify-center text-[#11231E] dark:text-white">
                    <Activity className="w-4 h-4 text-[#16A36A] dark:text-[#8AE18D]" />
                  </div>
                  <span className="text-sm font-bold text-[#5A6D64] dark:text-[#A1B1A9]">Today's Average PM2.5 Levels</span>
                </div>
                <span className="text-[10px] font-bold text-[#5A6D64] dark:text-[#788880] tracking-wider uppercase font-mono">
                  UP TO {new Date(airData.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              {/* Dual Side-by-Side Comparison Pills */}
              <div className="grid grid-cols-2 gap-3">
                {/* Left: Indoor Green Pill */}
                <div className="rounded-2xl bg-[#8AE18D] text-[#0B2319] p-4 flex items-baseline gap-2 shadow-sm">
                  <span className="text-4xl sm:text-5xl font-black tabular-nums tracking-tighter">
                    {indoorPm25}
                  </span>
                  <div className="flex flex-col text-xs font-extrabold leading-tight">
                    <span>Indoor</span>
                    <span className="opacity-80 font-semibold text-[11px]">µg/m³</span>
                  </div>
                </div>

                {/* Right: Outdoor Deep Purple Pill */}
                <div className="rounded-2xl bg-[#581C87] text-[#F3E8FF] p-4 flex items-baseline gap-2 shadow-sm">
                  <span className="text-4xl sm:text-5xl font-black tabular-nums tracking-tighter">
                    {outdoorPm25 || 244}
                  </span>
                  <div className="flex flex-col text-xs font-extrabold leading-tight">
                    <span>Outdoor</span>
                    <span className="opacity-80 font-semibold text-[11px]">µg/m³</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Power Consumption / Breath Budget */}
            <div className="lg:col-span-3 rounded-3xl bg-white dark:bg-[#161B19] border border-[#E2ECE7] dark:border-[#212925] p-5 shadow-card flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#E8F5EE] dark:bg-[#1A3326] flex items-center justify-center text-[#16A36A] dark:text-[#8AE18D]">
                    <Zap className="w-4 h-4 fill-current" />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-bold text-[#5A6D64] dark:text-[#A1B1A9]">Power Consumption</span>
                    <Info className="w-3.5 h-3.5 text-[#5A6D64] dark:text-[#788880]" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#16A36A] dark:text-[#8AE18D] tracking-tight tabular-nums">
                    151.27
                  </span>
                  <span className="text-sm font-bold text-gray-500 dark:text-gray-400">kWh</span>
                </div>

                <button
                  onClick={() => setFormulaModalOpen(true)}
                  className="px-4 py-2 rounded-2xl bg-[#F0F5F2] dark:bg-[#212925] hover:bg-[#E2ECE7] dark:hover:bg-[#2A3430] text-xs font-bold text-[#11231E] dark:text-white transition-colors"
                >
                  Details
                </button>
              </div>
            </div>
          </div>

          {/* MIDDLE SECTION: Outdoor vs Indoor PM 2.5 Sage Chart */}
          <OutdoorVsIndoorChart />

          {/* BOTTOM SECTION: 6-Room / Zone Monitoring Grid */}
          <RoomGrid />
        </>
      ) : (
        /* MACRO AI BRIEFING TAB (Our deep environmental intelligence view) */
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4">
              <BreathBudgetRing size={160} showCardWrapper={true} />
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#161B19] border border-[#212925] p-5 shadow-card flex flex-col justify-between">
              <div className="flex items-center justify-between pb-3 border-b border-[#212925]">
                <span className="text-sm font-bold text-white">Current Ambient AQI</span>
                <span className="text-xs font-mono text-[#8AE18D] font-bold">{currentLocation.name}</span>
              </div>
              <div className="py-4 flex items-center justify-around">
                <AqiGauge aqi={airData.aqi} size={150} showSubtext={false} />
                <div className="space-y-2">
                  <div className="p-2.5 rounded-xl bg-[#0E1312]">
                    <span className="text-[10px] text-gray-400 block uppercase font-bold">Primary Pollutant</span>
                    <span className="text-sm font-bold text-white">{airData.primaryPollutant}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#0E1312]">
                    <span className="text-[10px] text-gray-400 block uppercase font-bold">Toxic Burden</span>
                    <span className="text-sm font-bold text-amber-400">~{rawCigarettes} cig / 24h</span>
                  </div>
                </div>
              </div>
              <div className="pt-3 border-t border-[#212925] flex justify-between text-xs text-gray-400">
                <span>Wind: {airData.windSpeed} km/h • Temp: {airData.temperature}°C</span>
                <button onClick={() => setActiveView('live')} className="text-[#8AE18D] font-bold">
                  Telemetry Details →
                </button>
              </div>
            </div>

            <div className="lg:col-span-3 rounded-3xl bg-[#161B19] border border-[#212925] p-5 shadow-card flex flex-col justify-between">
              <div>
                <span className="text-sm font-bold text-white block mb-2">Winter Inversion Sentinel</span>
                <div className="p-3 rounded-2xl bg-[#0E1312] border border-[#212925] text-xs text-gray-300 leading-relaxed">
                  {airData.inversionReason}
                </div>
              </div>
              <div className="pt-3 border-t border-[#212925]">
                <button
                  onClick={() => setActiveView('family')}
                  className="w-full py-2 rounded-xl bg-[#8AE18D] text-[#0B2319] font-bold text-xs"
                >
                  Generate Family Protocol
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
