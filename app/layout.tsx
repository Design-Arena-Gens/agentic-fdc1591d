import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Assistente de Emagrecimento - Sua Coach Virtual',
  description: 'Assistente inteligente para ajudar você a alcançar seus objetivos de emagrecimento',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
