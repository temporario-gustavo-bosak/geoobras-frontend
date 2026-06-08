import { motion } from 'framer-motion'
import logoDark from '../../assets/images/logo-full-darkmode.png'
import logoLight from '../../assets/images/logo-full.png'

interface LoadingPageProps {
  darkMode: boolean
}

export default function LoadingPage({ darkMode }: LoadingPageProps) {
  return (
    <main
      className="loading-page"
      role="main"
      aria-label="Carregando GeoObras"
    >
      <div className="loading-bg" aria-hidden="true" />

      <div className="loading-content">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <img
            src={darkMode ? logoDark : logoLight}
            alt="GeoObras"
            className="loading-logo"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="loading-indicator"
          aria-live="polite"
          aria-busy="true"
        >
          
          <div className="loading-dots" role="status">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="loading-dot"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
          <p className="loading-text">Carregando</p>
        </motion.div>
      </div>
    </main>
  )
}
