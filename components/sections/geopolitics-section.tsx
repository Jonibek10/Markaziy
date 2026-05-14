"use client"

import { motion } from "framer-motion"
import { SectionTitle } from "../section-title"
import { GlassCard } from "../glass-card"
import Image from "next/image"
import { Globe, Route, Building, Ship } from "lucide-react"

const geopoliticalFactors = [
  {
    title: '"Bir makon – bir yo\'l" loyihasi',
    description: "Xitoyning global transport va energetik infratuzilma tashabbusi mintaqada keng tarqalmoqda",
    icon: <Route className="w-6 h-6" />,
    color: "cyan",
  },
  {
    title: "Rossiya energetik ta'siri",
    description: "Tarixiy aloqalar va mavjud quvur tarmoqlari orqali mintaqaga ta'sir o'tkazish",
    icon: <Building className="w-6 h-6" />,
    color: "gold",
  },
  {
    title: "Kaspiy tranzit yo'laklari",
    description: "Trans-Kaspiy quvurlari va Yevropa bilan bog'lanish istiqbollari",
    icon: <Ship className="w-6 h-6" />,
    color: "cyan",
  },
  {
    title: "Yevropa alternativ qidiruvi",
    description: "Energetik diversifikatsiya va Rossiyaga qaramlikni kamaytirish strategiyalari",
    icon: <Globe className="w-6 h-6" />,
    color: "gold",
  },
]

export function GeopoliticsSection() {
  return (
    <section id="geosiyosat" className="py-20 relative overflow-hidden">
      {/* Background Map */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <Image
          src="/images/central-asia-map.jpg"
          alt="Markaziy Osiyo xaritasi"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle
          title="Energetika va Geosiyosiy Raqobat"
          subtitle="Markaziy Osiyo energiya resurslari sabab Rossiya, Xitoy, AQSh va Yevropa Ittifoqi manfaatlari kesishadigan strategik hudud hisoblanadi."
        />

        {/* Interactive Map Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-3xl p-8 mb-16"
        >
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
            Xalqaro energiya oqimlari va ta&apos;sir doiralari
          </h3>
          
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
            <Image
              src="/images/gas-pipeline.jpg"
              alt="Gaz quvurlari"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
            
            {/* Animated Pipeline Lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
              <motion.path
                d="M10,50 Q30,30 50,50 T90,50"
                fill="none"
                stroke="rgba(56, 189, 248, 0.6)"
                strokeWidth="0.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              <motion.path
                d="M50,20 Q60,40 50,60 T50,90"
                fill="none"
                stroke="rgba(251, 191, 36, 0.6)"
                strokeWidth="0.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
              />
            </svg>

            {/* Info Points */}
            <div className="absolute inset-0 flex items-end p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                <div className="glass p-3 rounded-lg text-center">
                  <span className="text-cyan-400 font-bold">Rossiya</span>
                  <p className="text-xs text-muted-foreground">Shimoliy yo&apos;nalish</p>
                </div>
                <div className="glass p-3 rounded-lg text-center">
                  <span className="text-amber-400 font-bold">Xitoy</span>
                  <p className="text-xs text-muted-foreground">Sharqiy yo&apos;nalish</p>
                </div>
                <div className="glass p-3 rounded-lg text-center">
                  <span className="text-cyan-400 font-bold">Yevropa</span>
                  <p className="text-xs text-muted-foreground">G&apos;arbiy yo&apos;nalish</p>
                </div>
                <div className="glass p-3 rounded-lg text-center">
                  <span className="text-amber-400 font-bold">Eron</span>
                  <p className="text-xs text-muted-foreground">Janubiy yo&apos;nalish</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Geopolitical Factors Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {geopoliticalFactors.map((factor, index) => (
            <GlassCard
              key={factor.title}
              delay={index * 0.1}
              glowColor={factor.color as "cyan" | "gold"}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${
                  factor.color === "cyan" 
                    ? "bg-cyan-500/20 text-cyan-400" 
                    : "bg-amber-500/20 text-amber-400"
                }`}>
                  {factor.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{factor.title}</h3>
                  <p className="text-muted-foreground">{factor.description}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
