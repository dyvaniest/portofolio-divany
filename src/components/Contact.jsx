import { useState } from "react";
import {
  AtSign,
  BriefcaseBusiness,
  Code2,
  Copy,
  MapPin,
  Send,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

function Contact({ onCopyEmail }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const handleSubmit = (event) => {
    event.preventDefault();
    const body = `Halo Divany,\n\n${form.message}\n\nSalam,\n${form.name}\n${form.email}`;
    const mailto = `mailto:${portfolioData.profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };
  const updateForm = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-sky-100/70 bg-white/70 px-5 py-20 dark:border-white/5 dark:bg-slate-900/25 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm text-sky-600 dark:text-sky-400">
          05 / KONTAK
        </p>
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="pt-1">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Mari wujudkan
              <br />
              sesuatu bersama.
            </h2>
            <p className="mt-5 max-w-md leading-7 text-slate-500 dark:text-slate-400">
              Punya ide, proyek, atau ingin berdiskusi? Kirim pesan dan saya
              akan menghubungi Anda kembali.
            </p>
            <div className="mt-8 rounded-2xl border border-sky-100 bg-sky-50/70 p-4 dark:border-white/8 dark:bg-slate-900/45 sm:p-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Informasi kontak
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Silakan hubungi saya melalui salah satu kanal berikut.
                </p>
              </div>
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-4 rounded-xl border border-sky-100 bg-white p-4 dark:border-white/8 dark:bg-slate-900/60">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-400/10 text-sky-500">
                    <AtSign size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-500">Email</p>
                    <a
                      href={`mailto:${portfolioData.profile.email}`}
                      className="break-all text-sm font-medium text-slate-800 hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-300"
                    >
                      {portfolioData.profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    aria-label="Salin alamat email"
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-sky-500 dark:hover:bg-white/5"
                  >
                    <Copy size={16} />
                  </button>
                </div>
                <div className="flex items-center gap-4 rounded-xl border border-sky-100 bg-white p-4 dark:border-white/8 dark:bg-slate-900/60">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-400/10 text-sky-500">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-xs text-slate-500">Domisili</p>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {portfolioData.profile.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={portfolioData.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kunjungi GitHub"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-100 px-4 py-2.5 text-sm text-slate-600 transition hover:border-sky-500/40 hover:text-sky-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-sky-300"
              >
                <Code2 size={16} /> GitHub
              </a>
              <a
                href={portfolioData.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kunjungi LinkedIn"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-100 px-4 py-2.5 text-sm text-slate-600 transition hover:border-sky-500/40 hover:text-sky-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-sky-300"
              >
                <BriefcaseBusiness size={16} /> LinkedIn
              </a>
            </div>
          </div>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm shadow-sky-950/5 dark:border-white/8 dark:bg-slate-900/60 dark:shadow-black/10 sm:p-7 lg:p-8"
          >
            <div className="mb-6 border-b border-sky-100 pb-5 dark:border-white/8">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Kirim pesan
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Formulir ini akan membuka aplikasi email Anda.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Nama
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={updateForm}
                  autoComplete="name"
                  className="mt-2 w-full rounded-xl border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                  placeholder="Nama Anda"
                />
              </label>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateForm}
                  autoComplete="email"
                  className="mt-2 w-full rounded-xl border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                  placeholder="nama@email.com"
                />
              </label>
            </div>
            <label className="mt-5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Subjek
              <input
                required
                name="subject"
                value={form.subject}
                onChange={updateForm}
                className="mt-2 w-full rounded-xl border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                placeholder="Tentang apa pesan Anda?"
              />
            </label>
            <label className="mt-5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Pesan
              <textarea
                required
                name="message"
                value={form.message}
                onChange={updateForm}
                rows="5"
                className="mt-2 w-full resize-y rounded-xl border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                placeholder="Ceritakan kebutuhan atau ide Anda..."
              />
            </label>
            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-400 px-5 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 sm:w-auto"
            >
              Kirim melalui email <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
