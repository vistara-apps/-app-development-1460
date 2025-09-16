import React, { useState } from 'react';
import { ArrowRightLeft, Filter, TrendingUp, ExternalLink } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts';

const flowData = [
  { time: '00:00', ethereum: 2400, polygon: 1800, arbitrum: 1200, optimism: 800 },
  { time: '04:00', ethereum: 2100, polygon: 2200, arbitrum: 1500, optimism: 900 },
  { time: '08:00', ethereum: 2800, polygon: 1900, arbitrum: 1800, optimism: 1100 },
  { time: '12:00', ethereum: 3200, polygon: 2400, arbitrum: 2200, optimism: 1400 },
  { time: '16:00', ethereum: 2900, polygon: 2100, arbitrum: 1900, optimism: 1200 },
  { time: '20:00', ethereum: 2600, polygon: 1800, arbitrum: 1600, optimism: 1000 },
];

const bridges = [
  { name: 'Arbitrum Bridge', volume: '$45.2M', flows: 1247, trend: '+12.4%' },
  { name: 'Polygon Bridge', volume: '$38.7M', flows: 982, trend: '+8.9%' },
  { name: 'Optimism Gateway', volume: '$31.5M', flows: 756, trend: '+15.2%' },
  { name: 'Base Bridge', volume: '$28.3M', flows: 643, trend: '+22.1%' },
  { name: 'Avalanche Bridge', volume: '$19.8M', flows: 421, trend: '-3.2%' },
];

const recentFlows = [
  {
    id: 1,
    from: 'Ethereum',
    to: 'Arbitrum',
    amount: '$2.4M',
    token: 'USDC',
    time: '2 min ago',
    tx: '0x1234...5678'
  },
  {
    id: 2,
    from: 'Polygon',
    to: 'Ethereum',
    amount: '$1.8M',
    token: 'WETH',
    time: '5 min ago',
    tx: '0x9876...5432'
  },
  {
    id: 3,
    from: 'Optimism',
    to: 'Base',
    amount: '$890K',
    token: 'USDT',
    time: '12 min ago',
    tx: '0x4567...8901'
  },
];

export function CrossChainFlows() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');
  const [selectedChains, setSelectedChains] = useState(['ethereum', 'polygon', 'arbitrum', 'optimism']);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Cross-Chain Flows</h1>
          <p className="text-text-secondary">
            Real-time capital movement across blockchains
          </p>
        </div>
        <div className="flex gap-2">
          <button 
            className={`btn text-sm ${selectedTimeframe === '1h' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setSelectedTimeframe('1h')}
          >
            1h
          </button>
          <button 
            className={`btn text-sm ${selectedTimeframe === '24h' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setSelectedTimeframe('24h')}
          >
            24h
          </button>
          <button 
            className={`btn text-sm ${selectedTimeframe === '7d' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setSelectedTimeframe('7d')}
          >
            7d
          </button>
          <button className="btn-ghost text-sm">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </button>
        </div>
      </div>

      {/* Flow Chart */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text-primary">Capital Flow Trends</h2>
          <div className="flex gap-2">
            {['ethereum', 'polygon', 'arbitrum', 'optimism'].map((chain) => (
              <button
                key={chain}
                className={`text-xs px-3 py-1 rounded-full border ${
                  selectedChains.includes(chain)
                    ? 'bg-primary text-white border-primary'
                    : 'border-muted text-text-secondary hover:text-text-primary'
                }`}
                onClick={() => {
                  setSelectedChains(prev => 
                    prev.includes(chain) 
                      ? prev.filter(c => c !== chain)
                      : [...prev, chain]
                  );
                }}
              >
                {chain.charAt(0).toUpperCase() + chain.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={flowData}>
              <XAxis 
                dataKey="time" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'hsl(220 15% 70%)' }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'hsl(220 15% 70%)' }}
              />
              {selectedChains.includes('ethereum') && (
                <Line type="monotone" dataKey="ethereum" stroke="hsl(220 80% 50%)" strokeWidth={2} dot={false} />
              )}
              {selectedChains.includes('polygon') && (
                <Line type="monotone" dataKey="polygon" stroke="hsl(170 70% 45%)" strokeWidth={2} dot={false} />
              )}
              {selectedChains.includes('arbitrum') && (
                <Line type="monotone" dataKey="arbitrum" stroke="hsl(40 90% 55%)" strokeWidth={2} dot={false} />
              )}
              {selectedChains.includes('optimism') && (
                <Line type="monotone" dataKey="optimism" stroke="hsl(0 80% 50%)" strokeWidth={2} dot={false} />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Bridges */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Top Bridges by Volume</h2>
          <div className="space-y-4">
            {bridges.map((bridge, index) => (
              <div key={bridge.name} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-white text-xs font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{bridge.name}</p>
                    <p className="text-xs text-text-secondary">{bridge.flows} flows</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-text-primary">{bridge.volume}</p>
                  <p className={`text-xs ${
                    bridge.trend.startsWith('+') ? 'text-secondary' : 'text-destructive'
                  }`}>
                    {bridge.trend}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Flows */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Recent Large Flows</h2>
          <div className="space-y-4">
            {recentFlows.map((flow) => (
              <div key={flow.id} className="p-4 rounded-lg border border-muted">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <ArrowRightLeft className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-text-primary">
                      {flow.from} → {flow.to}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-secondary">{flow.amount}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-muted rounded">{flow.token}</span>
                    <span>{flow.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-mono">{flow.tx}</span>
                    <ExternalLink className="w-3 h-3 cursor-pointer hover:text-text-primary" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}