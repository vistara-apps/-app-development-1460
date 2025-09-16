import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell, Settings, Search } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 border-b border-muted bg-surface px-6 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
          <input
            type="text"
            placeholder="Search protocols, wallets, or transactions..."
            className="input pl-10 w-full"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="btn-ghost p-2">
          <Bell className="w-5 h-5" />
        </button>
        <button className="btn-ghost p-2">
          <Settings className="w-5 h-5" />
        </button>
        <ConnectButton />
      </div>
    </header>
  );
}