"use client";

import { Zap, Upload, MessageSquare, Bot, Plus, Play, Pause, MoreVertical } from 'lucide-react';

export default function AutomationsPage() {
  return (
    <div className="p-8 h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Automations</h1>
          <p className="text-foreground/60 mt-1">Set up bulk workflows and AI auto-replies.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors font-medium shadow-lg shadow-primary/20">
          <Plus size={18} />
          Create Workflow
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="glass-card p-6 border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-primary">
            <Upload size={100} />
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary mb-4 relative z-10">
            <Upload size={24} />
          </div>
          <h3 className="text-xl font-bold mb-2 relative z-10">Bulk Upload</h3>
          <p className="text-foreground/60 text-sm mb-6 max-w-[80%] relative z-10">Upload a CSV file containing hundreds of posts, dates, and media links. We&apos;ll schedule them all instantly.</p>
          <button className="px-4 py-2 bg-background border border-glass-border hover:bg-glass-light rounded-lg transition-colors font-medium text-sm relative z-10">
            Upload CSV
          </button>
        </div>

        <div className="glass-card p-6 border border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-transparent relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-purple-500">
            <Bot size={100} />
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-500 mb-4 relative z-10">
            <Bot size={24} />
          </div>
          <h3 className="text-xl font-bold mb-2 relative z-10">AI Auto-Reply</h3>
          <p className="text-foreground/60 text-sm mb-6 max-w-[80%] relative z-10">Train our AI on your brand voice to automatically reply to common questions and moderate spam.</p>
          <button className="px-4 py-2 bg-background border border-glass-border hover:bg-glass-light rounded-lg transition-colors font-medium text-sm relative z-10">
            Configure Rules
          </button>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-6">Active Workflows</h2>
      
      <div className="space-y-4">
        {[
          { name: 'Instagram FAQ Auto-Reply', trigger: 'On new comment', action: 'Generate AI Reply', status: 'active', runs: 1240 },
          { name: 'Twitter Spam Filter', trigger: 'On new mention', action: 'Hide if contains link', status: 'active', runs: 852 },
          { name: 'LinkedIn Lead Gen', trigger: 'Comment contains "Interested"', action: 'Send DM', status: 'paused', runs: 34 },
        ].map((workflow, i) => (
          <div key={i} className="glass-card p-4 flex items-center justify-between hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${workflow.status === 'active' ? 'bg-primary/20 text-primary' : 'bg-glass-light text-foreground/40'}`}>
                <Zap size={20} />
              </div>
              <div>
                <h4 className="font-semibold">{workflow.name}</h4>
                <div className="flex items-center gap-2 text-xs text-foreground/50 mt-1">
                  <span><span className="font-medium text-foreground/70">Trigger:</span> {workflow.trigger}</span>
                  <span>•</span>
                  <span><span className="font-medium text-foreground/70">Action:</span> {workflow.action}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-right hidden md:block">
                <p className="text-sm font-medium">{workflow.runs.toLocaleString()}</p>
                <p className="text-xs text-foreground/50">Total Runs</p>
              </div>
              
              <div className="flex items-center gap-2">
                {workflow.status === 'active' ? (
                  <button className="p-2 bg-green-500/10 text-green-500 hover:bg-green-500/20 rounded-lg transition-colors" title="Pause">
                    <Pause size={16} />
                  </button>
                ) : (
                  <button className="p-2 bg-glass-light hover:bg-glass rounded-lg transition-colors" title="Start">
                    <Play size={16} />
                  </button>
                )}
                <button className="p-2 bg-glass-light hover:bg-glass rounded-lg transition-colors">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
