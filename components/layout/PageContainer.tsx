"use client";

import React from "react";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
import { FloatingBackground } from "../ui/FloatingBackground";
import { motion, AnimatePresence } from "framer-motion";

interface PageContainerProps {
  children: React.ReactNode;
  showSidebar?: boolean;
  showNavbar?: boolean;
}

import { cn } from "@/lib/utils";

interface PageContainerProps {
  children: React.ReactNode;
  showSidebar?: boolean;
  showNavbar?: boolean;
  className?: string;
}

export const PageContainer = ({ 
  children, 
  showSidebar = true, 
  showNavbar = true,
  className
}: PageContainerProps) => {
  return (
    <div className="flex min-h-screen bg-[#F9FAFB] relative overflow-hidden">
      <FloatingBackground />
      
      {showSidebar && <Sidebar />}
      
      <div className="flex-1 flex flex-col relative z-10 h-screen overflow-hidden">
        {showNavbar && <Navbar />}
        <main className={cn(
          "flex-1 overflow-y-auto custom-scrollbar",
          showSidebar || showNavbar ? "p-8" : "p-0",
          className
        )}>
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
