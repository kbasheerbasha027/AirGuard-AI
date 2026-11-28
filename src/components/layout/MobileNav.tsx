import React from 'react';
import {
  LayoutDashboard,
  Activity,
  Bot,
  Route,
  Shield,
  Menu,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ActiveView } from '../../types';

interface MobileNavProps {
  onOpenMenu: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ onOpenMenu }) => {
  const { activeView, setActiveView } = useApp();

  const primaryItems: Array<{ id: ActiveView; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'live', label: 'Live AQI', icon: <Activity className="w-5 h-5" /> },
    { id: 'routes', label: 'Routes', icon: <Route className="w-5 h-5" /> },
    { id: 'family', label: 'Family', icon: <Shield className="w-5 h-5" /> },
    { id: 'assistant', label: 'AI Guard', icon: <Bot className="w-5 h-5" /> },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-md border-t border-surface-light-border dark:border-surface-dark-border px-2 py-1.5 shadow-lg">
      <div className="flex items-center justify-around">
        {primaryItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex flex-col items-center py-1 px-2 rounded-xl transition-all ${
                isActive
                  ? 'text-emerald-700 dark:text-emerald-400 font-bold scale-105'
                  : 'text-gray-500 dark:text-gray-400 hover:text-forest-900 dark:hover:text-white'
              }`}
            >
              {item.icon}
              <span className="text-[10px] mt-0.5">{item.label}</span>
            </button>
          );
        })}

        <button
          onClick={onOpenMenu}
          className="flex flex-col items-center py-1 px-2 rounded-xl text-gray-500 dark:text-gray-400 hover:text-forest-900 dark:hover:text-white"
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">More</span>
        </button>
      </div>
    </nav>
  );
};

