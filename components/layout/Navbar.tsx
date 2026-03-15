"use client";

import React from "react";
import { 
  User, 
  Bell, 
  Search,
  Zap,
  ChevronDown
} from "lucide-react";
import { Button } from "../ui/Button";
import { useAuth } from "@/components/AuthProvider";

export const Navbar = () => {
  const { user } = useAuth();
  const userName = user?.email ? user.email.split('@')[0] : "Account";

  return (
    <header className="h-20 border-b border-black/5 bg-white/40 backdrop-blur-3xl px-8 flex items-center justify-between sticky top-0 z-40 transition-all duration-500">
      <div className="flex items-center gap-6 flex-1 max-w-xl">
        <div className="relative w-full group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-brand-nearblack transition-colors" />
          <input 
            type="text" 
            placeholder="Search commands or files... (⌘K)" 
            className="w-full bg-black/[0.03] border border-transparent focus:bg-white focus:border-black/5 focus:ring-4 focus:ring-black/5 rounded-2xl py-2.5 pl-11 pr-4 text-sm font-medium transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
           <Button variant="ghost" size="sm" className="p-2.5 h-10 w-10 rounded-xl text-gray-400 hover:text-brand-nearblack">
              <Bell className="w-5 h-5" />
           </Button>
           <Button variant="ghost" size="sm" className="p-2.5 h-10 w-10 rounded-xl text-gray-400 hover:text-brand-nearblack">
              <Zap className="w-5 h-5" />
           </Button>
        </div>
        
        <div className="h-6 w-px bg-black/5 mx-2" />
        
        <button className="flex items-center gap-3 p-1.5 pr-4 rounded-2xl hover:bg-black/5 transition-all group">
          <div className="w-9 h-9 rounded-xl bg-brand-sand flex items-center justify-center border border-black/5 shadow-inner">
            <User className="w-5 h-5 text-brand-nearblack" />
          </div>
          <div className="hidden md:flex flex-col items-start leading-none">
            <span className="text-sm font-black text-brand-nearblack tracking-tight capitalize">{userName}</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
              {user?.email ? "Pro Plan" : "Loading..."}
            </span>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-300 group-hover:text-brand-nearblack transition-colors" />
        </button>
      </div>
    </header>
  );
};
