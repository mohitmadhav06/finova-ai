import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import { ThemeProvider } from './context/ThemeContext';
import { LandingPage } from './components/landing/LandingPage';
import { AuthModal } from './components/auth/AuthModal';
import { OnboardingWizard } from './components/onboarding/OnboardingWizard';
import { AppLayout, NavigationTab } from './components/layout/AppLayout';
import { CommandCenter } from './components/dashboard/CommandCenter';
import { TransactionsView } from './components/transactions/TransactionsView';
import { CashFlowView } from './components/cashflow/CashFlowView';
import { AiCfoView } from './components/aicfo/AiCfoView';
import { ScenarioLabView } from './components/scenario/ScenarioLabView';
import { IntelligenceView } from './components/intelligence/IntelligenceView';
import { RiskAlertsView } from './components/alerts/RiskAlertsView';
import { ReportsView } from './components/reports/ReportsView';
import { SettingsView } from './components/settings/SettingsView';
import { HowToUseView } from './components/howtouse/HowToUseView';

const MainAppContent: React.FC = () => {
  const { isAuthenticated, isOnboarded } = useAuth();
  const { sendChatMessage } = useFinance();
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showLanding, setShowLanding] = useState(!isAuthenticated);

  // If user is not authenticated or explicitly viewing landing page
  if (!isAuthenticated && showLanding) {
    return (
      <>
        <LandingPage
          onGetStarted={() => {
            setAuthMode('register');
            setIsAuthModalOpen(true);
          }}
          onExploreDemo={() => {
            setShowLanding(false);
          }}
        />
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onSuccess={() => {
            setIsAuthModalOpen(false);
            setShowLanding(false);
          }}
          initialMode={authMode}
        />
      </>
    );
  }

  // If authenticated but hasn't completed onboarding wizard
  if (isAuthenticated && !isOnboarded) {
    return <OnboardingWizard onComplete={() => setActiveTab('dashboard')} />;
  }

  // Main Dashboard Application
  return (
    <AppLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && <CommandCenter onNavigate={setActiveTab} />}
      {activeTab === 'howtouse' && (
        <HowToUseView
          onNavigate={setActiveTab}
          onAskCfo={prompt => {
            setActiveTab('aicfo');
            sendChatMessage(prompt);
          }}
        />
      )}
      {activeTab === 'transactions' && <TransactionsView />}
      {activeTab === 'cashflow' && <CashFlowView />}
      {activeTab === 'aicfo' && <AiCfoView onNavigate={setActiveTab} />}
      {activeTab === 'scenario' && <ScenarioLabView />}
      {activeTab === 'intelligence' && <IntelligenceView />}
      {activeTab === 'alerts' && <RiskAlertsView onNavigate={setActiveTab} />}
      {activeTab === 'reports' && <ReportsView />}
      {activeTab === 'settings' && <SettingsView />}
    </AppLayout>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FinanceProvider>
          <MainAppContent />
        </FinanceProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
