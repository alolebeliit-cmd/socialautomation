"use client";

import { useState, useEffect } from 'react';
import { User, Building2, Link as LinkIcon, Plus, Settings2, Trash2 } from 'lucide-react';
import { api } from '@/lib/api';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('connections');
  const [accounts, setAccounts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadAccounts() {
      try {
        const res = await api.accounts.getAll('');
        setAccounts(res.accounts || []);
      } catch (e) {
        console.error("Failed to load accounts", e);
      } finally {
        setIsLoading(false);
      }
    }
    if (activeTab === 'connections') {
      loadAccounts();
    }
  }, [activeTab]);

  const getPlatformColor = (platform: string) => {
    switch (platform.toUpperCase()) {
      case 'TWITTER': return 'bg-black';
      case 'LINKEDIN': return 'bg-[#0077b5]';
      case 'INSTAGRAM': return 'bg-gradient-to-tr from-[#fd5949] to-[#d6249f]';
      case 'FACEBOOK': return 'bg-[#1877F2]';
      default: return 'bg-primary';
    }
  };

  return (
    <div className="p-8 h-full overflow-y-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-foreground/60 mt-1">Manage your team, billing, and social connections.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Settings Navigation */}
        <div className="w-full lg:w-64 space-y-1">
          {[
            { id: 'connections', label: 'Social Accounts', icon: LinkIcon },
            { id: 'team', label: 'Team & Organization', icon: Building2 },
            { id: 'profile', label: 'Personal Profile', icon: User },
            { id: 'preferences', label: 'Preferences', icon: Settings2 },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
                activeTab === tab.id 
                  ? 'bg-primary/10 text-primary font-medium' 
                  : 'text-foreground/80 hover:bg-glass-light hover:text-foreground'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Settings Content Area */}
        <div className="flex-1 glass-card p-6 min-h-[500px]">
          {activeTab === 'connections' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold">Social Accounts</h2>
                  <p className="text-foreground/60 text-sm mt-1">Connect the platforms you want to manage.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors font-medium text-sm">
                  <Plus size={16} /> Add Account
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {isLoading ? (
                  <p className="text-sm text-foreground/50">Loading accounts...</p>
                ) : accounts.length > 0 ? (
                  accounts.map((account) => {
                    const isConnected = !account.tokenExpiresAt || new Date(account.tokenExpiresAt) > new Date();
                    return (
                      <div key={account.id} className="flex items-center justify-between p-4 rounded-xl border border-glass-border bg-glass-light hover:bg-glass transition-colors">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold ${getPlatformColor(account.platform)}`}>
                            {account.platform[0]}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{account.platform}</p>
                            <p className="text-xs text-foreground/60">{account.platformUserId}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-xs px-2 py-1 rounded-full ${isConnected ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                            {isConnected ? 'Connected' : 'Needs Reconnect'}
                          </span>
                          <button className="text-foreground/40 hover:text-red-500 transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-foreground/50">No accounts connected yet.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-semibold mb-6">Team Members</h2>
              <div className="space-y-4">
                {[
                  { name: 'Alice Smith', email: 'alice@acme.com', role: 'Owner' },
                  { name: 'Bob Jones', email: 'bob@acme.com', role: 'Admin' },
                  { name: 'Charlie Davis', email: 'charlie@acme.com', role: 'Editor' },
                ].map((member, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-glass-border">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{member.name}</p>
                        <p className="text-xs text-foreground/60">{member.email}</p>
                      </div>
                    </div>
                    <select className="bg-glass-light border border-glass-border rounded-lg text-sm px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground">
                      <option>{member.role}</option>
                      <option>Admin</option>
                      <option>Editor</option>
                      <option>Viewer</option>
                    </select>
                  </div>
                ))}
              </div>
              <button className="mt-6 flex items-center gap-2 px-4 py-2 border border-glass-border hover:bg-glass-light rounded-lg transition-colors font-medium text-sm">
                <Plus size={16} /> Invite Member
              </button>
            </div>
          )}

          {/* Other tabs can be implemented similarly */}
          {(activeTab === 'profile' || activeTab === 'preferences') && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col items-center justify-center h-[300px] text-foreground/50">
              <Settings2 size={48} className="mb-4 opacity-50" />
              <p>This section is under construction.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
