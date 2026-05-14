"use client"

import { motion } from "framer-motion"
import { SectionTitle } from "../section-title"
import { GlassCard } from "../glass-card"
import { AlertTriangle, Droplets, Map, Link2, Truck, Handshake, TrendingUp, Shield } from "lucide-react"

const challenges = [
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "Suv resurslari muammosi",
    description: "Amudaryo va Sirdaryo havzalarida suv taqsimoti bo'yicha kelishmovchiliklar",
  },
  {
    icon: <Map className="w-6 h-6" />,
    title: "Chegaraviy ziddiyatlar",
    description: "Enklavlar va murakkab chegara chiziqlari bilan bog'liq muammolar",
  },
  {
    icon: <Link2 className="w-6 h-6" />,
    title: "Energetik qaramlik",
    description: "Ba'zi davlatlarning import qilinadigan energiyaga bog'liqligi",
  },
  {
    icon: <AlertTriangle className="w-6 h-6" />,
    title: "Infratuzilma eskirishi",
    description: "Sovet davridan qolgan eski energetik infratuzilma muammolari",
  },
]

const opportunities = [
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Iqtisodiy integratsiya",
    description: "Mintaqaviy savdo va investitsiya imkoniyatlarini kengaytirish",
  },
  {
    icon: <Truck className="w-6 h-6" />,
    title: "Transport koridorlari",
    description: "Trans-Osiyo transport yo'laklarini rivojlantirish",
  },
  {
    icon: <Handshake className="w-6 h-6" />,
    title: "Energetik hamkorlik",
    description: "Birgalikda energetik loyihalar va investitsiyalar",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Xavfsizlik tizimi",
    description: "Mintaqaviy xavfsizlik mexanizmlarini mustahkamlash",
  },
]

const timelineEvents = [
  { year: "1991", event: "Mustaqillik va energetik sektorning boshlanishi" },
  { year: "2000", event: "Kaspiy neft loyihalarining boshlang'ich bosqichi" },
  { year: "2009", event: "Xitoy-Markaziy Osiyo gaz quvuri ishga tushishi" },
  { year: "2015", event: "Mintaqaviy energetik hamkorlik kelishuvi" },
  { year: "2020", event: "Yashil energetika investitsiyalari boshlandi" },
  { year: "2025", event: "Yangi tranzit koridorlari rejalari" },
]

export function SecuritySection() {
  return (
    <section id="xavfsizlik" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/5 via-background to-muted/5" />
      
      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle
          title="Mintaqaviy Xavfsizlikka Ta'siri"
          subtitle="Energetik resurslar iqtisodiy rivojlanishga xizmat qilishi bilan birga, suv resurslari, chegaraviy masalalar va geosiyosiy raqobat sabab xavfsizlik muammolarini ham yuzaga keltiradi."
        />

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Challenges */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold text-red-400 mb-6 flex items-center gap-2"
            >
              <AlertTriangle className="w-6 h-6" />
              Muammolar va xavflar
            </motion.h3>
            <div className="space-y-4">
              {challenges.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card rounded-xl p-4 flex items-start gap-4 border-red-500/20 hover:border-red-500/40 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-red-500/20 text-red-400">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Opportunities */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold text-emerald-400 mb-6 flex items-center gap-2"
            >
              <TrendingUp className="w-6 h-6" />
              Imkoniyatlar va istiqbollar
            </motion.h3>
            <div className="space-y-4">
              {opportunities.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card rounded-xl p-4 flex items-start gap-4 border-emerald-500/20 hover:border-emerald-500/40 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <GlassCard className="p-8">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Mintaqaviy energetika tarixi
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-amber-500 to-cyan-500 -translate-x-1/2" />
            
            <div className="space-y-8">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-4 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                    <span className="text-sm text-muted-foreground">{event.event}</span>
                  </div>
                  <div className="relative z-10 w-16 h-16 rounded-full glass flex items-center justify-center border-2 border-cyan-500/50">
                    <span className="text-cyan-400 font-bold text-sm">{event.year}</span>
                  </div>
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
