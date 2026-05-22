import Link from "next/link";
import { ArrowRight, Sparkles, Zap, Globe, Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-8 py-6 flex items-center justify-between sticky top-0 z-50 glass border-b-0 border-b-transparent">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">SocialAuto</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">Sign In</Link>
          <Link href="/signup" className="text-sm font-medium bg-primary text-white px-4 py-2 rounded-full hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            Get Started
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-4 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
          
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card border-primary/20 text-primary text-sm font-medium mb-8">
              <Sparkles size={14} />
              <span>AI-Powered Social Media Management</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
              Automate your social growth <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">with artificial intelligence</span>
            </h1>
            
            <p className="text-xl text-foreground/60 mb-10 max-w-2xl mx-auto leading-relaxed">
              Generate viral captions, schedule months of content in minutes, and let our AI auto-reply to your audience. Grow faster with less effort.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup" className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 text-lg">
                Start your free trial <ArrowRight size={20} />
              </Link>
              <Link href="#demo" className="w-full sm:w-auto px-8 py-4 glass-card font-medium flex items-center justify-center hover:bg-glass-light transition-all text-lg">
                View Demo
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-glass-light">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Everything you need to scale</h2>
              <p className="text-foreground/60">Powerful tools designed for modern creators and teams.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "AI Content Generation", desc: "Instantly create captions, hashtags, and entire posts tailored to your brand's voice." },
                { icon: Globe, title: "Multi-Platform Sync", desc: "Connect X, Instagram, LinkedIn, and TikTok. Publish everywhere with one click." },
                { icon: Shield, title: "Automated Moderation", desc: "Let AI handle comment replies and filter out spam 24/7." }
              ].map((feature, i) => (
                <div key={i} className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center mb-6">
                    <feature.icon className="text-primary" size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-foreground/60 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center border-t border-glass-border">
        <p className="text-foreground/50 text-sm">© 2026 SocialAuto.io. All rights reserved.</p>
      </footer>
    </div>
  );
}
