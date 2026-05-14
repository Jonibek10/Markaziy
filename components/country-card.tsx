"use client"

import { motion } from "framer-motion"
import { GlassCard } from "./glass-card"

interface CountryCardProps {
  country: string
  facts: string[]
  icon: React.ReactNode
  delay?: number
}

export function CountryCard({ country, facts, icon, delay = 0 }: CountryCardProps) {
  return (
    <GlassCard delay={delay} glowColor="cyan" className="h-full">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 text-cyan-400">
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-foreground mb-3">{country}</h3>
          <ul className="space-y-2">
            {facts.map((fact, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: delay + 0.1 * index }}
                className="flex items-start gap-2 text-muted-foreground"
              >
                <span className="text-amber-400 mt-1">•</span>
                <span>{fact}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </GlassCard>
  )
}
