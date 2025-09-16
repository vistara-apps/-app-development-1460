import React, { useState } from 'react';
import { Wallet, TrendingUp, TrendingDown, RefreshCw, ExternalLink } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis } from 'recharts';

const portfolioData = [
  { name: 'Ethereum', value: 45.2, color: 'hsl(220 80% 50%)', amount: '$12,450' },
  { name: 'Polygon', value: 23.1, color: 'hsl(170 70% 45%)', amount: '$6,350' },
  { name: 'Arbitrum', value: 18.7, color: 'hsl(40 90% 55%)', amount: '$5,140' },
  { name: 'Optimism', value: 8.3, color: 'hsl(0 80% 50%)', amount: '$2,280' },
  { name: 'Base', value: 4.7, color: 'hsl(270 70% 50%)', amount: '$1,290' },
];

const performanceData = [
  { date: '01/01', value: 25000 },
  { date: '01/07', value: 27500 },
  { date: '01/14', value: 26800 },
  { date: '01/21', value: 29200 },
  { date: '01/28', value: 31400 },
  { date: '02/04', value: 28900 },
  { date: '02/11', value: 32100 },
];

const positions = [
  {
    protocol: 'Uniswap V3',
    chain: 'Ethereum',
    type: 'LP Position',
    pair: 'ETH/USDC',
    value: '$8,450',
    apy: '12.4%',
    change: '+$234',
    trend: 'up'
  },
  {
    protocol: 'Aave',
    chain: 'Polygon',
    type: 'Lending',
    pair: 'USDT',
    value: '$5,200',
    apy: '8.7%',
    change: '+$89',
    trend: 'up'
  },
  {
    protocol: 'Compound',
    chain: 'Ethereum',
    type: 'Lending',
    pair: 'DAI',
    value: '$3,800',
    apy: '6.2%',
    change: '-$45',
    trend: 'down'
  },
  {
    protocol: 'Curve',
    chain: 'Arbitrum',
    type: 'LP Position',
    pair: '3CRV',
    value: '$2,650',
    apy: '9.8%',
    change: '+$127',
    trend: 'up'
  },
];

const risks = [
  { type: 'Impermanent Loss', level: 'Medium', protocols: ['Uniswap V3'] },
  { type: 'Smart Contract', level: 'Low', protocols: ['All'] },
  { type: 'Liquidation', level: 'Low', protocols: ['Aave', 'Compound'] },
  { type: 'Bridge Risk', level: 'Medium', protocols: ['Polygon', 'Arbitrum'] },
];

export function Portfolio() {
  const [connectedWallet, setConnectedWallet] = useState('0x742d...35a2');
  const [totalValue] = useState(27460);
  const [dailyChange] = useState({ amount: 1234, percentage: 4.7 });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Portfolio</h1>
          <p className="text-text-secondary">
            Multi-chain portfolio overview and analysis
          </p>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost text-sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </button>
          <button className="btn-primary text-sm">
            <Wallet className="w-4 h-4 mr-2" />
            Connect Wallet
          </button>
        </div>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Total Value</h3>
            <Wallet className="w-5 h-5 text-primary" />
          </div>
          <div className="space-y-2">
            <p className="text-3xl font-bold text-text-primary">${totalValue.toLocaleString()}</p>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-secondary" />
              <span className="text-secondary font-medium">+${dailyChange.amount}</span>
              <span className="text-text-secondary">({dailyChange.percentage}%)</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">24h P&L</h3>
            <TrendingUp className="w-5 h-5 text-secondary" />
          </div>
          <div className="space-y-2">
            <p className="text-3xl font-bold text-secondary">+$1,234</p>
            <p className="text-text-secondary">+4.7% since yesterday</p>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Active Positions</h3>
            <span className="text-2xl font-bold text-text-primary">{positions.length}</span>
          </div>
          <div className="space-y-1">
            <p className="text-text-secondary">Across {portfolioData.length} chains</p>
            <p className="text-text-secondary">Average APY: 9.3%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chain Distribution */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Chain Distribution</h2>
          
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={portfolioData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    dataKey="value"
                  >
                    {portfolioData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-lg font-semibold text-text-primary">${totalValue.toLocaleString()}</p>
                  <p className="text-xs text-text-secondary">Total Value</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            {portfolioData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-text-primary">{item.name}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-text-primary">{item.amount}</p>
                  <p className="text-xs text-text-secondary">{item.value}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Chart */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Portfolio Performance</h2>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <XAxis 
                  dataKey="date" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'hsl(220 15% 70%)' }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'hsl(220 15% 70%)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(170 70% 45%)" 
                  fill="hsl(170 70% 45%)"
                  fillOpacity={0.1}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Active Positions */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Active Positions</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-muted">
                <th className="text-left text-text-secondary text-sm font-medium py-3">Protocol</th>
                <th className="text-left text-text-secondary text-sm font-medium py-3">Type</th>
                <th className="text-left text-text-secondary text-sm font-medium py-3">Pair</th>
                <th className="text-right text-text-secondary text-sm font-medium py-3">Value</th>
                <th className="text-right text-text-secondary text-sm font-medium py-3">APY</th>
                <th className="text-right text-text-secondary text-sm font-medium py-3">24h Change</th>
                <th className="text-right text-text-secondary text-sm font-medium py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((position, index) => (
                <tr key={index} className="border-b border-muted/50 hover:bg-muted/20 transition-colors">
                  <td className="py-4">
                    <div>
                      <p className="text-sm font-medium text-text-primary">{position.protocol}</p>
                      <p className="text-xs text-text-secondary">{position.chain}</p>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="text-xs px-2 py-1 bg-muted rounded text-text-secondary">
                      {position.type}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="text-sm text-text-primary">{position.pair}</span>
                  </td>
                  <td className="py-4 text-right">
                    <span className="text-sm font-medium text-text-primary">{position.value}</span>
                  </td>
                  <td className="py-4 text-right">
                    <span className="text-sm text-secondary">{position.apy}</span>
                  </td>
                  <td className="py-4 text-right">
                    <span className={`text-sm ${position.trend === 'up' ? 'text-secondary' : 'text-destructive'}`}>
                      {position.change}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <button className="text-xs text-primary hover:text-primary/80">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Risk Assessment */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Risk Assessment</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {risks.map((risk, index) => (
            <div key={index} className="p-4 rounded-lg border border-muted">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-text-primary">{risk.type}</h3>
                <span className={`text-xs px-2 py-1 rounded ${
                  risk.level === 'High' ? 'bg-destructive/10 text-destructive' :
                  risk.level === 'Medium' ? 'bg-accent/10 text-accent' :
                  'bg-secondary/10 text-secondary'
                }`}>
                  {risk.level}
                </span>
              </div>
              <p className="text-xs text-text-secondary">
                Affects: {risk.protocols.join(', ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}