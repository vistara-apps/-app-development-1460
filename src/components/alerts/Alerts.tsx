import React, { useState } from 'react';
import { Bell, Plus, Settings, Trash2, Toggle } from 'lucide-react';

const alerts = [
  {
    id: 1,
    name: 'Large ETH Transfer Alert',
    description: 'Notify when ETH transfers > $1M',
    type: 'Whale Movement',
    condition: 'Amount > $1,000,000',
    chain: 'Ethereum',
    notifications: ['Email', 'Telegram'],
    isActive: true,
    triggeredCount: 12,
    lastTriggered: '2 hours ago'
  },
  {
    id: 2,
    name: 'Aave Pool Monitoring',
    description: 'Monitor Aave USDC pool changes',
    type: 'Protocol Activity',
    condition: 'Liquidity change > 10%',
    chain: 'Polygon',
    notifications: ['Push', 'Webhook'],
    isActive: true,
    triggeredCount: 5,
    lastTriggered: '6 hours ago'
  },
  {
    id: 3,
    name: 'Bridge Activity Alert',
    description: 'Large bridge transactions',
    type: 'Cross-Chain',
    condition: 'Bridge amount > $500K',
    chain: 'Multi-chain',
    notifications: ['Email'],
    isActive: false,
    triggeredCount: 0,
    lastTriggered: 'Never'
  },
  {
    id: 4,
    name: 'Rug Pull Detection',
    description: 'Detect potential rug pulls',
    type: 'Security',
    condition: 'Pool drain > 80%',
    chain: 'All',
    notifications: ['All'],
    isActive: true,
    triggeredCount: 2,
    lastTriggered: '1 day ago'
  }
];

const alertTypes = [
  'Whale Movement',
  'Protocol Activity',
  'Cross-Chain',
  'Security',
  'Price Movement',
  'Volume Spike'
];

const chains = [
  'Ethereum',
  'Polygon',
  'Arbitrum',
  'Optimism',
  'Base',
  'All Chains'
];

const notificationTypes = [
  'Email',
  'Telegram',
  'Push Notification',
  'Webhook'
];

export function Alerts() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newAlert, setNewAlert] = useState({
    name: '',
    description: '',
    type: 'Whale Movement',
    condition: '',
    chain: 'Ethereum',
    notifications: ['Email'],
    isActive: true
  });

  const handleCreateAlert = () => {
    // Handle alert creation
    console.log('Creating alert:', newAlert);
    setShowCreateModal(false);
    setNewAlert({
      name: '',
      description: '',
      type: 'Whale Movement',
      condition: '',
      chain: 'Ethereum',
      notifications: ['Email'],
      isActive: true
    });
  };

  const toggleAlert = (id: number) => {
    // Handle alert toggle
    console.log('Toggling alert:', id);
  };

  const deleteAlert = (id: number) => {
    // Handle alert deletion
    console.log('Deleting alert:', id);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Alerts & Notifications</h1>
          <p className="text-text-secondary">
            Manage your custom alerts and notification preferences
          </p>
        </div>
        <button 
          className="btn-primary"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Alert
        </button>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-2">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-medium text-text-primary">Total Alerts</h3>
          </div>
          <p className="text-2xl font-bold text-text-primary">{alerts.length}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-2">
            <Toggle className="w-5 h-5 text-secondary" />
            <h3 className="text-sm font-medium text-text-primary">Active</h3>
          </div>
          <p className="text-2xl font-bold text-secondary">
            {alerts.filter(a => a.isActive).length}
          </p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-2">
            <Bell className="w-5 h-5 text-accent" />
            <h3 className="text-sm font-medium text-text-primary">Triggered Today</h3>
          </div>
          <p className="text-2xl font-bold text-accent">23</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-2">
            <Settings className="w-5 h-5 text-text-secondary" />
            <h3 className="text-sm font-medium text-text-primary">Channels</h3>
          </div>
          <p className="text-2xl font-bold text-text-primary">4</p>
        </div>
      </div>

      {/* Alerts List */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Your Alerts</h2>
        
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="p-4 rounded-lg border border-muted hover:bg-muted/20 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-medium text-text-primary">{alert.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      alert.isActive 
                        ? 'bg-secondary/10 text-secondary border border-secondary/20' 
                        : 'bg-muted text-text-secondary'
                    }`}>
                      {alert.isActive ? 'Active' : 'Inactive'}
                    </span>
                    <span className="px-2 py-1 bg-muted rounded text-xs text-text-secondary">
                      {alert.type}
                    </span>
                  </div>
                  <p className="text-text-secondary mb-2">{alert.description}</p>
                  <div className="flex items-center gap-4 text-xs text-text-secondary">
                    <span>Condition: {alert.condition}</span>
                    <span>Chain: {alert.chain}</span>
                    <span>Notifications: {alert.notifications.join(', ')}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <button 
                    className="btn-ghost p-2"
                    onClick={() => toggleAlert(alert.id)}
                  >
                    <Toggle className={`w-4 h-4 ${alert.isActive ? 'text-secondary' : 'text-text-secondary'}`} />
                  </button>
                  <button className="btn-ghost p-2">
                    <Settings className="w-4 h-4 text-text-secondary hover:text-text-primary" />
                  </button>
                  <button 
                    className="btn-ghost p-2"
                    onClick={() => deleteAlert(alert.id)}
                  >
                    <Trash2 className="w-4 h-4 text-destructive hover:text-destructive/80" />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-3 border-t border-muted">
                <div className="flex items-center gap-4 text-xs text-text-secondary">
                  <span>Triggered: {alert.triggeredCount} times</span>
                  <span>Last: {alert.lastTriggered}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Alert Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Create New Alert</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Alert Name
                </label>
                <input
                  type="text"
                  className="input w-full"
                  placeholder="Enter alert name"
                  value={newAlert.name}
                  onChange={(e) => setNewAlert({...newAlert, name: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Description
                </label>
                <textarea
                  className="input w-full h-20 resize-none"
                  placeholder="Describe what this alert monitors"
                  value={newAlert.description}
                  onChange={(e) => setNewAlert({...newAlert, description: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Alert Type
                </label>
                <select
                  className="input w-full"
                  value={newAlert.type}
                  onChange={(e) => setNewAlert({...newAlert, type: e.target.value})}
                >
                  {alertTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Condition
                </label>
                <input
                  type="text"
                  className="input w-full"
                  placeholder="e.g., Amount > $1,000,000"
                  value={newAlert.condition}
                  onChange={(e) => setNewAlert({...newAlert, condition: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Blockchain
                </label>
                <select
                  className="input w-full"
                  value={newAlert.chain}
                  onChange={(e) => setNewAlert({...newAlert, chain: e.target.value})}
                >
                  {chains.map(chain => (
                    <option key={chain} value={chain}>{chain}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Notification Methods
                </label>
                <div className="space-y-2">
                  {notificationTypes.map(type => (
                    <label key={type} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="rounded"
                        checked={newAlert.notifications.includes(type)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setNewAlert({
                              ...newAlert,
                              notifications: [...newAlert.notifications, type]
                            });
                          } else {
                            setNewAlert({
                              ...newAlert,
                              notifications: newAlert.notifications.filter(n => n !== type)
                            });
                          }
                        }}
                      />
                      <span className="text-sm text-text-primary">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button 
                className="btn-ghost flex-1"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn-primary flex-1"
                onClick={handleCreateAlert}
              >
                Create Alert
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}