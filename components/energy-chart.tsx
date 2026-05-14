"use client"

import { motion } from "framer-motion"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

const countryData = [
  { name: "Qozog'iston", neft: 30, gaz: 2.5, uran: 40 },
  { name: "Turkmaniston", neft: 0.6, gaz: 19.5, uran: 0 },
  { name: "O'zbekiston", neft: 0.6, gaz: 1.8, uran: 7 },
  { name: "Tojikiston", neft: 0, gaz: 0.01, uran: 0 },
  { name: "Qirg'iziston", neft: 0.04, gaz: 0.006, uran: 0 },
]

const energyMixData = [
  { name: "Neft", value: 35, color: "#38bdf8" },
  { name: "Tabiiy gaz", value: 40, color: "#fbbf24" },
  { name: "Uglerod", value: 15, color: "#64748b" },
  { name: "Gidro", value: 8, color: "#22c55e" },
  { name: "Boshqa", value: 2, color: "#8b5cf6" },
]

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 rounded-lg border border-cyan-500/20">
        <p className="text-foreground font-medium mb-1">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm text-muted-foreground">
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function EnergyBarChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="text-xl font-bold text-foreground mb-6">Davlatlar bo&apos;yicha energiya zaxiralari</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={countryData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="name" 
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
            />
            <YAxis 
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="neft" name="Neft (mlrd barrel)" fill="#38bdf8" radius={[4, 4, 0, 0]} />
            <Bar dataKey="gaz" name="Gaz (trln m³)" fill="#fbbf24" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-cyan-400" />
          <span className="text-sm text-muted-foreground">Neft (mlrd barrel)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-amber-400" />
          <span className="text-sm text-muted-foreground">Gaz (trln m³)</span>
        </div>
      </div>
    </motion.div>
  )
}

export function EnergyPieChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="text-xl font-bold text-foreground mb-6">Mintaqaning energiya tarkibi</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={energyMixData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {energyMixData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                background: 'rgba(15, 23, 42, 0.9)', 
                border: '1px solid rgba(56, 189, 248, 0.2)',
                borderRadius: '8px'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {energyMixData.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ background: item.color }} />
            <span className="text-sm text-muted-foreground">{item.name} ({item.value}%)</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
