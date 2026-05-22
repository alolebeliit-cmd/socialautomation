"use client";

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { api } from '@/lib/api';

export default function CalendarPage() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const [scheduledPosts, setScheduledPosts] = useState<any[]>([]);

  useEffect(() => {
    async function loadScheduledPosts() {
      try {
        const res = await api.posts.getScheduled('');
        setScheduledPosts(res.posts || []);
      } catch (e) {
        console.error("Failed to load scheduled posts", e);
      }
    }
    loadScheduledPosts();
  }, []);

  // Mock calendar grid (5 weeks)
  const dates = Array.from({ length: 35 }, (_, i) => {
    const day = i - 2; // Offset to start month on Wednesday
    const isCurrentMonth = day > 0 && day <= 31;
    
    const postsForDay = isCurrentMonth 
      ? scheduledPosts.filter(p => p.scheduledFor && new Date(p.scheduledFor).getDate() === day)
      : [];

    return {
      date: isCurrentMonth ? day : null,
      isCurrentMonth,
      posts: postsForDay,
    };
  });

  return (
    <div className="p-8 h-full overflow-y-auto flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Calendar</h1>
          <p className="text-foreground/60 mt-1">Schedule and manage your upcoming posts.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors font-medium shadow-lg shadow-primary/20">
          <Plus size={18} />
          Schedule Post
        </button>
      </div>

      <div className="glass-card flex-1 flex flex-col overflow-hidden min-h-[600px]">
        {/* Calendar Header */}
        <div className="p-4 border-b border-glass-border flex items-center justify-between bg-glass-light">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold">May 2026</h2>
            <div className="flex items-center gap-1 bg-background rounded-lg border border-glass-border p-1">
              <button className="p-1 hover:bg-glass rounded text-foreground/60 hover:text-foreground transition-colors"><ChevronLeft size={18} /></button>
              <button className="px-3 py-1 text-sm font-medium hover:bg-glass rounded transition-colors">Today</button>
              <button className="p-1 hover:bg-glass rounded text-foreground/60 hover:text-foreground transition-colors"><ChevronRight size={18} /></button>
            </div>
          </div>
          <div className="flex bg-background border border-glass-border rounded-lg p-1">
            <button className="px-4 py-1.5 rounded bg-primary/10 text-primary font-medium text-sm">Month</button>
            <button className="px-4 py-1.5 rounded hover:bg-glass text-foreground/60 font-medium text-sm transition-colors">Week</button>
          </div>
        </div>

        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-glass-border bg-glass-light">
          {days.map((day) => (
            <div key={day} className="py-3 text-center text-sm font-medium text-foreground/60">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="flex-1 grid grid-cols-7 grid-rows-5">
          {dates.map((cell, i) => (
            <div 
              key={i} 
              className={`border-r border-b border-glass-border p-2 transition-colors min-h-[100px] flex flex-col group cursor-pointer hover:bg-glass-light
                ${cell.isCurrentMonth ? '' : 'bg-background/40 opacity-50'}
              `}
            >
              <div className="flex justify-between items-start">
                <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full
                  ${cell.date === 21 ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-foreground/80'}
                `}>
                  {cell.date}
                </span>
              </div>
              
              <div className="flex-1 mt-2 space-y-1 overflow-y-auto">
                {cell.posts.map((post: any) => (
                  <div key={post.id} className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-xs px-2 py-1 rounded text-foreground/80 truncate">
                    {new Date(post.scheduledFor).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {post.content}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
