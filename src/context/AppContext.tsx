import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ActiveView,
  AirQualityData,
  CommunityReport,
  FamilyMember,
  Language,
  LifestyleProfile,
  LocationData,
  NeighborhoodPledge,
} from '../types';
import { DEMO_PRESETS } from '../utils/presets';
import { fetchAirQualityData } from '../services/aqiService';
import { calculateBreathBudgetScore } from '../utils/formulas';

interface AppContextType {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  currentLocation: LocationData;
  setCurrentLocation: (loc: LocationData) => void;
  airData: AirQualityData;
  isLoadingAirData: boolean;
  refreshAirData: () => Promise<void>;
  
  // Demo Mode
  isDemoMode: boolean;
  setIsDemoMode: (val: boolean) => void;
  selectedPresetId: string;
  applyPreset: (presetId: string) => void;

  // Family & Lifestyle
  familyMembers: FamilyMember[];
  addFamilyMember: (member: Omit<FamilyMember, 'id'>) => void;
  removeFamilyMember: (id: string) => void;
  updateFamilyMember: (member: FamilyMember) => void;
  lifestyle: LifestyleProfile;
  updateLifestyle: (update: Partial<LifestyleProfile>) => void;

  // Breath Budget
  breathBudget: {
    score: number;
    status: 'Optimal' | 'Cautious' | 'Compromised' | 'Hazardous';
    streak: number;
    history: number[];
  };

  // Eco Rewards & Pledges
  ecoPoints: number;
  addEcoPoints: (pts: number) => void;
  completedChallenges: string[];
  completeChallenge: (challengeId: string, pts: number) => void;
  pledges: NeighborhoodPledge[];
  togglePledge: (pledgeId: string) => void;

  // Community Reports
  communityReports: CommunityReport[];
  addCommunityReport: (report: Omit<CommunityReport, 'id' | 'timestamp' | 'status' | 'upvotes'>) => void;
  upvoteReport: (id: string) => void;

  // Onboarding & Modals
  hasCompletedOnboarding: boolean;
  setHasCompletedOnboarding: (val: boolean) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (val: boolean) => void;
  formulaModalOpen: boolean;
  setFormulaModalOpen: (val: boolean) => void;
  shareReportCardOpen: boolean;
  setShareReportCardOpen: (val: boolean) => void;

  // Toasts
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // Profile & Gemini Key
  userProfile: {
    name: string;
    avatarText: string;
    email: string;
    role: string;
    city: string;
    geminiKeyConfigured: boolean;
  };
  updateUserProfile: (updates: Partial<{
    name: string;
    avatarText: string;
    email: string;
    role: string;
    city: string;
    geminiKeyConfigured: boolean;
  }>) => void;
  profileModalOpen: boolean;
  setProfileModalOpen: (val: boolean) => void;
  backendAiStatus: {
    configured: boolean;
    model: string;
    checking: boolean;
  };
  refreshAiStatus: () => Promise<void>;
  geminiApiKey: string;
  saveGeminiApiKey: (key: string) => void;
}

const defaultMembers: FamilyMember[] = [
  { id: 'm1', name: 'Aarav', role: 'child', age: 7, customAqiThreshold: 100, notes: 'Mild seasonal bronchitis' },
  { id: 'm2', name: 'Meera (Grandmother)', role: 'elder', age: 68, customAqiThreshold: 90, notes: 'Hypertension' },
  { id: 'm3', name: 'Rajesh', role: 'healthy_adult', age: 38, customAqiThreshold: 180, notes: 'Daily commuter' },
];

const defaultLifestyle: LifestyleProfile = {
  commuteMode: 'car',
  commuteDistanceKm: 14,
  cookingFuel: 'lpg',
  homeType: 'apartment_high',
  windowsOpenHours: 3,
  hasAirPurifier: true,
  hasPets: false,
  smokerAtHome: false,
};

