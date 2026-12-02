import { useEffect, useState } from 'react'
import { Award, ArrowUpRight, Code2, Database, ExternalLink, Languages, Lightbulb, Terminal, X } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

const icons = { code: Code2, database: Database, terminal: Terminal }

function SkillsCerts() {
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  useEffect(() => {
    if (!selectedCertificate) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedCertificate(null)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selectedCertificate])

  return (
    <section id="skills" className="scroll-mt-24 px-5 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm text-sky-600 dark:text-sky-400">04 / KEAHLIAN & SERTIFIKASI</p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">Perangkat untuk berkarya.</h2>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {portfolioData.skillGroups.map((group) => {
            const Icon = icons[group.icon]
            return <article key={group.title} className="rounded-2xl border border-sky-100 bg-white p-5 dark:border-white/8 dark:bg-slate-900/50">
              <h3 className="flex items-center gap-2.5 font-semibold text-slate-900 dark:text-white"><span className="text-sky-500"><Icon size={18} /></span>{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">{group.skills.map((skill) => <span key={skill} className="rounded-lg border border-sky-100 bg-sky-50 px-3 py-1.5 font-mono text-[11px] text-slate-600 dark:border-white/8 dark:bg-slate-950/70 dark:text-slate-300">{skill}</span>)}</div>
            </article>
          })}
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-sky-100 bg-white p-5 dark:border-white/8 dark:bg-slate-900/50">
            <h3 className="flex items-center gap-2.5 font-semibold text-slate-900 dark:text-white"><Lightbulb size={18} className="text-sky-500" />Soft skills</h3>
            <div className="mt-5 flex flex-wrap gap-2">{portfolioData.softSkills.map((skill) => <span key={skill} className="rounded-full bg-sky-400/10 px-3 py-1.5 text-xs text-sky-800 dark:text-sky-200">{skill}</span>)}</div>
          </article>
          <article className="rounded-2xl border border-sky-100 bg-white p-5 dark:border-white/8 dark:bg-slate-900/50">
            <h3 className="flex items-center gap-2.5 font-semibold text-slate-900 dark:text-white"><Languages size={18} className="text-sky-500" />Bahasa</h3>
            <div className="mt-5 flex flex-wrap gap-2">{portfolioData.languages.map((language) => <span key={language} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-600 dark:bg-slate-950 dark:text-slate-300">{language}</span>)}</div>
          </article>
        </div>
        <div className="mt-12">
          <h3 className="flex items-center gap-2.5 text-xl font-semibold text-slate-900 dark:text-white"><Award size={20} className="text-sky-500" />Sertifikasi</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {portfolioData.certifications.map((certificate) => (
              <article key={certificate.name} className="relative flex flex-col gap-4 rounded-2xl border border-sky-100 bg-white p-5 dark:border-white/8 dark:bg-slate-900/50">
                <div className="flex gap-4 pr-9">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-400/10 text-sky-500"><Award size={18} /></span>
                  <div>
                    <h4 className="text-sm font-semibold leading-6 text-slate-900 dark:text-white">{certificate.name}</h4>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{certificate.issuer} <span className="px-1 text-sky-500">·</span> {certificate.year}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(certificate)}
                  className="absolute right-4 top-4 grid size-9 place-items-center rounded-lg border border-sky-200 text-sky-700 transition hover:border-sky-400 hover:bg-sky-50 dark:border-sky-400/20 dark:text-sky-300 dark:hover:bg-sky-400/10"
                  aria-label={`Lihat sertifikat ${certificate.name}`}
                  title="Lihat sertifikat"
                >
                  <ArrowUpRight size={18} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCertificate(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-dialog-title"
            className="flex h-[min(90vh,850px)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-2xl dark:border-white/10 dark:bg-slate-900"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-4 border-b border-sky-100 p-4 dark:border-white/10 sm:px-6">
              <div>
                <h3 id="certificate-dialog-title" className="font-semibold text-slate-900 dark:text-white">{selectedCertificate.name}</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{selectedCertificate.issuer} · {selectedCertificate.year}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                className="grid size-9 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-sky-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                aria-label="Tutup pratinjau sertifikat"
              >
                <X size={20} />
              </button>
            </header>
            <iframe
              src={selectedCertificate.document}
              title={`Dokumen sertifikat: ${selectedCertificate.name}`}
              className="min-h-0 w-full flex-1 bg-slate-100 dark:bg-slate-800"
            />
            <footer className="flex justify-end border-t border-sky-100 p-3 dark:border-white/10">
              <a
                href={selectedCertificate.document}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-sky-700 hover:bg-sky-50 dark:text-sky-300 dark:hover:bg-white/5"
              >
                Buka di tab baru <ExternalLink size={15} />
              </a>
            </footer>
          </section>
        </div>
      )}
    </section>
  )
}

export default SkillsCerts
