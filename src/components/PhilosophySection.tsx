import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { PHILOSOPHY_PILLARS } from '../data/portfolio';

export function PhilosophySection() {
  const [openIndex, setOpenIndex] = useState<string>(PHILOSOPHY_PILLARS[0].number);

  return (
    <section
      id="about"
      data-swarm-section=""
      className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 border-b border-white/10"
    >
      <div data-swarm-box="" className="mb-10">
        <p data-swarm-type="" className="font-mono text-xs font-medium text-[#E5192B] mb-2">
          01 · Personal Profile, Internship &amp; Education
        </p>
        <h2 data-swarm-type="" className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          About, Experience &amp; Education
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-5 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
          <p data-swarm-box="" data-swarm-type="">
            I am <span className="text-white font-medium">Kumkum Jangir</span>, a Final-Year BCA student (2024–2027, <span className="text-white font-medium">8.21 CGPA</span>) at{' '}
            <span className="text-white font-medium">
              Smt. Indramani Mandalia Shiksha Niketan, Pilani
            </span>{' '}
            under <span className="text-white font-medium">PDUSU</span>, with hands-on experience in React.js, Next.js, JavaScript, Node.js, Python, Flask, and SQL.
          </p>

          <p data-swarm-box="" data-swarm-type="">
            Alongside my academic record, I completed a{' '}
            <span className="text-white font-medium">Web Development Internship at UNI (Unified Mentor)</span>{' '}
            (Jan 2026 – Jun 2026), building responsive React.js &amp; Tailwind CSS interfaces, resolving frontend bugs, and shipping collaborative features using Git and GitHub workflows.
          </p>

          <div className="pt-2 space-y-4">
            <div data-swarm-box="" className="bg-[#0F0F13] border border-white/10 rounded-xl p-6 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p data-swarm-type="" className="font-mono text-xs text-[#E5192B] font-semibold">
                  Internship Experience
                </p>
                <span data-swarm-type="" className="font-mono text-xs text-[#71717A] tabular-nums">
                  Jan 2026 – Jun 2026
                </span>
              </div>
              <div className="border-t border-white/10 pt-3">
                <h3 data-swarm-type="" className="font-[var(--font-display)] text-lg font-bold text-white">
                  Web Development Intern — UNI (Unified Mentor)
                </h3>
                <p data-swarm-type="" className="font-mono text-xs text-[#71717A] mt-0.5">Remote</p>
                <ul className="mt-3 space-y-1.5 text-sm text-[#A1A1AA]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#E5192B] font-mono" aria-hidden="true">–</span>
                    <span data-swarm-type="">Built responsive user interfaces using React.js and Tailwind CSS.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#E5192B] font-mono" aria-hidden="true">–</span>
                    <span data-swarm-type="">Worked on frontend feature development, bug fixes, and Git/GitHub delivery.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div data-swarm-box="" className="bg-[#0F0F13] border border-white/10 rounded-xl p-6 space-y-3">
              <p data-swarm-type="" className="font-mono text-xs text-[#E5192B] font-semibold">
                Academic Credentials
              </p>
              <dl className="divide-y divide-white/10 border-t border-white/10 text-sm">
                <div data-swarm-box="" className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <dt className="font-mono text-xs text-[#71717A]">Degree &amp; CGPA</dt>
                  <dd data-swarm-type="" className="text-white font-medium sm:text-right tabular-nums">
                    BCA (5th Sem, 2024–2027) · CGPA: 8.21
                  </dd>
                </div>
                <div data-swarm-box="" className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <dt className="font-mono text-xs text-[#71717A]">College</dt>
                  <dd data-swarm-type="" className="text-white font-medium sm:text-right">
                    Smt. Indramani Mandalia Shiksha Niketan, Pilani
                  </dd>
                </div>
                <div data-swarm-box="" className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <dt className="font-mono text-xs text-[#71717A]">University</dt>
                  <dd data-swarm-type="" className="text-white font-medium sm:text-right">
                    PDUSU (Shekhawati University)
                  </dd>
                </div>
                <div data-swarm-box="" className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <dt className="font-mono text-xs text-[#71717A]">Languages</dt>
                  <dd data-swarm-type="" className="text-[#A1A1AA] sm:text-right">English, Hindi</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#0F0F13] border border-white/10 rounded-xl divide-y divide-white/10 overflow-hidden">
          {PHILOSOPHY_PILLARS.map((pillar) => {
            const isOpen = openIndex === pillar.number;
            return (
              <div key={pillar.number} data-swarm-box="">
                <button
                  type="button"
                  onClick={() => setOpenIndex(pillar.number)}
                  aria-expanded={isOpen}
                  className={`w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B] ${
                    isOpen ? 'bg-[#160C0E]' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#E5192B] tabular-nums">
                      {pillar.number}
                    </span>
                    <span data-swarm-type="" className="font-[var(--font-display)] text-base sm:text-lg font-bold text-white">
                      {pillar.title}
                    </span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 ${
                      isOpen ? 'text-[#E5192B]' : 'text-[#71717A]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    key={pillar.number}
                    data-swarm-box=""
                    data-swarm-type=""
                    className="px-5 pb-4 pt-1 bg-[#160C0E] text-sm text-[#A1A1AA] leading-relaxed"
                  >
                    {pillar.description}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
