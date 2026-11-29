import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheckCircle,
  FaFilePdf,
  FaBolt,
  FaCode,
  FaLayerGroup,
} from "react-icons/fa";

const sampleRoles = [
  {
    id: "backend",
    label: "Backend (Java)",
    atsScore: 94,
    keywords: ["Java 17", "Spring Boot", "PostgreSQL", "Redis", "Azure DevOps", "REST APIs"],
    missing: ["Kubernetes"],
    headline: "Software Engineer — Digital Banking & Microservices",
    bullets: [
      "Engineered 8+ RESTful microservices in Java 17 & Spring Boot for iBanking workflows.",
      "Remediated 20+ critical CVEs across core dependency trees for 100% compliance.",
      "Automated Azure DevOps CI/CD pipelines, reducing release failures by ~30%.",
    ],
  },
  {
    id: "fullstack",
    label: "Full Stack",
    atsScore: 91,
    keywords: ["React.js", "Node.js", "Express", "PostgreSQL", "JWT", "Tailwind CSS"],
    missing: ["GraphQL"],
    headline: "Full-Stack Software Engineer — React, Node & PostgreSQL",
    bullets: [
      "Shipped 5+ production features using React.js, Node.js/Express & PostgreSQL.",
      "Sustained sub-30 ms read latency via composite B-tree indexes & cursor pagination.",
      "Cut static asset latency by 35% using AWS S3, CloudFront & Cloudflare CDN.",
    ],
  },
];

