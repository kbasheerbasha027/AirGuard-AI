import React, { useState } from 'react';
import { useApp, AppProvider } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { CommandPalette } from './components/layout/CommandPalette';
import { SmogEmergencyBanner } from './components/common/SmogEmergencyBanner';
import { FormulaModal } from './components/common/FormulaModal';
import { ShareReportCardModal } from './components/common/ShareReportCardModal';
import { ProfileModal } from './components/common/ProfileModal';
import { OnboardingModal } from './components/onboarding/OnboardingModal';

// Views
import { LandingPage } from './components/views/LandingPage';
import { OverviewView } from './components/views/OverviewView';
import { LiveAirQualityView } from './components/views/LiveAirQualityView';
import { PollutionMapView } from './components/views/PollutionMapView';
import { AiAssistantView } from './components/views/AiAssistantView';
import { CleanAirRoutesView } from './components/views/CleanAirRoutesView';
import { FamilyGuardianView } from './components/views/FamilyGuardianView';
import { ForecastView } from './components/views/ForecastView';
import { ImpactSimulatorView } from './components/views/ImpactSimulatorView';
import { IndoorAirLabView } from './components/views/IndoorAirLabView';
import { CommunityReportsView } from './components/views/CommunityReportsView';
import { EcoChallengesView } from './components/views/EcoChallengesView';
import { SettingsView } from './components/views/SettingsView';

const MainLayout: React.FC = () => {
  const { activeView, toastMessage } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // If user chooses landing page
  if (activeView === 'landing') {
    return (
      <div className="min-h-screen flex flex-col bg-[#F4F7F5] dark:bg-[#0E1312] text-[#13211B] dark:text-white transition-colors">
        <Navbar onToggleSidebar={() => setMobileDrawerOpen(true)} />
        <SmogEmergencyBanner />
        <main className="flex-1">
          <LandingPage />
        </main>
        <CommandPalette />
        <FormulaModal />
        <ShareReportCardModal />
        <ProfileModal />
        <OnboardingModal />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#F4F7F5] dark:bg-[#0E1312] text-[#13211B] dark:text-white antialiased selection:bg-[#8AE18D] selection:text-[#0B2319] transition-colors">
      {/* Collapsible Left Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileDrawerOpen}
        setMobileOpen={setMobileDrawerOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar onToggleSidebar={() => setMobileDrawerOpen(true)} />
        <SmogEmergencyBanner />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {activeView === 'overview' && <OverviewView />}
          {activeView === 'live' && <LiveAirQualityView />}
          {activeView === 'map' && <PollutionMapView />}
          {activeView === 'assistant' && <AiAssistantView />}
          {activeView === 'routes' && <CleanAirRoutesView />}
          {activeView === 'family' && <FamilyGuardianView />}
          {activeView === 'forecast' && <ForecastView />}
          {activeView === 'simulator' && <ImpactSimulatorView />}
          {activeView === 'indoor' && <IndoorAirLabView />}
          {activeView === 'reports' && <CommunityReportsView />}
          {activeView === 'eco' && <EcoChallengesView />}
          {activeView === 'settings' && <SettingsView />}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav onOpenMenu={() => setMobileDrawerOpen(true)} />

      {/* Modals & Command Palette */}
      <CommandPalette />
      <FormulaModal />
      <ShareReportCardModal />
      <ProfileModal />
      <OnboardingModal />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-16 lg:bottom-6 right-6 z-50 px-4 py-2.5 rounded-2xl bg-[#161B19] text-white border border-[#8AE18D]/40 text-xs font-semibold flex items-center gap-2 shadow-2xl animate-bounce">
          <span className="w-2 h-2 rounded-full bg-[#8AE18D]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
