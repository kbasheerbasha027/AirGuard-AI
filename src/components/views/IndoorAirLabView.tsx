import React, { useState } from 'react';
import {
  Home,
  Camera,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ShieldAlert,
  Wind,
  Layers,
  Info,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { analyzeIndoorRoom } from '../../services/aiService';

export const IndoorAirLabView: React.FC = () => {
  const { airData, showToast } = useApp();

  // Active section tab
  const [activeTab, setActiveTab] = useState<'checklist' | 'homescan' | 'masks' | 'myths'>('checklist');

  // Room tab in checklist
  const [activeRoom, setActiveRoom] = useState<'kitchen' | 'bedroom' | 'kids'>('kitchen');

  // Home scan state
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please upload a valid image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      setImagePreview(base64);
      setIsScanning(true);
      try {
        const result = await analyzeIndoorRoom(base64);
        setScanResult(result);
        showToast('Room inspection complete!');
      } catch (err) {
        console.warn('Scan failed:', err);
      } finally {
        setIsScanning(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const checklistData = {
    kitchen: [
      {
        title: 'Run range hood at max velocity during frying',
        why: 'Frying generates ultrafine aerosols (>600 µg/m³ PM2.5) that linger for 3+ hours.',
        impact: '-70% kitchen particulate load',
      },
      {
        title: 'Keep kitchen exhaust fan on for 10 mins post cooking',
        why: 'Flushes residual carbon monoxide and nitrogen dioxide combustion gases.',
        impact: 'Lowers living room infiltration',
      },
      {
        title: 'Close interior doors separating kitchen from bedrooms',
        why: 'Prevents aerosolized cooking oils from coating bedroom fabrics and carpets.',
        impact: 'Protects sleeping quarters',
      },
    ],
    bedroom: [
      {
        title: 'Position HEPA purifier 1.5m from bed headboard',
        why: 'Creates a clean-air breathing envelope during 8 hours of nocturnal respiration.',
        impact: 'Keeps sleep PM2.5 < 15 µg/m³',
      },
      {
        title: 'Apply silicone weatherstripping tape to sliding window jambs',
        why: 'Stops micro-gaps through which cold outdoor winter smog infiltrates.',
        impact: '-45% outdoor smoke leakage',
      },
      {
        title: 'Wet-mop tiled or wooden floors daily instead of broom sweeping',
        why: 'Dry sweeping resuspends heavy toxic metal dust back into breathing height.',
        impact: '-78% dust resuspension',
      },
    ],
    kids: [
      {
        title: 'Elevate child bed frame at least 45cm off the floor',
        why: 'Settled PM10 dust accumulates heavily in the lowest 30cm floor air layer.',
        impact: 'Reduces nighttime particle dose',
      },
      {
        title: 'Avoid incense sticks (agarbatti) and mosquito coils in bedroom',
        why: 'One mosquito coil burning generates PM2.5 equivalent to 75–100 cigarettes.',
        impact: 'Prevents childhood bronchial triggers',
      },
      {
        title: 'Build a DIY Corsi-Rosenthal Box Air Cleaner',
        why: 'Four MERV-13 furnace filters taped to a 20" box fan deliver 450 CFM CADR at low cost.',
        impact: 'Budget HEPA-equivalent power',
      },
    ],
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900 dark:text-white tracking-tight">
              Indoor Air Lab
            </h1>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-forest-800 text-emerald-800 dark:text-mint-100">
              Sanctuary Protocols
            </span>
          </div>
          <p className="text-xs sm:text-sm text-forest-700/80 dark:text-gray-400 mt-1">
            Turn your home into a fortified clean-air sanctuary with room checklists, AI photo scanning, and mask guidance.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1 bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-1 rounded-2xl shadow-subtle overflow-x-auto">
          {[
            { id: 'checklist', label: 'Room Checklists' },
            { id: 'homescan', label: 'AI Home Scan (Photo)' },
            { id: 'masks', label: 'Mask & Respirator Guide' },
            { id: 'myths', label: 'Plant Myths vs Facts' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-colors shrink-0 ${
                activeTab === t.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-forest-50 dark:hover:bg-forest-800/40'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. ROOM CHECKLISTS */}
      {activeTab === 'checklist' && (
        <div className="space-y-5">
          {/* Room Selector */}
          <div className="flex items-center gap-2">
            {[
              { id: 'kitchen', label: 'Kitchen & Cooking' },
              { id: 'bedroom', label: 'Master Bedroom' },
              { id: 'kids', label: "Children's Room" },
            ].map((r) => (
              <button
                key={r.id}
                onClick={() => setActiveRoom(r.id as any)}
                className={`px-4 py-2 text-xs font-semibold rounded-2xl transition-all ${
                  activeRoom === r.id
                    ? 'bg-forest-900 dark:bg-forest-100 text-white dark:text-forest-900 shadow-sm'
                    : 'bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border text-gray-600 dark:text-gray-300 hover:bg-forest-50'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {checklistData[activeRoom].map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-2 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <h4 className="font-bold text-sm text-forest-900 dark:text-white">{item.title}</h4>
                  </div>
                  <p className="text-xs text-forest-700/90 dark:text-gray-300 leading-relaxed mb-3">
                    {item.why}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-surface-light-border dark:border-surface-dark-border text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  Impact: {item.impact}
                </div>
              </div>
            ))}
          </div>

          {/* Corsi-Rosenthal Box DIY Spotlight */}
          <div className="p-6 rounded-3xl bg-emerald-950 text-white border border-emerald-800/60 shadow-card flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Low-Cost Clean Air Engineering
              </span>
              <h3 className="text-xl font-bold">The Corsi-Rosenthal Box Air Filter</h3>
              <p className="text-xs text-gray-300 max-w-xl leading-relaxed">
                By duct-taping four standard 20x20 MERV-13 furnace filters into a cube with a 20-inch box fan pulling air upwards, you achieve 450+ CFM Clean Air Delivery Rate (CADR)—beating commercial purifiers costing 5x as much.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-black/40 border border-emerald-800/50 text-center shrink-0">
              <span className="text-3xl font-extrabold text-emerald-400">85%</span>
              <span className="text-xs block text-gray-300 mt-1">Aerosol Removal in 30 Mins</span>
            </div>
          </div>
        </div>
      )}

      {/* 2. AI HOME SCAN */}
      {activeTab === 'homescan' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Upload card */}
          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
            <div>
              <h3 className="font-bold text-base text-forest-900 dark:text-white">
                Upload Room or Kitchen Photo
              </h3>
              <p className="text-xs text-forest-700/80 dark:text-gray-400 mt-1">
                Gemini Vision inspects visible stove setups, ventilation gaps, unvented heaters, and dust reservoirs.
              </p>
            </div>

            <label className="border-2 border-dashed border-gray-300 dark:border-forest-800 rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-emerald-500 transition-colors bg-gray-50 dark:bg-surface-dark">
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="max-h-48 rounded-xl object-cover mb-2" />
              ) : (
                <Camera className="w-10 h-10 text-emerald-600 mb-2 opacity-80" />
              )}
              <span className="text-xs font-bold text-forest-900 dark:text-white">
                {imagePreview ? 'Click to Change Photo' : 'Upload Kitchen / Living Room Photo'}
              </span>
              <span className="text-[10px] text-gray-400 mt-1">PNG, JPG up to 10MB</span>
            </label>

            {isScanning && (
              <div className="p-3 rounded-2xl bg-forest-50 dark:bg-forest-950/40 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin text-emerald-500" />
                <span>Running Gemini Vision indoor hazard detection...</span>
              </div>
            )}
          </div>

          {/* Scan Results */}
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-light-border dark:border-surface-dark-border">
              <h3 className="font-bold text-base text-forest-900 dark:text-white">Inspection Findings</h3>
              {scanResult && (
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-forest-800 dark:text-mint-100">
                  Indoor Cleanliness Score: {scanResult.overallIndoorScore}/100
                </span>
              )}
            </div>

            {scanResult ? (
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-800/40 text-xs">
                  <span className="font-bold text-emerald-900 dark:text-emerald-200 block mb-0.5">
                    Top Priority Action:
                  </span>
                  <p className="text-emerald-800 dark:text-emerald-300">{scanResult.topRecommendation}</p>
                </div>

                <div className="space-y-2.5">
                  {scanResult.hazardsFound.map((h: any, i: number) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-gray-50 dark:bg-surface-dark border border-surface-light-border dark:border-surface-dark-border flex flex-col justify-between gap-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-forest-900 dark:text-white">
                          {h.source}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            h.risk === 'High'
                              ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                          }`}
                        >
                          {h.risk} Risk
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-300">{h.fix}</p>
                      <div className="text-[10px] font-semibold text-emerald-600 pt-1">
                        Expected Reduction: {h.pmImpact}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="py-20 text-center text-gray-400 space-y-2">
                <Camera className="w-8 h-8 mx-auto opacity-30 text-emerald-500" />
                <p className="text-xs">Upload a room or kitchen photo to receive an AI-powered prioritized hazard mitigation list.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. MASK & RESPIRATOR GUIDE */}
      {activeTab === 'masks' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* N95 / FFP2 */}
            <div className="p-6 rounded-3xl bg-white dark:bg-surface-dark-card border-2 border-emerald-500 shadow-card flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-forest-800 dark:text-mint-100 uppercase">
                  Gold Standard for Smog
                </span>
                <h4 className="text-base font-extrabold text-forest-900 dark:text-white mt-2 mb-1">
                  N95 / FFP2 / KN95 Respirator
                </h4>
                <p className="text-xs text-forest-700/80 dark:text-gray-300 leading-relaxed mb-4">
                  Constructed from electrostatic melt-blown polymer fibers. Filters &ge;95% of 0.3-micron fine combustion aerosols (PM2.5, diesel exhaust, fly ash).
                </p>
              </div>
              <div className="pt-3 border-t border-surface-light-border dark:border-surface-dark-border text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                ✓ Mandatory whenever AQI exceeds 150
              </div>
            </div>

            {/* Surgical Mask */}
            <div className="p-6 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-card flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 uppercase">
                  Partial Protection Only
                </span>
                <h4 className="text-base font-extrabold text-forest-900 dark:text-white mt-2 mb-1">
                  3-Ply Surgical Mask
                </h4>
                <p className="text-xs text-forest-700/80 dark:text-gray-300 leading-relaxed mb-4">
                  Designed for fluid splash control. Because edges have loose gaps, air bypasses the filter material. Blocks only coarse dust (&gt;10 µm); passes ~70% of PM2.5.
                </p>
              </div>
              <div className="pt-3 border-t border-surface-light-border dark:border-surface-dark-border text-xs font-semibold text-amber-700 dark:text-amber-300">
                ⚠️ Insufficient for severe winter smog
              </div>
            </div>

            {/* Cloth Mask / Bandana */}
            <div className="p-6 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border shadow-card flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 uppercase">
                  Ineffective Against PM2.5
                </span>
                <h4 className="text-base font-extrabold text-forest-900 dark:text-white mt-2 mb-1">
                  Cloth Mask / Bandana / Scarf
                </h4>
                <p className="text-xs text-forest-700/80 dark:text-gray-300 leading-relaxed mb-4">
                  Woven fabric pore sizes exceed 50–100 microns. Fine combustion particles (PM2.5) glide straight through gaps. Creates false sense of security.
                </p>
              </div>
              <div className="pt-3 border-t border-surface-light-border dark:border-surface-dark-border text-xs font-semibold text-rose-700 dark:text-rose-300">
                ✕ Zero protection against alveolar particles
              </div>
            </div>
          </div>

          {/* Fit Check Steps */}
          <div className="p-6 rounded-3xl bg-forest-50 dark:bg-forest-950/40 border border-forest-100 dark:border-forest-800/40 space-y-3">
            <h4 className="font-bold text-sm text-forest-900 dark:text-white">
              The 3-Step N95 Seal Check Protocol
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white dark:bg-surface-dark-card rounded-xl">
                <span className="font-bold text-emerald-600 block mb-1">1. Nose Clip Molding</span>
                <p className="text-gray-600 dark:text-gray-300">Use both index fingers to pinch metal bridge firmly down over the nose ridge. Never pinch with one hand.</p>
              </div>
              <div className="p-3 bg-white dark:bg-surface-dark-card rounded-xl">
                <span className="font-bold text-emerald-600 block mb-1">2. Positive Pressure Check</span>
                <p className="text-gray-600 dark:text-gray-300">Cup hands over mask surface and exhale sharply. If air leaks out along eye or cheek edges, re-adjust headband tension.</p>
              </div>
              <div className="p-3 bg-white dark:bg-surface-dark-card rounded-xl">
                <span className="font-bold text-emerald-600 block mb-1">3. Negative Pressure Check</span>
                <p className="text-gray-600 dark:text-gray-300">Inhale deeply. The center of the respirator should collapse inward slightly, proving no perimeter perimeter leakage.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. PLANT MYTHS VS FACTS */}
      {activeTab === 'myths' && (
        <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-5">
          <div>
            <h3 className="font-bold text-base text-forest-900 dark:text-white">
              The Science of Indoor Houseplants: Myths vs Peer-Reviewed Evidence
            </h3>
            <p className="text-xs text-forest-700/80 dark:text-gray-400 mt-1">
              Based on environmental engineering analyses (Waring et al., <em>Journal of Exposure Science & Environmental Epidemiology</em>).
            </p>
          </div>

          <div className="space-y-3 text-xs leading-relaxed">
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/50 dark:border-amber-800/40">
              <span className="font-bold text-amber-900 dark:text-amber-200 block mb-1">
                Myth: "Placing 3 Snake Plants in your living room filters out winter smog."
              </span>
              <p className="text-amber-800 dark:text-gray-300">
                <strong>Scientific Reality:</strong> The famous 1989 NASA clean-air study was conducted inside sealed 1-cubic-meter Plexiglas chambers without natural building ventilation. In real urban homes, normal air exchange replaces room air every 1–2 hours—overpowering plant phytoremediation by 100x to 1,000x. You would require between 10 to 100 plants per square meter to match a basic HEPA purifier.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/50 dark:border-emerald-800/40">
              <span className="font-bold text-emerald-900 dark:text-emerald-200 block mb-1">
                Fact: What Houseplants Actually Do Positively
              </span>
              <p className="text-emerald-800 dark:text-gray-300">
                Plants increase indoor relative humidity slightly (helpful during dry cold winter smog that irritates throat membranes) and deliver demonstrated psychological stress-reduction benefits. However, for <strong>PM2.5 particulate filtration</strong>, mechanical HEPA filters remain non-negotiable.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

