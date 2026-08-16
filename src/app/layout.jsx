import './globals.css'

export const metadata = {
  title: 'JobHuntWrapped - Your Application Season Visualized',
  description: 'Turn your job application journey into beautiful, shareable insights. Like Spotify Wrapped, but for your job search.',
  keywords: ['job search', 'wrapped', 'internship', 'applications', 'career', 'visualization'],
  authors: [{ name: 'Samarth Goel' }],
  openGraph: {
    title: 'JobHuntWrapped - Your Application Season Visualized',
    description: 'Turn your job application journey into beautiful, shareable insights.',
    type: 'website',
    locale: 'en_US',
    siteName: 'JobHuntWrapped',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JobHuntWrapped',
    description: 'Turn your job application journey into beautiful, shareable insights.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0f" />
      </head>
      <body className="antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  )
}
