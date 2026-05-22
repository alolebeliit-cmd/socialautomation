"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession } from 'next-auth/react';
import { Sparkles, Image as ImageIcon, Send, Clock, Hash, Wand2, CheckCircle2, X } from 'lucide-react';
import { api } from '@/lib/api';

export default function ComposePage() {
  const { data: session } = useSession();
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [selectedAccountId, setSelectedAccountId] = useState<string>('');
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const orgId = (session?.user as any)?.organizationId || '';

  useEffect(() => {
    async function loadAccounts() {
      try {
        const res = await api.accounts.getAll(orgId);
        setAccounts(res.accounts || []);
        if (res.accounts && res.accounts.length > 0) {
          setSelectedAccountId(res.accounts[0].id);
        }
      } catch (e) {
        console.error("Failed to load accounts", e);
      }
    }
    loadAccounts();
  }, [orgId]);

  function showToast(msg: string, type: 'success' | 'error') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }

  const handlePost = async () => {
    if (!content || !selectedAccountId) return;
    setIsLoading(true);
    try {
      await api.posts.create({
        organizationId: orgId || 'default-org',
        accountId: selectedAccountId,
        content,
        status: 'PUBLISHED'
      });
      setContent('');
      showToast('Post published successfully! 🎉', 'success');
    } catch (e) {
      showToast('Failed to publish post. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateAI = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    setAiSuggestions([]);
    try {
      const res = await api.ai.generateCaption(aiPrompt);
      setAiSuggestions([res.caption]);
    } catch (e) {
      setAiSuggestions(["Failed to connect to AI service. Make sure you are logged in."]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleRewriteAI = async () => {
    if (!content.trim()) return;
    setIsAiLoading(true);
    try {
      const res = await api.ai.rewrite(content, 'engaging');
      setContent(res.rewritten);
    } catch (e) {
      showToast('AI rewrite failed. Please try again.', 'error');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleGenerateHashtags = async () => {
    if (!content.trim() && !aiPrompt.trim()) return;
    setIsAiLoading(true);
    try {
      const topic = aiPrompt || content.slice(0, 60);
      const res = await api.ai.generateHashtags(topic, 5);
      setContent(prev => prev + '\n\n' + res.hashtags.join(' '));
    } catch (e) {
      showToast('Failed to generate hashtags.', 'error');
    } finally {
      setIsAiLoading(false);
    }
  };

  const getPlatformColor = (platform: string) => {
    const colors: Record<string, string> = {
      FACEBOOK: '#1877F2', TWITTER: '#000', INSTAGRAM: '#E1306C',
      TIKTOK: '#69C9D0', LINKEDIN: '#0A66C2', TELEGRAM: '#26A5E4',
      YOUTUBE: '#FF0000', PINTEREST: '#E60023',
    };
    return colors[platform?.toUpperCase()] || '#60a5fa';
  };

  const charLimit = 2200;
  const charPercent = Math.min((content.length / charLimit) * 100, 100);
  const charColor = charPercent > 90 ? '#ef4444' : charPercent > 70 ? '#f59e0b' : '#60a5fa';

  return (
    <div className="p-8 h-full overflow-y-auto flex gap-6">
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
            {toast.type === 'success' ? <CheckCircle2 size={18} /> : <X size={18} />}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editor Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create Post</h1>
          <p className="text-foreground/50 mt-1 text-sm">Write your content or let AI do the heavy lifting.</p>
        </div>

        <div className="flex-1 glass-card border border-glass-border flex flex-col overflow-hidden">
          {/* Account Selector */}
          <div className="p-5 border-b border-glass-border">
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground/40 mb-3">Post to</p>
            <div className="flex flex-wrap items-center gap-2">
              {accounts.length === 0 ? (
                <span className="text-sm text-foreground/40 italic">No accounts connected. <a href="/accounts" className="text-primary hover:underline">Connect one →</a></span>
              ) : (
                accounts.map((acc) => {
                  const color = getPlatformColor(acc.platform);
                  const isSelected = selectedAccountId === acc.id;
                  return (
                    <motion.button
                      key={acc.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedAccountId(acc.id)}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-all"
                      style={{
                        borderColor: isSelected ? color : 'rgba(255,255,255,0.1)',
                        background: isSelected ? `${color}22` : 'transparent',
                        color: isSelected ? color : 'rgba(255,255,255,0.5)',
                      }}
                    >
                      <span className="w-2 h-2 rounded-full" style={{ background: color }} />
                      {acc.platform} · @{acc.platformUserId}
                    </motion.button>
                  );
                })
              )}
            </div>
          </div>

          {/* Text Area */}
          <div className="flex-1 p-5">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full h-full bg-transparent border-0 focus:ring-0 resize-none outline-none text-base text-foreground placeholder:text-foreground/25 leading-relaxed"
              placeholder="What do you want to share with your audience? ✨"
            />
          </div>

          {/* Editor Toolbar */}
          <div className="p-4 border-t border-glass-border flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button className="p-2.5 hover:bg-glass-light rounded-xl transition-colors text-foreground/50 hover:text-foreground" title="Add Media">
                <ImageIcon size={18} />
              </button>
              <button
                onClick={handleGenerateHashtags}
                className="p-2.5 hover:bg-glass-light rounded-xl transition-colors text-foreground/50 hover:text-primary"
                title="Generate Hashtags"
              >
                <Hash size={18} />
              </button>
              <button
                onClick={handleRewriteAI}
                className="p-2.5 hover:bg-glass-light rounded-xl transition-colors text-primary"
                title="Rewrite with AI"
              >
                <Wand2 size={18} />
              </button>
            </div>

            <div className="flex items-center gap-3">
              {/* Char counter circle */}
              <div className="relative w-8 h-8">
                <svg className="w-8 h-8 -rotate-90" viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="12" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
                  <circle
                    cx="16" cy="16" r="12" fill="none"
                    stroke={charColor}
                    strokeWidth="3"
                    strokeDasharray={`${2 * Math.PI * 12}`}
                    strokeDashoffset={`${2 * Math.PI * 12 * (1 - charPercent / 100)}`}
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />
                </svg>
                {charPercent > 80 && (
                  <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold" style={{ color: charColor }}>
                    {charLimit - content.length}
                  </span>
                )}
              </div>

              <button className="flex items-center gap-2 px-4 py-2 border border-glass-border hover:bg-glass-light rounded-xl transition-colors text-sm font-medium">
                <Clock size={15} /> Schedule
              </button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handlePost}
                disabled={isLoading || !content || !selectedAccountId}
                className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl transition-all font-semibold text-sm shadow-lg shadow-primary/20"
              >
                {isLoading ? (
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : <Send size={15} />}
                {isLoading ? 'Posting...' : 'Post Now'}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* AI Assistant Sidebar */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15 }}
        className="w-80 flex flex-col"
      >
        <div className="glass-card flex-1 flex flex-col overflow-hidden border border-primary/20 shadow-xl shadow-primary/5">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-primary/10 via-blue-500/5 to-purple-500/10 border-b border-glass-border flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
              <Sparkles size={14} className="text-white" />
            </div>
            <h3 className="font-bold text-sm">AI Assistant</h3>
            {isAiLoading && (
              <div className="ml-auto flex items-center gap-1.5 text-xs text-primary/70">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            <div className="bg-glass-light rounded-2xl rounded-tl-sm p-3.5 border border-glass-border text-sm leading-relaxed text-foreground/80">
              Hi! I&apos;m your AI assistant. Tell me what you want to post about and I&apos;ll generate engaging content for you. 🚀
            </div>

            <AnimatePresence>
              {aiSuggestions.map((suggestion, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2"
                >
                  <p className="text-xs font-semibold text-foreground/40 pl-1">AI Generated</p>
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setContent(suggestion)}
                    className="p-3.5 bg-gradient-to-br from-primary/10 to-purple-500/5 rounded-2xl rounded-tl-sm border border-primary/20 cursor-pointer hover:border-primary/40 transition-all text-sm leading-relaxed"
                  >
                    <p className="text-foreground/80">{suggestion}</p>
                    <p className="text-xs text-primary mt-2 font-semibold">Tap to use ↗</p>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isAiLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-glass-light rounded-2xl rounded-tl-sm p-3.5 border border-glass-border"
              >
                <div className="flex gap-1.5">
                  {[0, 150, 300].map((d) => (
                    <div key={d} className="w-2 h-2 rounded-full bg-foreground/30 animate-bounce" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="px-4 pb-2 flex flex-wrap gap-1.5">
            {['Viral caption', 'Professional tone', 'Add emojis', 'Make shorter'].map((action) => (
              <button
                key={action}
                onClick={() => { setAiPrompt(action); }}
                className="px-2.5 py-1 rounded-lg text-xs bg-glass-light border border-glass-border hover:border-primary/30 hover:text-primary transition-colors text-foreground/50 font-medium"
              >
                {action}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-glass-border">
            <div className="relative">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerateAI()}
                className="w-full pl-4 pr-12 py-3 rounded-xl bg-background/50 border border-glass-border focus:outline-none focus:ring-2 focus:ring-primary/40 text-sm placeholder:text-foreground/30 transition-all"
                placeholder="Ask AI to generate content..."
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleGenerateAI}
                disabled={isAiLoading || !aiPrompt.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-primary to-purple-500 rounded-lg flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <Send size={13} />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
