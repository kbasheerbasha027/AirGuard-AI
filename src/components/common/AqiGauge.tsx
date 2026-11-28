import React from 'react';
import { motion } from 'framer-motion';
import { getAqiCategory } from '../../utils/formulas';

interface AqiGaugeProps {
  aqi: number;
  size?: number;
  showSubtext?: boolean;
}

export const AqiGauge: React.FC<AqiGaugeProps> = ({ aqi, size = 200, showSubtext = true }) => {
  const cat = getAqiCategory(aqi);

  // SVG Gauge parameters (240 degree arc)
  const strokeWidth = 14;
  const radius = (size - strokeWidth * 2) / 2;
  const center = size / 2;
  
  // Circumference of full circle
  const circumference = 2 * Math.PI * radius;
  // Arc length (240 degrees = ~66.6% of circumference)
  const arcFraction = 0.72;
  const arcLength = circumference * arcFraction;
  
  // Value fraction: AQI clamped between 0 and 500
  const clampedAqi = Math.max(0, Math.min(500, aqi));
  const fillProgress = (clampedAqi / 500) * arcLength;

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Ambient reactive backdrop glow */}
      <div
        className="absolute -inset-2 rounded-full opacity-40 blur-xl pointer-events-none transition-all duration-700"
        style={{ backgroundColor: cat.color }}
      />

      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform rotate-[140deg]">
          {/* Background Track */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeLinecap="round"
            className="text-gray-200 dark:text-forest-800"
          />

          {/* Animated Value Arc */}
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={cat.color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeDashoffset={arcLength - fillProgress}
            strokeLinecap="round"
            initial={{ strokeDashoffset: arcLength }}
            animate={{ strokeDashoffset: arcLength - fillProgress }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>

        {/* Center Readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pt-2">
          <span className="text-xs font-semibold tracking-wider uppercase text-forest-700 dark:text-mint-100 opacity-80">
            Air Quality Index
          </span>
          <motion.div
            key={aqi}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-5xl font-extrabold tracking-tight tabular-nums text-forest-900 dark:text-white"
          >
            {aqi}
          </motion.div>
          <span
            className="mt-1 text-xs font-bold px-2.5 py-0.5 rounded-full"
            style={{
              backgroundColor: cat.bgColor,
              color: cat.level === 'moderate' ? '#854D0E' : cat.color,
            }}
          >
            {cat.label}
          </span>
        </div>
      </div>

      {showSubtext && (
        <div className="mt-2 text-center text-xs text-forest-800/80 dark:text-gray-400 max-w-[220px]">
          {aqi <= 50 && 'Air quality is satisfactory and poses little or no risk.'}
          {aqi > 50 && aqi <= 100 && 'Acceptable; sensitive individuals may experience minor irritation.'}
          {aqi > 100 && aqi <= 200 && 'Breathing discomfort likely for children, asthma patients, and elders.'}
          {aqi > 200 && aqi <= 300 && 'Health alert: increased aggravation of heart and lung conditions.'}
          {aqi > 300 && 'Emergency conditions: severe health impacts for entire population.'}
        </div>
      )}
    </div>
  );
};

