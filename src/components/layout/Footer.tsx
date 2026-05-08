import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-hero-bg border-t border-white/5 py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-cinzel text-gold text-base tracking-widest font-bold">
            ELAYOS
          </span>
          <p className="text-muted text-xs">{t('footer.copy')}</p>
          <p className="text-muted text-xs">{t('footer.data_note')}</p>
        </div>

        <nav className="flex items-center gap-6">
          <Link
            to="/"
            className="text-muted hover:text-sand transition-colors text-sm"
          >
            {t('footer.links.home')}
          </Link>
          <Link
            to="/impressum"
            className="text-muted hover:text-sand transition-colors text-sm"
          >
            {t('footer.links.impressum')}
          </Link>
          <Link
            to="/datenschutz"
            className="text-muted hover:text-sand transition-colors text-sm"
          >
            {t('footer.links.datenschutz')}
          </Link>
        </nav>
      </div>
    </footer>
  )
}
