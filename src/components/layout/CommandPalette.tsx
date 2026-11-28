import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  LayoutDashboard,
  Activity,
  Map,
  Bot,
  Route,
  Shield,
  TrendingUp,
  Sliders,
  Home,
  MessageSquare,
  Award,
  Settings,
  Sun,
  Moon,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ActiveView } from '../../types';
import { DEMO_PRESETS } from '../../utils/presets';

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    setActiveView,
    toggleTheme,
    isDarkMode,
    applyPreset,
    showToast,
  } = useApp();

  const [query, setQuery] = useState('');

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('');
    }
  }, [commandPaletteOpen]);

  if (!commandPaletteOpen) return null;

  const views: Array<{ id: ActiveView; label: string; icon: React.ReactNode; group: string }> = [
    { id: 'overview', label: 'Overview & Daily Briefing', icon: <LayoutDashboard className="w-4 h-4" />, group: 'Navigation' },
    { id: 'live', label: 'Live Air Quality & Smog Detector', icon: <Activity className="w-4 h-4" />, group: 'Navigation' },
    { id: 'map', label: 'Pollution Heatmap & Hotspots', icon: <Map className="w-4 h-4" />, group: 'Navigation' },
    { id: 'assistant', label: 'AI AirGuard Assistant', icon: <Bot className="w-4 h-4" />, group: 'AI Tools' },
    { id: 'routes', label: 'Clean Air Route Planner', icon: <Route className="w-4 h-4" />, group: 'Navigation' },
    { id: 'family', label: 'Family Air Guardian (AI Plan)', icon: <Shield className="w-4 h-4" />, group: 'Family & Health' },
    { id: 'forecast', label: 'Pollution Forecast & Best Window', icon: <TrendingUp className="w-4 h-4" />, group: 'AI Tools' },
    { id: 'simulator', label: 'What-If Impact Simulator', icon: <Sliders className="w-4 h-4" />, group: 'Analysis' },
    { id: 'indoor', label: 'Indoor Air Lab & Home Scan', icon: <Home className="w-4 h-4" />, group: 'Family & Health' },
    { id: 'reports', label: 'Community Pollution Reports', icon: <MessageSquare className="w-4 h-4" />, group: 'Community' },
    { id: 'eco', label: 'Eco Challenges & Leaderboard', icon: <Award className="w-4 h-4" />, group: 'Community' },
    { id: 'settings', label: 'Settings & API Keys', icon: <Settings className="w-4 h-4" />, group: 'Preferences' },
  ];

  const filteredViews = views.filter((v) =>
    v.label.toLowerCase().includes(query.toLowerCase())
  );

  const filteredPresets = DEMO_PRESETS.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelectView = (view: ActiveView) => {
    setActiveView(view);
    setCommandPaletteOpen(false);
  };

  const handleSelectPreset = (id: string) => {
    applyPreset(id);
    setCommandPaletteOpen(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          className="relative w-full max-w-xl rounded-2xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-2xl overflow-hidden text-forest-900 dark:text-white"
        >
          {/* Search Input */}
          <div className="flex items-center px-4 py-3.5 border-b border-surface-light-border dark:border-surface-dark-border">
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search views, cities, scenarios, or type a command..."
              className="w-full bg-transparent text-sm focus:outline-none placeholder-gray-400"
            />
            <button
              onClick={() => setCommandPaletteOpen(false)}
              className="p-1 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-1">
            {/* Quick Actions */}
            <div className="px-2 py-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              Quick Actions
            </div>
            <button
              onClick={() => {
                toggleTheme();
                setCommandPaletteOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs hover:bg-forest-50 dark:hover:bg-forest-800/40 text-left transition-colors"
            >
              <div className="flex items-center gap-2.5">
                {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-forest-700" />}
                <span>Toggle {isDarkMode ? 'Light' : 'Dark'} Mode</span>
              </div>
              <span className="text-[10px] text-gray-400 font-mono">Theme</span>
            </button>

            {/* Presets */}
            {filteredPresets.length > 0 && (
              <>
                <div className="px-2 py-1 mt-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Preset Scenarios
                </div>
                {filteredPresets.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleSelectPreset(p.id)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs hover:bg-forest-50 dark:hover:bg-forest-800/40 text-left transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="w-4 h-4 text-emerald-500" />
                      <div>
                        <span className="font-semibold">{p.name}</span>
                        <p className="text-[10px] text-gray-400">{p.tagline}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-forest-100 dark:bg-forest-800 text-forest-800 dark:text-mint-100">
                      AQI {p.data.aqi}
                    </span>
                  </button>
                ))}
              </>
            )}

            {/* Views */}
            <div className="px-2 py-1 mt-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              Navigation
            </div>
            {filteredViews.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSelectView(item.id)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs hover:bg-forest-50 dark:hover:bg-forest-800/40 text-left transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <div className="text-forest-600 dark:text-mint-100">{item.icon}</div>
                  <span className="font-medium">{item.label}</span>
                </div>
                <span className="text-[10px] text-gray-400">{item.group}</span>
              </button>
            ))}
          </div>

          <div className="p-2.5 bg-gray-50 dark:bg-forest-950/40 border-t border-surface-light-border dark:border-surface-dark-border flex items-center justify-between text-[11px] text-gray-400 px-4">
            <span>Use ↑↓ arrows or mouse to navigate</span>
            <span>ESC to close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

