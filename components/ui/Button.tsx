"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "glass" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "bg-brand-nearblack text-white hover:bg-opacity-90 shadow-lg shadow-black/10",
      secondary: "bg-brand-sand text-brand-nearblack hover:bg-[#EBDDB6] shadow-sm",
      ghost: "bg-transparent text-brand-darkgray hover:bg-black/5",
      glass: "glass text-brand-nearblack hover:bg-white/50",
      outline: "bg-transparent text-brand-nearblack border border-black/10 hover:border-black/30",
    };

    const sizes = {
      sm: "px-4 py-2 text-xs font-bold uppercase tracking-wider",
      md: "px-6 py-2.5 font-bold tracking-tight",
      lg: "px-8 py-4 text-lg font-bold tracking-tight",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.01, y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center rounded-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-black/10 disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
