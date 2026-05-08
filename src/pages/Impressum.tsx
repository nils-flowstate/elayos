import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function Impressum() {
  const { t } = useTranslation()

  return (
    <main className="min-h-screen pt-24 pb-20 px-4" style={{ background: 'var(--onyx)' }}>
      <div className="max-w-2xl mx-auto">
        <Link
          to="/"
          className="text-muted hover:text-gold text-sm transition-colors inline-block mb-8"
        >
          ← {t('footer.links.home')}
        </Link>

        <h1 className="font-cinzel text-gold text-3xl font-bold mb-8">
          {t('legal.impressum.title')}
        </h1>

        <div className="space-y-6 text-sand/80 text-sm leading-relaxed">
          <div>
            <h2 className="text-sand font-semibold mb-2 uppercase tracking-wider text-xs text-muted">
              {t('legal.impressum.responsible')}
            </h2>
            <p>{t('legal.impressum.name')}</p>
            <p>{t('legal.impressum.address')}</p>
          </div>

          <div>
            <h2 className="text-sand font-semibold mb-2 uppercase tracking-wider text-xs text-muted">
              {t('legal.impressum.email_label')}
            </h2>
            <a
              href={`mailto:${t('legal.impressum.email')}`}
              className="text-gold hover:text-deep-gold transition-colors"
            >
              {t('legal.impressum.email')}
            </a>
          </div>

          <div>
            <h2 className="text-sand font-semibold mb-2 uppercase tracking-wider text-xs text-muted">
              {t('legal.impressum.whatsapp_label')}
            </h2>
            <a
              href={t('legal.impressum.whatsapp')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-deep-gold transition-colors"
            >
              WhatsApp
            </a>
          </div>

          <p className="text-muted">{t('legal.impressum.note')}</p>

          <div>
            <h2 className="text-sand font-semibold mb-2">{t('legal.impressum.eu_dispute')}</h2>
            <p className="text-muted">{t('legal.impressum.eu_dispute_text')}</p>
          </div>
        </div>
      </div>
    </main>
  )
}
