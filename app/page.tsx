"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { SimpleHero } from "@/components/landing/SimpleHero";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-[#F9FAFB] text-brand-nearblack">
      <LandingNavbar />
      
      <SimpleHero />

      <FeaturesSection />
      <HowItWorks />
      
      {/* Final CTA Section */}
      <section className="py-40 px-6 bg-white overflow-hidden relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-12">Built for the next generation of builders.</h2>
          <Link href="/signup">
            <Button size="lg" className="rounded-[2rem] px-16 py-10 bg-brand-nearblack text-brand-sand font-black text-2xl transition-all hover:scale-105 shadow-[0_40px_100px_-15px_rgba(0,0,0,0.3)]">
              Join Skedro Today
            </Button>
          </Link>
          <p className="mt-12 text-gray-400 font-bold uppercase tracking-[4px] text-xs">Free to start — No credit card required</p>
        </div>
        
        {/* Background Accent */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-t from-black/[0.02] to-transparent -z-10" />
      </section>

      <footer className="py-20 px-6 border-t border-black/5 bg-[#F9FAFB] text-center">
        <div className="flex flex-col items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-brand-nearblack flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-brand-sand" />
            </div>
            <span className="text-xl font-black text-brand-nearblack tracking-tighter uppercase">Skedro</span>
          </div>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-[4px]">
            &copy; 2026 Skedro Technologies. Inspired by the best. Built for the bold.
          </p>
          <div className="flex gap-8">
            {['Twitter', 'GitHub', 'LinkedIn', 'Discord'].map(link => (
              <a key={link} href="#" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
