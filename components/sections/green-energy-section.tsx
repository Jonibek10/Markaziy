"use client"

import { motion } from "framer-motion"
import { SectionTitle } from "../section-title"
import { GlassCard } from "../glass-card"
import Image from "next/image"
import { Sun, Wind, Zap, Atom, Leaf, Battery } from "lucide-react"

const greenTechnologies = [
  {
    icon: <Sun className="w-8 h-8" />,
    title: "Quyosh energetikasi",
    description: "Mintaqaning keng cho'l hududlari quyosh panellari uchun ideal sharoit yaratadi",
    stat: "300+",
    statLabel: "quyoshli kunlar/yil",
    image: "/images/solar-energy.jpg",
  },
  {
    icon: <Wind className="w-8 h-8" />,
    title: "Shamol energetikasi",
    description: "Keng tekisliklar va tog' o'tkalari shamol elektr stansiyalari uchun qulay",
    stat: "8-12",
    statLabel: "m/s o'rtacha shamol tezligi",
    image: "/images/wind-farm.jpg",
  },
]

const futureProjects = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Smart-grid texnologiyalari",
    description: "Zamonaviy elektr tarmoqlarini joriy etish va raqamlashtirish",
  },
  {
    icon: <Atom className="w-6 h-6" />,
    title: "Yashil vodorod",
    description: "Vodorod energetikasi va eksport imkoniyatlari",
  },
  {
    icon: <Battery className="w-6 h-6" />,
    title: "Energiya saqlash",
    description: "Zamonaviy batareya va energiya saqlash tizimlari",
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Ekologik standartlar",
    description: "Karbon izini kamaytirish va barqaror rivojlanish",
  },
]

export function GreenEnergySection() {
  return (
    <section id="kelajak" className="py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle
          title="Yashil Energetika va Kelajak Istiqbollari"
          subtitle="Quyosh, shamol va yashil energetika loyihalari Markaziy Osiyoning energetik transformatsiyasida muhim rol o'ynamoqda."
        />

        {/* Main Green Energy Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {greenTechnologies.map((tech, index) => (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-card rounded-3xl overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={tech.image}
                  alt={tech.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400">
                      {tech.icon}
                    </div>
                    <div>
                      <span className="text-3xl font-bold text-emerald-400">{tech.stat}</span>
                      <p className="text-sm text-muted-foreground">{tech.statLabel}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{tech.title}</h3>
                <p className="text-muted-foreground">{tech.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Future Projects Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            Kelajak <span className="text-emerald-400">texnologiyalari</span>
          </h3>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {futureProjects.map((project, index) => (
            <GlassCard key={project.title} delay={index * 0.1} glowColor="cyan">
              <div className="text-center">
                <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 text-emerald-400 mb-4">
                  {project.icon}
                </div>
                <h4 className="font-bold text-foreground mb-2">{project.title}</h4>
                <p className="text-sm text-muted-foreground">{project.description}</p>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Progress Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <GlassCard className="p-8">
            <h3 className="text-xl font-bold text-foreground mb-6 text-center">
              Yashil energetikaga o&apos;tish dinamikasi
            </h3>
            <div className="space-y-6">
              {[
                { label: "Quyosh energetikasi ulushi", value: 25, target: "2030 yilga" },
                { label: "Shamol energetikasi ulushi", value: 15, target: "2030 yilga" },
                { label: "Karbon izini kamaytirish", value: 40, target: "2035 yilga" },
              ].map((item, index) => (
                <div key={item.label}>
                  <div className="flex justify-between mb-2">
                    <span className="text-foreground">{item.label}</span>
                    <span className="text-muted-foreground text-sm">{item.target}</span>
                  </div>
                  <div className="h-3 bg-muted/30 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                    />
                  </div>
                  <div className="text-right mt-1">
                    <span className="text-emerald-400 font-bold">{item.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}
