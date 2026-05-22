"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useSession } from 'next-auth/react';
import { api } from '@/lib/api';
import {
  CheckCircle2, PlusCircle, Trash2, RefreshCw, ExternalLink, Wifi, WifiOff, AlertCircle
} from 'lucide-react';

const PLATFORMS = [
  {
    id: 'facebook',
    name: 'Facebook',
    color: '#1877F2',
    bg: 'rgba(24,119,242,0.12)',
    border: 'rgba(24,119,242,0.3)',
    description: 'Connect your Facebook page to schedule posts and view analytics.',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    )
  },
  {
    id: 'twitter',
    name: 'X (Twitter)',
    color: '#000000',
    bg: 'rgba(0,0,0,0.15)',
    border: 'rgba(255,255,255,0.2)',
    description: 'Post tweets, threads, and monitor engagement on X.',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    )
  },
  {
    id: 'instagram',
    name: 'Instagram',
    color: '#E1306C',
    bg: 'rgba(225,48,108,0.12)',
    border: 'rgba(225,48,108,0.3)',
    description: 'Schedule posts, stories, and reels to Instagram.',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    )
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    color: '#69C9D0',
    bg: 'rgba(105,201,208,0.12)',
    border: 'rgba(105,201,208,0.3)',
    description: 'Upload videos and manage your TikTok presence.',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05A6.34 6.34 0 003.15 15.3a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.77 1.52V6.77a4.85 4.85 0 01-1-.08z"/>
      </svg>
    )
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    color: '#0A66C2',
    bg: 'rgba(10,102,194,0.12)',
    border: 'rgba(10,102,194,0.3)',
    description: 'Share professional content and grow your network on LinkedIn.',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    )
  },
  {
    id: 'telegram',
    name: 'Telegram',
    color: '#26A5E4',
    bg: 'rgba(38,165,228,0.12)',
    border: 'rgba(38,165,228,0.3)',
    description: 'Broadcast messages to your Telegram channels and groups.',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    )
  },
  {
    id: 'youtube',
    name: 'YouTube',
    color: '#FF0000',
    bg: 'rgba(255,0,0,0.12)',
    border: 'rgba(255,0,0,0.3)',
    description: 'Manage your YouTube channel content and community posts.',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    )
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    color: '#E60023',
    bg: 'rgba(230,0,35,0.12)',
    border: 'rgba(230,0,35,0.3)',
    description: 'Pin content and manage your Pinterest boards.',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
      </svg>
    )
  },
];

