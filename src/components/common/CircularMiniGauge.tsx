import React from 'react';

interface CircularMiniGaugeProps {
  value: number | string;
  label: string;
  status: string;
  ringColor?: string;
  size?: number;
}

export const CircularMiniGauge: React.FC<CircularMiniGaugeProps> = ({
  value,
  label,
  status,
  ringColor = '#8AE18D',
  size = 52,
}) => {
  const strokeWidth = 3.5;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  // Progress fraction (approx 75% sweep for aesthetic look)
  const progress = 0.72;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="flex items-center gap-3">
      {/* SVG Ring with center number */}
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-gray-200 dark:text-[#212925]"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={ringColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-extrabold text-[#11231E] dark:text-white font-mono tracking-tight">
            {value}
          </span>
        </div>
      </div>

      {/* Label and Status */}
      <div className="flex flex-col">
        <span className="text-[11px] text-[#5A6D64] dark:text-[#A1B1A9] font-medium leading-tight">
          {label}
        </span>
        <span className="text-xs font-bold text-[#11231E] dark:text-white capitalize leading-tight mt-0.5">
          {status}
        </span>
      </div>
    </div>
  );
};

