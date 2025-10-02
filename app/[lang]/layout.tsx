import React from 'react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../globals.css'
import Header from '@/components/header'
import Footer from '@/components/footer'
import SchemaMarkup from '@/components/schema-markup'
import Analytics from '@/components/analytics'
import WhatsAppFloat from '@/components/whatsapp-float'
import { i18n, type Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionaries'

const inter = Inter({ subsets: ['latin'] })

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }))
}

export async function generateMetadata({
  params,
}: {
  params: { lang: Locale }
}): Promise<Metadata> {
  const dict = await getDictionary(params.lang)
  
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: dict.meta.keywords,
  }
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { lang: Locale }
}) {
  const dict = await getDictionary(params.lang)

  return (
    <html lang={params.lang}>
      <head>
        <SchemaMarkup type="organization" lang={params.lang} />
        <SchemaMarkup type="localBusiness" lang={params.lang} />
        <Analytics />
      </head>
      <body className={`${inter.className} bg-background text-secondary`}>
        <Header dict={dict} lang={params.lang} />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer dict={dict} lang={params.lang} />
        <WhatsAppFloat />
      </body>
    </html>
  )
}