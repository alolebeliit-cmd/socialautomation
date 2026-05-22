"use client";

import { useEffect, useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { useSession } from 'next-auth/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Users, MessageSquare, Heart, Share2, Sparkles, TrendingUp, Calendar, Zap } from 'lucide-react';
import { api } from '@/lib/api';
import Link from 'next/link';

const engagementData = [
  { name: 'Mon', followers: 4000, engagement: 2400, posts: 3 },
  { name: 'Tue', followers: 4200, engagement: 2600, posts: 5 },
  { name: 'Wed', followers: 4500, engagement: 2900, posts: 2 },
  { name: 'Thu', followers: 4800, engagement: 3100, posts: 6 },
  { name: 'Fri', followers: 5100, engagement: 3400, posts: 4 },
  { name: 'Sat', followers: 5400, engagement: 3800, posts: 7 },
  { name: 'Sun', followers: 5800, engagement: 4200, posts: 5 },
];

const platformData = [
  { name: 'Instagram', value: 38, color: '#E1306C' },
  { name: 'Facebook', value: 24, color: '#1877F2' },
  { name: 'X', value: 18, color: '#000000' },
  { name: 'LinkedIn', value: 12, color: '#0A66C2' },
  { name: 'TikTok', value: 8, color: '#69C9D0' },
];

const stats = [
  { label: "Total Followers", value: "124,592", icon: Users, trend: "+12.5%", up: true, color: "from-blue-500/20 to-blue-600/5", border: "border-blue-500/20", iconColor: "text-blue-400" },
  { label: "Engagement Rate", value: "4.8%", icon: Heart, trend: "+2.1%", up: true, color: "from-pink-500/20 to-pink-600/5", border: "border-pink-500/20", iconColor: "text-pink-400" },
  { label: "Comments", value: "8,942", icon: MessageSquare, trend: "+14.2%", up: true, color: "from-purple-500/20 to-purple-600/5", border: "border-purple-500/20", iconColor: "text-purple-400" },
  { label: "Shares", value: "1,204", icon: Share2, trend: "-0.5%", up: false, color: "from-orange-500/20 to-orange-600/5", border: "border-orange-500/20", iconColor: "text-orange-400" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background/95 border border-glass-border rounded-xl p-3 shadow-xl backdrop-blur-xl text-xs">
        <p className="font-semibold text-foreground/80 mb-2">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color }} className="font-medium">
            {p.name}: {p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { data: session } = useSession();
  const [recentPosts, setRecentPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const orgId = (session?.user as any)?.organizationId || '';

  useEffect(() => {
    async function loadData() {
      try {
        const res = await api.posts.getAll(orgId);
        setRecentPosts(res.posts.slice(0, 5));
      } catch (e) {
        console.error("Failed to load dashboard data:", e);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [orgId]);

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } }
  };
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  const userName = session?.user?.name?.split(' ')[0] || 'there';

  return (
    <div className="p-8 h-full overflow-y-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, {userName} 👋
          </h1>
          <p className="text-foreground/50 mt-1 text-sm">Here&apos;s what&apos;s happening across your social accounts today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/accounts" className="flex items-center gap-2 px-4 py-2.5 glass-card border border-glass-border hover:border-primary/40 rounded-xl text-sm font-medium transition-all">
            <Zap size={16} className="text-primary" />
            Manage Accounts
          </Link>
          <Link href="/compose" className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white rounded-xl transition-all font-semibold shadow-lg shadow-primary/25 text-sm">
            <Sparkles size={16} />
            Create Post
          </Link>
        </div>
      </motion.div>

      {/* Metrics Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            variants={cardVariants}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className={`glass-card p-6 border ${stat.border} bg-gradient-to-br ${stat.color}`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl bg-glass-light border border-glass-border flex items-center justify-center`}>
                <stat.icon size={18} className={stat.iconColor} />
              </div>
              <span className={`text-sm font-semibold flex items-center gap-1 ${stat.up ? 'text-green-400' : 'text-red-400'}`}>
                {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.trend}
              </span>
            </div>
            <h3 className="text-foreground/50 text-xs font-semibold uppercase tracking-wider">{stat.label}</h3>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Main Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="lg:col-span-2 glass-card p-6 border border-glass-border"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-base">Audience Growth & Engagement</h3>
              <p className="text-xs text-foreground/40 mt-0.5">Last 7 days</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-foreground/50"><span className="w-3 h-0.5 bg-blue-400 inline-block rounded-full" />Followers</span>
              <span className="flex items-center gap-1.5 text-foreground/50"><span className="w-3 h-0.5 bg-purple-400 inline-block rounded-full" />Engagement</span>
            </div>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={engagementData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                <defs>
                  <linearGradient id="followersGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="engagementGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="transparent" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }} />
                <YAxis stroke="transparent" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }} width={40} />
                <Tooltip content={<CustomTooltip />} />
                <Area yAxisId={0} type="monotone" dataKey="followers" stroke="#3b82f6" strokeWidth={2.5} fill="url(#followersGrad)" dot={false} name="Followers" />
                <Area yAxisId={0} type="monotone" dataKey="engagement" stroke="#a855f7" strokeWidth={2.5} fill="url(#engagementGrad)" dot={false} name="Engagement" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Platform Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass-card p-6 border border-glass-border flex flex-col"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-base">Platform Split</h3>
            <TrendingUp size={16} className="text-foreground/40" />
          </div>
          <div className="flex-1 space-y-4">
            {platformData.map((p, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5 text-sm">
                  <span className="font-medium text-foreground/80">{p.name}</span>
                  <span className="font-bold" style={{ color: p.color }}>{p.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-glass-light overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${p.value}%` }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.7, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: p.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Posts per day bar chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 glass-card p-6 border border-glass-border"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-base">Posts Published</h3>
              <p className="text-xs text-foreground/40 mt-0.5">Daily output this week</p>
            </div>
            <Calendar size={16} className="text-foreground/40" />
          </div>
          <div className="h-[180px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="transparent" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }} />
                <YAxis stroke="transparent" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }} width={30} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="posts" name="Posts" fill="url(#barGrad)" radius={[6, 6, 0, 0]}>
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#60a5fa" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.6} />
                    </linearGradient>
                  </defs>
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="glass-card p-6 border border-glass-border flex flex-col"
        >
          <h3 className="font-bold text-base mb-4">Recent Activity</h3>
          <div className="flex-1 space-y-3 overflow-y-auto">
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="animate-pulse flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-glass-light mt-2 flex-shrink-0" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 bg-glass-light rounded w-3/4" />
                      <div className="h-2 bg-glass-light rounded w-full" />
                    </div>
                  </div>
                ))}
              </div>
            ) : recentPosts.length > 0 ? (
              recentPosts.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.07 }}
                  className="flex gap-3 pb-3 border-b border-glass-border last:border-0 last:pb-0"
                >
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">You posted</p>
                    <p className="text-xs text-foreground/50 mt-0.5 line-clamp-2">&quot;{post.content}&quot;</p>
                    <p className="text-xs text-foreground/30 mt-1">{new Date(post.createdAt).toLocaleDateString()}</p>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-8">
                <Sparkles size={28} className="text-foreground/20 mb-3" />
                <p className="text-sm text-foreground/40 font-medium">No posts yet</p>
                <p className="text-xs text-foreground/30 mt-1">Create your first post to see activity here.</p>
                <Link href="/compose" className="mt-4 text-xs text-primary font-semibold hover:underline">
                  Create a post →
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
