import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Clínica Viva | Cuidamos de você com excelência',
  description: 'Medicina de alta qualidade, com atendimento humanizado e equipe especializada. Agende sua consulta online.',
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
} // 👈 FECHAMENTO QUE FALTAVA

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body className="font-sans antialiased">

        <script
          dangerouslySetInnerHTML={{
            __html: `
              const removeDevTools = () => {
                const elements = document.querySelectorAll(
                  'nextjs-portal, [data-nextjs-devtools], [data-nextjs-toast], [data-nextjs-dialog], [data-nextjs-overlay], body > div[style*="z-index"], body > div[style*="position: fixed"]'
                );
                elements.forEach(el => el.remove());
              };
              setInterval(removeDevTools, 500);
            `,
          }}
        />

        {children}

        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}