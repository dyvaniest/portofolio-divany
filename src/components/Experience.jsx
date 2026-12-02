import { useState } from 'react'
import { BriefcaseBusiness, Building2, GraduationCap, Users } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

const tabs = [
  { id: 'work', label: 'Kerja & Magang', icon: BriefcaseBusiness },
  { id: 'organization', label: 'Organisasi', icon: Users },
  { id: 'training', label: 'Program & Pelatihan', icon: GraduationCap },
]

function Experience() {
  const [activeTab, setActiveTab] = useState('work')
  const experiences = portfolioData.experience.filter((item) => item.type === activeTab)
  return (
    <section id="experience" className="scroll-mt-24 border-y border-sky-100/70 bg-white/70 px-5 py-20 dark:border-white/5 dark:bg-slate-900/25 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm text-sky-600 dark:text-sky-400">03 / PENGALAMAN</p>
        <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div><h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">Perjalanan profesional.</h2><p className="mt-3 text-slate-500 dark:text-slate-400">Pengalaman membangun, belajar, dan berkolaborasi.</p></div>
          <div className="flex w-fit max-w-full overflow-x-auto rounded-xl border border-sky-100 bg-slate-100/80 p-1 dark:border-white/8 dark:bg-slate-950/70">
            {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" onClick={() => setActiveTab(id)} aria-pressed={activeTab === id} className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition sm:px-4 sm:text-sm ${activeTab === id ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-300' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}`}><Icon size={15} />{label}</button>)}
          </div>
        </div>
        <div className="mt-10 max-w-4xl">
          {experiences.map((item, index) => (
            <article key={item.organization} className="relative grid gap-4 pb-9 pl-8 sm:grid-cols-[1fr_auto] sm:gap-8">
              {index !== experiences.length - 1 && <span className="absolute bottom-0 left-[9px] top-3 w-px bg-slate-200 dark:bg-white/10" />}
              <span className="absolute left-0 top-1 grid size-5 place-items-center rounded-full border border-sky-500/40 bg-white text-sky-500 dark:bg-slate-950"><span className="size-2 rounded-full bg-sky-400" /></span>
              <div>
                <div className="flex items-start gap-3"><span className="mt-0.5 text-sky-500"><Building2 size={18} /></span><div><h3 className="font-semibold text-slate-900 dark:text-white">{item.organization}</h3><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.position}</p></div></div>
                <ul className="mt-4 space-y-2.5">{item.details.map((detail) => <li key={detail} className="flex gap-3 text-sm leading-6 text-slate-500 dark:text-slate-400"><span className="mt-2 size-1 shrink-0 rounded-full bg-sky-500" />{detail}</li>)}</ul>
              </div>
              <span className="pl-8 font-mono text-xs text-slate-500 sm:pl-0 sm:pt-1">{item.period}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
