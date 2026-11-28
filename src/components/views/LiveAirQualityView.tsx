import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Wind,
  Thermometer,
  Droplets,
  Gauge,
  AlertTriangle,
  Info,
  Calendar,
  Clock,
  ShieldAlert,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { AqiGauge } from '../common/AqiGauge';
import { getAqiCategory } from '../../utils/formulas';

export const LiveAirQualityView: React.FC = () => {
  const { airData, currentLocation, setFormulaModalOpen, refreshAirData, isLoadingAirData } = useApp();
  const [activeTab, setActiveTab] = useState<'hourly' | 'daily'>('hourly');

  const cat = getAqiCategory(airData.aqi);

  // Pollutant breakdown cards
  const pollutants = [
    {
      name: 'PM2.5',
      fullName: 'Fine Inhalable Particles (<2.5 µm)',
      value: airData.pm25,
      unit: 'µg/m³',
      safeLimit: '15 µg/m³ (WHO)',
      ratio: (airData.pm25 / 15).toFixed(1),
      desc: 'Penetrates deep into alveolar air sacs and systemic blood circulation.',
      isHigh: airData.pm25 > 35,
    },
    {
      name: 'PM10',
      fullName: 'Coarse Dust & Particulates (<10 µm)',
      value: airData.pm10,
      unit: 'µg/m³',
      safeLimit: '45 µg/m³ (WHO)',
      ratio: (airData.pm10 / 45).toFixed(1),
      desc: 'Originates from road dust abrasion, construction crushing, and soil erosion.',
      isHigh: airData.pm10 > 50,
    },
    {
      name: 'NO2',
      fullName: 'Nitrogen Dioxide',
      value: airData.no2,
      unit: 'µg/m³',
      safeLimit: '25 µg/m³ (WHO)',
      ratio: (airData.no2 / 25).toFixed(1),
      desc: 'Emitted by diesel engines and gas combustion, inflames bronchial pathways.',
      isHigh: airData.no2 > 40,
    },
    {
      name: 'CO',
      fullName: 'Carbon Monoxide',
      value: airData.co,
      unit: 'µg/m³',
      safeLimit: '4,000 µg/m³',
      ratio: (airData.co / 4000).toFixed(1),
      desc: 'Incomplete combustion of vehicular fuels and biomass fires.',
      isHigh: airData.co > 2000,
    },
    {
      name: 'O3',
      fullName: 'Ground-Level Ozone',
      value: airData.o3,
      unit: 'µg/m³',
      safeLimit: '100 µg/m³',
      ratio: (airData.o3 / 100).toFixed(1),
      desc: 'Formed photochemically by sun reacting with NOx and VOC tailpipe gases.',
      isHigh: airData.o3 > 100,
    },
    {
      name: 'SO2',
      fullName: 'Sulphur Dioxide',
      value: airData.so2,
      unit: 'µg/m³',
      safeLimit: '40 µg/m³',
      ratio: (airData.so2 / 40).toFixed(1),
      desc: 'Released by coal power plants and industrial heavy fuel oil burners.',
      isHigh: airData.so2 > 40,
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Bar with Status and City Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900 dark:text-white tracking-tight">
              Live Atmospheric Telemetry
            </h1>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                airData.isDemo
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300/40'
                  : 'bg-emerald-100 text-emerald-800 dark:bg-forest-800 dark:text-mint-100'
              }`}
            >
              {airData.isDemo ? 'SIMULATION / DEMO MODE' : 'LIVE SENSOR GRID'}
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-gray-100 dark:bg-[#161B19] border border-gray-200 dark:border-[#212925] text-gray-600 dark:text-gray-300">
              Provider: Open-Meteo API
            </span>
          </div>
          <p className="text-xs sm:text-sm text-forest-700/80 dark:text-gray-400 mt-1 flex items-center gap-2 flex-wrap">
            <span>Real-time multisensor feed for {currentLocation.name}, {currentLocation.country}</span>
            <span className="text-gray-400 dark:text-gray-500">•</span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
              Last Updated: {new Date(airData.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => refreshAirData()}
            disabled={isLoadingAirData}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-white dark:bg-surface-dark-card text-xs font-semibold hover:bg-gray-50 dark:hover:bg-forest-800/40 text-forest-900 dark:text-white transition-colors"
            title="Refresh Live Data"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-emerald-600 ${isLoadingAirData ? 'animate-spin' : ''}`} />
            <span>{isLoadingAirData ? 'Syncing...' : 'Sync Live'}</span>
          </button>

          <button
            onClick={() => setFormulaModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-white dark:bg-surface-dark-card text-xs font-semibold hover:bg-gray-50 dark:hover:bg-forest-800/40 text-forest-900 dark:text-white"
          >
            <Info className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Formula Reference</span>
          </button>
        </div>
      </div>

      {/* Main Gauge + Weather Parameters Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Animated Gauge Card */}
        <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card flex flex-col items-center justify-center text-center">
          <AqiGauge aqi={airData.aqi} size={210} showSubtext={true} />

          <div className="mt-6 w-full pt-4 border-t border-surface-light-border dark:border-surface-dark-border grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 rounded-xl bg-forest-50 dark:bg-forest-950/40 border border-forest-100 dark:border-forest-800/40">
              <span className="text-[10px] text-gray-400 uppercase font-semibold block">European AQI</span>
              <span className="text-sm font-bold text-forest-900 dark:text-white">
                {airData.aqi > 250 ? 'Extremely Poor' : airData.aqi > 100 ? 'Moderate' : 'Good'}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-forest-50 dark:bg-forest-950/40 border border-forest-100 dark:border-forest-800/40">
              <span className="text-[10px] text-gray-400 uppercase font-semibold block">Primary Driver</span>
              <span className="text-sm font-bold text-forest-900 dark:text-white">{airData.primaryPollutant}</span>
            </div>
          </div>
        </div>

        {/* Weather & Meteorological Drivers */}
        <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-surface-light-border dark:border-surface-dark-border mb-4">
              <div className="flex items-center gap-2">
                <Gauge className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-bold text-sm text-forest-900 dark:text-white">
                  Boundary Layer Meteorology
                </h3>
              </div>
              <span className="text-xs text-gray-400">Controls particulate dispersal</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border">
                <Thermometer className="w-4 h-4 text-amber-500 mb-1" />
                <span className="text-[10px] font-semibold text-gray-400 uppercase block">Temperature</span>
                <span className="text-lg font-extrabold text-forest-900 dark:text-white tabular-nums">
                  {airData.temperature}°C
                </span>
                <span className="text-[10px] text-gray-500 block">Surface layer</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border">
                <Droplets className="w-4 h-4 text-blue-500 mb-1" />
                <span className="text-[10px] font-semibold text-gray-400 uppercase block">Humidity</span>
                <span className="text-lg font-extrabold text-forest-900 dark:text-white tabular-nums">
                  {airData.humidity}%
                </span>
                <span className="text-[10px] text-gray-500 block">Traps aerosols</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border">
                <Wind className="w-4 h-4 text-teal-500 mb-1" />
                <span className="text-[10px] font-semibold text-gray-400 uppercase block">Wind Velocity</span>
                <span className="text-lg font-extrabold text-forest-900 dark:text-white tabular-nums">
                  {airData.windSpeed} km/h
                </span>
                <span className="text-[10px] text-gray-500 block">
                  {airData.windSpeed < 6 ? 'Calm (Stagnant)' : 'Active Mixing'}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border">
                <Gauge className="w-4 h-4 text-purple-500 mb-1" />
                <span className="text-[10px] font-semibold text-gray-400 uppercase block">Barometric P</span>
                <span className="text-lg font-extrabold text-forest-900 dark:text-white tabular-nums">
                  {airData.pressure} hPa
                </span>
                <span className="text-[10px] text-gray-500 block">Atmospheric cap</span>
              </div>
            </div>

            {/* Inversion Deep Dive Box */}
            <div
              className={`mt-4 p-4 rounded-2xl border ${
                airData.isInversion
                  ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-300/40 text-rose-950 dark:text-rose-200'
                  : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300/40 text-emerald-950 dark:text-emerald-200'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-xs mb-1">
                <AlertTriangle className="w-4 h-4" />
                <span>
                  {airData.isInversion
                    ? 'Thermal Inversion & Boundary Stagnation Confirmed'
                    : 'Normal Atmospheric Convection Active'}
                </span>
              </div>
              <p className="text-xs leading-relaxed">{airData.inversionReason}</p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-surface-light-border dark:border-surface-dark-border flex items-center justify-between text-xs text-gray-400">
            <span>Coordinates: {currentLocation.lat.toFixed(4)}, {currentLocation.lon.toFixed(4)}</span>
            <span>Sensor Source: Open-Meteo European Model</span>
          </div>
        </div>
      </div>

      {/* 24-Hour & Multi-Day Forecast Charts */}
      <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-surface-light-border dark:border-surface-dark-border gap-3">
          <div>
            <h3 className="font-bold text-base text-forest-900 dark:text-white">
              Pollution Trajectory & Diurnal Cycles
            </h3>
            <p className="text-xs text-forest-700/80 dark:text-gray-400">
              Hour-by-hour forecast modeling ground-level dispersion
            </p>
          </div>

          <div className="flex items-center gap-1 bg-gray-100 dark:bg-forest-900/60 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('hourly')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'hourly'
                  ? 'bg-white dark:bg-surface-dark-card text-emerald-700 dark:text-emerald-300 shadow-sm'
                  : 'text-gray-500 hover:text-gray-800 dark:hover:text-white'
              }`}
            >
              Next 24 Hours
            </button>
            <button
              onClick={() => setActiveTab('daily')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                activeTab === 'daily'
                  ? 'bg-white dark:bg-surface-dark-card text-emerald-700 dark:text-emerald-300 shadow-sm'
                  : 'text-gray-500 hover:text-gray-800 dark:hover:text-white'
              }`}
            >
              5-Day Outlook
            </button>
          </div>
        </div>

        {/* Recharts Area Chart */}
        <div className="mt-6 h-64 w-full">
          {activeTab === 'hourly' ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={airData.hourlyForecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="aqiGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={cat.color} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={cat.color} stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="hourLabel" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const d = payload[0].payload;
                      return (
                        <div className="p-2.5 rounded-xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-xl text-xs space-y-1">
                          <p className="font-bold">{d.hourLabel}</p>
                          <p className="text-emerald-600 dark:text-emerald-400 font-semibold">
                            AQI: {d.aqi}
                          </p>
                          <p className="text-gray-400">PM2.5: {d.pm25} µg/m³</p>
                          <p className="text-gray-400">Wind: {d.windSpeed} km/h • Temp: {d.temp}°C</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="aqi"
                  stroke={cat.color}
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#aqiGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-4">
              {airData.dailyForecast.map((day, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-2xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border flex flex-col justify-between"
                >
                  <div>
                    <span className="font-bold text-xs text-forest-900 dark:text-white">{day.dayLabel}</span>
                    <span className="text-[10px] text-gray-400 block">{day.condition}</span>
                  </div>
                  <div className="my-3">
                    <span className="text-2xl font-extrabold text-forest-900 dark:text-white tabular-nums">
                      {day.avgAqi}
                    </span>
                    <span className="text-[10px] text-gray-400 block">Avg AQI</span>
                  </div>
                  <div className="text-[10px] text-gray-400 pt-2 border-t border-surface-light-border dark:border-surface-dark-border flex justify-between">
                    <span>Min: {day.minAqi}</span>
                    <span>Max: {day.maxAqi}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Pollutant Breakdown Cards */}
      <div>
        <h3 className="font-bold text-base text-forest-900 dark:text-white mb-3">
          Individual Pollutant Concentration Breakdown
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pollutants.map((p) => (
            <div
              key={p.name}
              className="p-4 rounded-2xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm text-forest-900 dark:text-white">{p.name}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      p.isHigh
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-forest-800 dark:text-mint-100'
                    }`}
                  >
                    {p.ratio}x WHO Limit
                  </span>
                </div>
                <span className="text-[10px] text-gray-400 block mb-2">{p.fullName}</span>
                <p className="text-xs text-forest-700/80 dark:text-gray-400 leading-relaxed mb-3">
                  {p.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-surface-light-border dark:border-surface-dark-border flex items-center justify-between">
                <div>
                  <span className="text-lg font-extrabold text-forest-900 dark:text-white tabular-nums">
                    {p.value}
                  </span>
                  <span className="text-xs text-gray-400 ml-1">{p.unit}</span>
                </div>
                <span className="text-[10px] text-gray-400">Limit: {p.safeLimit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

