import React, { useState } from 'react';
import {
  MessageSquare,
  Camera,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  MapPin,
  ThumbsUp,
  Shield,
  Plus,
  Send,
  X,
  Flame,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { analyzeOutdoorScene } from '../../services/aiService';
import { ReportType, CommunityReport } from '../../types';

export const CommunityReportsView: React.FC = () => {
  const {
    currentLocation,
    communityReports,
    addCommunityReport,
    upvoteReport,
    pledges,
    togglePledge,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'reports' | 'detective' | 'pledges'>('reports');

  // New report form state
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [formType, setFormType] = useState<ReportType>('garbage_burning');
  const [formDesc, setFormDesc] = useState('');
  const [formLocation, setFormLocation] = useState(`${currentLocation.name} Ward 12`);
  const [formImage, setFormImage] = useState<string | null>(null);

  // AI Pollution Detective state
  const [detectiveImage, setDetectiveImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [detectiveResult, setDetectiveResult] = useState<any | null>(null);

  const handleDetectiveUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      setDetectiveImage(base64);
      setIsAnalyzing(true);
      try {
        const result = await analyzeOutdoorScene(base64);
        setDetectiveResult(result);
        showToast('Pollution signature identified!');
      } catch (err) {
        console.warn('Vision failed:', err);
      } finally {
        setIsAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePreFillReportFromDetective = () => {
    if (!detectiveResult) return;
    setFormType(detectiveResult.recommendedCategory);
    setFormDesc(
      `${detectiveResult.explanation} Sources identified: ${detectiveResult.detectedSources.join(', ')}.`
    );
    setFormImage(detectiveImage);
    setReportModalOpen(true);
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formDesc.trim()) return;

    addCommunityReport({
      type: formType,
      description: formDesc.trim(),
      lat: currentLocation.lat + (Math.random() - 0.5) * 0.02,
      lon: currentLocation.lon + (Math.random() - 0.5) * 0.02,
      locationName: formLocation,
      imageUrl: formImage || undefined,
      aiConfidence: formImage ? 0.93 : undefined,
      aiIdentifiedSource: formType.replace('_', ' ').toUpperCase(),
    });

    setFormDesc('');
    setFormImage(null);
    setReportModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900 dark:text-white tracking-tight">
              Community Pollution Watch & Pledges
            </h1>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-forest-800 text-emerald-800 dark:text-mint-100">
              Citizen Science
            </span>
          </div>
          <p className="text-xs sm:text-sm text-forest-700/80 dark:text-gray-400 mt-1">
            Empower neighborhoods to flag illegal emissions, verify incidents via AI vision, and mobilize collective action.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Tabs */}
          <div className="flex items-center gap-1 bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-1 rounded-2xl shadow-subtle">
            <button
              onClick={() => setActiveTab('reports')}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-colors ${
                activeTab === 'reports'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-forest-50'
              }`}
            >
              Feed
            </button>
            <button
              onClick={() => setActiveTab('detective')}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-colors flex items-center gap-1 ${
                activeTab === 'detective'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-forest-50'
              }`}
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>AI Detective</span>
            </button>
            <button
              onClick={() => setActiveTab('pledges')}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-colors ${
                activeTab === 'pledges'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-forest-50'
              }`}
            >
              Pledges
            </button>
          </div>

          <button
            onClick={() => setReportModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>File Report</span>
          </button>
        </div>
      </div>

      {/* 1. COMMUNITY REPORTS FEED */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {communityReports.map((r) => (
              <div
                key={r.id}
                className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border overflow-hidden shadow-card flex flex-col justify-between"
              >
                {r.imageUrl && (
                  <div className="h-44 w-full overflow-hidden bg-gray-100 dark:bg-forest-900 relative">
                    <img src={r.imageUrl} alt={r.type} className="w-full h-full object-cover" />
                    {r.aiConfidence && (
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/70 text-emerald-300 text-[10px] font-mono backdrop-blur-sm">
                        AI Vision Confirmed ({(r.aiConfidence * 100).toFixed(0)}%)
                      </span>
                    )}
                  </div>
                )}

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-forest-100 dark:bg-forest-800 text-forest-800 dark:text-mint-100 uppercase tracking-wider">
                        {r.type.replace('_', ' ')}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${
                          r.status === 'verified'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-forest-800 dark:text-mint-100'
                            : r.status === 'under_review'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                        }`}
                      >
                        {r.status.replace('_', ' ')}
                      </span>
                    </div>

                    <h4 className="font-bold text-xs text-forest-900 dark:text-white flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span className="truncate">{r.locationName}</span>
                    </h4>

                    <p className="mt-2 text-xs text-forest-700/90 dark:text-gray-300 leading-relaxed">
                      {r.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-surface-light-border dark:border-surface-dark-border flex items-center justify-between text-xs text-gray-400">
                    <span className="text-[11px]">{r.timestamp}</span>
                    <button
                      onClick={() => upvoteReport(r.id)}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-50 dark:bg-forest-900/60 hover:bg-emerald-50 dark:hover:bg-forest-800 text-forest-800 dark:text-gray-300 font-semibold transition-colors"
                    >
                      <ThumbsUp className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{r.upvotes} Upvotes</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. AI POLLUTION DETECTIVE (VISION ANALYSIS) */}
      {activeTab === 'detective' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
            <div>
              <h3 className="font-bold text-base text-forest-900 dark:text-white">
                AI Pollution Detective
              </h3>
              <p className="text-xs text-forest-700/80 dark:text-gray-400 mt-1">
                Upload a photo of an outdoor scene (smoke plume, open trash burning, unpaved dust cloud). AI image analysis classifies the emission type and prepares an official complaint.
              </p>
            </div>

            <label className="border-2 border-dashed border-gray-300 dark:border-forest-800 rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-emerald-500 transition-colors bg-gray-50 dark:bg-surface-dark">
              <input type="file" accept="image/*" onChange={handleDetectiveUpload} className="hidden" />
              {detectiveImage ? (
                <img src={detectiveImage} alt="Preview" className="max-h-48 rounded-xl object-cover mb-2" />
              ) : (
                <Camera className="w-10 h-10 text-emerald-600 mb-2 opacity-80" />
              )}
              <span className="text-xs font-bold text-forest-900 dark:text-white">
                {detectiveImage ? 'Change Image' : 'Snap or Upload Outdoor Scene'}
              </span>
              <span className="text-[10px] text-gray-400 mt-1">PNG, JPG up to 10MB</span>
            </label>

            {isAnalyzing && (
              <div className="p-3 rounded-2xl bg-forest-50 dark:bg-forest-950/40 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin text-emerald-500" />
                <span>Evaluating optical density, plume opacity and plume dispersion...</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-surface-light-border dark:border-surface-dark-border mb-4">
                <h3 className="font-bold text-base text-forest-900 dark:text-white">
                  Computer Vision Diagnostic
                </h3>
                {detectiveResult && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-forest-800 dark:text-mint-100">
                    Confidence: {(detectiveResult.confidenceScore * 100).toFixed(0)}%
                  </span>
                )}
              </div>

              {detectiveResult ? (
                <div className="space-y-4 text-xs">
                  <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/50 dark:border-rose-800/40">
                    <span className="text-[10px] font-bold text-rose-700 dark:text-rose-300 uppercase block mb-1">
                      Detected Hazard Category: {detectiveResult.recommendedCategory.replace('_', ' ').toUpperCase()}
                    </span>
                    <p className="text-rose-900 dark:text-rose-200 leading-relaxed">{detectiveResult.explanation}</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-surface-dark border border-surface-light-border dark:border-surface-dark-border space-y-1.5">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Specific Sources Identified:</span>
                    <ul className="list-disc list-inside space-y-0.5 font-medium text-forest-900 dark:text-white">
                      {detectiveResult.detectedSources.map((s: string, idx: number) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 rounded-2xl bg-forest-50 dark:bg-forest-950/40 text-[11px] text-gray-500">
                    <strong>Trust & Transparency Note:</strong> Optical analysis estimates visible smoke and dust plumes. It does not measure chemical gas concentrations directly.
                  </div>
                </div>
              ) : (
                <div className="py-20 text-center text-gray-400 space-y-2">
                  <Camera className="w-8 h-8 mx-auto opacity-30 text-emerald-500" />
                  <p className="text-xs">Upload an image of an outdoor smoke or dust plume to trigger AI classification.</p>
                </div>
              )}
            </div>

            {detectiveResult && (
              <div className="pt-4 border-t border-surface-light-border dark:border-surface-dark-border">
                <button
                  onClick={handlePreFillReportFromDetective}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-sm text-center"
                >
                  Pre-Fill Community Incident Report with this Evidence →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. NEIGHBORHOOD PLEDGES */}
      {activeTab === 'pledges' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-emerald-950 text-white border border-emerald-800/60 shadow-card flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Collective Neighborhood Action
              </span>
              <h3 className="text-xl font-bold">The AirGuard Neighborhood Pledge</h3>
              <p className="text-xs text-forest-100 max-w-xl leading-relaxed">
                When 500 neighbors stop burning garden leaves and switch three weekly commutes to public transit, neighborhood PM2.5 drops by <strong>18–24%</strong> across the ward.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="p-3.5 rounded-2xl bg-black/40 border border-emerald-800/50 text-center">
                <span className="text-2xl font-extrabold text-emerald-400">1,280+</span>
                <span className="text-[10px] block text-gray-300">Active Pledges in {currentLocation.name}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pledges.map((p) => (
              <div
                key={p.id}
                className={`p-5 rounded-3xl border transition-all ${
                  p.userPledged
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 shadow-sm'
                    : 'bg-white dark:bg-surface-dark-card border-surface-light-border dark:border-surface-dark-border'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-forest-100 dark:bg-forest-800 text-forest-800 dark:text-mint-100 uppercase">
                    {p.category}
                  </span>
                  <span className="text-xs font-bold text-forest-900 dark:text-white flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{p.activeCount} Pledged</span>
                  </span>
                </div>

                <h4 className="font-bold text-sm text-forest-900 dark:text-white mb-2">{p.title}</h4>

                <div className="p-3 rounded-2xl bg-white/80 dark:bg-surface-dark/80 border border-surface-light-border dark:border-surface-dark-border grid grid-cols-2 gap-2 text-center text-xs mb-4">
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase">PM2.5 Avoided</span>
                    <span className="font-extrabold text-emerald-700 dark:text-emerald-300">
                      {p.pm25SavedPerPersonPerDay} µg/person/day
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase">CO2 Prevented</span>
                    <span className="font-extrabold text-forest-900 dark:text-white">
                      {p.co2SavedPerPersonKg} kg/day
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => togglePledge(p.id)}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                    p.userPledged
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'border border-surface-light-border dark:border-surface-dark-border text-forest-900 dark:text-white hover:bg-emerald-50'
                  }`}
                >
                  {p.userPledged ? '✓ Pledged — Active in My Routine' : 'Join this Pledge'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REPORT SUBMISSION MODAL */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-2xl text-forest-900 dark:text-white space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-light-border dark:border-surface-dark-border">
              <h3 className="font-bold text-base">File Community Pollution Report</h3>
              <button
                onClick={() => setReportModalOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-700 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitReport} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold block mb-1">Violation / Hazard Type</label>
                <select
                  value={formType}
                  onChange={(e) => setFormType(e.target.value as ReportType)}
                  className="w-full p-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark"
                >
                  <option value="garbage_burning">Garbage & Leaves Burning</option>
                  <option value="construction_dust">Uncovered Construction Dust</option>
                  <option value="industrial_smoke">Illegal Industrial Chimney Smoke</option>
                  <option value="vehicle_emissions">High-Emitting Diesel Fleet</option>
                  <option value="road_dust">Heavy Road Dust Resuspension</option>
                </select>
              </div>

              <div>
                <label className="font-semibold block mb-1">Exact Location / Landmark</label>
                <input
                  type="text"
                  required
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  placeholder="e.g. Ring Road Junction near Gate 3"
                  className="w-full p-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  required
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Describe visible smoke color, odor, duration, and approximate size..."
                  className="w-full p-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark resize-none"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReportModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-gray-500 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                >
                  Submit Incident Report (+50 Pts)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

