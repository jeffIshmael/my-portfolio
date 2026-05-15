import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jeff Muchiri — Codex Personalis',
  description: 'Blockchain Developer · Full-Stack Engineer',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
