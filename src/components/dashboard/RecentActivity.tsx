import React from 'react';
import { ExternalLink, TrendingUp, TrendingDown } from 'lucide-react';

const activities = [
  {
    id: 1,
    type: 'Large Transfer',
    description: 'USDC transfer on Ethereum',
    amount: '$5.2M',
    time: '2 min ago',
    trend: 'up',
    chain: 'Ethereum',
  },
  {
    id: 2,
    type: 'Protocol Alert',
    description: 'Aave liquidity spike detected',
    amount: '+127%',
    time: '5 min ago',
    trend: 'up',
    chain: 'Polygon',
  },
  {
    id: 3,
    type: 'Bridge Activity',
    description: 'ETH -> Arbitrum bridge',
    amount: '$1.8M',
    time: '12 min ago',
    trend: 'neutral',
    chain: 'Arbitrum',
  },
  {
    id: 4,
    type: 'Whale Movement',
    description: 'Large wallet accumulation',
    amount: '$3.4M',
    time: '18 min ago',
    trend: 'up',
    chain: 'Base',
  },
  {
    id: 5,
    type: 'Pool Drain',
    description: 'Suspicious activity detected',
    amount: '-$890K',
    time: '25 min ago',
    trend: 'down',
    chain: 'Optimism',
  },
];

export function RecentActivity() {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary">Recent Activity</h2>
        <button className="text-sm text-primary hover:text-primary/80">View All</button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${
                activity.trend === 'up' ? 'bg-secondary' : 
                activity.trend === 'down' ? 'bg-destructive' : 'bg-accent'
              }`} />
              <div>
                <p className="text-sm font-medium text-text-primary">{activity.type}</p>
                <p className="text-xs text-text-secondary">{activity.description}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs px-2 py-1 bg-muted rounded text-text-secondary">
                    {activity.chain}
                  </span>
                  <span className="text-xs text-text-secondary">{activity.time}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-sm font-medium ${
                activity.trend === 'up' ? 'text-secondary' : 
                activity.trend === 'down' ? 'text-destructive' : 'text-text-primary'
              }`}>
                {activity.amount}
              </span>
              <ExternalLink className="w-4 h-4 text-text-secondary hover:text-text-primary cursor-pointer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}