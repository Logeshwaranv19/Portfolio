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
    <section id="experience" className="w-full relative overflow-hidden bg-[#050507] py-16 sm:py-32 border-t border-white/5">
      {/* Background Gradients */}
      <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
      <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono tracking-widest uppercase mb-6">
            <Briefcase className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span>Work Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Internship <span className="text-gradient-primary">Experience</span>
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl text-base font-medium">
            Hands-on industry experience building scalable enterprise software solutions and collaborating in agile development environments.
          </p>
        </div>

        {/* Experience Card */}
        <div className="relative group">
          <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-600/30 via-blue-600/30 to-purple-600/30 rounded-3xl opacity-75 group-hover:opacity-100 transition-all duration-700 blur-[3px]" />
          
          <div className="relative bg-[#0c0c14]/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 sm:p-8 md:p-12 shadow-2xl overflow-hidden">
            
            {/* Company & Role Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
              <div className="flex items-start gap-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 flex items-center justify-center shrink-0 shadow-inner">
                  <Building2 className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="text-xs font-mono font-bold tracking-wider text-purple-400 uppercase bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-md">
                      Infosys Springboard
                    </span>
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-md font-semibold">
                      Completed Internship
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                    Software Development Intern
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 text-zinc-400 font-mono text-sm font-semibold bg-white/5 border border-white/10 px-4 py-2 rounded-xl self-start lg:self-center">
                <Calendar className="w-4 h-4 text-purple-400 shrink-0" />
                <span>July 15, 2026 — September 20, 2026</span>
              </div>
            </div>

            {/* Description Paragraph */}
            <div className="py-6 text-zinc-300 leading-relaxed text-base">
              Completed <strong className="text-white">Internship 7.0 (B2)</strong> — <em>Intelligent Construction Project Management Platform with Real-Time Site Monitoring Assistance</em> — through <strong className="text-white">Infosys Springboard</strong>, gaining practical experience in full-stack web application development, backend systems engineering, database management, and team-driven agile workflows.
            </div>

            {/* Project Showcase & Image Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6">
              
              {/* Left Column: Project Details & RBAC */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Layers className="w-5 h-5 text-purple-400" />
                    <h4 className="text-xl font-extrabold text-white tracking-tight">
                      Project: BuildTrack
                    </h4>
                  </div>
                  <p className="text-sm font-semibold text-purple-300 uppercase tracking-widest font-mono mb-4">
                    Construction Project Management & Site Monitoring Platform
                  </p>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-medium">
                    A comprehensive enterprise application designed to manage construction projects, site activities, workforce deployment, material procurement, budget allocation, notifications, interactive dashboards, and executive reporting.
                  </p>
                </div>

                {/* RBAC Badge Grid */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-mono uppercase font-bold text-zinc-300 tracking-wider">
                      Role-Based Access Control (RBAC) Engine
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {rbacRoles.map((role) => (
                      <span key={role} className="text-[11px] font-mono font-bold text-zinc-300 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-lg">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div>
                  <span className="text-xs font-mono uppercase font-bold text-zinc-400 tracking-wider block mb-3">
                    Technologies & Tools Used:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono font-bold text-purple-300 bg-purple-600/15 border border-purple-500/30 px-3 py-1.5 rounded-xl shadow-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Dashboard Image Card */}
              <div className="lg:col-span-6">
                <div className="relative group/img overflow-hidden rounded-2xl border border-white/10 bg-[#050507] shadow-2xl h-full flex flex-col justify-center">
                  <div className="absolute top-3 left-3 z-20 flex items-center gap-2 bg-[#0c0c14]/90 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-lg text-xs font-mono text-zinc-300 font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    BuildTrack Dashboard Preview
                  </div>
                  
                  <img
                    src="/images/buildtrack.png"
                    alt="BuildTrack Construction Project Management & Site Monitoring Platform"
                    className="w-full h-auto object-cover rounded-2xl transition-transform duration-700 group-hover/img:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>
              </div>

            </div>

            {/* Bullet Highlights */}
            <div className="mt-8 pt-8 border-t border-white/10">
              <h4 className="text-sm font-mono uppercase font-bold text-zinc-400 tracking-wider mb-6">
                Key Responsibilities & Technical Contributions:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {highlights.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-white/[0.02] border border-white/5 p-4 rounded-xl hover:bg-white/[0.04] transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-300 leading-relaxed font-medium">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Internship Certificate Showcase */}
            <div className="mt-10 pt-10 border-t border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                      Certificate of Completion
                    </h4>
                    <p className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                      Infosys Springboard • Verified Credential
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Issued Nov 6, 2026
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                {/* Certificate Image Preview */}
                <button
                  type="button"
                  onClick={() => setIsCertOpen(true)}
                  aria-label="Enlarge Infosys Springboard internship certificate"
                  className="lg:col-span-7 group/cert relative rounded-2xl border border-white/15 bg-white p-2 sm:p-3 overflow-hidden shadow-2xl text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500/60"
                >
                  <div className="relative overflow-hidden rounded-xl bg-white flex items-center justify-center">
                    <img
                      src="/images/internship-certificate.png"
                      alt="Infosys Springboard Internship 7.0 (B2) Certificate of Completion presented to Logeshwaran V"
                      className="w-full h-auto object-contain transition-transform duration-500 group-hover/cert:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover/cert:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover/cert:opacity-100 transition-opacity duration-300 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0c0c14]/90 border border-white/20 text-white text-xs font-mono font-semibold shadow-xl">
                        <ZoomIn className="w-4 h-4 text-purple-400" />
                        Click to enlarge
                      </span>
                    </div>
                  </div>
                </button>

                {/* Certificate Metadata & Actions */}
                <div className="lg:col-span-5 flex flex-col justify-between bg-white/[0.03] border border-white/10 rounded-2xl p-5 sm:p-6">
                  <div className="space-y-4">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-purple-400 font-bold">
                        Program
                      </span>
                      <p className="mt-1 text-base font-bold text-white leading-snug">
                        Internship 7.0 (B2) — Intelligent Construction Project Management Platform with Real-Time Site Monitoring Assistance
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-3 border-t border-white/10 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-zinc-500 font-mono text-xs uppercase shrink-0">Awarded To</span>
                        <span className="text-zinc-200 font-semibold text-right">Logeshwaran V</span>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-zinc-500 font-mono text-xs uppercase shrink-0">Issuer</span>
                        <span className="text-zinc-200 font-semibold text-right">Infosys Springboard</span>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-zinc-500 font-mono text-xs uppercase shrink-0">Duration</span>
                        <span className="text-zinc-200 font-semibold text-right">Jul 15 – Sep 20, 2026</span>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-zinc-500 font-mono text-xs uppercase shrink-0">Issued On</span>
                        <span className="text-zinc-200 font-semibold text-right">November 6, 2026</span>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-zinc-500 font-mono text-xs uppercase shrink-0">Signed By</span>
                        <span className="text-zinc-200 font-medium text-right">
                          Satheesha B. Nanjappa
                          <span className="block text-[11px] text-zinc-500">
                            SVP &amp; Head, ETA, Infosys Limited
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => setIsCertOpen(true)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-primary text-white text-sm font-semibold shadow-glow hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <ZoomIn className="w-4 h-4" />
                      View Full Certificate
                    </button>
                    <a
                      href="https://verify.onwingspan.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-zinc-200 text-sm font-semibold hover:bg-white/10 hover:text-white transition-colors"
                    >
                      Verify Credential
                      <ExternalLink className="w-4 h-4" />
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
