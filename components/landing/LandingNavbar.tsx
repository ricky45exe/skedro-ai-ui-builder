"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/components/AuthProvider';
import { Sparkles } from 'lucide-react';

export const LandingNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`
      fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 py-4
      ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-black/5' : 'bg-transparent'}
    `}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-2xl bg-brand-nearblack flex items-center justify-center transition-transform group-hover:rotate-12">
            <Sparkles className="w-5 h-5 text-brand-sand" />
          </div>
          <span className="text-xl font-black text-brand-nearblack tracking-tighter uppercase">Skedro</span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {['Features', 'Demo', 'Builder'].map((item) => (
            <Link 
              key={item} 
              href={item === 'Builder' ? '/builder' : `#${item.toLowerCase()}`}
              className="text-[11px] font-black uppercase tracking-[3px] text-gray-400 hover:text-brand-nearblack transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <Link href="/dashboard">
              <Button size="sm" className="rounded-xl px-6 font-black text-[10px] uppercase tracking-widest">
                Go to Dashboard
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/login" className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-black mr-4">
                Login
              </Link>
              <Link href="/signup">
                <Button size="sm" className="rounded-xl px-6 font-black text-[10px] uppercase tracking-widest">
                  Start Building
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
