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
    'Developed BuildTrack, a full-stack web application for construction project management, site monitoring, resource & workforce allocation, procurement, and real-time reporting.',
    'Worked primarily on backend engineering using Python, FastAPI, SQLAlchemy, PostgreSQL, Pydantic, and JWT Authentication.',
    'Designed & implemented Role-Based Access Control (RBAC) for 6 user roles: Administrator, Project Manager, Site Engineer, Contractor, Worker, and Client.',
    'Developed & integrated high-performance REST APIs with frontend for live project dashboard synchronization.',
    'Collaborated in a team environment using Git & GitHub for version control, code reviews, and structured SDLC workflows.',
    'Executed database schema design, migration queries, API integration testing, validation, and debugging.',
    'Strengthened core domain knowledge in software engineering architecture, teamwork, problem-solving, and cloud deployment.',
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
    <section id="experience" className="w-full relative overflow-hidden bg-[#050507] py-12 sm:py-20 border-t border-white/5">
      {/* Background Gradients */}
      <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
      <div className="absolute top-1/4 left-[-10%] w-[420px] h-[420px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-10%] w-[420px] h-[420px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-7 sm:mb-9">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[11px] font-mono tracking-widest uppercase mb-3">
            <Briefcase className="w-3 h-3 text-purple-400 animate-pulse" />
            <span>Work Experience</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Internship <span className="text-gradient-primary">Experience</span>
          </h2>
          <p className="mt-2 text-zinc-400 max-w-2xl text-sm font-medium">
            Hands-on industry experience building scalable enterprise software solutions in agile team environments.
          </p>
        </div>

        {/* Experience Card */}
        <div className="relative group">
          <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-600/30 via-blue-600/30 to-purple-600/30 rounded-2xl opacity-75 group-hover:opacity-100 transition-all duration-700 blur-[2px]" />

          <div className="relative bg-[#0c0c14]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 sm:p-6 md:p-7 shadow-2xl overflow-hidden">

            {/* Company & Role Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 flex items-center justify-center shrink-0 shadow-inner">
                  <Building2 className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-purple-400 uppercase bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">
                      Infosys Springboard
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded font-semibold">
                      Completed Internship
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                    Software Development Intern
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 text-zinc-400 font-mono text-xs font-semibold bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg self-start sm:self-center shrink-0">
                <Calendar className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span>July 15, 2026 — September 20, 2026</span>
              </div>
            </div>

            {/* Description Paragraph */}
            <p className="py-4 text-zinc-300 leading-relaxed text-sm">
              Completed <strong className="text-white">Internship 7.0 (B2)</strong> — <em>Intelligent Construction Project Management Platform with Real-Time Site Monitoring Assistance</em> — through <strong className="text-white">Infosys Springboard</strong>, gaining practical experience in full-stack web application development, backend engineering, database management, and agile workflows.
            </p>

            {/* Project Showcase & Image Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-2">

              {/* Left Column: Project Details & RBAC */}
              <div className="lg:col-span-7 flex flex-col gap-3.5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Layers className="w-4 h-4 text-purple-400" />
                    <h4 className="text-base sm:text-lg font-extrabold text-white tracking-tight">
                      Project: BuildTrack
                    </h4>
                  </div>
                  <p className="text-[11px] font-semibold text-purple-300 uppercase tracking-widest font-mono mb-2">
                    Construction Project Management &amp; Site Monitoring Platform
                  </p>
                  <p className="text-zinc-400 text-xs sm:text-[13px] leading-relaxed font-medium">
                    Enterprise application designed to manage construction projects, site activities, workforce deployment, material procurement, budget allocation, notifications, interactive dashboards, and executive reporting.
                  </p>
                </div>

                {/* RBAC Badge Grid */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 mb-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[10px] font-mono uppercase font-bold text-zinc-300 tracking-wider">
                      Role-Based Access Control (RBAC) Engine
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {rbacRoles.map((role) => (
                      <span key={role} className="text-[10px] font-mono font-bold text-zinc-300 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-md">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 tracking-wider block mb-2">
                    Technologies &amp; Tools Used:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono font-bold text-purple-300 bg-purple-600/15 border border-purple-500/30 px-2.5 py-1 rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Dashboard Image Card */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative group/img overflow-hidden rounded-xl border border-white/10 bg-[#050507] shadow-xl w-full max-w-[320px]">
                  <div className="absolute top-2 left-2 z-20 flex items-center gap-1.5 bg-[#0c0c14]/90 border border-white/15 px-2.5 py-1 rounded-md text-[10px] font-mono text-zinc-300 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    BuildTrack Preview
                  </div>

                  <img
                    src="/images/buildtrack.png"
                    alt="BuildTrack Construction Project Management & Site Monitoring Platform"
                    className="w-full h-auto object-contain rounded-xl transition-transform duration-500 group-hover/img:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050507]/50 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

            </div>

            {/* Bullet Highlights */}
            <div className="mt-5 pt-5 border-t border-white/10">
              <h4 className="text-[11px] font-mono uppercase font-bold text-zinc-400 tracking-wider mb-3">
                Key Responsibilities &amp; Technical Contributions:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {highlights.map((point, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 bg-white/[0.02] border border-white/5 px-3 py-2.5 rounded-lg hover:bg-white/[0.04] transition-colors ${
                      idx === highlights.length - 1 ? 'md:col-span-2' : ''
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-xs text-zinc-300 leading-relaxed font-medium">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Internship Certificate Showcase */}
            <div className="mt-5 pt-5 border-t border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
                      Certificate of Completion
                    </h4>
                    <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                      Infosys Springboard • Verified Credential
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono font-semibold">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Issued Nov 6, 2026
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                {/* Certificate Image Preview */}
                <button
                  type="button"
                  onClick={() => setIsCertOpen(true)}
                  aria-label="Enlarge Infosys Springboard internship certificate"
                  className="md:col-span-5 group/cert relative rounded-xl border border-white/15 bg-white p-1.5 overflow-hidden shadow-xl text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500/60"
                >
                  <div className="relative overflow-hidden rounded-lg bg-white flex items-center justify-center">
                    <img
                      src="/images/internship-certificate.png"
                      alt="Infosys Springboard Internship 7.0 (B2) Certificate of Completion presented to Logeshwaran V"
                      className="w-full h-auto max-h-[210px] object-contain transition-transform duration-500 group-hover/cert:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover/cert:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover/cert:opacity-100 transition-opacity duration-300 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0c0c14]/90 border border-white/20 text-white text-[11px] font-mono font-semibold shadow-xl">
                        <ZoomIn className="w-3.5 h-3.5 text-purple-400" />
                        Enlarge
                      </span>
                    </div>
                  </div>
                </button>

                {/* Certificate Metadata & Actions */}
                <div className="md:col-span-7 flex flex-col justify-between bg-white/[0.03] border border-white/10 rounded-xl p-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400 font-bold">
                      Program
                    </span>
                    <p className="mt-0.5 text-sm font-bold text-white leading-snug">
                      Internship 7.0 (B2) — Intelligent Construction Project Management Platform with Real-Time Site Monitoring Assistance
                    </p>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-3 pt-3 border-t border-white/10 text-xs">
                      <div>
                        <span className="text-zinc-500 font-mono text-[10px] uppercase block">Awarded To</span>
                        <span className="text-zinc-200 font-semibold">Logeshwaran V</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 font-mono text-[10px] uppercase block">Issuer</span>
                        <span className="text-zinc-200 font-semibold">Infosys Springboard</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 font-mono text-[10px] uppercase block">Duration</span>
                        <span className="text-zinc-200 font-semibold">Jul 15 – Sep 20, 2026</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 font-mono text-[10px] uppercase block">Signed By</span>
                        <span className="text-zinc-200 font-medium">Satheesha B. Nanjappa</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsCertOpen(true)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-primary text-white text-xs font-semibold shadow-glow hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      View Full Certificate
                    </button>
                    <a
                      href="https://verify.onwingspan.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 border border-white/15 text-zinc-200 text-xs font-semibold hover:bg-white/10 hover:text-white transition-colors"
                    >
                      Verify Credential
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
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
