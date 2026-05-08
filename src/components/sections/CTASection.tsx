import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { MessageCircle, Music2 } from 'lucide-react'
import Button from '../ui/Button'

export default function CTASection() {
  const { t } = useTranslation()
  const whatsappUrl = t('links.whatsapp')
  const spotifyUrl = t('links.spotify')

  return (
    <section
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: 'linear-gradient(to bottom, var(--lapis), var(--onyx))' }}
    >
      {/* Bennu watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src="/assets/logo-white.png"
          alt=""
          aria-hidden="true"
          className="w-96 h-96 object-contain opacity-[0.03]"
        />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-cinzel text-white text-3xl sm:text-4xl font-bold mb-4 leading-tight"
        >
          {t('cta.heading')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-sand/70 text-base mb-10 leading-relaxed"
        >
          {t('cta.body')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            variant="primary"
            size="lg"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto font-cinzel tracking-widest text-sm"
          >
            <MessageCircle size={16} />
            {t('cta.btn_whatsapp')}
          </Button>
          <Button
            variant="outline"
            size="lg"
            href={spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto font-cinzel tracking-widest text-sm"
          >
            <Music2 size={16} />
            {t('cta.btn_spotify')}
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
