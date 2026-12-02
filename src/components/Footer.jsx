import { ArrowUp, Heart } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-sky-100/70 px-5 py-6 dark:border-white/5 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row dark:text-slate-400">
        <p>© {currentYear} {portfolioData.profile.name}. Dibuat dengan <Heart size={12} className="mx-1 inline text-sky-500" /> dan semangat belajar.</p>
        <a href="#home" className="inline-flex items-center gap-2 transition hover:text-sky-600 dark:hover:text-sky-300">Kembali ke atas <ArrowUp size={14} /></a>
      </div>
    </footer>
  )
}

export default Footer
