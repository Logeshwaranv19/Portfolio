import { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Building2,
  ShieldCheck,
  Layers,
  ExternalLink,
  ZoomIn,
  X,
  BadgeCheck,
} from 'lucide-react';

export function ExperienceSection() {
  const [isCertOpen, setIsCertOpen] = useState(false);

  useEffect(() => {
    if (!isCertOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsCertOpen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCertOpen]);

  const techStack = [
    'Python',
    'FastAPI',
    'SQLAlchemy',
    'PostgreSQL',
    'Pydantic',
    'JWT Auth',
    'REST APIs',
    'Git & GitHub',
    'Full-Stack Dev',
  ];

  const highlights = [
    'Built BuildTrack for construction project management, site monitoring, and live reporting.',
    'Engineered backend APIs using Python, FastAPI, SQLAlchemy, PostgreSQL, and JWT Auth.',
    'Implemented Role-Based Access Control (RBAC) across 6 user roles.',
    'Collaborated via Git & GitHub for schema design, API testing, and debugging.',
  ];

  const rbacRoles = [
    'Administrator',
    'Project Manager',
    'Site Engineer',
    'Contractor',
    'Worker',
    'Client',
  ];

  return (
    <section id="experience" className="w-full relative overflow-hidden bg-[#050507] py-10 sm:py-14 border-t border-white/5">
      {/* Background Gradients */}
      <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
      <div className="absolute top-1/4 left-[-10%] w-[360px] h-[360px] bg-purple-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-10%] w-[360px] h-[360px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-mono tracking-widest uppercase mb-2.5">
            <Briefcase className="w-3 h-3 text-purple-400 animate-pulse" />
            <span>Work Experience</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
            Internship <span className="text-gradient-primary">Experience</span>
          </h2>
        </div>

        {/* Experience Card */}
        <div className="relative group">
          <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-600/30 via-blue-600/30 to-purple-600/30 rounded-2xl opacity-75 group-hover:opacity-100 transition-all duration-700 blur-[2px]" />

          <div className="relative bg-[#0c0c14]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 sm:p-5 md:p-6 shadow-2xl overflow-hidden">

            {/* Company & Role Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-purple-400 uppercase bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">
                      Infosys Springboard
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded font-semibold">
                      Completed
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-white tracking-tight">
                    Software Development Intern
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-zinc-400 font-mono text-[11px] font-semibold bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg self-start sm:self-center shrink-0">
                <Calendar className="w-3 h-3 text-purple-400 shrink-0" />
                <span>Jul 15 – Sep 20, 2026</span>
              </div>
            </div>

            {/* Project Showcase & Image Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pt-4">

              {/* Left Column: Project Details, RBAC & Tech */}
              <div className="lg:col-span-8 flex flex-col gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <Layers className="w-3.5 h-3.5 text-purple-400" />
                    <h4 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
                      BuildTrack — Construction Management Platform
                    </h4>
                  </div>
                  <p className="text-zinc-400 text-xs leading-relaxed font-medium">
                    Internship 7.0 (B2) full-stack platform for real-time site monitoring, workforce allocation, procurement, and reporting.
                  </p>
                </div>

                {/* Highlights (compact 2x2 grid) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {highlights.map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 bg-white/[0.02] border border-white/5 px-2.5 py-2 rounded-lg"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-[11px] text-zinc-300 leading-snug font-medium">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>

                {/* RBAC & Tech inline */}
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase font-bold text-zinc-400 mr-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      RBAC:
                    </span>
                    {rbacRoles.map((role) => (
                      <span key={role} className="text-[10px] font-mono font-semibold text-zinc-300 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">
                        {role}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono font-bold text-purple-300 bg-purple-600/15 border border-purple-500/30 px-2 py-0.5 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Dashboard Image Card */}
              <div className="lg:col-span-4 flex justify-center lg:justify-end">
                <div className="relative group/img overflow-hidden rounded-xl border border-white/10 bg-[#050507] shadow-lg w-full max-w-[260px]">
                  <div className="absolute top-1.5 left-1.5 z-20 flex items-center gap-1 bg-[#0c0c14]/90 border border-white/15 px-2 py-0.5 rounded text-[9px] font-mono text-zinc-300 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    BuildTrack
                  </div>

                  <img
                    src="/images/buildtrack.png"
                    alt="BuildTrack Construction Project Management & Site Monitoring Platform"
                    className="w-full h-auto object-contain rounded-xl transition-transform duration-500 group-hover/img:scale-105"
                  />
                </div>
              </div>

            </div>

            {/* Compact Certificate Strip */}
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => setIsCertOpen(true)}
                aria-label="Enlarge Infosys Springboard internship certificate"
                className="group/cert relative rounded-lg border border-white/15 bg-white p-1 overflow-hidden shadow-md shrink-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500/60"
              >
                <div className="relative overflow-hidden rounded bg-white">
                  <img
                    src="/images/internship-certificate.png"
                    alt="Infosys Springboard Internship 7.0 (B2) Certificate of Completion presented to Logeshwaran V"
                    className="w-[170px] sm:w-[190px] h-auto object-contain transition-transform duration-300 group-hover/cert:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover/cert:bg-black/35 transition-colors duration-200 flex items-center justify-center">
                    <ZoomIn className="w-4 h-4 text-white opacity-0 group-hover/cert:opacity-100 transition-opacity" />
                  </div>
                </div>
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-white">
                    <Award className="w-3.5 h-3.5 text-emerald-400" />
                    Certificate of Completion
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono font-semibold">
                    <BadgeCheck className="w-3 h-3" />
                    Issued Nov 6, 2026
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-snug">
                  Infosys Springboard • Internship 7.0 (B2) • Signed by Satheesha B. Nanjappa
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setIsCertOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-primary text-white text-[11px] font-semibold shadow-glow hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <ZoomIn className="w-3 h-3" />
                    View Certificate
                  </button>
                  <a
                    href="https://verify.onwingspan.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/15 text-zinc-200 text-[11px] font-semibold hover:bg-white/10 hover:text-white transition-colors"
                  >
                    Verify
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Full-Screen Certificate Lightbox */}
      {isCertOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Infosys Springboard Internship Certificate"
          onClick={() => setIsCertOpen(false)}
          className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-[#0c0c14] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-white/10">
              <div className="min-w-0">
                <h5 className="text-sm sm:text-base font-bold text-white truncate">
                  Infosys Springboard — Internship 7.0 (B2) Certificate
                </h5>
                <p className="text-[11px] font-mono text-zinc-400 truncate">
                  Scan QR code to verify at verify.onwingspan.com
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="/images/internship-certificate.png"
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-200 text-xs font-semibold hover:bg-white/10 transition-colors"
                >
                  Open Image
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsCertOpen(false)}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-3 sm:p-5 overflow-auto bg-[#050507] flex items-center justify-center">
              <img
                src="/images/internship-certificate.png"
                alt="Infosys Springboard Internship 7.0 (B2) Certificate of Completion presented to Logeshwaran V"
                className="w-full h-auto max-h-[75vh] object-contain rounded-lg bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
