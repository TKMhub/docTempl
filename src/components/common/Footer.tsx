import Link from 'next/link'
import { footerLinks } from '@/mocks/content'

export function Footer() {
  const hasSocial = footerLinks.social && footerLinks.social.length > 0
  return (
    <footer className="mt-12 border-t border-[color:rgb(var(--color-border))] bg-bg-footer backdrop-blur supports-[backdrop-filter]:bg-bg-footer/80">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-text-weak">
            {footerLinks.links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-text">{l.label}</Link>
            ))}
          </nav>
          {hasSocial && (
            <div className="flex items-center gap-3 text-sm text-text-weak">
              {footerLinks.social.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="hover:text-text">{s.label}</a>
              ))}
            </div>
          )}
        </div>
        <div className="mt-6 text-xs text-text-weak">{footerLinks.copyright}</div>
      </div>
    </footer>
  )
}

