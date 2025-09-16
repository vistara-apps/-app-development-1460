import React, { useState } from 'react';
import { Radar, AlertTriangle, TrendingUp, Filter, Clock, ExternalLink } from 'lucide-react';

const signals = [
  {
    id: 1,
    type: 'Whale Movement',
    title: 'Large USDC Transfer Detected',
    description: 'Whale moved $15.2M USDC from Binance to unknown wallet',
    severity: 'high',
    confidence: 95,
    chain: 'Ethereum',
    time: '2 min ago',
    value: '$15.2M',
    address: '0x742d...35a2'
  },
  {
    id: 2,
    type: 'Liquidity Spike',
    title: 'Aave Liquidity Surge',
    description: 'Unusual liquidity addition to Aave USDT pool (+127%)',
    severity: 'medium',
    confidence: 87,
    chain: 'Polygon',
    time: '5 min ago',
    value: '+127%',
    address: '0x8f3c...9b7e'
  },
  {
    id: 3,
    type: 'Pool Drain Alert',
    title: 'Suspicious Pool Activity',
    description: 'Rapid liquidity removal from UniswapV3 ETH/USDC pool',
    severity: 'critical',
    confidence: 92,
    chain: 'Ethereum',
    time: '8 min ago',
    value: '-$890K',
    address: '0x1f98...6c4a'
  },
  {
    id: 4,
    type: 'Bridge Anomaly',
    title: 'Unusual Bridge Pattern',
    description: 'Coordinated bridge activity across multiple wallets',
    severity: 'medium',
    confidence: 78,
    chain: 'Arbitrum',
    time: '12 min ago',
    value: '$3.4M',
    address: '0xa0b8...45ef'
  },
  {
    id: 5,
    type: 'MEV Activity',
    title: 'High MEV Bot Activity',
    description: 'Increased sandwich attack attempts on DEX trades',
    severity: 'low',
    confidence: 83,
    chain: 'Ethereum',
    time: '15 min ago',
    value: '+45%',
    address: '0x7a25...89cd'
  }
];

const signalTypes = [
  { name: 'All', count: 23, active: true },
  { name: 'Whale Movements', count: 8, active: false },
  { name: 'Pool Activities', count: 6, active: false },
  { name: 'Bridge Anomalies', count: 4, active: false },
  { name: 'MEV Activities', count: 5, active: false },
];

export function OnChainSignals() {
  const [selectedType, setSelectedType] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('all');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-destructive';
      case 'high': return 'text-accent';
      case 'medium': return 'text-secondary';
      case 'low': return 'text-text-secondary';
      default: return 'text-text-secondary';
    }
  };

  const getSeverityBg = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-destructive/10 border-destructive/20';
      case 'high': return 'bg-accent/10 border-accent/20';
      case 'medium': return 'bg-secondary/10 border-secondary/20';
      case 'low': return 'bg-muted/10 border-muted/20';
      default: return 'bg-muted/10 border-muted/20';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">On-Chain Signals</h1>
          <p className="text-text-secondary">
            AI-powered detection of unusual on-chain activities
          </p>
        </div>
        <div className="flex gap-2">
          <select 
            className="input text-sm"
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button className="btn-ghost text-sm">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </button>
        </div>
      </div>

      {/* Signal Type Filters */}
      <div className="flex flex-wrap gap-2">
        {signalTypes.map((type) => (
          <button
            key={type.name}
            className={`btn text-sm ${
              selectedType === type.name ? 'btn-primary' : 'btn-ghost'
            }`}
            onClick={() => setSelectedType(type.name)}
          >
            {type.name}
            <span className="ml-2 px-2 py-1 bg-muted rounded-full text-xs">
              {type.count}
            </span>
          </button>
        ))}
      </div>

      {/* Signals List */}
      <div className="space-y-4">
        {signals.map((signal) => (
          <div key={signal.id} className={`card p-6 border ${getSeverityBg(signal.severity)}`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${getSeverityBg(signal.severity)}`}>
                  <Radar className={`w-5 h-5 ${getSeverityColor(signal.severity)}`} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-text-primary">{signal.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full border ${getSeverityBg(signal.severity)} ${getSeverityColor(signal.severity)}`}>
                      {signal.severity.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-text-secondary mb-2">{signal.description}</p>
                  <div className="flex items-center gap-4 text-xs text-text-secondary">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {signal.time}
                    </div>
                    <span className="px-2 py-1 bg-muted rounded">{signal.chain}</span>
                    <span className="font-mono">{signal.address}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-semibold ${getSeverityColor(signal.severity)}`}>
                  {signal.value}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-text-secondary">Confidence: {signal.confidence}%</span>
                  <ExternalLink className="w-4 h-4 text-text-secondary hover:text-text-primary cursor-pointer" />
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-muted">
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-1 bg-muted rounded">{signal.type}</span>
                <div className={`w-2 h-2 rounded-full ${getSeverityColor(signal.severity).replace('text-', 'bg-')}`} />
              </div>
              <div className="flex gap-2">
                <button className="btn-ghost text-xs">View Details</button>
                <button className="btn-ghost text-xs">Create Alert</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="btn-primary">Load More Signals</button>
      </div>
    </div>
  );
}