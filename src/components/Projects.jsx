import { useState } from "react";
import { ArrowUpRight, ExternalLink, LockKeyhole } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const filters = [
  "Semua",
  "Backend",
  "Frontend",
  "Data & Automation",
  "Kreatif & Publikasi",
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const projects = portfolioData.projects.filter(
    (project) => activeFilter === "Semua" || project.category === activeFilter,
  );
  return (
    <section id="projects" className="scroll-mt-24 px-5 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-sm text-sky-600 dark:text-sky-400">
              02 / PROYEK PILIHAN
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Karya yang berdampak.
            </h2>
            <p className="mt-3 max-w-xl text-slate-500 dark:text-slate-400">
              Beberapa proyek dan solusi digital yang pernah saya rancang dan
              kembangkan.
            </p>
          </div>
          <a
            href={portfolioData.profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:gap-3 dark:text-sky-300"
          >
            Lihat GitHub <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${activeFilter === filter ? "border-sky-400 bg-sky-400 text-slate-950" : "border-sky-100 text-slate-600 hover:border-sky-500/40 dark:border-white/10 dark:text-slate-400 dark:hover:text-sky-300"}`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col rounded-2xl border border-sky-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-500/35 hover:shadow-xl hover:shadow-sky-950/5 dark:border-white/8 dark:bg-slate-900/50 dark:hover:border-sky-400/25 dark:hover:shadow-black/20 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-sky-400/10 px-3 py-1 font-mono text-[11px] text-sky-700 dark:text-sky-300">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="text-xs font-medium text-amber-600 dark:text-amber-300">
                    ★ Unggulan
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-xl font-semibold leading-snug text-slate-900 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                {project.role}
              </p>
              <p className="mt-4 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-400">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[10px] text-slate-600 dark:bg-slate-950 dark:text-slate-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-6 border-t border-sky-100 pt-4 dark:border-white/8">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition group-hover:gap-3 dark:text-sky-300"
                  >
                    {project.linkLabel || "Live Demo"}{" "}
                    <ExternalLink size={15} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <LockKeyhole size={14} className="text-sky-500" />{" "}
                    {project.badge}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
