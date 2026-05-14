import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin", "cyrillic"],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'Markaziy Osiyoning Energetik Salohiyati | Mintaqaviy Xavfsizlik Tahlili',
  description: 'Markaziy Osiyo energetika resurslari, geosiyosiy manfaatlar va mintaqaviy barqarorlik tahlili. Premium konferensiya prezentatsiyasi.',
  keywords: ['Markaziy Osiyo', 'energetika', 'geosiyosat', 'neft', 'gaz', 'mintaqaviy xavfsizlik'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uz" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
