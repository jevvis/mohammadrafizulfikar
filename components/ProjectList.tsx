'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const palette = ['bg-blue-600', 'bg-blue-600', 'bg-sky-600', 'bg-indigo-600', 'bg-cyan-700', 'bg-purple-600', 'bg-amber-600', 'bg-sky-700']
const colorFor = (tech: string) => palette[tech.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]

const projects = [
  {
    number: "01",
    title: { id: "Quality Control, Ruas Tol Cipali", en: "Quality Control, Cipali Toll Road" },
    description: { id: "Pemeriksaan agregat dan aspal curah, kontrol produksi hotmix, dan pengawasan pengujian.", en: "Aggregate and bulk asphalt checks, hotmix production control, and test supervision." },
    framework: "PT ASTRA TOL NUSANTARA, 2026",
    techStack: ["Hotmix", "QC"],
  },
  {
    number: "02",
    title: { id: "Quality Control Engineer, Ruas Tol Semarang–Solo", en: "Quality Control Engineer, Semarang–Solo Toll Road" },
    description: { id: "Pengawasan pengaspalan, patching, dan rekonstruksi perkerasan kaku.", en: "Supervision of paving, patching, and rigid pavement reconstruction." },
    framework: "PT ASTRA TOL NUSANTARA, 2025",
    techStack: ["Paving", "Rigid Pavement"],
  },
  {
    number: "03",
    title: { id: "Quality Control, Tol Yogyakarta–Bawen Paket 1", en: "Quality Control, Yogyakarta–Bawen Toll Package 1" },
    description: { id: "Pengujian tanah, mutu beton, dan pengawasan stressing girder.", en: "Soil testing, concrete quality, and girder stressing supervision." },
    framework: "PT ADHI KARYA, 2023 — 2025",
    techStack: ["Soil", "Concrete"],
  },
  {
    number: "04",
    title: { id: "Pengujian Material & Tanah", en: "Material & Soil Testing" },
    description: { id: "Hammer test, sandcone, Atterberg limit, dan sampel Proctor.", en: "Hammer test, sand cone, Atterberg limits, and Proctor samples." },
    framework: "2023",
    techStack: ["Testing", "Lab"],
  },
  {
    number: "05",
    title: { id: "Supervisor K3 Konstruksi Utama Jenjang 6", en: "Principal Construction OHS Supervisor, Level 6" },
    description: { id: "Sertifikasi kompetensi K3 konstruksi.", en: "Construction OHS competency certification." },
    framework: "BNSP",
    techStack: ["K3", "Certification"],
  },
]

export default function ProjectList() {
  const { lang } = useLanguage()
  const en = lang === 'en'

  return (
    <section id="technical" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3">{en ? 'PORTFOLIO' : 'PORTOFOLIO'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">{en ? 'Experience, Testing & Certification' : 'Pengalaman, Pengujian & Sertifikasi'}</h2>
          <p className="text-[var(--muted)] text-sm max-w-lg">
            {en
              ? 'Construction quality control experience, material testing, and certification.'
            : 'Pengalaman pengendalian mutu konstruksi, pengujian material, dan sertifikasi.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--card-border)]">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group flex items-start gap-4 md:gap-8 py-6 hover:bg-[var(--card-bg)] hover:px-4 rounded-lg transition-all duration-300"
            >
              <span className="text-[var(--muted)] text-sm font-semibold mt-1 shrink-0 w-8 font-sans">{project.number}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1">{project.title[lang]}</h3>
                <p className="text-[var(--muted)] text-sm mb-2 leading-relaxed">{project.description[lang]}</p>
                <p className="text-[var(--muted)] text-xs tracking-wider uppercase mb-3 font-semibold">{project.framework}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-md text-white text-[10px] font-semibold tracking-wide ${colorFor(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors mt-1 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
