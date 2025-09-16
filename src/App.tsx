import React, { useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { Dashboard } from './components/dashboard/Dashboard';
import { CrossChainFlows } from './components/flows/CrossChainFlows';
import { OnChainSignals } from './components/signals/OnChainSignals';
import { Portfolio } from './components/portfolio/Portfolio';
import { Alerts } from './components/alerts/Alerts';
import { WalletCohorts } from './components/cohorts/WalletCohorts';

export type AppPage = 'dashboard' | 'flows' | 'signals' | 'portfolio' | 'alerts' | 'cohorts';

function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'flows':
        return <CrossChainFlows />;
      case 'signals':
        return <OnChainSignals />;
      case 'portfolio':
        return <Portfolio />;
      case 'alerts':
        return <Alerts />;
      case 'cohorts':
        return <WalletCohorts />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </AppShell>
  );
}

export default App;