"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, PenSquare, Calendar, BarChart2, Settings, FileImage, Zap, Users2, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { motion } from "framer-motion";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/compose", icon: PenSquare, label: "Create Post" },
  { href: "/accounts", icon: Users2, label: "Accounts" },
  { href: "/calendar", icon: Calendar, label: "Calendar" },
  { href: "/media", icon: FileImage, label: "Media Library" },
  { href: "/analytics", icon: BarChart2, label: "Analytics" },
  { href: "/automations", icon: Zap, label: "Automations" },
];

export default function Sidebar({ userName, userInitials }: { userName: string; userInitials: string }) {
  const pathname = usePathname();

  return (
    <aside className="w-64 glass m-4 flex flex-col p-4 border border-glass-border rounded-2xl">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8 px-2 mt-4">
        <motion.div
          whileHover={{ rotate: 10, scale: 1.05 }}
          className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center font-bold text-white shadow-lg shadow-primary/30"
        >
          S
        </motion.div>
        <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">SocialAuto</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "text-white font-semibold"
                  : "text-foreground/60 hover:text-foreground hover:bg-glass-light"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary to-blue-600 shadow-lg shadow-primary/25"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <item.icon size={18} className="relative z-10 flex-shrink-0" />
              <span className="relative z-10 font-medium text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="mt-auto space-y-1">
        <Link
          href="/settings"
          className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
            pathname === "/settings"
              ? "text-white font-semibold"
              : "text-foreground/60 hover:text-foreground hover:bg-glass-light"
          }`}
        >
          {pathname === "/settings" && (
            <motion.div
              layoutId="activeNav"
              className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary to-blue-600 shadow-lg shadow-primary/25"
            />
          )}
          <Settings size={18} className="relative z-10" />
          <span className="relative z-10 font-medium text-sm">Settings</span>
        </Link>

        {/* User card */}
        <div className="mt-3 p-3.5 rounded-xl border border-glass-border bg-glass-light/50 flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary/40 to-purple-500/40 border border-glass-border flex items-center justify-center flex-shrink-0">
            <span className="font-bold text-xs text-foreground">{userInitials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">{userName}</p>
            <p className="text-xs text-foreground/50">Free Plan</p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            title="Sign out"
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-red-500/10 hover:text-red-400 text-foreground/40"
          >
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}