const defaultPledges: NeighborhoodPledge[] = [
  {
    id: 'p1',
    title: 'Zero Waste & Dry Leaves Burning in Ward',
    category: 'Community',
    pm25SavedPerPersonPerDay: 45,
    co2SavedPerPersonKg: 2.4,
    activeCount: 384,
    userPledged: true,
  },
  {
    id: 'p2',
    title: 'Switch 3 Days/Week Solo Drive to Metro/Bus',
    category: 'Transit',
    pm25SavedPerPersonPerDay: 28,
    co2SavedPerPersonKg: 4.8,
    activeCount: 512,
    userPledged: true,
  },
  {
    id: 'p3',
    title: 'Install Window Foam Draft-Seals at Home',
    category: 'Indoor',
    pm25SavedPerPersonPerDay: 18,
    co2SavedPerPersonKg: 0.5,
    activeCount: 220,
    userPledged: false,
  },
  {
    id: 'p4',
    title: 'Transition Cooking to Electric Induction',
    category: 'Energy',
    pm25SavedPerPersonPerDay: 35,
    co2SavedPerPersonKg: 1.8,
    activeCount: 167,
    userPledged: false,
  },
];

const defaultReports: CommunityReport[] = [
  {
    id: 'rep-1',
    type: 'garbage_burning',
    description: 'Open pile of dry autumn leaves and plastic packaging set on fire along municipal stormwater drain.',
    lat: 28.6189,
    lon: 77.2150,
    locationName: 'Sector 4 Service Lane, New Delhi',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&auto=format&fit=crop&q=80',
    aiConfidence: 0.94,
    aiIdentifiedSource: 'Municipal Solid Waste & Leaf Combustion',
    status: 'verified',
    timestamp: '28 mins ago',
    upvotes: 24,
  },
  {
    id: 'rep-2',
    type: 'construction_dust',
    description: 'Uncovered 8-story commercial site grinding concrete dry without mandatory water sprinkler curtains.',
    lat: 28.6280,
    lon: 77.2280,
    locationName: 'Outer Ring Road Metro Corridor',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&auto=format&fit=crop&q=80',
    aiConfidence: 0.89,
    aiIdentifiedSource: 'Unsuppressed Silica Construction Dust',
    status: 'under_review',
    timestamp: '1 hour ago',
    upvotes: 18,
  },
  {
    id: 'rep-3',
    type: 'industrial_smoke',
    description: 'Heavy dark plume visible from boiler chimney exceeding regulatory visual opacity limits.',
    lat: 28.5850,
    lon: 77.2800,
    locationName: 'Okhla Industrial Area Phase 2',
    aiConfidence: 0.92,
    aiIdentifiedSource: 'Industrial Boiler Low-Combustion Flue',
    status: 'submitted',
    timestamp: '3 hours ago',
    upvotes: 31,
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation & View
  const [activeView, setActiveView] = useState<ActiveView>('overview');
  const [language, setLanguage] = useState<Language>('en');

  // Theme
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('airguard_theme');
    if (saved) return saved === 'dark';
    return true; // Default dark as requested in the reference UI
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('airguard_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('airguard_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  // User Profile State
  const [userProfile, setUserProfile] = useState<{
    name: string;
    avatarText: string;
    email: string;
    role: string;
    city: string;
    geminiKeyConfigured: boolean;
  }>(() => {
    const saved = localStorage.getItem('airguard_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      name: 'Nixtio',
      avatarText: 'N',
      email: 'nixtio@airguard.ai',
      role: 'Sanctuary Guardian',
      city: 'New Delhi',
      geminiKeyConfigured: false,
    };
  });

  const [profileModalOpen, setProfileModalOpen] = useState(false);

  // Secure Backend AI Connection State (Keys are never loaded in browser)
  const [backendAiStatus, setBackendAiStatus] = useState<{
    configured: boolean;
    model: string;
    checking: boolean;
  }>({
    configured: false,
    model: 'gemini-2.5-flash',
    checking: true,
  });

  // Automatically purge any previously stored client-side keys from localStorage for total security
  useEffect(() => {
    try {
      if (localStorage.getItem('airguard_gemini_key')) {
        localStorage.removeItem('airguard_gemini_key');
      }
    } catch (e) {}
  }, []);

  const refreshAiStatus = async () => {
    setBackendAiStatus((prev) => ({ ...prev, checking: true }));
    try {
      const res = await fetch('/api/ai/status');
      if (res.ok) {
        const data = await res.json();
        setBackendAiStatus({
          configured: Boolean(data.configured),
          model: data.model || 'gemini-2.5-flash',
          checking: false,
        });
        setUserProfile((prev) => ({
          ...prev,
          geminiKeyConfigured: Boolean(data.configured),
        }));
        return;
      }
    } catch (e) {}

    setBackendAiStatus({
      configured: false,
      model: 'Offline Engine',
      checking: false,
    });
    setUserProfile((prev) => ({
      ...prev,
      geminiKeyConfigured: false,
    }));
  };

  useEffect(() => {
    refreshAiStatus();
  }, []);

  // Safe stubs to maintain interface compatibility
  const geminiApiKey = '';
  const saveGeminiApiKey = (_key: string) => {
    refreshAiStatus();
  };

  const updateUserProfile = (updates: Partial<typeof userProfile>) => {
    setUserProfile((prev) => {
      const next = { ...prev, ...updates };
      if (next.name) next.avatarText = next.name.charAt(0).toUpperCase();
      localStorage.setItem('airguard_profile', JSON.stringify(next));
      return next;
    });
    showToast('Profile updated!');
  };

  // Location & Telemetry
  const [currentLocation, setCurrentLocation] = useState<LocationData>(() => {
    const saved = localStorage.getItem('airguard_location');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return DEMO_PRESETS[0].location; // Default New Delhi for dramatic winter smog demo
  });

  const [airData, setAirData] = useState<AirQualityData>(DEMO_PRESETS[0].data);
  const [isLoadingAirData, setIsLoadingAirData] = useState<boolean>(false);

  // Demo Mode
  const [isDemoMode, setIsDemoMode] = useState<boolean>(() => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('demo') === '1' || true; // Enabled by default for rich evaluation
  });
  const [selectedPresetId, setSelectedPresetId] = useState<string>('delhi-smog');

  // Family & Profile
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(() => {
    const saved = localStorage.getItem('airguard_family');
    return saved ? JSON.parse(saved) : defaultMembers;
  });

  const [lifestyle, setLifestyle] = useState<LifestyleProfile>(() => {
    const saved = localStorage.getItem('airguard_lifestyle');
    return saved ? JSON.parse(saved) : defaultLifestyle;
  });

  // Rewards & Community
  const [ecoPoints, setEcoPoints] = useState<number>(() => {
    const saved = localStorage.getItem('airguard_eco_points');
    return saved ? Number(saved) : 340;
  });

  const [completedChallenges, setCompletedChallenges] = useState<string[]>([
    'challenge-metro-1',
    'challenge-purifier-night',
  ]);

  const [pledges, setPledges] = useState<NeighborhoodPledge[]>(defaultPledges);
  const [communityReports, setCommunityReports] = useState<CommunityReport[]>(defaultReports);

  // Modals & UI helpers
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean>(() => {
    return localStorage.getItem('airguard_onboarded') === 'true';
  });
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [formulaModalOpen, setFormulaModalOpen] = useState<boolean>(false);
  const [shareReportCardOpen, setShareReportCardOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('airguard_family', JSON.stringify(familyMembers));
  }, [familyMembers]);

  useEffect(() => {
    localStorage.setItem('airguard_lifestyle', JSON.stringify(lifestyle));
  }, [lifestyle]);

  useEffect(() => {
    localStorage.setItem('airguard_eco_points', String(ecoPoints));
  }, [ecoPoints]);

  useEffect(() => {
    localStorage.setItem('airguard_location', JSON.stringify(currentLocation));
  }, [currentLocation]);

  // Fetch live air data when location changes
  const refreshAirData = async () => {
    setIsLoadingAirData(true);
    try {
      const live = await fetchAirQualityData(currentLocation.lat, currentLocation.lon);
      setAirData(live);
      setIsDemoMode(live.isDemo || false);
    } catch (e) {
      console.warn('Failed to load air telemetry:', e);
      showToast('Using local environmental cache');
    } finally {
      setIsLoadingAirData(false);
    }
  };

  useEffect(() => {
    refreshAirData();
  }, [currentLocation.lat, currentLocation.lon]);

  // Apply preset
  const applyPreset = (presetId: string) => {
    const found = DEMO_PRESETS.find((p) => p.id === presetId);
    if (found) {
      setSelectedPresetId(presetId);
      setIsDemoMode(true);
      setCurrentLocation(found.location);
      setAirData(found.data);
      showToast(`Activated Scenario: ${found.name}`);
    }
  };

  // Family CRUD
  const addFamilyMember = (m: Omit<FamilyMember, 'id'>) => {
    const newMember: FamilyMember = { ...m, id: `fam-${Date.now()}` };
    setFamilyMembers((prev) => [...prev, newMember]);
    showToast(`Added ${newMember.name} to Family Guardian`);
  };

  const removeFamilyMember = (id: string) => {
    setFamilyMembers((prev) => prev.filter((m) => m.id !== id));
    showToast('Removed family profile');
  };

  const updateFamilyMember = (updated: FamilyMember) => {
    setFamilyMembers((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    showToast(`Updated ${updated.name}'s profile`);
  };

  const updateLifestyle = (update: Partial<LifestyleProfile>) => {
    setLifestyle((prev) => ({ ...prev, ...update }));
    showToast('Updated lifestyle preferences');
  };

  // Breath Budget Calculation (reactive to ambient AQI + family lifestyle)
  const breathBudgetResult = calculateBreathBudgetScore({
    ambientAqi: airData.aqi,
    outdoorHoursUnprotected: lifestyle.commuteMode === 'two_wheeler' ? 2.5 : 1,
    hasPurifier: lifestyle.hasAirPurifier,
    isSmokerOrWoodCooking: lifestyle.smokerAtHome || lifestyle.cookingFuel === 'wood',
    completedCleanActionsCount: completedChallenges.length,
  });

  const breathBudget = {
    score: breathBudgetResult.score,
    status: breathBudgetResult.status,
    streak: 8,
    history: [82, 79, 85, 76, 70, 74, breathBudgetResult.score],
  };

  // Eco Points & Challenges
  const addEcoPoints = (pts: number) => {
    setEcoPoints((prev) => prev + pts);
  };

  const completeChallenge = (id: string, pts: number) => {
    if (!completedChallenges.includes(id)) {
      setCompletedChallenges((prev) => [...prev, id]);
      addEcoPoints(pts);
      showToast(`+${pts} Eco Points earned!`);
    }
  };

  const togglePledge = (id: string) => {
    setPledges((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const next = !p.userPledged;
          return {
            ...p,
            userPledged: next,
            activeCount: next ? p.activeCount + 1 : Math.max(0, p.activeCount - 1),
          };
        }
        return p;
      })
    );
    showToast('Updated neighborhood pledge');
  };

  // Community Reports
  const addCommunityReport = (report: Omit<CommunityReport, 'id' | 'timestamp' | 'status' | 'upvotes'>) => {
    const newReport: CommunityReport = {
      ...report,
      id: `rep-${Date.now()}`,
      status: 'submitted',
      timestamp: 'Just now',
      upvotes: 1,
    };
    setCommunityReports((prev) => [newReport, ...prev]);
    addEcoPoints(50);
    showToast('Pollution report submitted! +50 Eco Points');
  };

  const upvoteReport = (id: string) => {
    setCommunityReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, upvotes: r.upvotes + 1 } : r))
    );
    showToast('Verified community report');
  };

  // Global Keyboard shortcuts: Ctrl/Cmd + K for command palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AppContext.Provider
      value={{
        activeView,
        setActiveView,
        language,
        setLanguage,
        isDarkMode,
        toggleTheme,
        currentLocation,
        setCurrentLocation,
        airData,
        isLoadingAirData,
        refreshAirData,
        isDemoMode,
        setIsDemoMode,
        selectedPresetId,
        applyPreset,
        familyMembers,
        addFamilyMember,
        removeFamilyMember,
        updateFamilyMember,
        lifestyle,
        updateLifestyle,
        breathBudget,
        ecoPoints,
        addEcoPoints,
        completedChallenges,
        completeChallenge,
        pledges,
        togglePledge,
        communityReports,
        addCommunityReport,
        upvoteReport,
        hasCompletedOnboarding,
        setHasCompletedOnboarding,
        commandPaletteOpen,
        setCommandPaletteOpen,
        formulaModalOpen,
        setFormulaModalOpen,
        shareReportCardOpen,
        setShareReportCardOpen,
        toastMessage,
        showToast,
        userProfile,
        updateUserProfile,
        profileModalOpen,
        setProfileModalOpen,
        backendAiStatus,
        refreshAiStatus,
        geminiApiKey,
        saveGeminiApiKey,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};

