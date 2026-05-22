import Link from "next/link";
import { Sparkles, User, Building2 } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center">
      <div className="absolute inset-0 bg-background/90 backdrop-blur-md"></div>
      
      <div className="w-full max-w-xl p-8 glass-card relative z-10 mx-4 my-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-tr from-primary to-purple-500 mb-4 shadow-lg shadow-primary/20">
            <Sparkles className="text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
          <p className="text-foreground/60 text-sm mt-2">Start automating your social media today.</p>
        </div>

        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/80 flex items-center gap-2">
                <User size={16}/> Full Name
              </label>
              <input 
                type="text" 
                className="w-full px-4 py-2.5 rounded-xl bg-glass-light border border-glass-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/80 flex items-center gap-2">
                <Building2 size={16}/> Organization Name
              </label>
              <input 
                type="text" 
                className="w-full px-4 py-2.5 rounded-xl bg-glass-light border border-glass-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all"
                placeholder="Acme Corp"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/80">Email address</label>
            <input 
              type="email" 
              className="w-full px-4 py-2.5 rounded-xl bg-glass-light border border-glass-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all"
              placeholder="name@company.com"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/80">Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-2.5 rounded-xl bg-glass-light border border-glass-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all"
              placeholder="••••••••"
            />
            <p className="text-xs text-foreground/50">Must be at least 8 characters long.</p>
          </div>

          <button className="w-full py-3 px-4 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all shadow-lg shadow-primary/20 mt-6">
            Get Started Free
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-foreground/60">
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:underline font-medium">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
