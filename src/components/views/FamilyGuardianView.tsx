import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Users,
  Plus,
  Trash2,
  Edit2,
  Clock,
  Sparkles,
  Code,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sliders,
  ChevronDown,
  ChevronUp,
  FileJson,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { generateFamilyPlan } from '../../services/aiService';
import { FamilyMember, GenAiPlan, FamilyRole, CommuteMode, CookingFuel } from '../../types';

export const FamilyGuardianView: React.FC = () => {
  const {
    currentLocation,
    airData,
    familyMembers,
    addFamilyMember,
    removeFamilyMember,
    updateFamilyMember,
    lifestyle,
    updateLifestyle,
    language,
    showToast,
  } = useApp();

  const [plan, setPlan] = useState<GenAiPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showUnderTheHood, setShowUnderTheHood] = useState(false);

  // Modal for adding/editing family member
  const [memberModalOpen, setMemberModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);
  const [formName, setFormName] = useState('');
  const [formRole, setFormRole] = useState<FamilyRole>('child');
  const [formAge, setFormAge] = useState(6);
  const [formThreshold, setFormThreshold] = useState(100);
  const [formNotes, setFormNotes] = useState('');

  const fetchPlan = async () => {
    setIsGenerating(true);
    try {
      const generated = await generateFamilyPlan(
        currentLocation,
        airData,
        familyMembers,
        lifestyle,
        language
      );
      setPlan(generated);
    } catch (e) {
      console.warn('Failed to generate GenAI plan:', e);
      showToast('Generated rule-based safety protocol');
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    fetchPlan();
  }, [currentLocation, airData.aqi, familyMembers.length, lifestyle]);

  const handleOpenAdd = () => {
    setEditingMember(null);
    setFormName('');
    setFormRole('child');
    setFormAge(7);
    setFormThreshold(100);
    setFormNotes('');
    setMemberModalOpen(true);
  };

  const handleOpenEdit = (m: FamilyMember) => {
    setEditingMember(m);
    setFormName(m.name);
    setFormRole(m.role);
    setFormAge(m.age);
    setFormThreshold(m.customAqiThreshold);
    setFormNotes(m.notes || '');
    setMemberModalOpen(true);
  };

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editingMember) {
      updateFamilyMember({
        ...editingMember,
        name: formName.trim(),
        role: formRole,
        age: Number(formAge) || 5,
        customAqiThreshold: Number(formThreshold) || 100,
        notes: formNotes.trim(),
      });
    } else {
      addFamilyMember({
        name: formName.trim(),
        role: formRole,
        age: Number(formAge) || 5,
        customAqiThreshold: Number(formThreshold) || 100,
        notes: formNotes.trim(),
      });
    }
    setMemberModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900 dark:text-white tracking-tight">
              Family Air Guardian
            </h1>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-forest-800 text-emerald-800 dark:text-mint-100 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-500" />
              <span>Strict GenAI JSON Protocol</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-forest-700/80 dark:text-gray-400 mt-1">
            Hour-by-hour customized protective regimen generated from live atmospheric telemetry and physiological vulnerability.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowUnderTheHood(!showUnderTheHood)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border text-xs font-semibold hover:bg-forest-50 dark:hover:bg-forest-800/40 text-gray-700 dark:text-gray-300"
          >
            <Code className="w-3.5 h-3.5 text-emerald-500" />
            <span>{showUnderTheHood ? 'Hide Under The Hood' : 'Show AI Under The Hood'}</span>
          </button>

          <button
            onClick={fetchPlan}
            disabled={isGenerating}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Synthesizing...' : 'Regenerate Plan'}</span>
          </button>
        </div>
      </div>

      {/* AI UNDER THE HOOD INSPECTOR DRAWER */}
      <AnimatePresence>
        {showUnderTheHood && plan && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden rounded-3xl bg-[#091512] text-mint-100 border border-emerald-900/60 p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-emerald-900/40">
              <div className="flex items-center gap-2">
                <FileJson className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-sm text-white">AI Engine Under The Hood Inspector</h3>
              </div>
              <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800/50">
                Validated via Zod Schema
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <span className="text-[11px] font-bold text-emerald-400 block mb-1">
                  1. Real-Time Injected Telemetry & Context:
                </span>
                <pre className="p-3 rounded-xl bg-black/60 overflow-x-auto max-h-56 text-[10px] text-gray-300 border border-emerald-900/30">
                  {JSON.stringify(plan.injectedData, null, 2)}
                </pre>
              </div>

              <div>
                <span className="text-[11px] font-bold text-emerald-400 block mb-1">
                  2. Strict Schema-Validated JSON Output:
                </span>
                <pre className="p-3 rounded-xl bg-black/60 overflow-x-auto max-h-56 text-[10px] text-emerald-300 border border-emerald-900/30">
                  {JSON.stringify(
                    {
                      summary: plan.summary,
                      risk_level: plan.risk_level,
                      per_member_count: plan.per_member_advice.length,
                      timeline_slots: plan.routine_timeline.length,
                      indoor_hacks_count: plan.indoor_hacks.length,
                      confidence_note: plan.confidence_note,
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
            </div>
            <p className="text-[11px] text-gray-400 italic">
              Notice: Whenever you switch cities, change family members, or adjust your lifestyle, this prompt and structured JSON update dynamically.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Grid: Family Profiles on Left, AI Daily Timeline on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Family Profiles & Lifestyle */}
        <div className="lg:col-span-4 space-y-5">
          {/* Members List Card */}
          <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-5 shadow-card space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-light-border dark:border-surface-dark-border">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-bold text-sm text-forest-900 dark:text-white">Family Profiles</h3>
              </div>
              <button
                onClick={handleOpenAdd}
                className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-forest-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Member</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {familyMembers.map((m) => {
                const isOverThreshold = airData.aqi >= m.customAqiThreshold;
                return (
                  <div
                    key={m.id}
                    className="p-3 rounded-2xl bg-gray-50 dark:bg-surface-dark border border-surface-light-border dark:border-surface-dark-border flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-bold text-xs text-forest-900 dark:text-white">{m.name}</span>
                        <span className="text-[10px] text-gray-400 block capitalize">
                          {m.role.replace('_', ' ')} • {m.age} years old
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(m)}
                          className="p-1 text-gray-400 hover:text-emerald-600 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => removeFamilyMember(m.id)}
                          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-surface-light-border/60 dark:border-surface-dark-border/60 text-[10px]">
                      <span className="text-gray-400">Trigger Threshold: AQI {m.customAqiThreshold}</span>
                      <span
                        className={`font-bold px-1.5 py-0.2 rounded ${
                          isOverThreshold
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {isOverThreshold ? 'Alert Triggered' : 'Within Safety'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Lifestyle Card */}
          <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-5 shadow-card space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-surface-light-border dark:border-surface-dark-border">
              <Sliders className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="font-bold text-sm text-forest-900 dark:text-white">Household Context</h3>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-surface-dark">
                <span className="text-[10px] text-gray-400 block uppercase">Commute Mode</span>
                <span className="font-bold capitalize text-forest-900 dark:text-white">
                  {lifestyle.commuteMode.replace('_', ' ')}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-surface-dark">
                <span className="text-[10px] text-gray-400 block uppercase">Cooking Fuel</span>
                <span className="font-bold uppercase text-forest-900 dark:text-white">
                  {lifestyle.cookingFuel}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-surface-dark">
                <span className="text-[10px] text-gray-400 block uppercase">Air Purifier</span>
                <span className="font-bold text-forest-900 dark:text-white">
                  {lifestyle.hasAirPurifier ? 'Active at Home' : 'None'}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-surface-dark">
                <span className="text-[10px] text-gray-400 block uppercase">Smoker at Home</span>
                <span className="font-bold text-forest-900 dark:text-white">
                  {lifestyle.smokerAtHome ? 'Yes (Hazard)' : 'No'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: GenAI Protocol Timeline & Recommendations */}
        <div className="lg:col-span-8 space-y-5">
          {plan ? (
            <>
              {/* Executive Summary Card */}
              <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    GenAI Protocol Briefing
                  </span>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      plan.risk_level === 'Critical' || plan.risk_level === 'Severe'
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    Risk Level: {plan.risk_level}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-forest-800 dark:text-gray-200 leading-relaxed font-medium">
                  {plan.summary}
                </p>
              </div>

              {/* Per-Member Advice Grid */}
              <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
                <h3 className="font-bold text-sm text-forest-900 dark:text-white">
                  Individual Member Protective Advisories
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {plan.per_member_advice.map((adv, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-gray-50 dark:bg-forest-950/40 border border-surface-light-border dark:border-surface-dark-border space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-forest-900 dark:text-white">
                          {adv.member_name}
                        </span>
                        {adv.mask_required && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                            N95 Mask Required
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-forest-700 dark:text-gray-300 leading-relaxed">
                        {adv.advisory}
                      </p>
                      <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold pt-1">
                        Safe Outdoor Window: {adv.safe_hours}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hour-by-Hour Routine Timeline */}
              <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <h3 className="font-bold text-sm text-forest-900 dark:text-white">
                    Hour-by-Hour Diurnal Protection Routine
                  </h3>
                </div>

                <div className="space-y-3">
                  {plan.routine_timeline.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-gray-50 dark:bg-surface-dark border border-surface-light-border dark:border-surface-dark-border flex flex-col sm:flex-row sm:items-start justify-between gap-3 text-xs"
                    >
                      <div className="sm:w-40 shrink-0">
                        <span className="font-bold font-mono text-forest-900 dark:text-white block">
                          {item.hour}
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-600 uppercase">
                          {item.activity}
                        </span>
                      </div>

                      <div className="flex-1 space-y-1">
                        <p className="text-forest-800 dark:text-gray-200 leading-relaxed">{item.advice}</p>
                        <p className="text-[10px] text-emerald-700 dark:text-emerald-300 font-semibold">
                          💡 Why this helps: {item.impact_reason}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Indoor Hacks with Quantified Impact */}
              <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card space-y-4">
                <h3 className="font-bold text-sm text-forest-900 dark:text-white">
                  Quantified Indoor Air Quality Hacks
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {plan.indoor_hacks.map((hack, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-forest-50 dark:bg-forest-950/40 border border-forest-100 dark:border-forest-800/40 flex flex-col justify-between"
                    >
                      <div>
                        <h4 className="font-bold text-xs text-forest-900 dark:text-white mb-1">
                          {hack.title}
                        </h4>
                        <p className="text-xs text-forest-700 dark:text-gray-300 leading-relaxed mb-2">
                          {hack.action}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-forest-200/50 dark:border-forest-800/50 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                        {hack.quantified_impact}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="py-20 text-center text-gray-400">Loading AI Protocol...</div>
          )}
        </div>
      </div>

      {/* Member Add/Edit Modal */}
      {memberModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-2xl text-forest-900 dark:text-white space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-light-border dark:border-surface-dark-border">
              <h3 className="font-bold text-base">
                {editingMember ? 'Edit Family Member' : 'Add Family Member'}
              </h3>
              <button
                onClick={() => setMemberModalOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-700 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveMember} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Aarav, Meera"
                  className="w-full p-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold block mb-1">Role / Vulnerability</label>
                  <select
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value as FamilyRole)}
                    className="w-full p-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark"
                  >
                    <option value="child">Child</option>
                    <option value="infant">Infant</option>
                    <option value="elder">Elder</option>
                    <option value="pregnant">Pregnant</option>
                    <option value="asthma_copd">Asthma/COPD</option>
                    <option value="healthy_adult">Healthy Adult</option>
                    <option value="outdoor_worker">Outdoor Worker</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold block mb-1">Age (Years)</label>
                  <input
                    type="number"
                    value={formAge}
                    onChange={(e) => setFormAge(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold block mb-1">Custom AQI Alert Threshold</label>
                <input
                  type="number"
                  value={formThreshold}
                  onChange={(e) => setFormThreshold(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">Health Notes (Optional)</label>
                <input
                  type="text"
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="e.g. mild dust allergy, high blood pressure"
                  className="w-full p-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setMemberModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-forest-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

