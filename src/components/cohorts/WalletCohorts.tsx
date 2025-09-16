import React, { useState } from 'react';
import { Users, TrendingUp, Filter, Search, ExternalLink } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line } from 'recharts';

const cohorts = [
  {
    id: 1,
    name: 'Ethereum Whales',
    description: 'Wallets with >1000 ETH',
    size: 1247,
    avgBalance: '$2.8M',
    activity: 'High',
    trend: '+12.4%',
    riskScore: 'Low'
  },
  {
    id: 2,
    name: 'DeFi Power Users',
    description: 'Active across 5+ protocols',
    size: 892,
    avgBalance: '$1.2M',
    activity: 'Very High',
    trend: '+8.9%',
    riskScore: 'Medium'
  },
  {
    id: 3,
    name: 'Cross-Chain Arbitrageurs',
    description: 'Frequent bridge users',
    size: 634,
    avgBalance: '$890K',
    activity: 'High',
    trend: '+25.7%',
    riskScore: 'Low'
  },
  {
    id: 4,
    name: 'MEV Bots',
    description: 'Automated MEV strategies',
    size: 156,
    avgBalance: '$5.4M',
    activity: 'Extreme',
    trend: '+45.2%',
    riskScore: 'High'
  },
  {
    id: 5,
    name: 'Stablecoin Farmers',
    description: 'Focus on yield farming',
    size: 2103,
    avgBalance: '$340K',
    activity: 'Medium',
    trend: '+6.3%',
    riskScore: 'Low'
  }
];

const activityData = [
  { date: '01/01', whales: 2400, defi: 1800, arbitrageurs: 1200, bots: 800, farmers: 2800 },
  { date: '01/07', whales: 2100, defi: 2200, arbitrageurs: 1500, bots: 900, farmers: 2900 },
  { date: '01/14', whales: 2800, defi: 1900, arbitrageurs: 1800, bots: 1100, farmers: 3100 },
  { date: '01/21', whales: 3200, defi: 2400, arbitrageurs: 2200, bots: 1400, farmers: 3400 },
  { date: '01/28', whales: 2900, defi: 2100, arbitrageurs: 1900, bots: 1200, farmers: 3200 },
];

const topWallets = [
  {
    address: '0x742d...35a2',
    cohort: 'Ethereum Whales',
    balance: '$8.4M',
    activity: 47,
    lastActive: '2 min ago',
    risk: 'Low'
  },
  {
    address: '0x8f3c...9b7e',
    cohort: 'DeFi Power Users',
    balance: '$3.2M',
    activity: 89,
    lastActive: '15 min ago',
    risk: 'Medium'
  },
  {
    address: '0x1f98...6c4a',
    cohort: 'Cross-Chain Arbitrageurs',
    balance: '$1.8M',
    activity: 156,
    lastActive: '1 hour ago',
    risk: 'Low'
  },
  {
    address: '0xa0b8...45ef',
    cohort: 'MEV Bots',
    balance: '$12.1M',
    activity: 324,
    lastActive: '5 min ago',
    risk: 'High'
  }
];

export function WalletCohorts() {
  const [selectedCohort, setSelectedCohort] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getActivityColor = (activity: string) => {
    switch (activity) {
      case 'Extreme': return 'text-destructive';
      case 'Very High': return 'text-accent';
      case 'High': return 'text-secondary';
      case 'Medium': return 'text-primary';
      case 'Low': return 'text-text-secondary';
      default: return 'text-text-secondary';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'Medium': return 'text-accent bg-accent/10 border-accent/20';
      case 'Low': return 'text-secondary bg-secondary/10 border-secondary/20';
      default: return 'text-text-secondary bg-muted/10 border-muted/20';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Wallet Cohorts</h1>
          <p className="text-text-secondary">
            Analyze behavior patterns of wallet groups
          </p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
            <input
              type="text"
              placeholder="Search wallets..."
              className="input pl-10 w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-ghost text-sm">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </button>
        </div>
      </div>

      {/* Cohorts Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {cohorts.map((cohort) => (
          <div key={cohort.id} className="card p-6 hover:bg-muted/20 transition-colors cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <Users className="w-5 h-5 text-primary" />
              <span className={`text-xs px-2 py-1 rounded border ${getRiskColor(cohort.riskScore)}`}>
                {cohort.riskScore}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">{cohort.name}</h3>
            <p className="text-xs text-text-secondary mb-4">{cohort.description}</p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Size:</span>
                <span className="text-text-primary font-medium">{cohort.size.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Avg Balance:</span>
                <span className="text-text-primary font-medium">{cohort.avgBalance}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Activity:</span>
                <span className={`font-medium ${getActivityColor(cohort.activity)}`}>
                  {cohort.activity}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">30d Trend:</span>
                <span className="text-secondary font-medium">{cohort.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Activity Chart */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text-primary">Cohort Activity Trends</h2>
          <div className="flex gap-2">
            {['all', 'whales', 'defi', 'arbitrageurs', 'bots', 'farmers'].map((cohort) => (
              <button
                key={cohort}
                className={`text-xs px-3 py-1 rounded-full border ${
                  selectedCohort === cohort
                    ? 'bg-primary text-white border-primary'
                    : 'border-muted text-text-secondary hover:text-text-primary'
                }`}
                onClick={() => setSelectedCohort(cohort)}
              >
                {cohort.charAt(0).toUpperCase() + cohort.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={activityData}>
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
              {(selectedCohort === 'all' || selectedCohort === 'whales') && (
                <Line type="monotone" dataKey="whales" stroke="hsl(220 80% 50%)" strokeWidth={2} dot={false} />
              )}
              {(selectedCohort === 'all' || selectedCohort === 'defi') && (
                <Line type="monotone" dataKey="defi" stroke="hsl(170 70% 45%)" strokeWidth={2} dot={false} />
              )}
              {(selectedCohort === 'all' || selectedCohort === 'arbitrageurs') && (
                <Line type="monotone" dataKey="arbitrageurs" stroke="hsl(40 90% 55%)" strokeWidth={2} dot={false} />
              )}
              {(selectedCohort === 'all' || selectedCohort === 'bots') && (
                <Line type="monotone" dataKey="bots" stroke="hsl(0 80% 50%)" strokeWidth={2} dot={false} />
              )}
              {(selectedCohort === 'all' || selectedCohort === 'farmers') && (
                <Line type="monotone" dataKey="farmers" stroke="hsl(270 70% 50%)" strokeWidth={2} dot={false} />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Active Wallets */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Most Active Wallets</h2>
          
          <div className="space-y-4">
            {topWallets.map((wallet, index) => (
              <div key={wallet.address} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-white text-xs font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary font-mono">{wallet.address}</p>
                    <p className="text-xs text-text-secondary">{wallet.cohort}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-text-primary">{wallet.balance}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-text-secondary">{wallet.activity} txs</span>
                    <ExternalLink className="w-3 h-3 text-text-secondary hover:text-text-primary cursor-pointer" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cohort Distribution */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Cohort Size Distribution</h2>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cohorts}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: 'hsl(220 15% 70%)' }}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'hsl(220 15% 70%)' }}
                />
                <Bar dataKey="size" fill="hsl(220 80% 50%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}