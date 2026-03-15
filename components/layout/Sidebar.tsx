"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  PenTool, 
  Settings, 
  LogOut,
  ChevronRight,
  Zap,
  Sparkles,
  HelpCircle,
  LayoutTemplate
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useAuth } from "@/components/AuthProvider";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: PenTool, label: "Design Canvas", href: "/builder" },
  { icon: LayoutTemplate, label: "My Designs", href: "/projects" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export const Sidebar = () => {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <aside className="w-72 h-screen border-r border-black/5 bg-white/40 backdrop-blur-3xl flex flex-col sticky top-0 z-50 transition-all duration-500">
      <div className="p-8 pb-12 flex items-center gap-3">
        <Link href="/dashboard" className="flex items-center gap-3 transition-transform hover:scale-105">
          <div className="w-10 h-10 rounded-[1.2rem] bg-brand-nearblack flex items-center justify-center shadow-2xl shadow-black/20">
            <Zap className="w-6 h-6 text-brand-sand fill-current" />
          </div>
          <div>
            <h2 className="text-xl font-black text-brand-nearblack tracking-tighter leading-none mb-1">Skedro</h2>
            <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest leading-none">Pro Engine</span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        <div className="px-5 mb-4">
           <p className="text-[10px] font-black text-gray-400 uppercase tracking-[3px]">Workspace</p>
        </div>
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={cn(
                  "relative flex items-center justify-between px-5 py-3.5 rounded-2xl text-sm font-bold transition-all group overflow-hidden",
                  isActive 
                    ? "bg-brand-nearblack text-white shadow-xl shadow-black/10" 
                    : "text-gray-400 hover:text-brand-nearblack hover:bg-black/5"
                )}
              >
                <div className="flex items-center gap-4 relative z-10">
                  <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-brand-sand" : "text-gray-300 group-hover:text-brand-nearblack")} />
                  <span>{item.label}</span>
                </div>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <ChevronRight className="w-4 h-4 text-brand-sand" />
                  </motion.div>
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 space-y-4">
        <div className="p-6 rounded-3xl bg-brand-sand/30 border border-brand-sand/50 group hover:bg-brand-sand/40 transition-colors cursor-pointer relative overflow-hidden">
           <Sparkles className="absolute -top-2 -right-2 w-16 h-16 text-brand-sand opacity-20 rotate-12" />
           <p className="text-xs font-black text-brand-nearblack uppercase tracking-widest mb-1 relative z-10">Upgrade to Pro</p>
           <p className="text-[10px] text-gray-700 font-medium leading-relaxed relative z-10">Unlock Gemini Advanced for unlimited generations.</p>
        </div>
        
        <div className="px-2 pt-4">
          <button 
            onClick={() => logout()}
            className="flex items-center gap-3 w-full px-5 py-3.5 text-gray-400 hover:text-red-500 hover:bg-red-50/50 rounded-2xl transition-all font-bold text-sm"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>

        <div className="flex items-center justify-between px-5 pt-4">
           <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-gray-300" />
              <span className="text-[11px] font-bold text-gray-400">Support</span>
           </div>
           <span className="text-[10px] font-black text-gray-200">v2.4.1</span>
        </div>
      </div>
    </aside>
  );
};
