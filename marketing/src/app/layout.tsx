import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Marketing Site',
  description: 'Welcome to our marketing site',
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
