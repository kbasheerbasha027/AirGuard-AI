import React, { useState } from 'react';
import {
  Award,
  Flame,
  CheckCircle2,
  Trophy,
  ArrowRight,
  Sparkles,
  Zap,
  TrendingUp,
  Shield,
  Leaf,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const EcoChallengesView: React.FC = () => {
  const {
    ecoPoints,
    completedChallenges,
    completeChallenge,
    currentLocation,
    airData,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'challenges' | 'swaps' | 'leaderboard'>('challenges');

  const challengesList = [
    {
      id: 'challenge-metro-1',
      title: 'Metro Commute Pioneer',
      category: 'Transit',
      points: 50,
      desc: 'Take the metro or electric bus for daily transit instead of private car.',
      impact: 'Avoids ~2.4 kg CO2 & lowers road congestion',
    },
    {
      id: 'challenge-purifier-night',
      title: 'Nighttime Air Sanctuary',
      category: 'Indoor',
      points: 30,
      desc: 'Keep bedroom air purifier running on low/auto mode with doors closed.',
      impact: 'Guarantees sleep PM2.5 < 15 µg/m³',
    },
    {
      id: 'challenge-report-1',
      title: 'Smog Scout Incident Report',
      category: 'Community',
      points: 50,
      desc: 'Flag or upvote an open garbage or leaf burning incident in your ward.',
      impact: 'Alerts local municipality for fire suppression',
    },
    {
      id: 'challenge-wet-mop',
      title: 'Dust Suppressor (Wet-Mopping)',
      category: 'Indoor',
      points: 25,
      desc: 'Wet-mop floors twice today rather than sweeping with a traditional broom.',
      impact: 'Prevents resuspension of toxic heavy metal particles',
    },
    {
      id: 'challenge-wfh-severe',
      title: 'Severe Day Telecommute',
      category: 'Transit',
      points: 60,
      desc: 'Request work-from-home during AQI > 300 emergency conditions.',
      impact: 'Eliminates 100% of street commute inhalation dosage',
    },
  ];

  const sustainableSwaps = [
    {
      id: 'swap-metro',
      title: 'Delhi/Hyderabad Metro vs Solo Car',
      impact: 'Very High',
      effort: 'Low',
      co2Saved: '3.6 kg CO2/day',
      pmAvoided: '180 µg/m³ personal dose',
      desc: 'Air-conditioned underground rail filters out 70% of ground particulate haze while bypassing surface traffic jams.',
    },
    {
      id: 'swap-induction',
      title: 'Induction Cooktop vs Biomass/Wood Chulha',
      impact: 'Extreme',
      effort: 'Medium',
      co2Saved: '4.8 kg CO2/day',
      pmAvoided: '600 µg/m³ indoor PM2.5',
      desc: 'Eliminates indoor carbon monoxide and polycyclic aromatic hydrocarbons entirely from family living quarters.',
    },
    {
      id: 'swap-erickshaw',
      title: 'Shared E-Rickshaw vs Auto-Rickshaw',
      impact: 'Medium',
      effort: 'Low',
      co2Saved: '1.2 kg CO2/day',
      pmAvoided: '40 µg/m³ emissions',
      desc: 'Zero direct tailpipe emissions for short 2-3km last-mile connectivity from metro stations.',
    },
    {
      id: 'swap-compost',
      title: 'Community Composting vs Burning Leaves',
      impact: 'High',
      effort: 'Medium',
      co2Saved: '12 kg CO2/pile',
      pmAvoided: '3.2 kg raw PM2.5',
      desc: 'Turns organic yard waste into nutrient-rich soil humus rather than noxious neighborhood smoke.',
    },
  ];

  const leaderboardUsers = [
    { rank: 1, name: 'Ananya Sharma', ward: 'Sector 14', points: 1420, badge: 'Eco Champion' },
    { rank: 2, name: 'Vikramaditya Rao', ward: 'Banjara Hills', points: 1280, badge: 'Clean Transit Pro' },
    { rank: 3, name: 'Pooja Verma', ward: 'Hauz Khas', points: 1150, badge: 'Sanctuary Master' },
    { rank: 4, name: 'You (AirGuard Citizen)', ward: `${currentLocation.name}`, points: ecoPoints, badge: 'Smog Sentinel' },
    { rank: 5, name: 'Karthik Reddy', ward: 'Jubilee Hills', points: 890, badge: 'Green Advocate' },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900 dark:text-white tracking-tight">
              EcoGuard Rewards & Challenges
            </h1>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-forest-800 text-emerald-800 dark:text-mint-100 flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>{ecoPoints} Eco Points</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-forest-700/80 dark:text-gray-400 mt-1">
            Build sustainable daily habits that lower personal particulate exposure and clean up your community.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex items-center gap-1 bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-1 rounded-2xl shadow-subtle">
          {[
            { id: 'challenges', label: 'Daily Challenges' },
            { id: 'swaps', label: 'Sustainable Swaps' },
            { id: 'leaderboard', label: 'Community Leaderboard' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-colors ${
                activeTab === t.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-forest-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Badge Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950 via-forest-900 to-teal-950 text-white shadow-card border border-emerald-800/60 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-lg">
            <Trophy className="w-7 h-7 text-amber-300" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Current Rank Level: Tier 3
            </span>
            <h3 className="text-xl font-bold">Urban Clean Air Guardian</h3>
            <p className="text-xs text-gray-300 mt-0.5">
              You have completed {completedChallenges.length} challenges this month, avoiding an estimated ~14.8 kg CO2!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="p-3 rounded-2xl bg-black/40 border border-emerald-800/50 text-center">
            <span className="text-xl font-extrabold text-amber-400">{ecoPoints}</span>
            <span className="text-[10px] block text-gray-400">Total Points</span>
          </div>
          <div className="p-3 rounded-2xl bg-black/40 border border-emerald-800/50 text-center">
            <span className="text-xl font-extrabold text-emerald-400">8 Days</span>
            <span className="text-[10px] block text-gray-400">Active Streak</span>
          </div>
        </div>
      </div>

      {/* 1. DAILY CHALLENGES */}
      {activeTab === 'challenges' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {challengesList.map((ch) => {
            const isDone = completedChallenges.includes(ch.id);
            return (
              <div
                key={ch.id}
                className={`p-5 rounded-3xl border transition-all flex flex-col justify-between ${
                  isDone
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 shadow-sm'
                    : 'bg-white dark:bg-surface-dark-card border-surface-light-border dark:border-surface-dark-border shadow-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-forest-100 dark:bg-forest-800 text-forest-800 dark:text-mint-100 uppercase">
                      {ch.category}
                    </span>
                    <span className="text-xs font-extrabold text-amber-600 dark:text-amber-400">
                      +{ch.points} Pts
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-forest-900 dark:text-white mb-1.5">{ch.title}</h4>
                  <p className="text-xs text-forest-700/80 dark:text-gray-300 leading-relaxed mb-3">
                    {ch.desc}
                  </p>
                </div>

                <div>
                  <div className="p-2.5 rounded-xl bg-forest-50 dark:bg-forest-950/40 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 mb-3">
                    Impact: {ch.impact}
                  </div>

                  <button
                    onClick={() => completeChallenge(ch.id, ch.points)}
                    disabled={isDone}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                      isDone
                        ? 'bg-emerald-600 text-white cursor-default'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                    }`}
                  >
                    {isDone ? '✓ Completed' : 'Mark Completed'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 2. SUSTAINABLE SWAPS */}
      {activeTab === 'swaps' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sustainableSwaps.map((s) => (
            <div
              key={s.id}
              className="p-6 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-forest-800 dark:text-mint-100">
                    Impact: {s.impact} • Effort: {s.effort}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-forest-900 dark:text-white mb-2">{s.title}</h4>
                <p className="text-xs text-forest-700/90 dark:text-gray-300 leading-relaxed mb-4">
                  {s.desc}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-forest-50 dark:bg-forest-950/40 border border-forest-100 dark:border-forest-800/40 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase">CO2 Prevented</span>
                  <span className="font-extrabold text-emerald-700 dark:text-emerald-300">{s.co2Saved}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-400 block uppercase">Exposure Avoided</span>
                  <span className="font-extrabold text-forest-900 dark:text-white">{s.pmAvoided}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. COMMUNITY LEADERBOARD */}
      {activeTab === 'leaderboard' && (
        <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-surface-light-border dark:border-surface-dark-border">
            <h3 className="font-bold text-base text-forest-900 dark:text-white">
              {currentLocation.name} Community Clean Air Leaderboard
            </h3>
            <span className="text-xs text-gray-400">Updated hourly based on verified actions</span>
          </div>

          <div className="space-y-2">
            {leaderboardUsers.map((u) => (
              <div
                key={u.rank}
                className={`p-3.5 rounded-2xl flex items-center justify-between text-xs border ${
                  u.name.includes('You')
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 font-bold'
                    : 'bg-gray-50 dark:bg-surface-dark border-surface-light-border dark:border-surface-dark-border'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                      u.rank === 1
                        ? 'bg-amber-400 text-amber-950'
                        : u.rank === 2
                        ? 'bg-gray-300 text-gray-800'
                        : u.rank === 3
                        ? 'bg-amber-700 text-amber-100'
                        : 'bg-forest-100 dark:bg-forest-800 text-gray-600 dark:text-gray-300'
                    }`}
                  >
                    {u.rank}
                  </span>
                  <div>
                    <span className="font-bold text-forest-900 dark:text-white">{u.name}</span>
                    <span className="text-[10px] text-gray-400 block">{u.ward}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-forest-100 dark:bg-forest-800 text-forest-800 dark:text-mint-100 font-semibold">
                    {u.badge}
                  </span>
                  <span className="font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
                    {u.points} pts
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

