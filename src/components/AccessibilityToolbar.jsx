import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Eye,
  Type,
  Zap,
  Activity,
  Volume2,
  RotateCcw,
  Check,
  Sliders,
  Sparkles,
  ShieldCheck,
  Palette,
  Moon,
  Bike,
  Package,
  Store,
  UserCheck,
  CheckCircle2,
  RefreshCw,
  Minus,
  Plus,
  BookOpen,
  Globe,
  Lock
} from 'lucide-react';

const ToggleSwitch = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
      checked ? 'bg-cyan-400' : 'bg-slate-700'
    }`}
  >
    <span
      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow transition duration-200 ${
        checked ? 'translate-x-5' : 'translate-x-0'
      }`}
    />
  </button>
);

export const AccessibilityToolbar = ({ isOpen, onClose }) => {
  const {
    theme,
    setTheme,
    sectorColors = {},
    activeSectorKey,
    updateSectorColor,
    applySectorPreset,
    resetSectorColors,
    ACCESSIBILITY_THEMES = [],
    SECTOR_PALETTE_PRESETS = [],
    fontSize,
    setFontSize,
    fontScale = 100,
    changeFontScale,
    stepFontScale,
    fontFamily = 'standard',
    setFontFamily,
    enhancedLineHeight = false,
    setEnhancedLineHeight,
    highTextWeight = false,
    setHighTextWeight,
    resetTypography,
    FONT_SIZE_PRESETS = [],
    reducedMotion,
    setReducedMotion,
    soundAlerts,
    setSoundAlerts,
    hapticAlerts,
    setHapticAlerts,
    flashAlerts,
    setFlashAlerts,
    triggerVisualAlert,
    speakText,
    language = 'en',
    setLanguage,
    SUPPORTED_LANGUAGES = []
  } = useApp();

  const [activeTab, setActiveTab] = useState('display');
  const [selectedSectorId, setSelectedSectorId] = useState(activeSectorKey || 'rider');

  if (!isOpen) return null;

  const getContrastColor = (hex) => {
    if (!hex || typeof hex !== 'string') return '#ffffff';
    let cleanHex = hex.replace('#', '').trim();
    if (cleanHex.length === 8) cleanHex = cleanHex.substring(0, 6);
    if (cleanHex.length !== 6 && cleanHex.length !== 3) return '#ffffff';
    const fullHex = cleanHex.length === 3
      ? cleanHex.split('').map((c) => c + c).join('')
      : cleanHex;
    const r = parseInt(fullHex.substring(0, 2), 16);
    const g = parseInt(fullHex.substring(2, 4), 16);
    const b = parseInt(fullHex.substring(4, 6), 16);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 128 ? '#020617' : '#ffffff';
  };

  const QUICK_SWATCHES = [
    '#2563EB', '#0284C7', '#06B6D4', '#10B981',
    '#16A34A', '#84CC16', '#F59E0B', '#EA580C',
    '#DC2626', '#EC4899', '#8B5CF6', '#64748B'
  ];

  const QUICK_BG_SWATCHES = [
    '#081225', '#061a14', '#1c1206', '#190a14',
    '#120a22', '#090e1a', '#0a0d18', '#000000',
    '#0F172A', '#1E293B', '#140E08', '#0A0F1D'
  ];

  const SECTORS_LIST = [
    {
      id: 'rider',
      label: 'Rider Portal',
      description: 'Route cards, delivery status & rider badges',
      icon: Bike,
      accentKey: 'rider',
      defaultAccent: '#0284C7',
      bgKey: 'riderBg',
      defaultBg: '#081225'
    },
    {
      id: 'customer',
      label: 'Customer Portal',
      description: 'Order tracking, addresses & restaurant cart',
      icon: Package,
      accentKey: 'customer',
      defaultAccent: '#10B981',
      bgKey: 'customerBg',
      defaultBg: '#061a14'
    },
    {
      id: 'merchant',
      label: 'Merchant Portal',
      description: 'Kitchen queue, prep status & pickup alerts',
      icon: Store,
      accentKey: 'merchant',
      defaultAccent: '#F59E0B',
      bgKey: 'merchantBg',
      defaultBg: '#1c1206'
    },
    {
      id: 'admin',
      label: 'Admin Hub',
      description: 'System health, audit logs & fleet overview',
      icon: ShieldCheck,
      accentKey: 'admin',
      defaultAccent: '#EC4899',
      bgKey: 'adminBg',
      defaultBg: '#190a14'
    },
    {
      id: 'avatar',
      label: 'Human Sign Studio',
      description: '3D human interpreter stage & backdrop',
      icon: UserCheck,
      accentKey: 'avatar',
      defaultAccent: '#8B5CF6',
      bgKey: 'avatarBg',
      defaultBg: '#120a22'
    },
    {
      id: 'landing',
      label: 'Home Page',
      description: 'Hero backdrop, highlights & demo cards',
      icon: Sparkles,
      accentKey: 'accent',
      defaultAccent: '#06B6D4',
      bgKey: 'landingBg',
      defaultBg: '#090e1a'
    },
    {
      id: 'auth',
      label: 'Sign In Screen',
      description: 'Login, registration & quick-demo cards',
      icon: Lock,
      accentKey: 'accent',
      defaultAccent: '#06B6D4',
      bgKey: 'authBg',
      defaultBg: '#0a0d18'
    },
    {
      id: 'canvas',
      label: 'Global Fallback',
      description: 'Default background & elevated card surface',
      icon: Moon,
      accentKey: 'card',
      defaultAccent: '#1E293B',
      bgKey: 'bg',
      defaultBg: '#0F172A'
    }
  ];

  const activeSectorObj = SECTORS_LIST.find((s) => s.id === selectedSectorId) || SECTORS_LIST[0];
  const activeSecBg = sectorColors[activeSectorObj.bgKey] || activeSectorObj.defaultBg;
  const activeSecAccent = sectorColors[activeSectorObj.accentKey] || activeSectorObj.defaultAccent;
  const ActiveSectorIcon = activeSectorObj.icon;

  const TABS = [
    { id: 'display', label: 'Text & Font', sub: `${fontScale}% scale`, icon: Type, color: 'text-emerald-400' },
    { id: 'themes', label: 'Vision Modes', sub: `${ACCESSIBILITY_THEMES.length} themes`, icon: Eye, color: 'text-cyan-400' },
    { id: 'sectors', label: 'Sector Colors', sub: `${SECTORS_LIST.length} areas`, icon: Palette, color: 'text-teal-400' },
    { id: 'alerts', label: 'Sensory Alerts', sub: 'Flash & audio', icon: Zap, color: 'text-purple-400' },
    {
      id: 'language',
      label: 'Language',
      sub: SUPPORTED_LANGUAGES.find((l) => l.code === language)?.nativeName || 'English',
      icon: Globe,
      color: 'text-amber-400'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-4xl glass-panel border border-white/15 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col text-slate-100">

        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white tracking-tight">
                Accessibility & Display Studio
              </h2>
              <p className="text-xs text-slate-400">
                Adjust text size, vision contrast, portal colors, sensory alerts, and language
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition"
            aria-label="Close Studio"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Body: Sidebar + Content */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">

          {/* Left Navigation Sidebar */}
          <aside className="md:w-60 flex-shrink-0 border-b md:border-b-0 md:border-r border-white/10 bg-slate-950/40 p-3 flex md:flex-col gap-1.5 overflow-x-auto scrollbar-none">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-left transition whitespace-nowrap md:whitespace-normal ${
                    isSelected
                      ? 'bg-white/10 border border-white/15 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 flex-shrink-0 ${isSelected ? tab.color : 'text-slate-500'}`} />
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-tight">{tab.label}</div>
                    <div className="text-[11px] text-slate-400 hidden md:block truncate">{tab.sub}</div>
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Right Content Panel */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">

            {/* ==================== 1. TEXT & FONT ==================== */}
            {activeTab === 'display' && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <h3 className="text-base font-bold text-white">Text Size & Reading Comfort</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Scale all text from 80% to 200% or pick a preset for outdoor readability.
                  </p>
                </div>

                {/* Slider Card */}
                <div className="p-4 bg-slate-950/70 rounded-2xl border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">Font Scale</span>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-mono font-bold">
                        {fontScale}%
                      </span>
                      <button
                        onClick={() => changeFontScale(100)}
                        className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1 transition"
                      >
                        <RotateCcw className="w-3 h-3" /> Reset
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => stepFontScale(-10)}
                      disabled={fontScale <= 80}
                      className="p-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-200 border border-white/10 rounded-xl transition"
                      aria-label="Decrease font size"
                    >
                      <Minus className="w-4 h-4" />
                    </button>

                    <input
                      type="range"
                      min="80"
                      max="200"
                      step="5"
                      value={fontScale}
                      onChange={(e) => changeFontScale(Number(e.target.value))}
                      className="flex-1 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                    />

                    <button
                      onClick={() => stepFontScale(10)}
                      disabled={fontScale >= 200}
                      className="p-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-200 border border-white/10 rounded-xl transition"
                      aria-label="Increase font size"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Size Presets */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    Quick Size Presets
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {FONT_SIZE_PRESETS.map((f) => {
                      const isSelected = fontSize === f.id;
                      return (
                        <button
                          key={f.id}
                          onClick={() => setFontSize(f.id)}
                          className={`p-3 rounded-2xl border text-left transition ${
                            isSelected
                              ? 'border-emerald-400 bg-emerald-500/15 text-white ring-1 ring-emerald-400'
                              : 'border-white/10 bg-slate-950/60 hover:border-white/25 text-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-sm">{f.label}</span>
                            {isSelected && <Check className="w-4 h-4 text-emerald-400" />}
                          </div>
                          <p className="text-[11px] text-slate-400">{f.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Font Family & Spacing */}
                <div className="p-4 bg-slate-950/70 rounded-2xl border border-white/10 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <BookOpen className="w-4 h-4 text-cyan-400" /> Font Style & Spacing
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'standard', name: 'Standard UI', desc: 'Clean geometric' },
                      { id: 'lexend', name: 'Lexend', desc: 'High reading fluency' },
                      { id: 'dyslexic', name: 'Dyslexia Assist', desc: 'Extra letter spacing' }
                    ].map((font) => (
                      <button
                        key={font.id}
                        onClick={() => setFontFamily(font.id)}
                        className={`p-3 rounded-xl border text-left transition ${
                          fontFamily === font.id
                            ? 'border-cyan-400 bg-cyan-500/15 text-white font-bold'
                            : 'border-white/10 bg-slate-900/70 hover:border-white/25 text-slate-300'
                        }`}
                      >
                        <span className="block text-xs font-bold">{font.name}</span>
                        <span className="text-[11px] text-slate-400 block mt-0.5">{font.desc}</span>
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex items-center justify-between p-3 bg-slate-900/70 rounded-xl border border-white/10">
                      <div>
                        <span className="text-xs font-bold text-white block">Extra Line Spacing</span>
                        <span className="text-[11px] text-slate-400">1.85x comfortable line height</span>
                      </div>
                      <ToggleSwitch
                        checked={enhancedLineHeight}
                        onChange={setEnhancedLineHeight}
                        label="Extra Line Spacing"
                      />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-slate-900/70 rounded-xl border border-white/10">
                      <div>
                        <span className="text-xs font-bold text-white block">Bolder Text</span>
                        <span className="text-[11px] text-slate-400">Easier to read in sunlight</span>
                      </div>
                      <ToggleSwitch
                        checked={highTextWeight}
                        onChange={setHighTextWeight}
                        label="Bolder Text"
                      />
                    </div>
                  </div>
                </div>

                {/* Live Preview */}
                <div className="p-4 bg-slate-950/70 rounded-2xl border border-white/10 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Live Preview ({fontScale}%)
                  </span>
                  <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-1.5">
                    <h4 className="font-bold text-white">Order #SF-8924: Rider Has Arrived</h4>
                    <p className="text-slate-300 text-sm">
                      Alex is waiting outside unit 4B. Gate code 4022 confirmed.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== 2. VISION MODES ==================== */}
            {activeTab === 'themes' && (
              <div className="space-y-5 animate-fadeIn">
                <div>
                  <h3 className="text-base font-bold text-white">Vision & Contrast Modes</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Choose a display theme tailored for sunlight, night shifts, or colorblindness.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ACCESSIBILITY_THEMES.map((item) => {
                    const isSelected = theme === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setTheme(item.id)}
                        className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between ${
                          isSelected
                            ? 'border-cyan-400 bg-cyan-500/15 ring-1 ring-cyan-400 shadow-lg'
                            : 'border-white/10 bg-slate-950/60 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-white">{item.name}</span>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-200 font-semibold">
                                {item.badge}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                          </div>
                          {isSelected && (
                            <div className="p-1 rounded-full bg-cyan-400 text-slate-950">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ==================== 3. SECTOR COLORS (FOCUSED & EASY) ==================== */}
            {activeTab === 'sectors' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-white">Portal & Sector Colors</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Apply a preset palette or pick any portal below to customize its background and accent.
                    </p>
                  </div>
                  <button
                    onClick={resetSectorColors}
                    className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 flex items-center gap-1.5 transition flex-shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Reset
                  </button>
                </div>

                {/* Quick Presets */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    1-Click Color Presets
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {SECTOR_PALETTE_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        onClick={() => applySectorPreset(preset.id)}
                        className="p-3 rounded-xl border border-white/10 bg-slate-950/60 hover:border-cyan-400/60 text-left transition group"
                      >
                        <p className="text-xs font-bold text-white group-hover:text-cyan-300">{preset.name}</p>
                        <div className="flex items-center gap-1.5 mt-2">
                          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.colors.rider }} />
                          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.colors.customer }} />
                          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.colors.merchant }} />
                          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.colors.avatar }} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 1: Pick Sector */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    1. Choose Area to Customize
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {SECTORS_LIST.map((sec) => {
                      const secAccent = sectorColors[sec.accentKey] || sec.defaultAccent;
                      const secBg = sectorColors[sec.bgKey] || sec.defaultBg;
                      const Icon = sec.icon;
                      const isSelected = selectedSectorId === sec.id;
                      return (
                        <button
                          key={sec.id}
                          onClick={() => setSelectedSectorId(sec.id)}
                          className={`p-2.5 rounded-xl border text-left transition flex items-center gap-2 ${
                            isSelected
                              ? 'border-cyan-400 ring-1 ring-cyan-400 bg-white/10'
                              : 'border-white/10 bg-slate-950/60 hover:border-white/25'
                          }`}
                        >
                          <span
                            className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: secAccent, color: getContrastColor(secAccent) }}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-white block truncate">{sec.label}</span>
                            <span className="text-[10px] font-mono text-slate-400 block truncate">{secBg}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Focused Editor for Selected Sector */}
                <div
                  className="p-5 rounded-2xl border transition space-y-4"
                  style={{ backgroundColor: activeSecBg, borderColor: activeSecAccent }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center shadow"
                        style={{ backgroundColor: activeSecAccent, color: getContrastColor(activeSecAccent) }}
                      >
                        <ActiveSectorIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{activeSectorObj.label}</h4>
                        <p className="text-xs text-slate-300">{activeSectorObj.description}</p>
                      </div>
                    </div>

                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{ backgroundColor: activeSecAccent, color: getContrastColor(activeSecAccent) }}
                    >
                      Live Preview
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/10">
                    {/* Background Picker */}
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-white/10 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200">Background Color</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono text-slate-400">{activeSecBg}</span>
                          <label className="relative cursor-pointer w-6 h-6 rounded-md overflow-hidden border border-white/20">
                            <input
                              type="color"
                              value={activeSecBg}
                              onChange={(e) => updateSectorColor(activeSectorObj.bgKey, e.target.value)}
                              className="absolute -top-4 -left-4 w-16 h-16 cursor-pointer opacity-0"
                            />
                            <span className="w-full h-full block" style={{ backgroundColor: activeSecBg }} />
                          </label>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {QUICK_BG_SWATCHES.map((swatch) => (
                          <button
                            key={swatch}
                            onClick={() => updateSectorColor(activeSectorObj.bgKey, swatch)}
                            className={`w-5 h-5 rounded-md transition-transform ${
                              activeSecBg.toLowerCase() === swatch.toLowerCase()
                                ? 'scale-115 ring-2 ring-white'
                                : 'hover:scale-110 border border-white/20'
                            }`}
                            style={{ backgroundColor: swatch }}
                            title={swatch}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Accent Picker */}
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-white/10 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200">Accent & Buttons</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono text-slate-400">{activeSecAccent}</span>
                          <label className="relative cursor-pointer w-6 h-6 rounded-md overflow-hidden border border-white/20">
                            <input
                              type="color"
                              value={activeSecAccent}
                              onChange={(e) => updateSectorColor(activeSectorObj.accentKey, e.target.value)}
                              className="absolute -top-4 -left-4 w-16 h-16 cursor-pointer opacity-0"
                            />
                            <span className="w-full h-full block" style={{ backgroundColor: activeSecAccent }} />
                          </label>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {QUICK_SWATCHES.map((swatch) => (
                          <button
                            key={swatch}
                            onClick={() => updateSectorColor(activeSectorObj.accentKey, swatch)}
                            className={`w-5 h-5 rounded-md transition-transform ${
                              activeSecAccent.toLowerCase() === swatch.toLowerCase()
                                ? 'scale-115 ring-2 ring-white'
                                : 'hover:scale-110'
                            }`}
                            style={{ backgroundColor: swatch }}
                            title={swatch}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== 4. SENSORY ALERTS & MOTION ==================== */}
            {activeTab === 'alerts' && (
              <div className="space-y-4 animate-fadeIn">
                <div>
                  <h3 className="text-base font-bold text-white">Sensory Alerts & Motion</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Configure visual flashes, vibrations, voice readout, and 3D motion preferences.
                  </p>
                </div>

                {/* Screen Flash */}
                <div className="flex items-center justify-between gap-4 p-4 bg-slate-950/70 rounded-2xl border border-white/10">
                  <div className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-sm text-white block">Screen Flash Alerts</span>
                      <p className="text-xs text-slate-400">Flashes the screen brightly for new customer messages</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => triggerVisualAlert('cyan')}
                      className="px-3 py-1 bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25 text-xs rounded-lg border border-cyan-500/30 font-semibold transition"
                    >
                      Test
                    </button>
                    <ToggleSwitch checked={flashAlerts} onChange={setFlashAlerts} label="Screen Flash Alerts" />
                  </div>
                </div>

                {/* Haptic */}
                <div className="flex items-center justify-between gap-4 p-4 bg-slate-950/70 rounded-2xl border border-white/10">
                  <div className="flex items-start gap-3">
                    <Activity className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-sm text-white block">Haptic Vibration</span>
                      <p className="text-xs text-slate-400">Distinct vibration patterns for incoming order updates</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => triggerVisualAlert('gold')}
                      className="px-3 py-1 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 text-xs rounded-lg border border-emerald-500/30 font-semibold transition"
                    >
                      Test
                    </button>
                    <ToggleSwitch checked={hapticAlerts} onChange={setHapticAlerts} label="Haptic Vibration" />
                  </div>
                </div>

                {/* Voice Readout */}
                <div className="flex items-center justify-between gap-4 p-4 bg-slate-950/70 rounded-2xl border border-white/10">
                  <div className="flex items-start gap-3">
                    <Volume2 className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-sm text-white block">Voice Readout</span>
                      <p className="text-xs text-slate-400">Speaks rider quick-sign replies aloud for hearing customers</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => speakText('SignShift speech system test. Your rider has arrived outside.')}
                      className="px-3 py-1 bg-purple-500/15 text-purple-300 hover:bg-purple-500/25 text-xs rounded-lg border border-purple-500/30 font-semibold transition"
                    >
                      Test
                    </button>
                    <ToggleSwitch checked={soundAlerts} onChange={setSoundAlerts} label="Voice Readout" />
                  </div>
                </div>

                {/* Reduced Motion */}
                <div className="flex items-center justify-between gap-4 p-4 bg-slate-950/70 rounded-2xl border border-white/10">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-sm text-white block">Reduced Motion Mode</span>
                      <p className="text-xs text-slate-400">Replaces 3D animations with high-visibility static sign cards</p>
                    </div>
                  </div>
                  <ToggleSwitch checked={reducedMotion} onChange={setReducedMotion} label="Reduced Motion Mode" />
                </div>
              </div>
            )}

            {/* ==================== 5. LANGUAGE ==================== */}
            {activeTab === 'language' && (
              <div className="space-y-4 animate-fadeIn">
                <div>
                  <h3 className="text-base font-bold text-white">App Language</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Translate navigation, portals, and sign phrases across the entire platform.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SUPPORTED_LANGUAGES.map((lang) => {
                    const isSelected = language === lang.code;
                    return (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          triggerVisualAlert('cyan');
                        }}
                        className={`p-4 rounded-2xl border text-left transition ${
                          isSelected
                            ? 'border-amber-400 bg-amber-500/15 ring-1 ring-amber-400 shadow-lg'
                            : 'border-white/10 bg-slate-950/60 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2.5">
                            <span className="text-2xl">{lang.flag}</span>
                            <div>
                              <span className="font-bold text-sm text-white block">{lang.nativeName || lang.name}</span>
                              <span className="text-xs text-slate-400">{lang.name}</span>
                            </div>
                          </div>
                          {isSelected && (
                            <div className="p-1 rounded-full bg-amber-400 text-slate-950">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 italic border-t border-white/10 pt-2">
                          {lang.sampleMsg}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-slate-950/60 flex items-center justify-between">
          <button
            onClick={() => {
              setTheme('dark');
              resetSectorColors();
              resetTypography();
              setReducedMotion(false);
              setSoundAlerts(true);
              setHapticAlerts(true);
              setFlashAlerts(true);
            }}
            className="text-xs font-semibold text-slate-400 hover:text-cyan-400 flex items-center gap-1.5 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset All to Default
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-extrabold rounded-xl shadow-lg hover:brightness-110 transition flex items-center gap-1.5 text-sm"
          >
            <CheckCircle2 className="w-4 h-4" /> Done
          </button>
        </div>

      </div>
    </div>
  );
};
