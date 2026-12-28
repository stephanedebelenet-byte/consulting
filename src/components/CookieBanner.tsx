import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { applyConsent } from '../utils/analytics'
import { hasChosen, onOpenConsent } from '../utils/consent'
import { useLocale } from '../i18n/locale'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const { tr } = useLocale()

  useEffect(() => {
    if (!hasChosen()) {
      const t = setTimeout(() => setVisible(true), 900)
      return () => clearTimeout(t)
    }
  }, [])

  useEffect(() => onOpenConsent(() => setVisible(true)), [])

  const choose = (choice: 'granted' | 'denied') => {
    setVisible(false)
    applyConsent(choice)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          exit={{ y: '110%' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-label={tr('Choix des cookies', 'Cookie choices')}
          style={{
            position: 'fixed',
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 200,
            background: 'var(--navy)',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            padding: '1rem clamp(1rem, 4vw, 3rem)',
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: 'Jost, sans-serif',
              fontSize: '0.85rem',
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.8)',
              fontWeight: 300,
              maxWidth: 620,
            }}
          >
            {tr(
              "Avec votre accord, nous utilisons des cookies Google (Analytics et Ads) pour mesurer l'audience du site et l'efficacité de nos annonces.",
              'With your consent, we use Google cookies (Analytics and Ads) to measure site traffic and the performance of our ads.',
            )}{' '}
            <Link to="/confidentialite" style={{ color: 'var(--blue-bright-on-dark, #8fbce8)' }}>
              {tr('En savoir plus', 'Learn more')}
            </Link>
            .
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexShrink: 0 }}>
            {(['denied', 'granted'] as const).map((choice) => (
              <button
                key={choice}
                onClick={() => choose(choice)}
                style={{
                  background: 'transparent',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.7)',
                  padding: '0.7rem 1.6rem',
                  fontFamily: 'Jost, sans-serif',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                }}
              >
                {choice === 'granted' ? tr('Accepter', 'Accept') : tr('Refuser', 'Decline')}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
