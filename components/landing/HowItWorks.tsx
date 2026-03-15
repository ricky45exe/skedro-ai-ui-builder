"use client";

import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: "01",
    title: "Describe your concept",
    text: "Type a prompt or upload a sketch. Skedro understands the core of your product."
  },
  {
    num: "02",
    title: "AI Generates UI",
    text: "Our engine crafts premium, responsive layouts using high-fidelity components."
  },
  {
    num: "03",
    title: "Edit in real-time",
    text: "Refine every detail on our design canvas. Add, move, and customize with ease."
  },
  {
    num: "04",
    title: "Export & Ship",
    text: "Download clean, production-ready React code styled with Tailwind CSS."
  }
];

export const HowItWorks = () => {
  return (
    <section id="demo" className="py-32 px-6 bg-brand-nearblack text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full design-grid opacity-[0.05]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <p className="text-[10px] font-black text-brand-sand uppercase tracking-[4px] mb-6">Workflow</p>
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter leading-none">From zero to <br /> production in minutes.</h2>
          </div>
          <p className="text-gray-400 font-medium max-w-sm leading-relaxed translate-y-[-10px]">
            We've eliminated the friction between design and development. Focus on your idea, we'll handle the initial implementation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="text-5xl font-black text-white/5 mb-6 group-hover:text-brand-sand/20 transition-colors duration-500">{step.num}</div>
              <h3 className="text-xl font-bold mb-4 tracking-tight">{step.title}</h3>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
