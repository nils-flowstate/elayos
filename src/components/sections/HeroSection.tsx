import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { MessageCircle, ChevronDown } from 'lucide-react'
import Button from '../ui/Button'

const PARTICLE_COUNT = 20

const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  id: i,
  left: `${5 + (i * 4.5) % 90}%`,
  duration: `${4 + (i * 0.37) % 4}s`,
  delay: `${(i * 0.31) % 4}s`,
  drift: `${-30 + (i * 3.1) % 60}px`,
  size: `${2 + (i % 2)}px`,
}))

export default function HeroSection() {
  const { t } = useTranslation()

  const handleScrollToCollaborate = (tab?: string) => {
    const el = document.querySelector('#collaborate')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      if (tab) {
        setTimeout(() => {
          const event = new CustomEvent('elayos:open-tab', { detail: tab })
          window.dispatchEvent(event)
        }, 600)
      }
    }
  }

  const whatsappUrl = t('links.whatsapp')

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'var(--hero-bg)' }}
    >
      {/* Radial breathing glow */}
      <div
        className="hero-glow absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,168,76,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Gold dust particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            bottom: '-10px',
            '--duration': p.duration,
            '--delay': p.delay,
            '--drift': p.drift,
            width: p.size,
            height: p.size,
          } as React.CSSProperties}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-2xl mx-auto">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mb-8"
        >
          <img
            src="/assets/logo-white.webp"
            alt="ELAYOS"
            className="w-40 h-40 object-contain"
            style={{ filter: 'drop-shadow(0 0 60px rgba(201,168,76,0.5))' }}
            onError={(e) => {
              const el = e.currentTarget
              el.style.display = 'none'
              el.nextElementSibling?.removeAttribute('style')
            }}
          />
          <span
            className="font-cinzel text-gold text-5xl font-black tracking-[0.3em]"
            style={{ display: 'none', textShadow: '0 0 60px rgba(201,168,76,0.5)' }}
          >
            ELAYOS
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-cinzel text-gold text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide mb-4 leading-tight"
        >
          {t('hero.tagline')}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-sand/70 text-base sm:text-lg font-sans mb-10 tracking-wide"
        >
          {t('hero.subtitle')}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto mb-10"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.8 } },
          }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => handleScrollToCollaborate('music')}
              className="w-full sm:w-auto font-cinzel tracking-widest text-sm"
            >
              {t('hero.btn_music')}
            </Button>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          >
            <Button
              variant="outline"
              size="lg"
              onClick={() => handleScrollToCollaborate('dj')}
              className="w-full sm:w-auto font-cinzel tracking-widest text-sm"
            >
              {t('hero.btn_dj')}
            </Button>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          >
            {/* <Button
              variant="ghost"
              size="lg"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto font-cinzel tracking-widest text-sm"
            >
              <MessageCircle size={16} />
              {t('hero.btn_whatsapp')}
            </Button> */}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => handleScrollToCollaborate()}
      >
        <span className="text-muted text-xs tracking-widest uppercase">
          {t('hero.scroll')}
        </span>
        <ChevronDown className="text-gold scroll-bounce" size={20} />
      </motion.div>
    </section>
  )
}