function Home() {
  const [activePreset, setActivePreset] = useState(0);
  const preset = sampleRoles[activePreset];

  return (
    <div className="flex flex-col min-h-[90vh] bg-[#0B0C0E] bg-grid-subtle">
      {/* Editorial Hero */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            {/* Left Column: Editorial Headline & CTAs */}
            <div className="lg:col-span-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#121417] border border-white/[0.08] text-xs font-mono text-zinc-300 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>INSTARESUME ENGINE</span>
                <span className="text-zinc-600">/</span>
                <span className="text-emerald-400">GEMINI AI + @REACT-PDF</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] text-zinc-50 leading-[1.06]">
                Craft{" "}
                <span className="font-serif italic font-normal text-emerald-400">
                  ATS-ready
                </span>{" "}
                resumes in{" "}
                <span className="font-mono text-3xl sm:text-4xl lg:text-5xl text-zinc-200">
                  &lt;100ms
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
                A precision resume workspace powered by{" "}
                <strong className="text-zinc-200 font-semibold">React Hook Form</strong>{" "}
                debounced state sync,{" "}
                <strong className="text-zinc-200 font-semibold">Google Gemini AI</strong>{" "}
                job-description keyword synthesis, and client-side vector PDF export.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/generate-resume"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors shadow-sm group"
                >
                  <span>Launch Resume Builder</span>
                  <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#121417] hover:bg-[#181B20] border border-white/[0.08] text-zinc-200 text-sm font-semibold transition-colors"
                >
                  <span>Explore Architecture</span>
                </Link>
              </div>

              {/* Grounded Telemetry Row */}
              <div className="mt-10 pt-6 border-t border-white/[0.06] grid grid-cols-3 gap-4 max-w-md tabular-nums">
                <div>
                  <p className="text-xl font-bold font-mono text-zinc-100">&lt;100ms</p>
                  <p className="text-[11px] font-mono text-zinc-500 mt-0.5">Live Preview Sync</p>
                </div>
                <div>
                  <p className="text-xl font-bold font-mono text-emerald-400">50+</p>
                  <p className="text-[11px] font-mono text-zinc-500 mt-0.5">Peer Applicants</p>
                </div>
                <div>
                  <p className="text-xl font-bold font-mono text-amber-400">Vector</p>
                  <p className="text-[11px] font-mono text-zinc-500 mt-0.5">Client PDF Export</p>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Real Resume & ATS Workbench */}
            <div className="mt-12 lg:mt-0 lg:col-span-6">
              <div className="rounded-2xl bg-[#121417] border border-white/[0.08] shadow-2xl overflow-hidden">
                {/* Workbench Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#181B20] border-b border-white/[0.06]">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="font-semibold tracking-wider uppercase">
                      LIVE WORKBENCH
                    </span>
                  </div>

                  <div className="flex items-center gap-1 bg-[#0B0C0E] p-0.5 rounded-lg border border-white/[0.06] text-[11px] font-mono">
                    {sampleRoles.map((role, idx) => (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => setActivePreset(idx)}
                        className={`px-2.5 py-1 rounded-md transition-colors ${
                          activePreset === idx
                            ? "bg-[#181B20] text-zinc-100 font-semibold"
                            : "text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        {role.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Split Pane: ATS Keyword Analysis + Real A4 Resume Sheet */}
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  {/* Left: JD Keyword Match Panel */}
                  <div className="sm:col-span-5 p-4 border-b sm:border-b-0 sm:border-r border-white/[0.06] space-y-4">
                    <div className="p-3 rounded-xl bg-[#0B0C0E] border border-white/[0.06]">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-400">ATS Match</span>
                        <span className="text-emerald-400 font-bold">
                          {preset.atsScore}%
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                          style={{ width: `${preset.atsScore}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
                        Matched JD Keywords
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {preset.keywords.map((kw) => (
                          <span
                            key={kw}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-300"
                          >
                            <FaCheckCircle className="text-[8px]" /> {kw}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                        Gap Suggested
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {preset.missing.map((kw) => (
                          <span
                            key={kw}
                            className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[10px] font-mono text-amber-300"
                          >
                            + {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Real Crisp A4 Paper Sheet */}
                  <div className="sm:col-span-7 p-4 bg-[#0B0C0E]/60 flex items-center justify-center">
                    <div className="w-full bg-[#FDFCF9] text-stone-900 rounded-lg p-4 shadow-lg border border-stone-200 text-left space-y-2.5">
                      <div className="border-b border-stone-300 pb-2">
                        <p className="text-sm font-extrabold tracking-tight text-stone-900">
                          R Khushwith Kumar
                        </p>
                        <p className="text-[10px] font-mono text-emerald-700 mt-0.5">
                          {preset.headline}
                        </p>
                        <p className="text-[9px] text-stone-500 mt-0.5">
                          Bengaluru &bull; kushwith03@gmail.com &bull; 277+ LeetCode
                        </p>
                      </div>

                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                          Experience Highlights
                        </p>
                        <ul className="space-y-1 text-[9.5px] text-stone-700 leading-snug list-disc pl-3.5">
                          {preset.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-1.5 border-t border-stone-200 flex items-center justify-between text-[9px] font-mono text-stone-500">
                        <span>A4 Vector PDF</span>
                        <span className="text-emerald-700 font-semibold">@react-pdf/renderer</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Engineering Bento */}
      <section className="py-20 bg-[#0E1013]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-400">
              System Architecture
            </span>
            <div className="h-px flex-1 bg-white/[0.08]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#121417] border border-white/[0.08] hover:border-emerald-500/40 transition-colors">
              <div className="p-2.5 w-fit rounded-lg bg-[#181B20] border border-white/[0.06] text-emerald-400 mb-4">
                <FaBolt className="text-base" />
              </div>
              <h2 className="text-lg font-bold text-zinc-100">
                Debounced Form Engine
              </h2>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                React Hook Form field arrays paired with debounced state sync keep live preview updates under 100 ms even on multi-section resumes.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#121417] border border-white/[0.08] hover:border-emerald-500/40 transition-colors">
              <div className="p-2.5 w-fit rounded-lg bg-[#181B20] border border-white/[0.06] text-amber-400 mb-4">
                <FaCode className="text-base" />
              </div>
              <h2 className="text-lg font-bold text-zinc-100">
                Gemini JD Synthesis
              </h2>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                Real-time job description keyword gap scoring and structured JSON generation via Google Gemini AI with retry &amp; fallback handling.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#121417] border border-white/[0.08] hover:border-emerald-500/40 transition-colors">
              <div className="p-2.5 w-fit rounded-lg bg-[#181B20] border border-white/[0.06] text-emerald-400 mb-4">
                <FaLayerGroup className="text-base" />
              </div>
              <h2 className="text-lg font-bold text-zinc-100">
                Client-Side Vector PDF
              </h2>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                Zero-server-overhead A4 vector PDFs rendered directly in the browser with <code className="font-mono text-xs text-emerald-300">@react-pdf/renderer</code>.
              </p>
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              to="/generate-resume"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <FaFilePdf /> Start Building Your Resume <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
