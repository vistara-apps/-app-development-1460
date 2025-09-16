import React from 'react';
import { DashboardGrid } from './DashboardGrid';
import { MetricsOverview } from './MetricsOverview';
import { RecentActivity } from './RecentActivity';
import { TopProtocols } from './TopProtocols';
import { MarketSentiment } from './MarketSentiment';

export function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary">
            Real-time overview of cross-chain DeFi activity
          </p>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost text-sm">Last 24h</button>
          <button className="btn-ghost text-sm">Last 7d</button>
          <button className="btn-primary text-sm">Last 30d</button>
        </div>
      </div>

      <MetricsOverview />
      
      <DashboardGrid>
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        <div className="lg:col-span-1">
          <TopProtocols />
        </div>
        <div className="lg:col-span-1">
          <MarketSentiment />
        </div>
      </DashboardGrid>
    </div>
  );
}