"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glass?: boolean;
  onClick?: () => void;
}

export const Card = ({ children, className, glass = true, onClick }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClick}
      className={cn(
        "rounded-2xl p-6 overflow-hidden",
        glass ? "glass" : "bg-white border border-black/5 shadow-sm",
        className
      )}
    >
      {children}
    </motion.div>
  );
};
