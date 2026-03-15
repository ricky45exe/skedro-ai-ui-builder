"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Layout, Code2, MousePointer2, Sparkles, Wand2 } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: "AI Prompt → UI",
    description: "Describe your vision and watch Gemini generate high-fidelity layouts in seconds."
  },
  {
    icon: Wand2,
    title: "Sketch → Code",
    description: "Upload your hand-drawn wireframes and convert them into interactive React components."
  },
  {
    icon: MousePointer2,
    title: "Drag & Drop",
    description: "Fine-tune your designs with our professional-grade builder canvas."
  },
  {
    icon: Code2,
    title: "Export Production Code",
    description: "Get clean React + Tailwind CSS code ready for your next project."
  }
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] font-black text-brand-sand bg-brand-nearblack inline-block px-4 py-1.5 rounded-full uppercase tracking-[4px] mb-6"
          >
            Capabilities
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-brand-nearblack tracking-tighter"
          >
            The future of UI design <br className="hidden md:block" /> is autonomous.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-10 rounded-[2.5rem] bg-[#F9FAFB] border border-black/5 flex flex-col items-start group shadow-sm hover:shadow-2xl hover:shadow-black/5 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-white border border-black/5 flex items-center justify-center mb-8 shadow-sm group-hover:bg-brand-nearblack group-hover:text-white transition-colors duration-500">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-brand-nearblack mb-4 tracking-tight">{feature.title}</h3>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
