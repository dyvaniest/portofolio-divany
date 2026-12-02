import { useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const links = [
  ["Tentang", "#about"],
  ["Proyek", "#projects"],
  ["Pengalaman", "#experience"],
  ["Keahlian & Sertifikasi", "#skills"],
  ["Kontak", "#contact"],
];

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-sky-100/70 bg-white/80 backdrop-blur-xl dark:border-white/5 dark:bg-slate-950/75">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8"
        aria-label="Navigasi utama"
      >
        <a
          href="#home"
          className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-900 dark:text-white"
          onClick={() => setMenuOpen(false)}
        >
          <span className="grid size-9 place-items-center rounded-xl bg-sky-400/10 font-mono text-sm text-sky-600 dark:text-sky-400">
            DP
          </span>
          <span>
            dyvaniest<span className="text-sky-500">.</span>
          </span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm text-slate-600 transition hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
            >
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid size-10 place-items-center rounded-xl text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
            aria-label={
              theme === "dark" ? "Aktifkan tema terang" : "Aktifkan tema gelap"
            }
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={portfolioData.profile.cv}
            download="CV-Divany-Pangestika.pdf"
            className="hidden items-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 sm:flex"
          >
            <Download size={16} /> Unduh CV
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid size-10 place-items-center rounded-xl text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5 md:hidden"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className="border-t border-sky-100 bg-white px-5 py-4 dark:border-white/5 dark:bg-slate-950 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
              >
                {label}
              </a>
            ))}
            <a
              href={portfolioData.profile.cv}
              download="CV-Divany-Pangestika.pdf"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-3 text-sm font-semibold text-slate-950"
            >
              <Download size={16} /> Unduh CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
