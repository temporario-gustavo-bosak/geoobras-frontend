import { motion } from 'framer-motion'
import logoLight from '../../assets/images/logo-full.png'
import logoDark from '../../assets/images/logo-full-darkmode.png'
import { AlertTriangle } from 'lucide-react'
import { useAppStore } from '../../store/appStore'

interface ErrorPageProps {
  title: string
  description: string
  showBackButton?: boolean
  onBack?: () => void
}

export default function ErrorPage({
  title,
  description,
  showBackButton = false,
  onBack,
}: ErrorPageProps) {
  const darkMode = useAppStore((s) => s.darkMode)

  return (
    <main className="error-page" role="main" aria-label={title}>
      <div className="error-content">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img src={darkMode ? logoDark : logoLight} alt="GeoObras" className="error-logo" />
        </motion.div>

        <motion.div
          className="error-icon"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          aria-hidden="true"
        >
          <AlertTriangle size={48} aria-hidden="true" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="error-text"
        >
          <h1 className="error-title">{title}</h1>
          <p className="error-description">{description}</p>
        </motion.div>

        {showBackButton && onBack && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            onClick={onBack}
            className="error-btn"
          >
            Voltar ao início
          </motion.button>
        )}
      </div>
    </main>
  )
}
