import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Music2, MessageCircle, Menu, X } from 'lucide-react'

export default function Header() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleLanguage = () => {
    const next = i18n.language === 'de' ? 'en' : 'de'
    i18n.changeLanguage(next)
    localStorage.setItem('elayos_lang', next)
  }

  const handleNavClick = (hash: string) => {
    setMenuOpen(false)
    const el = document.querySelector(hash)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const spotifyUrl = t('links.spotify')
  const whatsappUrl = t('links.whatsapp')

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'backdrop-blur-md bg-black/60 border-b border-gold/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <img
            src="/assets/logo-white.png"
            alt="ELAYOS"
            className="h-8 w-auto"
            onError={(e) => {
              const t = e.currentTarget
              t.style.display = 'none'
              t.nextElementSibling?.removeAttribute('style')
            }}
          />
          <span
            className="font-cinzel text-gold text-xl font-bold tracking-widest"
            style={{ display: 'none' }}
          >
            ELAYOS
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          <button
            onClick={() => handleNavClick('#collaborate')}
            className="text-sand hover:text-gold transition-colors text-sm font-medium tracking-wide"
          >
            {t('nav.collaborate')}
          </button>
          <a
            href={spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sand hover:text-gold transition-colors text-sm font-medium"
          >
            <Music2 size={15} />
            {t('nav.spotify')}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sand hover:text-gold transition-colors text-sm font-medium"
          >
            <MessageCircle size={15} />
            {t('nav.whatsapp')}
          </a>
          <button
            onClick={toggleLanguage}
            className="text-muted hover:text-sand transition-colors text-xs font-medium border border-white/20 rounded px-2 py-1 hover:border-gold/40"
          >
            {t('nav.language')}
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-sand p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-obsidian/95 backdrop-blur-md border-t border-white/10 px-4 py-6 flex flex-col gap-5">
          <button
            onClick={() => handleNavClick('#collaborate')}
            className="text-sand hover:text-gold transition-colors text-base font-medium text-left tracking-wide"
          >
            {t('nav.collaborate')}
          </button>
          <a
            href={spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-sand hover:text-gold transition-colors text-base"
          >
            <Music2 size={17} />
            {t('nav.spotify')}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-sand hover:text-gold transition-colors text-base"
          >
            <MessageCircle size={17} />
            {t('nav.whatsapp')}
          </a>
          <button
            onClick={() => { toggleLanguage(); setMenuOpen(false) }}
            className="text-muted hover:text-sand transition-colors text-sm self-start border border-white/20 rounded px-3 py-1.5"
          >
            {t('nav.language')}
          </button>
        </div>
      )}
    </header>
  )
}