export default function AccountsPage() {
  const { data: session } = useSession();
  const [connectedAccounts, setConnectedAccounts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [connecting, setConnecting] = useState<string | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const orgId = (session?.user as any)?.organizationId || '';

  useEffect(() => {
    loadAccounts();
  }, [orgId]);

  async function loadAccounts() {
    setIsLoading(true);
    try {
      const res = await api.accounts.getAll(orgId);
      setConnectedAccounts(res.accounts || []);
    } catch {
      setConnectedAccounts([]);
    } finally {
      setIsLoading(false);
    }
  }

  function showToast(msg: string, type: 'success' | 'error') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }

  async function handleConnect(platformId: string) {
    setConnecting(platformId);
    try {
      // Simulate OAuth — in production redirect to OAuth flow
      await api.accounts.connect({
        organizationId: orgId || 'default-org',
        platform: platformId.toUpperCase(),
        platformUserId: `${platformId}_user_demo`,
        accessToken: 'demo_token',
      });
      await loadAccounts();
      showToast(`${platformId} connected successfully!`, 'success');
    } catch {
      showToast(`Failed to connect ${platformId}. Please try again.`, 'error');
    } finally {
      setConnecting(null);
    }
  }

  async function handleDisconnect(accountId: string, platformName: string) {
    try {
      await api.accounts.disconnect(accountId);
      setConnectedAccounts(prev => prev.filter(a => a.id !== accountId));
      showToast(`${platformName} disconnected.`, 'success');
    } catch {
      showToast('Failed to disconnect. Please try again.', 'error');
    }
  }

  const connectedPlatformIds = connectedAccounts.map(a => a.platform?.toLowerCase());

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07 } }
  };
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
  };

  return (
    <div className="p-8 h-full overflow-y-auto">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl font-medium text-sm border backdrop-blur-xl ${
              toast.type === 'success'
                ? 'bg-green-500/20 border-green-500/30 text-green-400'
                : 'bg-red-500/20 border-red-500/30 text-red-400'
            }`}
          >
            {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Social Accounts</h1>
          <p className="text-foreground/60 mt-1">Connect and manage all your social media platforms in one place.</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={loadAccounts}
          className="flex items-center gap-2 px-4 py-2 glass-card border border-glass-border hover:border-primary/40 rounded-xl text-sm font-medium transition-colors"
        >
          <RefreshCw size={16} />
          Refresh
        </motion.button>
      </motion.div>

      {/* Connected accounts summary bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-5 mb-8 flex items-center gap-6 border border-glass-border"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center justify-center">
            <Wifi size={18} className="text-green-400" />
          </div>
          <div>
            <p className="text-2xl font-bold">{connectedAccounts.length}</p>
            <p className="text-xs text-foreground/50 font-medium">Connected</p>
          </div>
        </div>
        <div className="w-px h-10 bg-glass-border" />
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-foreground/10 border border-glass-border flex items-center justify-center">
            <WifiOff size={18} className="text-foreground/50" />
          </div>
          <div>
            <p className="text-2xl font-bold">{PLATFORMS.length - connectedAccounts.length}</p>
            <p className="text-xs text-foreground/50 font-medium">Available</p>
          </div>
        </div>
        <div className="ml-auto flex -space-x-2">
          {connectedAccounts.slice(0, 5).map((acc, i) => {
            const p = PLATFORMS.find(p => p.id === acc.platform?.toLowerCase());
            if (!p) return null;
            return (
              <div key={i} title={p.name} style={{ background: p.bg, borderColor: p.border, color: p.color }} className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs">
                <div className="w-4 h-4">{p.icon}</div>
              </div>
            );
          })}
          {connectedAccounts.length === 0 && (
            <p className="text-sm text-foreground/40 italic">No accounts connected yet.</p>
          )}
        </div>
      </motion.div>

      {/* Platform Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
      >
        {PLATFORMS.map((platform) => {
          const isConnected = connectedPlatformIds.includes(platform.id);
          const connectedAcc = connectedAccounts.find(a => a.platform?.toLowerCase() === platform.id);
          const isConnecting = connecting === platform.id;

          return (
            <motion.div
              key={platform.id}
              variants={cardVariants}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="glass-card p-6 flex flex-col gap-4 border transition-all duration-300"
              style={{
                borderColor: isConnected ? platform.border : 'rgba(255,255,255,0.08)',
                background: isConnected ? platform.bg : undefined,
              }}
            >
              {/* Platform header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center border"
                    style={{ background: platform.bg, borderColor: platform.border, color: platform.color }}
                  >
                    {platform.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-base">{platform.name}</h3>
                    {isConnected && connectedAcc && (
                      <p className="text-xs text-foreground/50 mt-0.5">@{connectedAcc.platformUserId}</p>
                    )}
                  </div>
                </div>
                {isConnected && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: `${platform.color}22`, color: platform.color }}>
                    <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: platform.color }} />
                    Active
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-foreground/60 leading-relaxed flex-1">{platform.description}</p>

              {/* Actions */}
              <div className="flex items-center gap-2 mt-auto">
                {isConnected ? (
                  <>
                    <button
                      onClick={() => handleDisconnect(connectedAcc.id, platform.name)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-400 border border-red-500/20 hover:bg-red-500/10 transition-colors"
                    >
                      <Trash2 size={13} /> Disconnect
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-foreground/70 border border-glass-border hover:bg-glass-light transition-colors ml-auto">
                      <ExternalLink size={13} /> View Profile
                    </button>
                  </>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleConnect(platform.id)}
                    disabled={isConnecting}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{
                      background: isConnecting ? 'rgba(255,255,255,0.05)' : platform.bg,
                      border: `1px solid ${platform.border}`,
                      color: platform.color,
                    }}
                  >
                    {isConnecting ? (
                      <>
                        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Connecting...
                      </>
                    ) : (
                      <>
                        <PlusCircle size={15} />
                        Connect {platform.name}
                      </>
                    )}
                  </motion.button>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
