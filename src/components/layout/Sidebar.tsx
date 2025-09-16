import React from 'react';
import { 
  BarChart3, 
  ArrowRightLeft, 
  Radar, 
  Wallet, 
  Bell, 
  Users,
  TrendingUp
} from 'lucide-react';
import { AppPage } from '../../App';

interface SidebarProps {
  currentPage: AppPage;
  onPageChange: (page: AppPage) => void;
}

const navigation = [
  { id: 'dashboard' as AppPage, name: 'Dashboard', icon: BarChart3 },
  { id: 'flows' as AppPage, name: 'Cross-Chain Flows', icon: ArrowRightLeft },
  { id: 'signals' as AppPage, name: 'On-Chain Signals', icon: Radar },
  { id: 'portfolio' as AppPage, name: 'Portfolio', icon: Wallet },
  { id: 'alerts' as AppPage, name: 'Alerts', icon: Bell },
  { id: 'cohorts' as AppPage, name: 'Wallet Cohorts', icon: Users },
];

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  return (
    <div className="w-64 bg-surface border-r border-muted flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-8 h-8 text-accent" />
          <div>
            <h1 className="text-lg font-semibold text-text-primary">DeFi Insight Pro</h1>
            <p className="text-xs text-text-secondary">Cross-Chain Analytics</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 px-4 pb-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onPageChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-muted'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-muted">
        <div className="card p-4">
          <h3 className="text-sm font-medium text-text-primary mb-2">Upgrade to Pro</h3>
          <p className="text-xs text-text-secondary mb-3">
            Get advanced analytics and unlimited alerts
          </p>
          <button className="btn-primary w-full text-xs">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
}