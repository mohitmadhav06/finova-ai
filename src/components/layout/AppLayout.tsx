import React, { useState } from 'react';
import {
  LayoutDashboard,
  ReceiptText,
  TrendingUp,
  Bot,
  Sliders,
  ShieldAlert,
  Zap,
  FileSpreadsheet,
  Settings,
  Search,
  Bell,
  Sparkles,
  Play,
  LogOut,
  ChevronDown,
  Building2,
  RefreshCw,
  HelpCircle,
  BookOpen,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useFinance } from '../../context/FinanceContext';
import { Badge, Button } from '../shared/Card';
import { GlobalSearchModal } from './GlobalSearchModal';
import { NotificationCenter } from './NotificationCenter';
import { FloatingCFOButton } from './FloatingCFOButton';
import { HowToUseModal } from '../howtouse/HowToUseModal';

export type NavigationTab = 
  | 'dashboard'
  | 'transactions'
  | 'cashflow'
  | 'aicfo'
  | 'scenario'
  | 'intelligence'
  | 'alerts'
  | 'reports'
  | 'settings'
  | 'howtouse';

interface AppLayoutProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ activeTab, setActiveTab, children }) => {
  const { user, business, logout, loginDemo } = useAuth();
  const {
    alerts,
    leakages,
    isSimulatingLive,
    setIsSimulatingLive,
    activeScenarioName,
    switchDemoScenario,
    timeRange,
    setTimeRange,
    sendChatMessage,
  } = useFinance();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotifsOpen, setIsNotifsOpen] = useState(false);
  const [isBizMenuOpen, setIsBizMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isHowToUseOpen, setIsHowToUseOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const activeAlertsCount = alerts.filter(a => a.status === 'active').length;
  const activeLeakageCount = leakages.filter(l => l.status === 'detected').length;

  const navItems = [
    { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard },
    { id: 'howtouse', label: '📖 How to Use This', icon: BookOpen, badge: 'Guide', badgeColor: 'brand' },
    { id: 'transactions', label: 'Transactions', icon: ReceiptText },
    { id: 'cashflow', label: 'Cash Flow & Runway', icon: TrendingUp },
    { id: 'aicfo', label: 'AI CFO Assistant', icon: Bot, badge: 'AI' },
    { id: 'scenario', label: 'Scenario Lab (What-If)', icon: Sliders },
    { id: 'intelligence', label: 'Revenue Leakage', icon: Zap, badge: activeLeakageCount > 0 ? String(activeLeakageCount) : undefined },
    { id: 'alerts', label: 'Risk Alerts', icon: ShieldAlert, badge: activeAlertsCount > 0 ? String(activeAlertsCount) : undefined, badgeColor: 'rose' },
    { id: 'reports', label: 'Reports & Decks', icon: FileSpreadsheet },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex selection:bg-brand-500/30 selection:text-brand-200">
      {/* Sidebar */}
      <aside className={`bg-slate-900/95 border-r border-slate-800 flex flex-col justify-between shrink-0 z-30 transition-all duration-300 ease-in-out overflow-hidden ${isSidebarOpen ? 'w-64' : 'w-0'} hidden md:flex`}>
        <div>
          {/* Logo & Brand */}
          <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800/80">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
              <img
                src="/logo.jpg"
                alt="FINOVA AI"
                className="w-8 h-8 rounded-xl object-cover shadow-md shadow-brand-500/25 border border-brand-500/30"
              />
              <div className="flex flex-col">
                <span className="text-base font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  FINOVA AI
                </span>
                <span className="text-[9px] font-semibold text-brand-400 -mt-1 tracking-wider uppercase">
                  Razorpay Controller
                </span>
              </div>
            </div>
          </div>

          {/* Business Selector Button */}
          <div className="p-3 border-b border-slate-800/60 relative">
            <button
              onClick={() => setIsBizMenuOpen(!isBizMenuOpen)}
              className="w-full p-2 rounded-lg bg-slate-950/70 hover:bg-slate-950 border border-slate-800/90 text-left flex items-center justify-between group transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-md bg-brand-500/10 text-brand-400 flex items-center justify-center shrink-0 border border-brand-500/20">
                  <Building2 className="w-3.5 h-3.5" />
                </div>
                <div className="truncate">
                  <div className="text-xs font-semibold text-white truncate">{business.name}</div>
                  <div className="text-[10px] text-slate-400 truncate">{business.industry}</div>
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 group-hover:text-white transition-colors" />
            </button>

            {/* Business Dropdown menu */}
            {isBizMenuOpen && (
              <div className="absolute top-full left-3 right-3 mt-1 bg-slate-900 border border-slate-800 rounded-xl p-2 shadow-2xl z-40 animate-slide-up">
                <div className="text-[10px] font-bold text-slate-400 px-2 py-1 uppercase tracking-wider">Switch Preset Demo Account</div>
                <button
                  onClick={() => { loginDemo('saas'); setIsBizMenuOpen(false); }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs hover:bg-slate-800 text-slate-200 flex items-center justify-between"
                >
                  <span>⚡ NexusFlow SaaS</span>
                  <span className="text-[10px] text-brand-400">₹28.4L/mo</span>
                </button>
                <button
                  onClick={() => { loginDemo('d2c'); setIsBizMenuOpen(false); }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs hover:bg-slate-800 text-slate-200 flex items-center justify-between"
                >
                  <span>🛍️ OrganicKart D2C</span>
                  <span className="text-[10px] text-emerald-400">₹82L/mo</span>
                </button>
                <button
                  onClick={() => { loginDemo('agency'); setIsBizMenuOpen(false); }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs hover:bg-slate-800 text-slate-200 flex items-center justify-between"
                >
                  <span>🚀 PixelCraft Agency</span>
                  <span className="text-[10px] text-sky-400">₹32L/mo</span>
                </button>
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as NavigationTab)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-brand-600/15 text-brand-300 border border-brand-500/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-brand-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      item.badgeColor === 'rose'
                        ? 'bg-rose-500/20 text-rose-400'
                        : 'bg-brand-500/20 text-brand-300'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Switch Scenario & Live Stream Toggle */}
        <div className="p-3 border-t border-slate-800/80 space-y-3">
          {/* How to use button banner */}
          <button
            onClick={() => setIsHowToUseOpen(true)}
            className="w-full p-2.5 rounded-xl bg-gradient-to-r from-brand-950/80 to-indigo-950/60 border border-brand-500/30 text-left flex items-center gap-2 hover:border-brand-500/60 transition-all group"
          >
            <div className="p-1.5 rounded-lg bg-brand-500/20 text-brand-300 group-hover:scale-105 transition-transform">
              <BookOpen className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-white">How to Use This?</div>
              <div className="text-[10px] text-brand-300">Click for 3-Min Guide →</div>
            </div>
          </button>

          {/* Demo Scenario Switcher */}
          <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80">
            <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center justify-between">
              <span>Demo Scenario</span>
              <RefreshCw className="w-3 h-3 text-slate-500" />
            </div>
            <select
              value={
                activeScenarioName.includes('Drop')
                  ? 'revenue_drop'
                  : activeScenarioName.includes('Refund')
                  ? 'refund_spike'
                  : activeScenarioName.includes('Leakage')
                  ? 'failure_leakage'
                  : activeScenarioName.includes('Hypergrowth')
                  ? 'hypergrowth'
                  : 'healthy'
              }
              onChange={e => switchDemoScenario(e.target.value as any)}
              className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-brand-500"
            >
              <option value="healthy">🟢 Normal Health (SaaS)</option>
              <option value="revenue_drop">🔴 Revenue Drop Crisis (-18%)</option>
              <option value="refund_spike">🟠 Refund Spike (+42%)</option>
              <option value="failure_leakage">🟡 UPI Failure Leakage</option>
              <option value="hypergrowth">🚀 Hypergrowth (+35%)</option>
            </select>
          </div>

          {/* Live Webhook Event Stream Toggle */}
          <button
            onClick={() => setIsSimulatingLive(!isSimulatingLive)}
            className={`w-full p-2 rounded-lg text-xs font-medium border flex items-center justify-between transition-all ${
              isSimulatingLive
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {isSimulatingLive ? (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
              <span>{isSimulatingLive ? 'Live Stream Active' : 'Simulate Live Webhooks'}</span>
            </div>
            <span className="text-[10px] opacity-75">{isSimulatingLive ? 'Auto' : 'Off'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20">
          {/* Left: Sidebar Toggle + Global Search + Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* Sidebar Toggle Button */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              title={isSidebarOpen ? 'Hide Panel' : 'Show Panel'}
              className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-all shrink-0"
            >
              {isSidebarOpen
                ? <PanelLeftClose className="w-4 h-4" />
                : <PanelLeftOpen className="w-4 h-4" />
              }
            </button>

            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700 text-xs w-48 sm:w-64 transition-all"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="truncate">Search sales, leaks, alerts...</span>
              <kbd className="hidden sm:inline-block ml-auto text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-500">
                ⌘K
              </kbd>
            </button>

            {/* Mobile Tab Scroller */}
            <div className="md:hidden flex items-center gap-1 overflow-x-auto">
              <select
                value={activeTab}
                onChange={e => setActiveTab(e.target.value as any)}
                className="bg-slate-950 border border-slate-800 text-xs text-white rounded-lg px-2.5 py-1.5"
              >
                {navItems.map(n => (
                  <option key={n.id} value={n.id}>{n.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Right Controls: How to Use, Time Range, Notifications, Profile */}
          <div className="flex items-center gap-3">
            {/* Prominent "How to use this?" button */}
            <button
              onClick={() => setIsHowToUseOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 text-brand-300 text-xs font-semibold transition-all shadow-sm group"
            >
              <BookOpen className="w-3.5 h-3.5 text-brand-400 group-hover:scale-110 transition-transform" />
              <span>How to use this?</span>
            </button>

            {/* Time Range Selector */}
            <div className="hidden sm:flex items-center p-1 rounded-lg bg-slate-950 border border-slate-800 text-xs">
              {(['7d', '30d', '90d'] as const).map(range => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                    timeRange === range
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {range.toUpperCase()}
                </button>
              ))}
            </div>

            {/* AI CFO Quick Launcher */}
            <button
              onClick={() => setActiveTab('aicfo')}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold hover:border-slate-700 transition-colors"
            >
              <Bot className="w-3.5 h-3.5 text-brand-400" />
              <span>Ask AI CFO</span>
            </button>

            {/* Notifications Bell */}
            <button
              onClick={() => setIsNotifsOpen(true)}
              className="relative p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            >
              <Bell className="w-4 h-4" />
              {activeAlertsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center animate-pulse">
                  {activeAlertsCount}
                </span>
              )}
            </button>

            {/* User Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2 p-1 pl-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-brand-500 to-indigo-600 flex items-center justify-center text-[11px] font-bold text-white">
                  {user?.name?.charAt(0) || 'V'}
                </div>
                <span className="hidden sm:inline-block text-xs font-medium text-slate-200 max-w-[100px] truncate">
                  {user?.name || 'Founder'}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-slate-900 border border-slate-800 p-2 shadow-2xl z-50 animate-slide-up">
                  <div className="px-3 py-2 border-b border-slate-800 mb-1">
                    <div className="text-xs font-semibold text-white">{user?.name}</div>
                    <div className="text-[11px] text-slate-400 truncate">{user?.email}</div>
                  </div>
                  <button
                    onClick={() => { setIsHowToUseOpen(true); setIsProfileMenuOpen(false); }}
                    className="w-full text-left px-3 py-1.5 rounded-lg text-xs text-brand-300 hover:bg-slate-800 flex items-center gap-2"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-brand-400" />
                    <span>How to Use FINOVA AI</span>
                  </button>
                  <button
                    onClick={() => { setActiveTab('settings'); setIsProfileMenuOpen(false); }}
                    className="w-full text-left px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-slate-800 flex items-center gap-2"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>Settings & Razorpay Keys</span>
                  </button>
                  <button
                    onClick={() => {
                      localStorage.clear();
                      window.location.reload();
                    }}
                    className="w-full text-left px-3 py-1.5 rounded-lg text-xs text-amber-400 hover:bg-amber-500/10 flex items-center gap-2 mt-1 border-t border-slate-800/80 pt-2"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset to Fresh Demo State</span>
                  </button>
                  <button
                    onClick={() => { logout(); setIsProfileMenuOpen(false); }}
                    className="w-full text-left px-3 py-1.5 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 flex items-center gap-2 mt-1"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Global Modals & Drawers */}
      <HowToUseModal
        isOpen={isHowToUseOpen}
        onClose={() => setIsHowToUseOpen(false)}
        onNavigate={tab => { setActiveTab(tab); setIsHowToUseOpen(false); }}
        onAskCfo={prompt => {
          setActiveTab('aicfo');
          sendChatMessage(prompt);
          setIsHowToUseOpen(false);
        }}
      />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={tab => { setActiveTab(tab); setIsSearchOpen(false); }}
      />

      <NotificationCenter
        isOpen={isNotifsOpen}
        onClose={() => setIsNotifsOpen(false)}
        onNavigate={tab => { setActiveTab(tab); setIsNotifsOpen(false); }}
      />

      <FloatingCFOButton onOpenCFO={() => setActiveTab('aicfo')} />
    </div>
  );
};
