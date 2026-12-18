import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SignAvatar3D, SIGN_DICTIONARY, resolveSignFromText } from '../components/SignAvatar3D';
import {
  Sparkles,
  Smartphone,
  Package,
  Store,
  Zap,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Hand,
  MessageSquare,
  BellRing,
  Eye,
  HeartHandshake,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const LandingPage = () => {
  const {
    setCurrentView,
    loginUser,
    setAuthRoleTab,
    triggerVisualAlert,
    speakText,
    t = (k) => k
  } = useApp();

  const [activeDemoSign, setActiveDemoSign] = useState('HELLO');
  const [commandInput, setCommandInput] = useState('');
  const [onboardRole, setOnboardRole] = useState(null);
  const [weeklyHours, setWeeklyHours] = useState(30);

  const estimatedEarnings = Math.round(weeklyHours * 28.5);

  const handleRunDemo = (signKey) => {
    setActiveDemoSign(signKey);
    triggerVisualAlert('cyan');
    const signObj = SIGN_DICTIONARY[signKey];
    if (signObj) {
      speakText(`Translating customer phrase to sign language: ${signObj.label}`);
    }
  };

  const handleOnboardSuccess = (e) => {
    e.preventDefault();
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    alert(`Welcome to SignShift Delivery! Your ${onboardRole === 'rider' ? 'Rider Onboarding' : 'Merchant Partnership'} application has been received.`);
    setOnboardRole(null);
  };

  const activeSignInfo = SIGN_DICTIONARY[activeDemoSign] || { label: 'Hello', icon: '👋' };

  return (
    <div className="relative space-y-24 pb-24 overflow-hidden">

      {/* HERO STAGE */}
      <section className="relative pt-6 sm:pt-10 pb-8">
        {/* Cinematic Ambient Spotlights & Subtle Grid */}
        <div className="absolute inset-0 cinematic-grid opacity-40 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
        <div className="absolute top-1/3 left-1/2 w-[720px] h-[420px] bg-gradient-to-r from-cyan-500/20 via-emerald-500/15 to-purple-500/20 blur-[110px] rounded-full pointer-events-none animate-ambient" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left: Clear Story & Primary Actions */}
          <div className="lg:col-span-6 space-y-7 text-center lg:text-left animate-slideUp">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>{t('landing_badge', 'Inclusive Delivery Platform · AI Sign & Visual Alerts')}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
              {t('landing_hero_title', 'Deliver Without Barriers.')}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t(
                'landing_hero_desc',
                'Real-time 3D sign language, visual screen alerts, and 1-tap replies—connecting Deaf & Mute riders, customers, and restaurants with zero friction.'
              )}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1">
              <button
                onClick={() => loginUser('rider')}
                className="px-7 py-3.5 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-extrabold rounded-2xl shadow-xl shadow-cyan-500/25 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 transition flex items-center gap-2.5 text-sm sm:text-base"
              >
                <Smartphone className="w-5 h-5" />
                <span>{t('landing_cta_rider', 'Try Rider App Demo')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => loginUser('customer')}
                className="px-6 py-3.5 bg-slate-900/80 hover:bg-slate-800 border border-white/15 hover:border-emerald-400/60 text-white font-bold rounded-2xl transition flex items-center gap-2 text-sm sm:text-base"
              >
                <HeartHandshake className="w-5 h-5 text-emerald-400" />
                <span>{t('landing_cta_track', 'Track Active Delivery')}</span>
              </button>
            </div>

            {/* Trust & Clarity Strip */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> WCAG 2.1 AA Accessible
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-cyan-400" /> Instant Speech-to-Sign
              </span>
              <span className="flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-amber-400" /> Sunlight High-Contrast Ready
              </span>
            </div>
          </div>

          {/* Right: Interactive 3D Sign Studio */}
          <div className="lg:col-span-6 animate-fadeIn">
            <div className="glass-panel rounded-3xl p-4 sm:p-6 border border-white/15 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                  <div>
                    <h2 className="font-bold text-sm text-white leading-none">Interactive 3D Sign Studio</h2>
                    <p className="text-[11px] text-slate-400 mt-1">Click any phrase below to preview live ASL translation</p>
                  </div>
                </div>
                <span className="text-[11px] font-mono bg-cyan-500/10 text-cyan-300 px-2.5 py-1 rounded-full border border-cyan-500/30">
                  Live Preview
                </span>
              </div>

              {/* 3D Sign Canvas */}
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-950/60">
                <SignAvatar3D activeSignKey={activeDemoSign} height="310px" />
              </div>

              {/* Active Translation Readout */}
              <div className="mt-4 px-4 py-2.5 rounded-2xl bg-slate-950/80 border border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400">Now Signing:</span>
                <span className="font-bold text-cyan-300 flex items-center gap-1.5">
                  <span>{activeSignInfo.icon}</span>
                  <span>{activeSignInfo.label}</span>
                </span>
              </div>

              {/* Phrase Selector Pills */}
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.keys(SIGN_DICTIONARY).slice(0, 6).map((key) => (
                  <button
                    key={key}
                    onClick={() => handleRunDemo(key)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center justify-between ${
                      activeDemoSign === key
                        ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow-md font-bold'
                        : 'bg-slate-950/70 hover:bg-slate-800 text-slate-300 border border-white/10'
                    }`}
                  >
                    <span className="truncate">{SIGN_DICTIONARY[key].label}</span>
                    <span>{SIGN_DICTIONARY[key].icon}</span>
                  </button>
                ))}
              </div>

              {/* Type Command or Message */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!commandInput.trim()) return;
                  const matched = resolveSignFromText(commandInput);
                  handleRunDemo(matched);
                  setCommandInput('');
                }}
                className="mt-3 flex gap-2"
              >
                <input
                  type="text"
                  value={commandInput}
                  onChange={(e) => setCommandInput(e.target.value)}
                  placeholder="Type a command (e.g. gate code, thank you, outside)..."
                  className="flex-1 px-3.5 py-2 bg-slate-950/80 border border-white/15 rounded-xl text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs rounded-xl transition flex-shrink-0"
                >
                  Sign
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS: 3-STEP VISUAL STORY */}
      <section className="space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">How It Works</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Clear communication in three steps
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            No phone calls required. Every message is translated into visual signs and instant action cards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Customer Sends a Note',
              desc: 'Customers type or speak delivery instructions like gate codes or drop-off preferences.',
              icon: MessageSquare,
              accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10'
            },
            {
              step: '02',
              title: 'AI Signs & Flashes Alert',
              desc: 'SignShift converts the message into a 3D sign animation paired with a high-visibility screen pulse.',
              icon: Hand,
              accent: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10'
            },
            {
              step: '03',
              title: 'Rider Replies in 1 Tap',
              desc: 'Riders confirm arrival, ask for help, or complete drop-off using large visual quick-action buttons.',
              icon: BellRing,
              accent: 'text-amber-400 border-amber-500/30 bg-amber-500/10'
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="glass-panel rounded-3xl p-7 border border-white/10 hover:border-white/25 transition relative overflow-hidden group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${item.accent}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-black text-white/10 font-mono group-hover:text-white/20 transition">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* EXPLORE PORTALS (ROLE SWITCHER) */}
      <section className="space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Interactive Demos</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Explore every role in one click
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Jump straight into any live workspace to see how riders, customers, and restaurants stay in sync.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              role: 'rider',
              title: 'Rider Workspace',
              desc: 'Live GPS route, 3D sign translator, 1-tap status replies, and visual flash alerts.',
              cta: 'Open Rider Demo',
              icon: Smartphone,
              border: 'hover:border-cyan-400/50',
              badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
              btn: 'bg-cyan-400 text-slate-950'
            },
            {
              role: 'customer',
              title: 'Customer Tracker',
              desc: 'Track orders live, send voice or text notes, and preview how your rider sees them in 3D sign.',
              cta: 'Open Customer Demo',
              icon: Package,
              border: 'hover:border-emerald-400/50',
              badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
              btn: 'bg-emerald-400 text-slate-950'
            },
            {
              role: 'merchant',
              title: 'Merchant Hub',
              desc: 'Prepare orders, flash pickup badges for arriving riders, and manage barrier-free handoffs.',
              cta: 'Open Merchant Demo',
              icon: Store,
              border: 'hover:border-amber-400/50',
              badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
              btn: 'bg-amber-400 text-slate-950'
            }
          ].map((portal) => {
            const Icon = portal.icon;
            return (
              <div
                key={portal.role}
                className={`glass-panel rounded-3xl p-7 border border-white/10 ${portal.border} transition flex flex-col justify-between gap-6`}
              >
                <div className="space-y-4">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold ${portal.badge}`}>
                    <Icon className="w-3.5 h-3.5" />
                    <span className="capitalize">{portal.role}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{portal.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{portal.desc}</p>
                </div>
                <button
                  onClick={() => loginUser(portal.role)}
                  className={`w-full py-3 rounded-xl font-extrabold text-sm ${portal.btn} hover:brightness-110 transition flex items-center justify-center gap-2`}
                >
                  <span>{portal.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* CORE ACCESSIBILITY PILLARS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel rounded-3xl p-7 border border-white/10 space-y-4">
          <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Hand className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">AI 3D Sign Agent</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Speech and text messages convert into smooth 3D sign animations with adjustable speed and visual fallback cards.
          </p>
          <ul className="space-y-2 text-xs text-slate-300 pt-1">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Real-time Speech-to-Sign</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Adjustable playback speed</li>
          </ul>
        </div>

        <div className="glass-panel rounded-3xl p-7 border border-white/10 space-y-4">
          <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Visual & Sensory Alerts</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Screen flash cues, colorblind-safe palettes, and sunlight high-contrast themes ensure no update is ever missed.
          </p>
          <ul className="space-y-2 text-xs text-slate-300 pt-1">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Color-coded screen flashes</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 6 accessibility display modes</li>
          </ul>
        </div>

        <div className="glass-panel rounded-3xl p-7 border border-white/10 space-y-4">
          <div className="w-11 h-11 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <TrendingUp className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Equal Earnings & Support</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Built so Deaf and Hard of Hearing partners earn equally with faster handoffs, higher ratings, and nearby rider support.
          </p>
          <ul className="space-y-2 text-xs text-slate-300 pt-1">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-purple-400" /> 1-tap order handoff tools</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-purple-400" /> Multi-language translation</li>
          </ul>
        </div>
      </section>

      {/* EARNINGS CALCULATOR */}
      <section>
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-white/15 relative overflow-hidden">
          <div className="absolute -right-24 -top-24 w-72 h-72 bg-cyan-500/15 blur-3xl rounded-full pointer-events-none" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold rounded-full">
                <TrendingUp className="w-3.5 h-3.5" /> Earnings Estimator
              </div>
              <h3 className="text-3xl font-extrabold text-white tracking-tight">
                Deliver on your schedule.
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Slide to estimate your weekly earnings with SignShift’s barrier-free delivery tools and rating bonuses.
              </p>

              <div className="pt-3 space-y-3">
                <div className="flex justify-between text-sm font-bold text-slate-200">
                  <span>Weekly Hours</span>
                  <span className="text-cyan-400 font-mono">{weeklyHours} hrs / week</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-center justify-center p-8 bg-slate-950/75 rounded-3xl border border-white/10 text-center">
              <span className="text-xs uppercase font-bold text-slate-400 tracking-widest">Estimated Weekly Potential</span>
              <div className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 my-3">
                ${estimatedEarnings}
                <span className="text-lg text-slate-400 font-normal"> / wk</span>
              </div>
              <p className="text-xs text-slate-400 max-w-xs mb-6">
                Based on $28.50/hr average including tips and surge bonuses.
              </p>
              <button
                onClick={() => setOnboardRole('rider')}
                className="w-full max-w-xs py-3.5 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-extrabold rounded-2xl shadow-lg hover:brightness-110 transition"
              >
                Apply as Rider
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ONBOARDING MODAL */}
      {onboardRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md glass-panel border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">
                {onboardRole === 'rider' ? 'Join as Delivery Rider' : 'Partner as Restaurant'}
              </h3>
              <button
                onClick={() => setOnboardRole(null)}
                className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleOnboardSuccess} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">Full Name / Business Name</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Alex Rivera"
                  className="w-full px-4 py-3 bg-slate-950/80 border border-white/15 rounded-xl text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">Mobile Phone (SMS / WhatsApp)</label>
                <input
                  required
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 bg-slate-950/80 border border-white/15 rounded-xl text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">Preferred Communication</label>
                <select className="w-full px-4 py-3 bg-slate-950/80 border border-white/15 rounded-xl text-sm text-white focus:border-cyan-400 focus:outline-none">
                  <option value="text">SMS Text Messages</option>
                  <option value="whatsapp">WhatsApp / Telegram</option>
                  <option value="sign-video">Sign Language Video Call</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-extrabold rounded-xl shadow-lg hover:brightness-110 transition mt-2"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/10 pt-8 text-xs text-slate-400">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-200 font-bold">
            <Hand className="w-4 h-4 text-cyan-400" />
            <span>SignShift Delivery</span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400 font-medium">Barrier-Free Logistics</span>
          </div>
          <div className="flex items-center gap-5 font-medium">
            <button onClick={() => loginUser('rider')} className="hover:text-cyan-400 transition">Rider App</button>
            <button onClick={() => loginUser('customer')} className="hover:text-emerald-400 transition">Customer Tracker</button>
            <button onClick={() => loginUser('merchant')} className="hover:text-amber-400 transition">Merchant Hub</button>
            <button onClick={() => { setAuthRoleTab('customer'); setCurrentView('login'); }} className="hover:text-white transition">Sign In</button>
          </div>
        </div>
      </footer>

    </div>
  );
};
