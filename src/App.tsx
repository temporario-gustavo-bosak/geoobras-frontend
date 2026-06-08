import { useEffect, useState } from 'react'
import { useAppStore } from './store/appStore'
import { checkHealth } from './utils/api'
import LoadingPage from './components/loadingpage/LoadingPage'
import ErrorPage from './components/errorpage/ErrorPage'
import Homepage from './components/homepage/Homepage'

type AppState = 'loading' | 'error' | 'ready'

export default function App() {
  const [appState, setAppState] = useState<AppState>('loading')
  const darkMode = useAppStore((s) => s.darkMode)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  // Health check inicial / API bootstrap
  useEffect(() => {
    checkHealth()
      .then((ok) => setAppState(ok ? 'ready' : 'error'))
      .catch(() => setAppState('error'))
  }, [])

  if (appState === 'loading') return <LoadingPage darkMode={darkMode} />
  if (appState === 'error') {
    return (
      <ErrorPage
        title="Serviço Indisponível"
        description="Parece que estamos com problemas em iniciar o programa, tente novamente mais tarde."
        showBackButton={false}
      />
    )
  }
  return <Homepage />
}
