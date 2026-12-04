import { ArrowRight, Download } from 'lucide-react';
import { HERO_HIGHLIGHTS, RESUME_PDF_PATH } from '../data/portfolio';

export function HeroSection() {
  return (
    <section
      id="top"
      data-swarm-section=""
      className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 sm:pt-10 pb-16 sm:pb-24 border-b border-white/10"
    >
      {/* Oversized outlined crimson PORTFOLIO banner */}
      <div data-swarm-box="" className="w-full select-none">
        <p
          aria-hidden="true"
          data-swarm-type=""
          className="font-[var(--font-display)] text-[clamp(3.6rem,15.2vw,11.2rem)] leading-[0.95] tracking-[-0.03em] font-extrabold uppercase text-center portfolio-outline-text"
        >
          PORTFOLIO
        </p>
      </div>

      {/* 3-column hero grid: left intro anchored high, portrait & right box lowered below PORTFOLIO */}
      <div className="relative z-10 -mt-3 sm:-mt-6 lg:-mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Intro, Bio, Slim Action Buttons, Stats */}
        <div className="lg:col-span-5 flex flex-col justify-between pt-2 lg:pt-6">
          <div>
            <div data-swarm-box="">
              <p data-swarm-type="" className="font-serif italic text-2xl sm:text-3xl text-[#E4E4E7]">
                Hello, I’m
              </p>
              <h1 data-swarm-type="" className="mt-1 font-[var(--font-display)] text-5xl sm:text-6xl font-extrabold tracking-tight text-white">
                KUMKUM.
              </h1>

              <div className="mt-4 pb-3 border-b border-white/10">
                <p data-swarm-type="" className="font-mono text-[11px] sm:text-xs tracking-wider text-[#E5192B] font-medium">
                  FRONTEND · WEB · FULL-STACK DEVELOPER
                </p>
              </div>
            </div>

            <p data-swarm-box="" data-swarm-type="" className="mt-4 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed max-w-md">
              BCA Final-Year student (8.21 CGPA, Class of 2027) at Smt. Indramani Mandalia Shiksha Niketan, Pilani (PDUSU) &amp; Web Dev Intern at UNI — building scalable React, Next.js, Flask &amp; Three.js applications.
            </p>

            <div data-swarm-box="" className="mt-6 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-start gap-3">
              <a
                href="#matrix"
                className="inline-flex items-center justify-between gap-4 bg-white hover:bg-[#E5192B] text-[#060608] hover:text-white px-5 py-2.5 rounded-md text-xs font-mono font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
              >
                <span>EXPLORE 5 PROJECTS</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={RESUME_PDF_PATH}
                download="Kumkum_Jangir_Resume.pdf"
                className="inline-flex items-center justify-between gap-4 border border-white/20 hover:border-[#E5192B] text-[#E4E4E7] hover:text-white px-5 py-2.5 rounded-md text-xs font-mono font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
              >
                <span>DOWNLOAD RESUME (PDF)</span>
                <Download className="w-3.5 h-3.5 text-[#E5192B]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-white/10 grid grid-cols-3 gap-4">
            <div data-swarm-box="">
              <span data-swarm-type="" className="block font-mono text-xl sm:text-2xl font-bold text-white tabular-nums">
                05
              </span>
              <span data-swarm-type="" className="block font-mono text-[11px] text-[#71717A] mt-0.5">
                Live Projects
              </span>
            </div>
            <div data-swarm-box="">
              <span data-swarm-type="" className="block font-mono text-xl sm:text-2xl font-bold text-white tabular-nums">
                8.21
              </span>
              <span data-swarm-type="" className="block font-mono text-[11px] text-[#71717A] mt-0.5">
                BCA CGPA
              </span>
            </div>
            <div data-swarm-box="">
              <span data-swarm-type="" className="block font-mono text-xl sm:text-2xl font-bold text-white tabular-nums">
                UNI
              </span>
              <span data-swarm-type="" className="block font-mono text-[11px] text-[#71717A] mt-0.5">
                Web Dev Intern
              </span>
            </div>
          </div>
        </div>

        {/* Center Column: Clean Framed Portrait Card */}
        <div className="lg:col-span-4 lg:mt-16 flex items-center justify-center">
          <div data-swarm-box="" className="w-full max-w-[310px] aspect-[3/4] rounded-xl bg-[#111114] border border-white/15 flex flex-col justify-between overflow-hidden">
            <div className="relative flex-1 min-h-0 bg-[#111114] overflow-hidden">
              <img
                src="/assets/aistudio/portfolio_b1321946.jpeg"
                alt="Portrait of Kumkum Jangir"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_44%] block"
              />
            </div>

            <div className="bg-[#08080A]/95 px-4 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px] text-[#E4E4E7] border-t border-white/10 shrink-0">
              <span className="font-semibold text-white">KUMKUM JANGIR</span>
              <span className="text-[#E5192B] font-medium">PILANI, RJ</span>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Hairline-Divided Highlights */}
        <div className="lg:col-span-3 lg:mt-16 flex flex-col justify-between bg-[#0D0D10] border border-white/10 rounded-xl divide-y divide-white/10">
          {HERO_HIGHLIGHTS.map((item) => (
            <a
              key={item.id}
              data-swarm-box=""
              href={item.href}
              className="group flex-1 p-5 flex flex-col justify-between hover:bg-[#150B0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-[#E5192B] font-medium">
                  {item.tag}
                </span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#E5192B]"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-3">
                <h2 data-swarm-type="" className="font-[var(--font-display)] text-base font-bold text-white group-hover:text-[#E5192B] tracking-tight">
                  {item.title}
                </h2>
                <p data-swarm-type="" className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
