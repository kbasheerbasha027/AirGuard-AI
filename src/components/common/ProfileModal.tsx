import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Flame,
  MapPin,
  X,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProfileModal: React.FC = () => {
  const {
    profileModalOpen,
    setProfileModalOpen,
    userProfile,
    updateUserProfile,
    backendAiStatus,
    refreshAiStatus,
    currentLocation,
    breathBudget,
    ecoPoints,
    showToast,
  } = useApp();

  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [role, setRole] = useState(userProfile.role);
  const [testingConnection, setTestingConnection] = useState(false);

  if (!profileModalOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name, email, role });
    setProfileModalOpen(false);
  };

  const handleTestConnection = async () => {
    setTestingConnection(true);
    await refreshAiStatus();
    setTestingConnection(false);
    showToast(
      backendAiStatus.configured
        ? 'Gemini AI securely connected via backend server!'
        : 'Backend offline or GEMINI_API_KEY missing. Using scientific rule engine.'
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-lg rounded-3xl bg-[#161B19] border border-[#212925] p-6 shadow-2xl text-white space-y-5"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#212925]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white text-black font-extrabold flex items-center justify-center text-lg shadow-md">
                {userProfile.avatarText || 'N'}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
                  <span>{userProfile.name}</span>
                  <span className="text-sm">🤘</span>
                </h3>
                <p className="text-xs text-[#788880]">{userProfile.email}</p>
              </div>
            </div>
            <button
              onClick={() => setProfileModalOpen(false)}
              className="p-1.5 rounded-xl hover:bg-[#212925] text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Stats Strip */}
          <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
            <div className="p-3 rounded-2xl bg-[#0E1312] border border-[#212925]">
              <span className="text-[10px] text-[#788880] uppercase block font-bold">Breath Budget</span>
              <span className="text-base font-extrabold text-[#8AE18D] tabular-nums mt-0.5 block">
                {breathBudget.score}/100
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-[#0E1312] border border-[#212925]">
              <span className="text-[10px] text-[#788880] uppercase block font-bold">Streak</span>
              <span className="text-base font-extrabold text-amber-400 tabular-nums mt-0.5 block">
                {breathBudget.streak} Days
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-[#0E1312] border border-[#212925]">
              <span className="text-[10px] text-[#788880] uppercase block font-bold">Eco Points</span>
              <span className="text-base font-extrabold text-white tabular-nums mt-0.5 block">
                {ecoPoints} Pts
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
            {/* Display Name & Role */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-gray-300 block mb-1">Display Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0E1312] border border-[#212925] text-white focus:outline-none focus:ring-1 focus:ring-[#8AE18D]"
                />
              </div>
              <div>
                <label className="font-semibold text-gray-300 block mb-1">Role</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0E1312] border border-[#212925] text-white focus:outline-none focus:ring-1 focus:ring-[#8AE18D]"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="font-semibold text-gray-300 block mb-1">Notification Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0E1312] border border-[#212925] text-white focus:outline-none focus:ring-1 focus:ring-[#8AE18D]"
              />
            </div>

            {/* Secure Backend AI Integration Status Card */}
            <div className="p-4 rounded-2xl bg-[#0E1312] border border-[#212925] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-bold text-white text-xs">
                  <ShieldCheck className="w-4 h-4 text-[#8AE18D]" />
                  <span>Backend AI Integration</span>
                </div>
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                    backendAiStatus.configured
                      ? 'bg-[#1A3326] text-[#8AE18D] border border-[#8AE18D]/30'
                      : 'bg-amber-950/60 text-amber-400 border border-amber-800/40'
                  }`}
                >
                  {backendAiStatus.configured ? (
                    <>
                      <CheckCircle2 className="w-3 h-3 inline" />
                      <span>Connected ({backendAiStatus.model})</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-3 h-3 inline" />
                      <span>Offline Engine Active</span>
                    </>
                  )}
                </span>
              </div>

              <p className="text-[11px] text-[#788880] leading-relaxed">
                {backendAiStatus.configured ? (
                  <span>
                    Google Gemini AI is securely connected through your Express server using{' '}
                    <code className="text-white bg-[#161B19] px-1 py-0.5 rounded">GEMINI_API_KEY</code>. No API keys are ever exposed to the frontend, browser bundles, or network logs.
                  </span>
                ) : (
                  <span>
                    No backend Gemini key detected. AirGuard AI is running on its built-in scientific offline protocol engine. To connect live Gemini AI, set <code className="text-white bg-[#161B19] px-1 py-0.5 rounded">GEMINI_API_KEY</code> in your server's <code className="text-white bg-[#161B19] px-1 py-0.5 rounded">.env</code> file.
                  </span>
                )}
              </p>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[10px] text-gray-500 font-mono">
                  Proxy: /api/ai/chat & /api/ai/family-plan
                </span>
                <button
                  type="button"
                  onClick={handleTestConnection}
                  disabled={testingConnection}
                  className="px-3 py-1.5 rounded-xl bg-[#212925] hover:bg-[#2b3530] text-gray-300 hover:text-white font-medium text-xs transition-colors flex items-center gap-1.5 disabled:opacity-50"
                >
                  <RefreshCw className={`w-3 h-3 ${testingConnection ? 'animate-spin' : ''}`} />
                  <span>{testingConnection ? 'Checking...' : 'Test Connection'}</span>
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-between border-t border-[#212925]">
              <span className="text-[11px] text-gray-500">
                City: <strong>{currentLocation.name}</strong>
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setProfileModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-gray-400 hover:text-white hover:bg-[#212925] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#8AE18D] hover:bg-[#78D37C] text-[#0B2319] font-bold transition-colors shadow-sm"
                >
                  Save Profile
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
