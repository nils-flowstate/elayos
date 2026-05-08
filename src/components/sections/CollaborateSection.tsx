import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Headphones, Disc3, AudioWaveform, Calendar, MapPin, Music2, MessageCircle, Zap } from 'lucide-react'
import CollaborateTabs from '../ui/CollaborateTabs'
import AudioPlayer from '../ui/AudioPlayer'
import Button from '../ui/Button'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function MusicTab() {
  const { t } = useTranslation()
  const spotifyUrl = t('links.spotify')
  const whatsappUrl = t('links.whatsapp')

  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
      <motion.div variants={fadeUp} className="text-center mb-8">
        <h3 className="font-cinzel text-gold text-2xl font-bold mb-2">{t('collaborate.music.title')}</h3>
        <p className="text-sand/70 text-sm">{t('collaborate.music.subtitle')}</p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-1 max-w-xl mx-auto">
        {/* Track 1 — active */}
        <motion.div variants={fadeUp}>
          <AudioPlayer
            src="/assets/audio/nordic-thunder.mp3"
            title={t('collaborate.music.track1')}
          />
        </motion.div>

        {/* Track 2 — coming soon (disabled) */}
        <motion.div variants={fadeUp}>
          <AudioPlayer
            src="/assets/audio/river-of-devotion.mp3"
            title={t('collaborate.music.track2')}
            disabled={true}
          />
        </motion.div>

        {/* Track 3 — coming soon (disabled) */}
        <motion.div variants={fadeUp}>
          <AudioPlayer
            src="/assets/audio/flowing-through-unknown-realms.mp3"
            title={t('collaborate.music.track3')}
            disabled={true}
          />
        </motion.div>
      </div>

      <motion.div variants={fadeUp} className="text-center mt-12 max-w-lg mx-auto">
        <p className="font-playfair italic text-sand text-lg leading-relaxed mb-6">
          {t('collaborate.music.invitation')}
        </p>
        <Button
          variant="primary"
          size="lg"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-cinzel tracking-widest text-sm mb-6"
        >
          <MessageCircle size={16} />
          {t('collaborate.music.lets_collaborate')}
        </Button>
        <p className="text-muted text-sm mt-4">{t('collaborate.music.discover_more')}</p>
        <a
          href={spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold hover:text-deep-gold transition-colors text-sm"
        >
          {t('collaborate.music.spotify_link')}
        </a>
      </motion.div>
    </motion.div>
  )
}

function DJTab() {
  const { t } = useTranslation()
  const whatsappUrl = t('links.whatsapp')

  const info = [
    { icon: <Calendar size={18} className="text-gold" />, label: t('collaborate.dj.availability_label'), value: t('collaborate.dj.availability') },
    { icon: <Music2 size={18} className="text-gold" />, label: t('collaborate.dj.genres_label'), value: t('collaborate.dj.genres') },
    { icon: <MapPin size={18} className="text-gold" />, label: t('collaborate.dj.location_label'), value: t('collaborate.dj.locations') },
    { icon: <MessageCircle size={18} className="text-gold" />, label: t('collaborate.dj.booking_label'), value: t('collaborate.dj.booking') },
  ]

  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
      <motion.div variants={fadeUp} className="text-center mb-8">
        <h3 className="font-cinzel text-gold text-2xl font-bold mb-2">{t('collaborate.dj.title')}</h3>
        <p className="text-sand/70 text-sm">{t('collaborate.dj.subtitle')}</p>
      </motion.div>

      <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-8">
        {info.map(({ icon, label, value }) => (
          <div key={label} className="bg-obsidian border border-white/10 rounded-lg p-4 flex gap-3 items-start">
            <div className="mt-0.5 flex-shrink-0">{icon}</div>
            <div>
              <p className="text-muted text-xs uppercase tracking-wider mb-1">{label}</p>
              <p className="text-sand text-sm font-medium">{value}</p>
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div variants={fadeUp} className="max-w-xl mx-auto">
        <p className="font-playfair italic text-sand/60 text-sm text-center mb-8 leading-relaxed">
          {t('collaborate.dj.note')}
        </p>
        <div className="text-center">
          <Button
            variant="primary"
            size="lg"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-cinzel tracking-widest text-sm"
          >
            <MessageCircle size={16} />
            {t('collaborate.dj.btn')}
          </Button>
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProductionTab() {
  const { t } = useTranslation()
  const whatsappUrl = t('links.whatsapp')
  const spotifyUrl = t('links.spotify')

  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
      <motion.div variants={fadeUp} className="text-center mb-8">
        <h3 className="font-cinzel text-gold text-2xl font-bold mb-2">{t('collaborate.production.title')}</h3>
        <p className="text-sand/70 text-sm">{t('collaborate.production.subtitle')}</p>
      </motion.div>

      <motion.div variants={fadeUp} className="text-center max-w-lg mx-auto mb-10">
        <p className="font-playfair italic text-gold text-xl sm:text-2xl leading-relaxed mb-8">
          "{t('collaborate.production.invitation')}"
        </p>
        <Button
          variant="primary"
          size="lg"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-cinzel tracking-widest text-sm"
        >
          <MessageCircle size={16} />
          {t('collaborate.production.cta')}
        </Button>
      </motion.div>

      <motion.div
        variants={fadeUp}
        className="flex items-center justify-center gap-3 text-center max-w-sm mx-auto"
      >
        <Zap size={16} className="text-gold flex-shrink-0" />
        <div>
          <p className="text-muted text-sm">{t('collaborate.production.more')}</p>
          <a
            href={spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:text-deep-gold transition-colors text-sm"
          >
            Spotify →
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function CollaborateSection() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('music')

  useEffect(() => {
    const handler = (e: Event) => {
      const tab = (e as CustomEvent).detail
      if (['music', 'dj', 'production'].includes(tab)) setActiveTab(tab)
    }
    window.addEventListener('elayos:open-tab', handler)
    return () => window.removeEventListener('elayos:open-tab', handler)
  }, [])

  const tabs = [
    { id: 'music',      label: t('collaborate.tabs.music'),      icon: <Headphones size={16} /> },
    { id: 'dj',         label: t('collaborate.tabs.dj'),         icon: <Disc3 size={16} /> },
    { id: 'production', label: t('collaborate.tabs.production'), icon: <AudioWaveform size={16} /> },
  ]

  return (
    <section id="collaborate" className="py-24 px-4" style={{ background: 'var(--obsidian)' }}>
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-cinzel text-white text-3xl sm:text-4xl font-bold mb-4 leading-tight">
            {t('collaborate.heading')}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <CollaborateTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
            {activeTab === 'music' && <MusicTab />}
            {activeTab === 'dj' && <DJTab />}
            {activeTab === 'production' && <ProductionTab />}
          </CollaborateTabs>
        </motion.div>
      </div>
    </section>
  )
}
