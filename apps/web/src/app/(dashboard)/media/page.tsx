"use client";

import { UploadCloud, Search, Filter, Image as ImageIcon, Video, Folder, MoreVertical } from 'lucide-react';

export default function MediaLibraryPage() {
  return (
    <div className="p-8 h-full overflow-y-auto flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Media Library</h1>
          <p className="text-foreground/60 mt-1">Manage all your images, videos, and assets in one place.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors font-medium shadow-lg shadow-primary/20">
          <UploadCloud size={18} />
          Upload Files
        </button>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
          <input 
            type="text" 
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-glass-light border border-glass-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
            placeholder="Search media..."
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 glass-card hover:bg-glass-light transition-colors rounded-xl text-sm font-medium">
          <Filter size={16} /> Filters
        </button>
        <div className="flex bg-glass-light border border-glass-border rounded-xl p-1 ml-auto">
          <button className="px-3 py-1.5 rounded-lg bg-background shadow font-medium text-sm">All</button>
          <button className="px-3 py-1.5 rounded-lg hover:bg-foreground/5 font-medium text-sm text-foreground/60">Images</button>
          <button className="px-3 py-1.5 rounded-lg hover:bg-foreground/5 font-medium text-sm text-foreground/60">Videos</button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {/* Folders */}
        <div className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer hover:bg-glass-light transition-all border-dashed border-2 border-primary/30 bg-primary/5">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3">
            <Folder size={24} />
          </div>
          <span className="font-medium text-sm">Product Launch</span>
          <span className="text-xs text-foreground/50 mt-1">12 files</span>
        </div>
        <div className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer hover:bg-glass-light transition-all border-dashed border-2 border-primary/30 bg-primary/5">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3">
            <Folder size={24} />
          </div>
          <span className="font-medium text-sm">Brand Assets</span>
          <span className="text-xs text-foreground/50 mt-1">45 files</span>
        </div>

        {/* Media Items */}
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="group relative aspect-square rounded-2xl overflow-hidden border border-glass-border bg-glass-light">
            <img 
              src={`https://images.unsplash.com/photo-${1600000000000 + i}?auto=format&fit=crop&w=400&q=80`} 
              alt="Media" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
              <div className="flex justify-end">
                <button className="p-1.5 bg-background/20 backdrop-blur-md hover:bg-background/40 rounded-lg text-white">
                  <MoreVertical size={16} />
                </button>
              </div>
              <div className="text-white">
                <p className="text-xs font-medium truncate">image_post_{i}.jpg</p>
                <p className="text-[10px] text-white/70">2.4 MB</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
