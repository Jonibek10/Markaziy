"use client"

import { motion } from "framer-motion"
import { SectionTitle } from "../section-title"
import { CountryCard } from "../country-card"
import { EnergyBarChart, EnergyPieChart } from "../energy-chart"
import { Building2, Mountain, Factory, Waves } from "lucide-react"
import Image from "next/image"

const countries = [
  {
    country: "Qozog'iston",
    facts: [
      "~30 milliard barrel neft zaxirasi",
      "Uran ishlab chiqarishda jahonda yetakchi",
      "Kaspiy neft konlari – Kashagan, Tengiz",
    ],
    icon: <Building2 className="w-6 h-6" />,
  },
  {
    country: "Turkmaniston",
    facts: [
      "Galkynysh gaz koni dunyodagi eng yirik konlardan biri",
      "19.5 trillion m³ gaz zaxiralari",
      "Xitoy va Eron bilan gaz quvurlari",
    ],
    icon: <Factory className="w-6 h-6" />,
  },
  {
    country: "O'zbekiston",
    facts: [
      "Yirik tabiiy gaz ishlab chiqaruvchi davlat",
      "Energetik modernizatsiya jarayonlari",
      "Atom energetikasiga o'tish rejalari",
    ],
    icon: <Building2 className="w-6 h-6" />,
  },
  {
    country: "Qirg'iziston va Tojikiston",
    facts: [
      "Katta gidroenergetik imkoniyatlar",
      "Rogun va Toktogul GES loyihalari",
      "Mintaqaviy elektr ta'minoti markazi",
    ],
    icon: <Waves className="w-6 h-6" />,
  },
]

export function ResourcesSection() {
  return (
    <section id="resurslar" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
        <Image
          src="/images/oil-industry.jpg"
          alt="Neft sanoati"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-background" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle
          title="Markaziy Osiyoning Energetik Resurslari"
          subtitle="Markaziy Osiyo tabiiy gaz, neft, uran va gidroenergetika resurslariga boy mintaqa hisoblanadi. Ayniqsa Qozog'iston, Turkmaniston va O'zbekiston mintaqaning asosiy energetik markazlari sanaladi."
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-muted-foreground text-lg max-w-4xl mx-auto text-center mb-12"
        >
          Mintaqa neft va gazning muhim eksportchisi bo&apos;lib, global energetika bozorida muhim o&apos;rin egallaydi
        </motion.p>

        {/* Country Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {countries.map((country, index) => (
            <CountryCard
              key={country.country}
              country={country.country}
              facts={country.facts}
              icon={country.icon}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <EnergyBarChart />
          <EnergyPieChart />
        </div>
      </div>
    </section>
  )
}
