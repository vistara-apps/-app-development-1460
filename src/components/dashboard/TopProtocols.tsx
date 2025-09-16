import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const protocols = [
  { name: 'Uniswap', tvl: 4.2, chain: 'Ethereum' },
  { name: 'Aave', tvl: 3.8, chain: 'Multi-chain' },
  { name: 'Compound', tvl: 2.1, chain: 'Ethereum' },
  { name: 'Curve', tvl: 1.9, chain: 'Multi-chain' },
  { name: 'MakerDAO', tvl: 1.7, chain: 'Ethereum' },
];

export function TopProtocols() {
  return (
    <div className="card p-6">
      <h2 className="text-xl font-semibold text-text-primary mb-6">Top Protocols by TVL</h2>
      
      <div className="space-y-4 mb-6">
        {protocols.map((protocol, index) => (
          <div key={protocol.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-white text-xs font-bold">
                {protocol.name[0]}
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">{protocol.name}</p>
                <p className="text-xs text-text-secondary">{protocol.chain}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-text-primary">${protocol.tvl}B</p>
              <p className="text-xs text-secondary">+{(index + 1) * 2.1}%</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={protocols}>
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: 'hsl(220 15% 70%)' }}
            />
            <YAxis hide />
            <Bar dataKey="tvl" fill="hsl(220 80% 50%)" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}