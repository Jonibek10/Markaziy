"use client"

import { motion } from "framer-motion"
import { StatCard } from "../stat-card"
import { Droplet, Flame, Map, Building2 } from "lucide-react"

const stats = [
  {
    value: 80,
    suffix: "+",
    label: "milliard barrel neft resurslari",
    icon: <Droplet className="w-6 h-6" />,
  },
  {
    value: 19,
    suffix: "+",
    label: "trillion m³ gaz zaxiralari",
    icon: <Flame className="w-6 h-6" />,
  },
  {
    value: 5,
    suffix: "",
    label: "davlat – strategik energetik hudud",
    icon: <Building2 className="w-6 h-6" />,
  },
  {
    value: 3,
    suffix: "",
    label: "xalqaro tranzit koridori",
    icon: <Map className="w-6 h-6" />,
  },
]

export function StatsSection() {
  return (
    <section id="statistika" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Mintaqaning <span className="gradient-text">Asosiy Ko&apos;rsatkichlari</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Markaziy Osiyo dunyodagi eng strategik energetik hududlardan biri hisoblanadi
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              icon={stat.icon}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
