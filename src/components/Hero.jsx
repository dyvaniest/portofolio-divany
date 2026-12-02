import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  MapPin,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

function Hero({ onCopyEmail }) {
  const { profile } = portfolioData;
  return (
    <section
      id="home"
      className="relative overflow-hidden px-5 pb-24 pt-36 sm:pt-40 lg:px-8 lg:pb-32"
    >
      <div className="pointer-events-none absolute -right-36 -top-20 size-[28rem] rounded-full bg-sky-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 top-1/2 size-80 rounded-full bg-sky-500/10 blur-[110px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          {/* <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-400/5 px-3.5 py-2 text-xs font-medium text-sky-700 dark:text-sky-300">
            <span className="size-2 animate-pulse rounded-full bg-sky-400" />
            Terbuka untuk kesempatan baru
          </div> */}
          <p className="mb-3 font-mono text-sm text-sky-600 dark:text-sky-400">
            Halo, saya
          </p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
            {profile.name.split(" ")[0]}{" "}
            <span className="text-sky-500">
              {profile.name.split(" ").slice(1).join(" ")}
            </span>
          </h1>
          <h2 className="mt-5 max-w-2xl text-xl font-medium leading-relaxed text-slate-700 sm:text-2xl dark:text-slate-200">
            {profile.role}
            <span className="text-sky-500">.</span>
            <span className="mt-1 block text-base font-normal text-slate-500 sm:text-lg dark:text-slate-400">
              {profile.headline}
            </span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400">
            {profile.summary}
          </p>
          <div className="mt-5 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <MapPin size={16} className="text-sky-500" />
            {profile.location}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-sky-300"
            >
              Lihat Proyek <ArrowRight size={17} />
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-500/50 hover:text-sky-600 dark:border-white/10 dark:text-slate-200 dark:hover:text-sky-300"
            >
              Hubungi Saya
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-300"
            >
              <span className="size-1.5 rounded-full bg-sky-400" /> Salin email
            </button>
            <span className="h-4 w-px bg-slate-300 dark:bg-white/10" />
            <a
              aria-label="GitHub"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-sky-600 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-sky-300"
            >
              <Code2 size={19} />
            </a>
            <a
              aria-label="LinkedIn"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-sky-600 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-sky-300"
            >
              <BriefcaseBusiness size={19} />
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-[2rem] border border-sky-400/15 rotate-3" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-sky-100 bg-white p-6 shadow-2xl shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900/80 dark:shadow-black/20">
            <div className="flex items-center gap-2 border-b border-sky-100 pb-5 dark:border-white/10">
              <span className="size-2.5 rounded-full bg-rose-400" />
              <span className="size-2.5 rounded-full bg-amber-400" />
              <span className="size-2.5 rounded-full bg-sky-400" />
              <span className="ml-auto font-mono text-xs text-slate-400">
                developer.ts
              </span>
            </div>
            <div className="space-y-4 py-7 font-mono text-[13px] leading-6 sm:text-sm">
              <p>
                <span className="text-violet-500 dark:text-violet-300">
                  const
                </span>{" "}
                <span className="text-sky-600 dark:text-sky-300">
                  developer
                </span>{" "}
                = {"{"}
              </p>
              <p className="pl-5 text-slate-600 dark:text-slate-300">
                nama:{" "}
                <span className="text-sky-600 dark:text-sky-300">
                  'Divany Pangestika'
                </span>
                ,
              </p>
              <p className="pl-5 text-slate-600 dark:text-slate-300">
                fokus:{" "}
                <span className="text-sky-600 dark:text-sky-300">
                  'Full-Stack'
                </span>
                ,
              </p>
              <p className="pl-5 text-slate-600 dark:text-slate-300">
                backend:{" "}
                <span className="text-amber-600 dark:text-amber-300">
                  'Golang'
                </span>
                ,
              </p>
              <p className="pl-5 text-slate-600 dark:text-slate-300">
                frontend:{" "}
                <span className="text-amber-600 dark:text-amber-300">
                  'React.js'
                </span>
                ,
              </p>
              <p className="pl-5 text-slate-600 dark:text-slate-300">
                selaluBelajar:{" "}
                <span className="text-violet-500 dark:text-violet-300">
                  true
                </span>
              </p>
              <p>{"}"}</p>
              <p className="pt-2 text-slate-400">
                <span className="text-sky-500">#</span> Membangun solusi yang
                berdampak.
              </p>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-sky-50 px-4 py-3 dark:bg-slate-950/70">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Sparkles size={15} className="text-sky-500" /> Siap
                berkolaborasi
              </div>
              <a
                href="#about"
                aria-label="Lanjut ke tentang saya"
                className="text-sky-500 transition hover:translate-y-1"
              >
                <ArrowDown size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
