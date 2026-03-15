"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export const SimpleHero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-gradient-to-b from-white to-orange-50">

      {/* Animated Gradient Blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">

        {/* Blob 1 */}
        <motion.div
          animate={{
            x: [-50, 50, -50],
            y: [-40, 40, -40],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[-150px] left-[-100px] w-[500px] h-[500px] rounded-full blur-[120px] opacity-40 mix-blend-multiply bg-gradient-to-br from-orange-200 to-amber-200"
        />

        {/* Blob 2 */}
        <motion.div
          animate={{
            x: [50, -50, 50],
            y: [40, -40, 40],
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-200px] right-[-120px] w-[600px] h-[600px] rounded-full blur-[140px] opacity-35 mix-blend-multiply bg-gradient-to-br from-yellow-200 to-orange-300"
        />

        {/* Blob 3 */}
        <motion.div
          animate={{
            x: [-40, 40, -40],
            y: [-50, 50, -50],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full blur-[110px] opacity-35 mix-blend-multiply bg-gradient-to-br from-pink-200 to-orange-200"
        />

      </div>

      {/* Hero Content */}
      <div className="max-w-5xl mx-auto relative z-10">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white shadow-sm border border-black/5 mb-10 text-[10px] font-black text-brand-nearblack uppercase tracking-[4px]"
        >
          <Sparkles className="w-4 h-4 text-orange-400" />
          <span>AI Design Engine v3.0</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-5xl md:text-7xl xl:text-8xl font-black tracking-tighter text-brand-nearblack mb-8 leading-[0.9]"
        >
          Turn Ideas Into <br />
          <span className="text-gray-300">Interfaces Instantly.</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg md:text-xl text-gray-500 mb-14 max-w-2xl mx-auto leading-relaxed font-semibold"
        >
          Generate full web interfaces from prompts, sketches, or wireframes
          using autonomous AI.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <Link href="/builder">
            <Button
              size="lg"
              className="rounded-2xl px-12 py-7 bg-brand-nearblack text-brand-sand font-black text-base transition-all hover:scale-105 active:scale-95 shadow-xl shadow-black/10 gap-4 group"
            >
              Start Building
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>

          <Button
            size="lg"
            variant="secondary"
            onClick={() =>
              document
                .getElementById("demo")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="rounded-2xl px-12 py-7 bg-white text-brand-nearblack font-black text-base border border-black/5 transition-all hover:bg-gray-50 hover:scale-105 active:scale-95 gap-4"
          >
            <Play className="w-5 h-5 fill-current" /> View Demo
          </Button>
        </motion.div>
      </div>
    </section>
  );
};