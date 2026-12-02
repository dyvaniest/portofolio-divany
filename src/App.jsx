import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { portfolioData } from './data/portfolioData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import SkillsCerts from './components/SkillsCerts'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [theme, setTheme] = useState('dark')
  const [toast, setToast] = useState('')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email)
      setToast('Email berhasil disalin ke papan klip.')
    } catch {
      setToast('Email tidak dapat disalin. Silakan salin secara manual.')
    }
    window.setTimeout(() => setToast(''), 3000)
  }

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-sky-50 text-slate-700 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-300">
        <Navbar theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
        <main>
          <Hero onCopyEmail={copyEmail} />
          <About />
          <Projects />
          <Experience />
          <SkillsCerts />
          <Contact onCopyEmail={copyEmail} />
        </main>
        <Footer />
        {toast && (
          <div
            role="status"
            className="fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-xl border border-sky-400/20 bg-slate-900 px-4 py-3 text-sm text-white shadow-2xl"
          >
            {toast.startsWith('Email berhasil') ? <Check size={17} className="text-sky-400" /> : <Copy size={17} />}
            {toast}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
