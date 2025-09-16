import React from 'react';
import { TrendingUp, TrendingDown, ArrowUpRight, AlertTriangle } from 'lucide-react';

const metrics = [
  {
    title: 'Total Value Locked',
    value: '$127.5B',
    change: '+5.2%',
    trend: 'up',
    icon: TrendingUp,
  },
  {
    title: 'Cross-Chain Volume',
    value: '$2.4B',
    change: '+12.8%',
    trend: 'up',
    icon: ArrowUpRight,
  },
  {
    title: 'Active Protocols',
    value: '1,247',
    change: '+3.1%',
    trend: 'up',
    icon: TrendingUp,
  },
  {
    title: 'Risk Signals',
    value: '23',
    change: '-15.4%',
    trend: 'down',
    icon: AlertTriangle,
  },
];

export function MetricsOverview() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        const isPositive = metric.trend === 'up';
        
        return (
          <div key={index} className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <Icon className={`w-5 h-5 ${isPositive ? 'text-secondary' : 'text-destructive'}`} />
              <span className={`text-sm font-medium ${
                isPositive ? 'text-secondary' : 'text-destructive'
              }`}>
                {metric.change}
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-text-secondary">{metric.title}</p>
              <p className="text-2xl font-semibold text-text-primary">{metric.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}