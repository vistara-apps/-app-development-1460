import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const sentimentData = [
  { name: 'Bullish', value: 45, color: 'hsl(170 70% 45%)' },
  { name: 'Neutral', value: 35, color: 'hsl(40 90% 55%)' },
  { name: 'Bearish', value: 20, color: 'hsl(0 80% 50%)' },
];

const signals = [
  { type: 'Whale Accumulation', count: 12, sentiment: 'bullish' },
  { type: 'Large Transfers', count: 8, sentiment: 'neutral' },
  { type: 'Pool Drains', count: 3, sentiment: 'bearish' },
  { type: 'Bridge Activity', count: 15, sentiment: 'bullish' },
];

export function MarketSentiment() {
  return (
    <div className="card p-6">
      <h2 className="text-xl font-semibold text-text-primary mb-6">Market Sentiment</h2>
      
      <div className="flex items-center justify-center mb-6">
        <div className="relative w-32 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={sentimentData}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={50}
                dataKey="value"
              >
                {sentimentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-lg font-semibold text-text-primary">45%</p>
              <p className="text-xs text-text-secondary">Bullish</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="space-y-3">
        {sentimentData.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-text-secondary">{item.name}</span>
            </div>
            <span className="text-sm font-medium text-text-primary">{item.value}%</span>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-muted">
        <h3 className="text-sm font-medium text-text-primary mb-3">Active Signals</h3>
        <div className="space-y-2">
          {signals.map((signal, index) => (
            <div key={index} className="flex items-center justify-between text-xs">
              <span className="text-text-secondary">{signal.type}</span>
              <div className="flex items-center gap-2">
                <span className="text-text-primary">{signal.count}</span>
                <div className={`w-2 h-2 rounded-full ${
                  signal.sentiment === 'bullish' ? 'bg-secondary' : 
                  signal.sentiment === 'bearish' ? 'bg-destructive' : 'bg-accent'
                }`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}