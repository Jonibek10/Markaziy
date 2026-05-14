"use client"

import { motion } from "framer-motion"
import { AnimatedCounter } from "../animated-counter"
import Image from "next/image"
import { MapPin, Zap, Users, Globe } from "lucide-react"

const finalStats = [
  { value: 80, suffix: "+", label: "Milliard barrel neft", icon: <Zap className="w-5 h-5" /> },
  { value: 19, suffix: "+", label: "Trillion m³ gaz", icon: <Globe className="w-5 h-5" /> },
  { value: 75, suffix: "M+", label: "Aholisi", icon: <Users className="w-5 h-5" /> },
  { value: 5, suffix: "", label: "Davlat", icon: <MapPin className="w-5 h-5" /> },
]

export function ConclusionSection() {
  return (
    <section id="xulosa" className="py-20 relative overflow-hidden">
      {/* Animated Background Map */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/central-asia-map.jpg"
          alt="Markaziy Osiyo xaritasi"
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background" />
        
        {/* Glowing Effects */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]"
          animate={{
            boxShadow: [
              "0 0 100px 50px rgba(56, 189, 248, 0.1)",
              "0 0 150px 80px rgba(56, 189, 248, 0.2)",
              "0 0 100px 50px rgba(56, 189, 248, 0.1)",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main Conclusion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6"
          >
            <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-amber-500/20 border border-cyan-500/30">
              <Zap className="w-12 h-12 text-cyan-400" />
            </div>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
            <span className="gradient-text">Xulosa</span>
          </h2>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-1 w-32 mx-auto bg-gradient-to-r from-cyan-500 to-amber-500 rounded-full mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl lg:text-3xl text-foreground max-w-4xl mx-auto leading-relaxed mb-8"
          >
            Markaziy Osiyo energetik salohiyati mintaqaning{" "}
            <span className="text-cyan-400">geosiyosiy</span> va{" "}
            <span className="text-amber-400">iqtisodiy</span> ahamiyatini oshirmoqda.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Barqaror xavfsizlik va rivojlanish uchun davlatlar o&apos;rtasidagi hamkorlik muhim omil hisoblanadi.
          </motion.p>
        </motion.div>

        {/* Final Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {finalStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center group hover:border-cyan-500/40 transition-all duration-500"
            >
              <div className="flex justify-center mb-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-amber-500/20 text-cyan-400">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-3xl p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Mintaqaviy hamkorlik – <span className="text-cyan-400">barqaror kelajak</span> uchun kalit
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Energetik resurslardan samarali foydalanish, yashil texnologiyalarga o&apos;tish va xalqaro hamkorlik orqali Markaziy Osiyo global energetika arenasida muhim o&apos;rin egallaydi.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#bosh"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:shadow-[0_0_30px_rgba(56,189,248,0.5)] transition-all duration-300"
            >
              Prezentatsiyani qayta ko&apos;rish
            </a>
            <a
              href="#resurslar"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl glass text-foreground font-semibold hover:border-cyan-500/50 transition-all duration-300"
            >
              Ma&apos;lumotlarni o&apos;rganish
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
