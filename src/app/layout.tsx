import '../styles/globals.css'
import type { Metadata } from 'next'
import Script from 'next/script'
import { Header } from '@/components/common/Header'
import { Footer } from '@/components/common/Footer'

export const metadata: Metadata = {
  title: 'docTempl — Simpro',
  description: '公式ドキュメント風 UI テンプレート',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <Script id="init-theme" strategy="beforeInteractive">
          {`
            (function(){
              try {
                var k = 'docTempl.theme';
                var t = localStorage.getItem(k);
                var theme = (t === 'light' || t === 'gray') ? t : 'gray';
                document.documentElement.setAttribute('data-theme', theme);
              } catch (e) {
                document.documentElement.setAttribute('data-theme', 'gray');
              }
            })();
          `}
        </Script>
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main" className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
