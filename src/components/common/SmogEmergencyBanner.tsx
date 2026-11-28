import React, { useState } from 'react';
import { AlertTriangle, ChevronRight, Wind, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SmogEmergencyBanner: React.FC = () => {
  const { airData, setActiveView } = useApp();
  const [dismissed, setDismissed] = useState(false);

  // Trigger banner if AQI > 250 or if severe atmospheric inversion is detected
  const isSevere = airData.aqi >= 250;
  const isInversion = airData.isInversion;

  if (dismissed || (!isSevere && !isInversion)) return null;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-red-950 via-rose-900 to-amber-950 text-white border-b border-red-700/50 px-4 py-2.5 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-red-800/80 rounded-lg text-amber-300 animate-pulse">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <div className="font-semibold flex items-center gap-2">
              <span>Severe Winter Smog & Thermal Inversion Warning</span>
              <span className="bg-red-500/30 text-amber-200 border border-amber-400/30 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                AQI {airData.aqi}
              </span>
            </div>
            <p className="text-xs text-red-200/90 hidden sm:block">
              {isInversion
                ? `Thermal ceiling is trapping particulate matter below 300m with sub-${airData.windSpeed} km/h calm winds.`
                : 'Ambient particulate levels exceed safe WHO thresholds by over 15x.'} Keep windows shut; N95 mandatory outdoors.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveView('family')}
            className="flex items-center gap-1 text-xs font-bold bg-white text-rose-950 hover:bg-amber-100 px-3 py-1.5 rounded-lg transition-colors shadow-sm"
          >
            <span>Family Protection Plan</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setDismissed(true)}
            className="p-1 text-red-300 hover:text-white rounded-md transition-colors"
            title="Dismiss banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

