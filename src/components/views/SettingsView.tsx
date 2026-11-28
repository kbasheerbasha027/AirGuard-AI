import React, { useState } from 'react';
import {
  Settings,
  Globe,
  Bell,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  RefreshCw,
  Server,
  Sliders,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Language } from '../../types';

export const SettingsView: React.FC = () => {
  const {
    language,
    setLanguage,
    showToast,
    setHasCompletedOnboarding,
    currentLocation,
    backendAiStatus,
    refreshAiStatus,
  } = useApp();

  const [testingConnection, setTestingConnection] = useState(false);
  const [alertThreshold, setAlertThreshold] = useState<number>(150);
  const [browserNotifications, setBrowserNotifications] = useState(false);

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

  const handleToggleNotifications = async () => {
    if (!('Notification' in window)) {
      showToast('Notifications not supported in this browser');
      return;
    }
    if (Notification.permission === 'granted') {
      setBrowserNotifications(!browserNotifications);
      showToast(browserNotifications ? 'Disabled notifications' : 'Smart smog alerts active');
    } else {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        setBrowserNotifications(true);
        new Notification('AirGuard AI Active', {
          body: `Monitoring AQI alerts for ${currentLocation.name}`,
          icon: '/icon.svg',
        });
        showToast('Notification permission granted!');
      } else {
        showToast('Notification permission denied');
      }
    }
  };

  const handleResetAllData = () => {
    if (window.confirm('Reset all AirGuard local data, family profiles and restart onboarding?')) {
      localStorage.clear();
      setHasCompletedOnboarding(false);
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900 dark:text-white tracking-tight">
          System Settings & Integrations
        </h1>
        <p className="text-xs sm:text-sm text-forest-700/80 dark:text-gray-400 mt-1">
          Configure multilingual preferences, custom Gemini API keys, smart alert thresholds and storage.
        </p>
      </div>

      {/* 1. Language Configuration */}
      <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-surface-light-border dark:border-surface-dark-border">
          <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="font-bold text-sm text-forest-900 dark:text-white">Multilingual Localization</h3>
        </div>

        <p className="text-xs text-forest-700 dark:text-gray-400">
          Select primary interface and AI communication language:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { code: 'en', label: 'English', sub: 'Default International' },
            { code: 'hi', label: 'हिन्दी (Hindi)', sub: 'उत्तर भारत एवं राष्ट्रीय' },
            { code: 'te', label: 'తెలుగు (Telugu)', sub: 'తెలంగాణ & ఆంధ్రప్రదేశ్' },
          ].map((item) => (
            <button
              key={item.code}
              onClick={() => {
                setLanguage(item.code as Language);
                showToast(`Language set to ${item.label}`);
              }}
              className={`p-4 rounded-2xl border text-left transition-all ${
                language === item.code
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 shadow-sm'
                  : 'bg-gray-50 dark:bg-surface-dark border-surface-light-border dark:border-surface-dark-border hover:bg-forest-50'
              }`}
            >
              <span className="font-bold text-sm text-forest-900 dark:text-white block">
                {item.label}
              </span>
              <span className="text-[10px] text-gray-400 block mt-0.5">{item.sub}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Secure Backend Google Gemini Integration */}
      <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-surface-light-border dark:border-surface-dark-border">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-bold text-sm text-forest-900 dark:text-white">Backend Google Gemini Integration</h3>
          </div>
          <span
            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
              backendAiStatus.configured
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 border border-emerald-500/20'
                : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-400 border border-amber-500/20'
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

        <p className="text-xs text-forest-700 dark:text-gray-400 leading-relaxed">
          {backendAiStatus.configured ? (
            <span>
              Google Gemini is securely configured via the backend server environment variable{' '}
              <code className="text-forest-900 dark:text-white bg-gray-100 dark:bg-surface-dark px-1.5 py-0.5 rounded font-mono text-[11px]">
                GEMINI_API_KEY
              </code>
              . For maximum security, API keys are never loaded into the browser, client storage, or JavaScript bundles.
            </span>
          ) : (
            <span>
              No server Gemini key detected. AirGuard AI is operating with its built-in calibrated scientific rule engine. To connect live Gemini AI, set{' '}
              <code className="text-forest-900 dark:text-white bg-gray-100 dark:bg-surface-dark px-1.5 py-0.5 rounded font-mono text-[11px]">
                GEMINI_API_KEY
              </code>{' '}
              in your root <code className="text-forest-900 dark:text-white bg-gray-100 dark:bg-surface-dark px-1.5 py-0.5 rounded font-mono text-[11px]">.env</code> file.
            </span>
          )}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-surface-light-border dark:border-surface-dark-border text-xs">
          <span className="text-[11px] text-gray-500 dark:text-gray-400 font-mono">
            Proxy Endpoints: /api/ai/chat · /api/ai/family-plan · /api/ai/analyze-scene
          </span>
          <button
            type="button"
            onClick={handleTestConnection}
            disabled={testingConnection}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${testingConnection ? 'animate-spin' : ''}`} />
            <span>{testingConnection ? 'Testing...' : 'Test Connection'}</span>
          </button>
        </div>
      </div>

      {/* 3. Smart Alert Thresholds */}
      <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-surface-light-border dark:border-surface-dark-border">
          <Bell className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="font-bold text-sm text-forest-900 dark:text-white">Smart Environmental Alerts</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-forest-900 dark:text-white block">
                Browser Smog Alert Notifications
              </span>
              <span className="text-[10px] text-gray-400">
                Pushes a background notification when local AQI crosses your defined threshold
              </span>
            </div>
            <button
              onClick={handleToggleNotifications}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                browserNotifications
                  ? 'bg-emerald-600 text-white'
                  : 'border border-surface-light-border dark:border-surface-dark-border text-gray-600 dark:text-gray-300'
              }`}
            >
              {browserNotifications ? 'Enabled' : 'Enable Alerts'}
            </button>
          </div>

          <div className="pt-2 border-t border-surface-light-border dark:border-surface-dark-border">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-semibold text-gray-600 dark:text-gray-300">
                Notification Trigger Threshold:
              </span>
              <span className="font-bold text-emerald-600">AQI {alertThreshold}</span>
            </div>
            <input
              type="range"
              min="50"
              max="350"
              step="10"
              value={alertThreshold}
              onChange={(e) => setAlertThreshold(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>
        </div>
      </div>

      {/* 4. Reset & Data Management */}
      <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card flex items-center justify-between">
        <div>
          <h3 className="font-bold text-sm text-forest-900 dark:text-white">Reset Local Application State</h3>
          <p className="text-xs text-gray-400 mt-0.5">Clears cached telemetry, family profiles, and restarts initial onboarding.</p>
        </div>
        <button
          onClick={handleResetAllData}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200/50 dark:border-rose-800/40 text-xs font-bold hover:bg-rose-100 transition-colors shrink-0"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Reset Everything</span>
        </button>
      </div>
    </div>
  );
};

