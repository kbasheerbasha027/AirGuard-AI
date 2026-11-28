import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceDot,
} from 'recharts';
import { ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const OutdoorVsIndoorChart: React.FC = () => {
  const { airData } = useApp();
  const [timeframe, setTimeframe] = useState<'Monthly' | 'Weekly' | 'Hourly'>('Monthly');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Generate 27 days of data matching the exact curve in the reference photo
  const monthlyData = [
    { day: '1', indoor: 10, outdoor: 85 },
    { day: '2', indoor: 18, outdoor: 95 },
    { day: '3', indoor: 28, outdoor: 140 },
    { day: '4', indoor: 42, outdoor: 135 },
    { day: '5', indoor: 42, outdoor: 145 },
    { day: '6', indoor: 24, outdoor: 110 },
    { day: '7', indoor: 24, outdoor: 115 },
    { day: '8', indoor: 40, outdoor: 160 },
    { day: '9', indoor: 75, outdoor: 175 },
    { day: '10', indoor: 155, outdoor: 220 },
    { day: '11', indoor: 175, outdoor: 215 },
    { day: '12', indoor: 165, outdoor: 244 },
    { day: '13', indoor: 95, outdoor: 195 },
    { day: '14', indoor: 60, outdoor: 175 },
    { day: '15', indoor: 30, outdoor: 145 },
    { day: '16', indoor: 45, outdoor: 160 },
    { day: '17', indoor: 55, outdoor: 180, pin: true },
    { day: '18', indoor: 32, outdoor: 150 },
    { day: '19', indoor: 12, outdoor: 160 },
    { day: '20', indoor: 10, outdoor: 170 },
    { day: '21', indoor: 35, outdoor: 190 },
    { day: '22', indoor: 48, outdoor: 225 },
    { day: '23', indoor: 48, outdoor: 240 },
    { day: '24', indoor: 34, outdoor: 210 },
    { day: '25', indoor: 68, outdoor: 185 },
    { day: '26', indoor: 72, outdoor: 230 },
    { day: '27', indoor: 72, outdoor: 215 },
  ];

  return (
    <div className="rounded-3xl overflow-hidden bg-white dark:bg-[#161B19] border border-[#E2ECE7] dark:border-[#212925] p-5 shadow-card space-y-4">
      {/* Header with Title, Legend, and Dropdown */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
        <h3 className="text-base sm:text-lg font-bold text-[#11231E] dark:text-white tracking-tight">
          Outdoor vs Indoor PM 2.5
        </h3>

        <div className="flex items-center gap-5">
          {/* Legend */}
          <div className="flex items-center gap-4 text-xs font-semibold">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#13211B] inline-block border border-gray-600" />
              <span className="text-[#5A6D64] dark:text-gray-300">Indoor PM 2.5</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E2EBE7] inline-block border border-gray-400" />
              <span className="text-[#5A6D64] dark:text-gray-300">Outdoor PM 2.5</span>
            </div>
          </div>

          {/* Timeframe Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F0F5F2] dark:bg-[#0E1312] border border-[#E2ECE7] dark:border-[#212925] text-xs font-semibold text-[#11231E] dark:text-white hover:bg-[#E2ECE7] dark:hover:bg-[#1C2320] transition-colors"
            >
              <span>{timeframe}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500 dark:text-gray-400" />
            </button>

            {dropdownOpen && (
              <div className="absolute top-9 right-0 z-30 w-28 py-1 rounded-xl bg-white dark:bg-[#161B19] border border-[#E2ECE7] dark:border-[#212925] shadow-xl text-xs font-medium">
                {(['Monthly', 'Weekly', 'Hourly'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setTimeframe(t);
                      setDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-1.5 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-[#F0F5F2] dark:hover:bg-[#212925]"
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sage / Soft Mint Chart Area */}
      <div className="relative w-full rounded-2xl overflow-hidden bg-[#8DA59A] p-4 pt-6 shadow-inner">
        {/* Floating Pin on Day 17 (exact touch from reference image) */}
        <div className="absolute top-[48%] left-[62%] -translate-x-1/2 -translate-y-full z-10 hidden sm:flex flex-col items-center pointer-events-none">
          <div className="bg-[#13211B] text-white font-bold text-[11px] px-2.5 py-0.5 rounded-full shadow-md font-mono">
            12 µg/m³
          </div>
          <div className="w-2 h-2 rounded-full bg-[#13211B] border-2 border-white mt-0.5" />
        </div>

        <div className="h-64 sm:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData} margin={{ top: 15, right: 15, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="#7A9388" strokeDasharray="0" vertical={false} opacity={0.4} />
              
              <XAxis
                dataKey="day"
                tick={{ fill: '#13211B', fontSize: 10, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              
              <YAxis
                ticks={[0, 12, 35, 55, 150, 250]}
                tick={{ fill: '#13211B', fontSize: 10, fontWeight: 700 }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="p-2.5 rounded-xl bg-[#0E1312] text-white border border-[#212925] text-xs shadow-xl space-y-1">
                        <span className="font-bold text-gray-400">Day {label}</span>
                        <div className="text-[#8AE18D] font-bold">
                          Indoor: {payload[0]?.value} µg/m³
                        </div>
                        <div className="text-[#C084FC] font-bold">
                          Outdoor: {payload[1]?.value} µg/m³
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />

              {/* Outdoor PM2.5 Curve (Lighter smooth curve) */}
              <Line
                type="natural"
                dataKey="outdoor"
                stroke="#E2EBE7"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#E2EBE7' }}
              />

              {/* Indoor PM2.5 Curve (Dark bold line) */}
              <Line
                type="natural"
                dataKey="indoor"
                stroke="#13211B"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 5, fill: '#13211B', stroke: '#8AE18D', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

