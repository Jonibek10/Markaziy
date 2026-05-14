"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface GlassCardProps {
  children: ReactNode
  className?: string
  glowColor?: "cyan" | "gold" | "none"
  delay?: number
}

export function GlassCard({ 
  children, 
  className, 
  glowColor = "cyan",
  delay = 0 
}: GlassCardProps) {
  const glowClasses = {
    cyan: "hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] border-cyan-500/20",
    gold: "hover:shadow-[0_0_40px_rgba(251,191,36,0.3)] border-amber-500/20",
    none: "border-white/10"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={cn(
        "glass-card rounded-2xl p-6 transition-all duration-500",
        glowClasses[glowColor],
        className
      )}
    >
      {children}
    </motion.div>
  )
}
