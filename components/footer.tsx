"use client"

import { motion } from "framer-motion"
import { Zap, ExternalLink } from "lucide-react"

const sources = [
  { name: "IEA", url: "https://www.iea.org" },
  { name: "World Bank", url: "https://www.worldbank.org" },
  { name: "BP Statistical Review", url: "https://www.bp.com" },
  { name: "UN Energy Reports", url: "https://www.un.org/en/energy" },
]

const navLinks = [
  { href: "#bosh", label: "Bosh sahifa" },
  { href: "#resurslar", label: "Resurslar" },
  { href: "#geosiyosat", label: "Geosiyosat" },
  { href: "#xavfsizlik", label: "Xavfsizlik" },
  { href: "#kelajak", label: "Kelajak" },
  { href: "#xulosa", label: "Xulosa" },
]

export function Footer() {
  return (
    <footer className="relative py-16 border-t border-border/50">
      <div className="absolute inset-0 bg-gradient-to-t from-muted/10 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-cyan-400" />
              <span className="font-bold text-lg text-foreground">Energetik Salohiyat</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Markaziy Osiyoning energetik resurslari, geosiyosiy manfaatlar va mintaqaviy barqarorlik bo&apos;yicha tahliliy prezentatsiya.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigatsiya</h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-cyan-400 transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Sources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Ma&apos;lumot manbalari</h4>
            <div className="space-y-2">
              {sources.map((source) => (
                <a
                  key={source.name}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-cyan-400 transition-colors text-sm group"
                >
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  {source.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-muted-foreground text-sm text-center md:text-left">
            © {new Date().getFullYear()} Markaziy Osiyo Energetik Tadqiqotlari. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-muted-foreground text-xs">
            Premium konferensiya prezentatsiyasi
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
