import React from 'react';
import {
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
  ChevronLeft,
  ChevronRight,
  User,
  Building,
  Store,
  Cpu,
  Smartphone,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ActiveView } from '../../types';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (val: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) => {
  const { activeView, setActiveView } = useApp();

  const handleSelect = (id: ActiveView) => {
    setActiveView(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-sm"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 lg:top-0 z-40 h-screen flex flex-col justify-between bg-white dark:bg-[#0E1312] border-r border-[#E2ECE7] dark:border-[#212925] transition-all duration-300 ease-in-out ${
          collapsed ? 'w-20' : 'w-64'
        } ${mobileOpen ? 'left-0' : '-left-64 lg:left-0'}`}
      >
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          {/* Logo at top */}
          <div className="flex items-center gap-2.5 px-2 select-none">
            <div className="w-8 h-8 rounded-full border-2 border-[#16A36A] dark:border-[#8AE18D] flex items-center justify-center text-[#16A36A] dark:text-[#8AE18D]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#16A36A] dark:bg-[#8AE18D] inline-block" />
            </div>
            {!collapsed && (
              <span className="text-xl font-bold tracking-tight text-[#11231E] dark:text-white font-sans lowercase">
                airguard<span className="text-[#16A36A] dark:text-[#8AE18D]">.ai</span>
              </span>
            )}
          </div>

          {/* Active Dashboard Primary Green Pill (exact match to screenshot) */}
          <button
            onClick={() => handleSelect('overview')}
            className={`w-full flex items-center gap-3 py-3 px-4 rounded-2xl font-bold text-sm transition-all shadow-sm ${
              activeView === 'overview'
                ? 'bg-[#8AE18D] text-[#0B2319]'
                : 'bg-[#F0F5F2] dark:bg-[#161B19] text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white'
            }`}
          >
            <div className="shrink-0 flex items-center justify-center">
              <span className="grid grid-cols-2 gap-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                <span className="w-1.5 h-1.5 rounded-full bg-current col-span-2 mx-auto" />
              </span>
            </div>
            {!collapsed && <span>Dashboard</span>}
          </button>

          {/* SECTION 1: ACCOUNT MANAGEMENT */}
          <div className="space-y-1">
            {!collapsed && (
              <span className="text-[10px] font-bold tracking-wider text-[#798C83] dark:text-[#576860] uppercase px-2 block mb-2 font-mono">
                Account Management
              </span>
            )}

            <button
              onClick={() => handleSelect('settings')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeView === 'settings'
                  ? 'text-[#11231E] dark:text-white bg-[#E8F3ED] dark:bg-[#161B19]'
                  : 'text-[#5A6D64] dark:text-[#879991] hover:text-[#11231E] dark:hover:text-white hover:bg-[#F0F5F2] dark:hover:bg-[#161B19]/50'
              }`}
            >
              <User className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Account</span>}
            </button>

            <button
              onClick={() => handleSelect('family')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeView === 'family'
                  ? 'text-[#11231E] dark:text-white bg-[#E8F3ED] dark:bg-[#161B19]'
                  : 'text-[#5A6D64] dark:text-[#879991] hover:text-[#11231E] dark:hover:text-white hover:bg-[#F0F5F2] dark:hover:bg-[#161B19]/50'
              }`}
            >
              <Building className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Organization / Family</span>}
            </button>

            <button
              onClick={() => handleSelect('assistant')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeView === 'assistant'
                  ? 'text-[#11231E] dark:text-white bg-[#E8F3ED] dark:bg-[#161B19]'
                  : 'text-[#5A6D64] dark:text-[#879991] hover:text-[#11231E] dark:hover:text-white hover:bg-[#F0F5F2] dark:hover:bg-[#161B19]/50'
              }`}
            >
              <Bot className="w-4 h-4 shrink-0" />
              {!collapsed && <span>AI Guardian Assistant</span>}
            </button>
          </div>

          {/* SECTION 2: ORGANIZATION UTILITIES */}
          <div className="space-y-1">
            {!collapsed && (
              <span className="text-[10px] font-bold tracking-wider text-[#798C83] dark:text-[#576860] uppercase px-2 block mb-2 font-mono">
                Organization Utilities
              </span>
            )}

            <button
              onClick={() => handleSelect('routes')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeView === 'routes'
                  ? 'text-[#11231E] dark:text-white bg-[#E8F3ED] dark:bg-[#161B19]'
                  : 'text-[#5A6D64] dark:text-[#879991] hover:text-[#11231E] dark:hover:text-white hover:bg-[#F0F5F2] dark:hover:bg-[#161B19]/50'
              }`}
            >
              <Route className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Clean Air Routes</span>}
            </button>

            <button
              onClick={() => handleSelect('map')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeView === 'map'
                  ? 'text-[#11231E] dark:text-white bg-[#E8F3ED] dark:bg-[#161B19]'
                  : 'text-[#5A6D64] dark:text-[#879991] hover:text-[#11231E] dark:hover:text-white hover:bg-[#F0F5F2] dark:hover:bg-[#161B19]/50'
              }`}
            >
              <Map className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Pollution Heatmap</span>}
            </button>

            <button
              onClick={() => handleSelect('live')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeView === 'live'
                  ? 'text-[#11231E] dark:text-white bg-[#E8F3ED] dark:bg-[#161B19]'
                  : 'text-[#5A6D64] dark:text-[#879991] hover:text-[#11231E] dark:hover:text-white hover:bg-[#F0F5F2] dark:hover:bg-[#161B19]/50'
              }`}
            >
              <Activity className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Live Air Telemetry</span>}
            </button>
          </div>

          {/* SECTION 3: STORE UTILITIES */}
          <div className="space-y-1">
            {!collapsed && (
              <span className="text-[10px] font-bold tracking-wider text-[#798C83] dark:text-[#576860] uppercase px-2 block mb-2 font-mono">
                Store Utilities
              </span>
            )}

            <button
              onClick={() => handleSelect('indoor')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeView === 'indoor'
                  ? 'text-[#11231E] dark:text-white bg-[#E8F3ED] dark:bg-[#161B19]'
                  : 'text-[#5A6D64] dark:text-[#879991] hover:text-[#11231E] dark:hover:text-white hover:bg-[#F0F5F2] dark:hover:bg-[#161B19]/50'
              }`}
            >
              <Home className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Room & Sanctuary</span>}
            </button>

            <button
              onClick={() => handleSelect('simulator')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeView === 'simulator'
                  ? 'text-[#11231E] dark:text-white bg-[#E8F3ED] dark:bg-[#161B19]'
                  : 'text-[#5A6D64] dark:text-[#879991] hover:text-[#11231E] dark:hover:text-white hover:bg-[#F0F5F2] dark:hover:bg-[#161B19]/50'
              }`}
            >
              <Sliders className="w-4 h-4 shrink-0" />
              {!collapsed && <span>What-If Simulator</span>}
            </button>

            <button
              onClick={() => handleSelect('reports')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeView === 'reports'
                  ? 'text-[#11231E] dark:text-white bg-[#E8F3ED] dark:bg-[#161B19]'
                  : 'text-[#5A6D64] dark:text-[#879991] hover:text-[#11231E] dark:hover:text-white hover:bg-[#F0F5F2] dark:hover:bg-[#161B19]/50'
              }`}
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Community Reports</span>}
            </button>

            <button
              onClick={() => handleSelect('eco')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeView === 'eco'
                  ? 'text-[#11231E] dark:text-white bg-[#E8F3ED] dark:bg-[#161B19]'
                  : 'text-[#5A6D64] dark:text-[#879991] hover:text-[#11231E] dark:hover:text-white hover:bg-[#F0F5F2] dark:hover:bg-[#161B19]/50'
              }`}
            >
              <Award className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Eco Challenges</span>}
            </button>
          </div>
        </div>

        {/* BOTTOM CARD: Aesthetic Room Thumbnail with Circular CO2 Gauge (Exact match to screenshot) */}
        {!collapsed && (
          <div className="p-4 border-t border-[#E2ECE7] dark:border-[#212925]">
            <div className="relative rounded-2xl overflow-hidden border border-[#E2ECE7] dark:border-[#212925] group shadow-card">
              {/* Cozy Living Room Image */}
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&auto=format&fit=crop&q=80"
                alt="Room Sanctuary"
                className="w-full h-36 object-cover brightness-75 group-hover:scale-105 transition-transform duration-500"
              />

              {/* Overlay Gauge badge top-left */}
              <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10">
                <div className="w-5 h-5 rounded-full border-2 border-[#8AE18D] flex items-center justify-center text-[10px] font-bold text-white font-mono">
                  79
                </div>
                <div className="flex flex-col text-[9px] font-bold leading-none text-white">
                  <span>CO₂</span>
                  <span className="text-[#8AE18D]">Normal</span>
                </div>
              </div>

              {/* Bottom pill button */}
              <button
                onClick={() => handleSelect('indoor')}
                className="absolute bottom-2.5 left-2.5 right-2.5 py-2 rounded-xl bg-black/85 hover:bg-black text-white text-xs font-bold transition-colors text-center backdrop-blur-md border border-white/10"
              >
                All Apartments
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
