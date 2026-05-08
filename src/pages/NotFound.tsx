import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Button from '../components/ui/Button'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-4 text-center"
      style={{ background: 'var(--hero-bg)' }}
    >
      <div className="relative mb-8 opacity-10">
        <img
          src="/assets/logo-white.png"
          alt=""
          aria-hidden="true"
          className="w-48 h-48 object-contain"
        />
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-cinzel text-gold text-8xl font-black mb-6"
      >
        404
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="font-playfair italic text-sand text-lg max-w-sm mb-10 leading-relaxed"
      >
        {t('404.message')}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Button
          variant="outline"
          size="lg"
          href="/"
          className="font-cinzel tracking-widest text-sm"
        >
          {t('404.back')}
        </Button>
      </motion.div>
    </main>
  )
}
