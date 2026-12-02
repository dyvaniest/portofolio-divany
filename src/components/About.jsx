import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

function About() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-sky-100/70 bg-white/70 px-5 py-20 dark:border-white/5 dark:bg-slate-900/25 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-mono text-sm text-sky-600 dark:text-sky-400">01 / TENTANG SAYA</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">Merancang ide,<br />membangun solusi.</h2>
          <p className="mt-6 leading-8 text-slate-600 dark:text-slate-400">{portfolioData.profile.about}</p>
          <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:gap-3 dark:text-sky-300">Mari terhubung <ArrowUpRight size={16} /></a>
        </div>
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-sky-400/10 text-sky-600 dark:text-sky-400"><GraduationCap size={20} /></span>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Pendidikan & program</h3>
          </div>
          <div className="space-y-4">
            {portfolioData.education.map((item) => (
              <article key={item.institution} className="rounded-2xl border border-sky-100 bg-sky-50/80 p-5 transition hover:border-sky-500/30 dark:border-white/8 dark:bg-slate-900/65 dark:hover:border-sky-400/25">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><h4 className="font-semibold text-slate-900 dark:text-white">{item.institution}</h4><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.program}</p></div>
                  <span className="rounded-full bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-700 dark:text-sky-300">{item.period}</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400"><span>{item.location}</span>{item.institution === 'Universitas Lampung' && <span className="font-semibold text-sky-700 dark:text-sky-300">{item.detail}</span>}</div>
                {item.institution !== 'Universitas Lampung' && <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.detail}</p>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
