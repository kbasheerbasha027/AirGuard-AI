import React, { useState } from 'react';
import {
  ChevronLeft,
  Sun,
  Moon,
  MapPin,
  Search,
  Command,
  Share2,
  ChevronDown,
  Navigation,
  Globe,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { searchCities, reverseGeocodeGps } from '../../services/geocodingService';
import { LocationData, Language } from '../../types';

interface NavbarProps {
  onToggleSidebar?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const {
    currentLocation,
    setCurrentLocation,
    airData,
    activeView,
    setActiveView,
    isDarkMode,
    toggleTheme,
    setCommandPaletteOpen,
    language,
    setLanguage,
    showToast,
    userProfile,
    setProfileModalOpen,
  } = useApp();

  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [cityInput, setCityInput] = useState('');
  const [searchResults, setSearchResults] = useState<LocationData[]>([]);

  const handleCitySearch = async (val: string) => {
    setCityInput(val);
    if (val.trim().length >= 2) {
      const results = await searchCities(val);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const selectCity = (loc: LocationData) => {
    setCurrentLocation(loc);
    setCityInput('');
    setCityDropdownOpen(false);
    showToast(`Location set to ${loc.name}`);
  };

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation not supported');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        showToast('Acquiring GPS coordinates...');
        const detected = await reverseGeocodeGps(pos.coords.latitude, pos.coords.longitude);
        setCurrentLocation(detected);
        setCityDropdownOpen(false);
        showToast(`Located: ${detected.name}`);
      },
      () => showToast('Location access denied')
    );
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-[#FFFFFF] dark:bg-[#0E1312] border-b border-[#E2ECE7] dark:border-[#212925] px-4 sm:px-8 h-18 py-3.5 transition-colors">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-4">
        {/* LEFT: Exact Breadcrumbs from screenshot */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveView('overview')}
            className="p-1.5 rounded-xl hover:bg-[#F0F5F2] dark:hover:bg-[#161B19] text-[#62756D] dark:text-[#788880] hover:text-[#11231E] dark:hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <nav className="flex items-center gap-2 text-xs font-semibold text-[#62756D] dark:text-[#788880]">
            <button
              onClick={() => setActiveView('overview')}
              className="hover:text-[#11231E] dark:hover:text-white transition-colors"
            >
              Overview
            </button>
            <span className="text-[#C4D5CC] dark:text-[#3F4A45]">/</span>
            <button
              onClick={() => setActiveView('live')}
              className="hover:text-[#11231E] dark:hover:text-white transition-colors"
            >
              Building Overview
            </button>
            <span className="text-[#C4D5CC] dark:text-[#3F4A45]">/</span>
            <span className="text-[#11231E] dark:text-white font-bold">Floor Overview</span>
          </nav>

          {/* Quick city pill right in the breadcrumb bar */}
          <div className="relative hidden md:block ml-2">
            <button
              onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#F0F5F2] dark:bg-[#161B19] border border-[#E2ECE7] dark:border-[#212925] text-[11px] font-semibold text-[#16A36A] dark:text-[#8AE18D] hover:bg-[#E2ECE7] dark:hover:bg-[#212925] transition-colors"
            >
              <MapPin className="w-3 h-3 text-[#16A36A] dark:text-[#8AE18D]" />
              <span>{currentLocation.name}</span>
              <ChevronDown className="w-3 h-3 text-gray-500" />
            </button>

            {cityDropdownOpen && (
              <div className="absolute top-9 left-0 z-50 w-72 p-3 rounded-2xl bg-white dark:bg-[#161B19] border border-[#E2ECE7] dark:border-[#212925] shadow-2xl space-y-2">
                <input
                  type="text"
                  autoFocus
                  placeholder="Search city (Delhi, London, Tokyo)..."
                  value={cityInput}
                  onChange={(e) => handleCitySearch(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-xl bg-[#F4F7F5] dark:bg-[#0E1312] border border-[#E2ECE7] dark:border-[#212925] text-[#11231E] dark:text-white focus:outline-none"
                />

                <button
                  onClick={handleUseGps}
                  className="w-full py-1.5 text-xs font-semibold text-[#16A36A] dark:text-[#8AE18D] bg-[#E8F5EE] dark:bg-[#0E1312] hover:bg-[#DDF4E7] dark:hover:bg-[#212925] rounded-xl transition-colors flex items-center justify-center gap-1"
                >
                  <Navigation className="w-3 h-3" />
                  <span>Use My GPS</span>
                </button>

                {searchResults.length > 0 && (
                  <div className="max-h-40 overflow-y-auto space-y-1 pt-1">
                    {searchResults.map((r, i) => (
                      <button
                        key={i}
                        onClick={() => selectCity(r)}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs hover:bg-[#F0F5F2] dark:hover:bg-[#212925] text-gray-800 dark:text-gray-200 flex justify-between"
                      >
                        <span className="font-semibold">{r.name}</span>
                        <span className="text-[10px] text-gray-500">{r.country}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Theme Toggle & User Pill matching exact screenshot */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Light / Dark Toggle Switch (exact visual from screenshot) */}
          <div className="flex items-center gap-2 text-xs font-medium text-[#62756D] dark:text-[#788880] select-none">
            <span className={!isDarkMode ? 'text-[#11231E] font-bold' : ''}>Light</span>
            <button
              onClick={toggleTheme}
              className="w-12 h-6 rounded-full bg-[#E2ECE7] dark:bg-[#161B19] border border-[#C4D5CC] dark:border-[#212925] p-0.5 flex items-center transition-colors relative cursor-pointer"
            >
              <div
                className={`w-5 h-5 rounded-full bg-[#16A36A] dark:bg-[#8AE18D] flex items-center justify-center text-white dark:text-[#0B2319] transition-transform duration-300 ${
                  isDarkMode ? 'translate-x-6' : 'translate-x-0'
                }`}
              >
                {isDarkMode ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
              </div>
            </button>
            <span className={isDarkMode ? 'text-white font-bold' : ''}>Dark</span>
          </div>

          {/* User Profile Pill: Hello, Nixtio 🤘 (Interactive Click to Open Profile) */}
          <div
            onClick={() => setProfileModalOpen(true)}
            className="flex items-center gap-2 cursor-pointer group select-none"
            title="Open User Profile & AI Connection Settings"
          >
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F5F2] dark:bg-[#161B19] group-hover:bg-[#E2ECE7] dark:group-hover:bg-[#212925] border border-[#E2ECE7] dark:border-[#212925] text-xs font-bold text-[#11231E] dark:text-white shadow-subtle transition-colors">
              <span>Hello, {userProfile.name}</span>
              <span className="text-sm">🤘</span>
            </div>

            {/* Circular Avatar Icon */}
            <div className="w-8 h-8 rounded-full bg-[#11231E] dark:bg-white text-white dark:text-black font-extrabold flex items-center justify-center text-xs shadow-sm font-sans transition-colors">
              {userProfile.avatarText}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
