import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Users,
  Sliders,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Search,
  Plus,
  Trash2,
  Shield,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../../context/AppContext';
import { searchCities, reverseGeocodeGps } from '../../services/geocodingService';
import { LocationData, FamilyMember, CommuteMode, CookingFuel } from '../../types';

export const OnboardingModal: React.FC = () => {
  const {
    hasCompletedOnboarding,
    setHasCompletedOnboarding,
    currentLocation,
    setCurrentLocation,
    familyMembers,
    addFamilyMember,
    removeFamilyMember,
    lifestyle,
    updateLifestyle,
    showToast,
  } = useApp();

  const [step, setStep] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<LocationData[]>([]);
  const [searching, setSearching] = useState(false);

  // Quick form for adding family member during step 2
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState<any>('child');
  const [newAge, setNewAge] = useState(6);

  if (hasCompletedOnboarding) return null;

  const handleSearch = async (val: string) => {
    setSearchQuery(val);
    if (val.trim().length >= 2) {
      setSearching(true);
      const results = await searchCities(val);
      setSearchResults(results);
      setSearching(false);
    } else {
      setSearchResults([]);
    }
  };

  const handleSelectCity = (loc: LocationData) => {
    setCurrentLocation(loc);
    setSearchQuery('');
    setSearchResults([]);
    showToast(`Set home city to ${loc.name}`);
  };

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation not supported in this browser');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        showToast('Resolving GPS location...');
        const detected = await reverseGeocodeGps(pos.coords.latitude, pos.coords.longitude);
        setCurrentLocation(detected);
        showToast(`Located: ${detected.name}`);
      },
      () => {
        showToast('Location permission denied or unavailable');
      }
    );
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addFamilyMember({
      name: newName.trim(),
      role: newRole,
      age: Number(newAge) || 5,
      customAqiThreshold: newRole === 'child' || newRole === 'asthma_copd' ? 100 : 150,
    });
    setNewName('');
  };

  const handleFinish = () => {
    setHasCompletedOnboarding(true);
    localStorage.setItem('airguard_onboarded', 'true');
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#16A36A', '#34D399', '#DDF4E7'],
    });
    showToast('AirGuard AI personalized for your family!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-xl rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-2xl p-6 sm:p-8 text-forest-900 dark:text-white"
      >
        {/* Header & Step progress */}
        <div className="flex items-center justify-between pb-4 border-b border-surface-light-border dark:border-surface-dark-border">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-forest-100 dark:bg-forest-800 text-emerald-600 dark:text-emerald-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold tracking-tight">Welcome to AirGuard AI</h2>
              <p className="text-xs text-forest-700/80 dark:text-gray-400">Step {step} of 3: Personalized Setup</p>
            </div>
          </div>
          <button
            onClick={handleFinish}
            className="text-xs font-semibold text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:underline"
          >
            Skip for now
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-100 dark:bg-forest-900/60 h-1.5 rounded-full my-5 overflow-hidden">
          <div
            className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* STEP 1: Location */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <div>
              <h3 className="text-base font-bold flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-500" />
                <span>Where does your family live?</span>
              </h3>
              <p className="text-xs text-forest-700/80 dark:text-gray-400 mt-1">
                AirGuard monitors hyper-local weather stagnation, diurnal inversion layers, and nearby industrial/traffic corridors.
              </p>
            </div>

            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search city (e.g. New Delhi, Hyderabad, London)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              {searching && (
                <div className="absolute right-3 top-3 text-xs text-gray-400">Searching...</div>
              )}

              {searchResults.length > 0 && (
                <div className="absolute top-12 left-0 right-0 z-20 max-h-48 overflow-y-auto rounded-xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-xl">
                  {searchResults.map((res, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelectCity(res)}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-forest-50 dark:hover:bg-forest-800/50 flex items-center justify-between"
                    >
                      <span className="font-medium">{res.name}</span>
                      <span className="text-xs text-gray-400">{res.state || res.country}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-forest-50 dark:bg-forest-900/40 border border-forest-100 dark:border-forest-800/50">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-sm font-semibold">Current Selected City:</span>
                <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  {currentLocation.name} ({currentLocation.country})
                </span>
              </div>
              <button
                onClick={handleUseGps}
                className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white dark:bg-forest-800 border border-forest-200 dark:border-forest-700 text-forest-800 dark:text-mint-100 hover:bg-forest-100 transition-colors"
              >
                Use GPS
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: Family Setup */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <div>
              <h3 className="text-base font-bold flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-500" />
                <span>Who are you protecting?</span>
              </h3>
              <p className="text-xs text-forest-700/80 dark:text-gray-400 mt-1">
                Respiratory vulnerability differs widely between children, pregnant women, elders, and asthmatic members.
              </p>
            </div>

            {/* List of current members */}
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {familyMembers.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 dark:bg-surface-dark border border-surface-light-border dark:border-surface-dark-border"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold">{m.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-forest-100 dark:bg-forest-800 text-forest-700 dark:text-mint-100 font-medium">
                      {m.role.replace('_', ' ')} • {m.age}y
                    </span>
                  </div>
                  <button
                    onClick={() => removeFamilyMember(m.id)}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add member inline */}
            <form onSubmit={handleAddMember} className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-2 border-t border-surface-light-border dark:border-surface-dark-border">
              <input
                type="text"
                placeholder="Name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="px-3 py-1.5 text-xs rounded-lg border border-surface-light-border dark:border-surface-dark-border bg-white dark:bg-surface-dark"
              />
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="px-2 py-1.5 text-xs rounded-lg border border-surface-light-border dark:border-surface-dark-border bg-white dark:bg-surface-dark"
              >
                <option value="child">Child</option>
                <option value="infant">Infant</option>
                <option value="elder">Elder</option>
                <option value="pregnant">Pregnant</option>
                <option value="asthma_copd">Asthma/COPD</option>
                <option value="healthy_adult">Healthy Adult</option>
                <option value="outdoor_worker">Outdoor Worker</option>
              </select>
              <input
                type="number"
                placeholder="Age"
                value={newAge}
                onChange={(e) => setNewAge(Number(e.target.value))}
                className="px-3 py-1.5 text-xs rounded-lg border border-surface-light-border dark:border-surface-dark-border bg-white dark:bg-surface-dark"
              />
              <button
                type="submit"
                className="flex items-center justify-center gap-1 bg-emerald-600 text-white rounded-lg text-xs font-semibold py-1.5 hover:bg-emerald-700 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </form>
          </motion.div>
        )}

        {/* STEP 3: Lifestyle Profile */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <div>
              <h3 className="text-base font-bold flex items-center gap-2">
                <Sliders className="w-4 h-4 text-emerald-500" />
                <span>Household & Commute Habits</span>
              </h3>
              <p className="text-xs text-forest-700/80 dark:text-gray-400 mt-1">
                Enables AirGuard to calculate indoor particulate infiltration and evaluate low-emission commute swaps.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-gray-700 dark:text-gray-300">Daily Commute Mode</label>
                <select
                  value={lifestyle.commuteMode}
                  onChange={(e) => updateLifestyle({ commuteMode: e.target.value as CommuteMode })}
                  className="w-full p-2 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark"
                >
                  <option value="car">Solo Private Car</option>
                  <option value="metro">Metro / Urban Rail</option>
                  <option value="bus">City Bus</option>
                  <option value="two_wheeler">Two-Wheeler (Motorcycle/Scooter)</option>
                  <option value="bicycle">Bicycle</option>
                  <option value="walk">Walking</option>
                  <option value="work_from_home">Work From Home (Remote)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-gray-700 dark:text-gray-300">Cooking Fuel</label>
                <select
                  value={lifestyle.cookingFuel}
                  onChange={(e) => updateLifestyle({ cookingFuel: e.target.value as CookingFuel })}
                  className="w-full p-2 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark"
                >
                  <option value="lpg">LPG / Piped Gas</option>
                  <option value="induction">Electric Induction</option>
                  <option value="wood">Firewood / Biomass Chulha</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark">
                <span>Own an Air Purifier?</span>
                <input
                  type="checkbox"
                  checked={lifestyle.hasAirPurifier}
                  onChange={(e) => updateLifestyle({ hasAirPurifier: e.target.checked })}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark">
                <span>Smoker at Home?</span>
                <input
                  type="checkbox"
                  checked={lifestyle.smokerAtHome}
                  onChange={(e) => updateLifestyle({ smokerAtHome: e.target.checked })}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Footer Navigation */}
        <div className="mt-8 flex items-center justify-between pt-4 border-t border-surface-light-border dark:border-surface-dark-border">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-forest-800 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors shadow-sm"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-all shadow-md transform hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch AirGuard AI</span>
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

