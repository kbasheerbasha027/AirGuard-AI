import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Info, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface BreathBudgetRingProps {
  size?: number;
  showCardWrapper?: boolean;
}

export const BreathBudgetRing: React.FC<BreathBudgetRingProps> = ({
  size = 140,
  showCardWrapper = true,
}) => {
  const { breathBudget, setFormulaModalOpen } = useApp();
  const { score, status, streak } = breathBudget;

  const strokeWidth = 10;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let color = '#16A36A'; // Emerald
  if (score < 40) color = '#881337'; // Severe
  else if (score < 65) color = '#F97316'; // Poor
  else if (score < 80) color = '#EAB308'; // Moderate

  const content = (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-gray-200 dark:text-forest-800"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-extrabold tabular-nums tracking-tight text-forest-900 dark:text-white">
            {score}
          </span>
          <span className="text-[10px] uppercase font-bold tracking-wider text-forest-700/80 dark:text-mint-100/70">
            / 100 Score
          </span>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span
          className="px-2 py-0.5 rounded-full text-xs font-semibold"
          style={{
            backgroundColor: `${color}20`,
            color: color === '#EAB308' ? '#A16207' : color,
          }}
        >
          {status} Resilience
        </span>
        <div className="flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-full border border-amber-200/40">
          <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
          <span>{streak}d Streak</span>
        </div>
      </div>
    </div>
  );

  if (!showCardWrapper) return content;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-5 shadow-card">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-forest-100 dark:bg-forest-800 text-forest-700 dark:text-mint-100">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-forest-900 dark:text-white">Daily Breath Budget</h3>
            <p className="text-xs text-forest-800/70 dark:text-gray-400">Personal clean air capacity</p>
          </div>
        </div>
        <button
          onClick={() => setFormulaModalOpen(true)}
          className="p-1 rounded-full text-gray-400 hover:text-forest-700 dark:hover:text-mint-100 hover:bg-forest-50 dark:hover:bg-forest-800/50 transition-colors"
          title="Inspect scientific formula"
        >
          <Info className="w-4 h-4" />
        </button>
      </div>

      {content}

      <div className="mt-4 pt-3 border-t border-surface-light-border dark:border-surface-dark-border text-center">
        <p className="text-xs text-forest-800/80 dark:text-gray-400">
          Earn points by taking the metro, turning on HEPA filters & avoiding rush-hour workouts.
        </p>
      </div>
    </div>
  );
};

