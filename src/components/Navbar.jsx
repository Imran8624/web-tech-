import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Smartphone,
  Package,
  Store,
  Sliders,
  PhoneCall,
  Home,
  Lock,
  ShieldCheck,
  LogOut,
  Bell,
  Globe,
  Hand
} from 'lucide-react';

export const Navbar = ({ onOpenAccessibility, onOpenVoiceAgent, onOpenNotifications }) => {
  const {
    currentView,
    setCurrentView,
    user,
    isAuthenticated,
    logoutUser,
    authRoleTab,
    setAuthRoleTab,
    theme,
    notificationsList = [],
    language = 'en',
    setLanguage,
    t = (k) => k,
    SUPPORTED_LANGUAGES = []
  } = useApp();

  const unreadCount = notificationsList.filter(n => !n.isRead).length;

  const activePortalMeta = {
    customer: {
      label: t('nav_customer', 'Customer Portal'),
      icon: Package,
      pillClass: 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200',
      dotClass: 'bg-emerald-400',
      iconClass: 'text-emerald-400'
    },
    rider: {
      label: t('nav_rider', 'Rider Portal'),
      icon: Smartphone,
      pillClass: 'bg-cyan-500/10 border-cyan-500/40 text-cyan-200',
      dotClass: 'bg-cyan-400',
      iconClass: 'text-cyan-400'
    },
    merchant: {
      label: t('nav_merchant', 'Merchant Portal'),
      icon: Store,
      pillClass: 'bg-amber-500/10 border-amber-500/40 text-amber-200',
      dotClass: 'bg-amber-400',
      iconClass: 'text-amber-400'
    },
    admin: {
      label: t('nav_admin', 'Admin Hub'),
      icon: ShieldCheck,
      pillClass: 'bg-purple-500/10 border-purple-500/40 text-purple-200',
      dotClass: 'bg-purple-400',
      iconClass: 'text-purple-400'
    }
  };

  const portalInfo = user?.role ? activePortalMeta[user.role] : null;
  const PortalIcon = portalInfo?.icon;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-2xl">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-6 lg:px-10 xl:px-14 h-16 flex items-center justify-between gap-2 sm:gap-3">

          {/* Brand Logo */}
          <button
            onClick={() => {
              if (isAuthenticated && user) {
                const roleView = user.role === 'admin' ? 'admin'
                  : user.role === 'rider' ? 'rider'
                  : user.role === 'merchant' ? 'merchant'
                  : 'customer';
                setCurrentView(roleView);
              } else {
                setCurrentView('landing');
              }
            }}
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded-xl p-1 flex-shrink-0"
            title={isAuthenticated && user ? `Active Portal: ${user.role.toUpperCase()}` : 'SignShift Delivery Home'}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 via-teal-300 to-emerald-400 p-[1.5px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-cyan-300">
                <Hand className="w-5 h-5" />
              </div>
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm sm:text-base tracking-tight text-white">
                  {t('app_title', 'SignShift')}
                </span>
                <span className="hidden sm:inline-block text-[10px] bg-white/5 text-cyan-300 font-semibold px-2 py-0.5 rounded-full border border-white/10 uppercase tracking-widest">
                  {isAuthenticated && user ? user.role : 'Delivery'}
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-400 font-medium leading-none mt-0.5 hidden sm:block">
                {isAuthenticated && user ? user.name : t('app_tagline', 'Barrier-Free Delivery')}
              </p>
            </div>
          </button>

          {/* Desktop Center Navigation (Hidden on narrow phones — moves to Mobile Bottom Bar) */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center">
            {isAuthenticated && user && portalInfo ? (
              <div className={`px-4 py-1.5 rounded-full border flex items-center gap-2.5 ${portalInfo.pillClass}`}>
                <span className={`w-2 h-2 rounded-full animate-pulse ${portalInfo.dotClass}`} />
                {PortalIcon && <PortalIcon className={`w-4 h-4 ${portalInfo.iconClass}`} />}
                <span className="text-sm font-bold tracking-tight">
                  {portalInfo.label}
                </span>
              </div>
            ) : (
              <div className="flex items-center bg-slate-900/70 border border-white/10 rounded-full p-1 gap-1">
                <button
                  onClick={() => setCurrentView('landing')}
                  className={`px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                    currentView === 'landing'
                      ? 'bg-white text-slate-950 shadow-sm font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>{t('nav_landing', 'Home')}</span>
                </button>

                <button
                  onClick={() => {
                    setAuthRoleTab('customer');
                    setCurrentView('login');
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                    currentView === 'login' && authRoleTab === 'customer'
                      ? 'bg-emerald-400 text-slate-950 font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Package className="w-3.5 h-3.5" />
                  <span>Customer</span>
                </button>

                <button
                  onClick={() => {
                    setAuthRoleTab('rider');
                    setCurrentView('login');
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                    currentView === 'login' && authRoleTab === 'rider'
                      ? 'bg-cyan-400 text-slate-950 font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Rider</span>
                </button>

                <button
                  onClick={() => {
                    setAuthRoleTab('merchant');
                    setCurrentView('login');
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                    currentView === 'login' && authRoleTab === 'merchant'
                      ? 'bg-amber-400 text-slate-950 font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>Merchant</span>
                </button>

                <button
                  onClick={() => {
                    setAuthRoleTab('admin');
                    setCurrentView('login');
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                    currentView === 'login' && authRoleTab === 'admin'
                      ? 'bg-purple-400 text-slate-950 font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </button>
              </div>
            )}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {isAuthenticated && user && (
              <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-900/80 border border-white/10 rounded-full pl-1.5 pr-2 py-1">
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
                  alt={user.name}
                  className="w-6 h-6 rounded-full object-cover border border-cyan-400/60"
                />
                <span className="text-xs font-semibold text-white hidden lg:inline max-w-[100px] truncate">
                  {user.name}
                </span>
                <button
                  onClick={logoutUser}
                  className="px-2 py-1 bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30 rounded-full transition flex items-center gap-1 text-[11px] font-bold"
                  title="Sign Out & Switch Portal"
                >
                  <LogOut className="w-3 h-3" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </div>
            )}

            {/* Language Selector */}
            <div className="relative flex items-center bg-slate-900/80 border border-white/10 hover:border-cyan-400/50 rounded-full px-2 sm:px-2.5 py-1.5 transition">
              <Globe className="w-3.5 h-3.5 text-cyan-400 sm:mr-1.5 flex-shrink-0" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer max-w-[68px] sm:max-w-none"
                title="Change language across all sectors"
                aria-label="Select Application Language"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-slate-900 text-slate-100 font-semibold">
                    {lang.flag} {lang.nativeName || lang.name}
                  </option>
                ))}
              </select>
            </div>

            {/* AI Voice Agent */}
            <button
              onClick={onOpenVoiceAgent}
              className="p-2 sm:px-3.5 sm:py-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 text-xs font-extrabold shadow-lg shadow-cyan-500/20 hover:brightness-110 transition flex items-center gap-1.5"
              title="Launch AI Voice Dispatch Agent"
              aria-label="Voice AI Agent"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t('nav_voice_agent', 'Voice AI')}</span>
            </button>

            {/* Notifications */}
            <button
              onClick={onOpenNotifications}
              className="relative p-2 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 border border-white/10 rounded-full transition flex items-center justify-center focus:ring-2 focus:ring-cyan-400"
              title="Open Real-Time Notification Center"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white font-extrabold text-[9px] flex items-center justify-center font-mono shadow-md">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {/* Accessibility & Theme Studio */}
            <button
              onClick={onOpenAccessibility}
              className={`p-2 sm:px-3 sm:py-1.5 rounded-full border text-xs font-semibold transition flex items-center gap-1.5 focus:ring-2 focus:ring-cyan-400 ${
                theme === 'neon'
                  ? 'bg-cyan-400 text-slate-950 border-cyan-300 shadow-lg shadow-cyan-400/25'
                  : 'bg-slate-900/80 text-slate-200 border-white/10 hover:border-cyan-400/50'
              }`}
              title="Accessibility & Theme Controls"
              aria-label="Open Accessibility Controls"
            >
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden xl:inline capitalize">{theme.replace('-', ' ')}</span>
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE BOTTOM APP BAR (Phone-Optimized Native Tab Bar) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/15 bg-slate-950/90 backdrop-blur-2xl pb-safe"
      >
        {isAuthenticated && user && portalInfo ? (
          <div className="grid grid-cols-4 gap-1 px-2 py-2 text-center">
            <div className="flex flex-col items-center justify-center py-1 text-cyan-300">
              {PortalIcon && <PortalIcon className="w-4 h-4 mb-0.5" />}
              <span className="text-[10px] font-bold capitalize truncate max-w-full">{user.role}</span>
            </div>
            <button
              onClick={onOpenVoiceAgent}
              className="flex flex-col items-center justify-center py-1 text-slate-300 hover:text-cyan-300"
            >
              <PhoneCall className="w-4 h-4 mb-0.5" />
              <span className="text-[10px] font-semibold">Voice AI</span>
            </button>
            <button
              onClick={onOpenAccessibility}
              className="flex flex-col items-center justify-center py-1 text-slate-300 hover:text-cyan-300"
            >
              <Sliders className="w-4 h-4 mb-0.5" />
              <span className="text-[10px] font-semibold">Display</span>
            </button>
            <button
              onClick={logoutUser}
              className="flex flex-col items-center justify-center py-1 text-red-300 hover:text-red-200"
            >
              <LogOut className="w-4 h-4 mb-0.5" />
              <span className="text-[10px] font-semibold">Sign Out</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-5 gap-1 px-1.5 py-2 text-center">
            {[
              { id: 'landing', label: 'Home', icon: Home, active: currentView === 'landing', color: 'text-white' },
              { id: 'customer', label: 'Customer', icon: Package, active: currentView === 'login' && authRoleTab === 'customer', color: 'text-emerald-400' },
              { id: 'rider', label: 'Rider', icon: Smartphone, active: currentView === 'login' && authRoleTab === 'rider', color: 'text-cyan-400' },
              { id: 'merchant', label: 'Merchant', icon: Store, active: currentView === 'login' && authRoleTab === 'merchant', color: 'text-amber-400' },
              { id: 'admin', label: 'Sign In', icon: Lock, active: currentView === 'login' && authRoleTab === 'admin', color: 'text-purple-400' }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'landing') {
                      setCurrentView('landing');
                    } else {
                      setAuthRoleTab(item.id);
                      setCurrentView('login');
                    }
                  }}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition ${
                    item.active ? `bg-white/10 ${item.color}` : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 mb-0.5" />
                  <span className="text-[10px] font-bold leading-none">{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </nav>
    </>
  );
};
