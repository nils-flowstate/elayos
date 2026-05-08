import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function Datenschutz() {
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
          {t('legal.datenschutz.title')}
        </h1>

        <div className="space-y-8 text-sand/80 text-sm leading-relaxed">
          <p>{t('legal.datenschutz.intro')}</p>

          <div>
            <h2 className="font-cinzel text-sand font-semibold mb-3 text-base">
              {t('legal.datenschutz.hosting_title')}
            </h2>
            <p>{t('legal.datenschutz.hosting_text')}</p>
          </div>

          <div>
            <h2 className="font-cinzel text-sand font-semibold mb-3 text-base">
              {t('legal.datenschutz.contact_title')}
            </h2>
            <p>{t('legal.datenschutz.contact_text')}</p>
          </div>

          <div>
            <h2 className="font-cinzel text-sand font-semibold mb-3 text-base">
              {t('legal.datenschutz.rights_title')}
            </h2>
            <p className="mb-2">{t('legal.datenschutz.rights_text')}</p>
            <a
              href={`mailto:${t('legal.datenschutz.email')}`}
              className="text-gold hover:text-deep-gold transition-colors"
            >
              {t('legal.datenschutz.email')}
            </a>
          </div>

          <div>
            <h2 className="font-cinzel text-sand font-semibold mb-3 text-base">
              {t('legal.datenschutz.responsible_title')}
            </h2>
            <p>{t('legal.datenschutz.responsible')}</p>
          </div>
        </div>
      </div>
    </main>
  )
}
