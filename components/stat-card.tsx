"use client"

import { motion } from "framer-motion"
import { AnimatedCounter } from "./animated-counter"

interface StatCardProps {
  value: number
  suffix?: string
  prefix?: string
  label: string
  icon: React.ReactNode
  delay?: number
}

export function StatCard({ value, suffix = "", prefix = "", label, icon, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="glass-card rounded-2xl p-6 text-center group hover:border-cyan-500/30 transition-all duration-500"
    >
      <div className="flex justify-center mb-4">
        <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 text-cyan-400 group-hover:scale-110 transition-transform duration-500">
          {icon}
        </div>
      </div>
      <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
        <AnimatedCounter end={value} prefix={prefix} suffix={suffix} />
      </div>
      <p className="text-muted-foreground text-sm md:text-base">{label}</p>
    </motion.div>
  )
}
