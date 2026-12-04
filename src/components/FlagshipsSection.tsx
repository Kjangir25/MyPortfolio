import { useState } from 'react';
import { OVERVIEW_METRICS, SKILL_GROUPS } from '../data/portfolio';

export function FlagshipsSection() {
  const [activeGroupId, setActiveGroupId] = useState<string>(SKILL_GROUPS[0].id);

  const activeGroup =
    SKILL_GROUPS.find((group) => group.id === activeGroupId) ?? SKILL_GROUPS[0];

  return (
    <section
      id="flagships"
      data-swarm-section=""
      className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 border-b border-white/10"
    >
      <div data-swarm-box="" className="mb-10 max-w-2xl">
        <p data-swarm-type="" className="font-mono text-xs font-medium text-[#E5192B] mb-2">
          02 · Technical Stack &amp; Capabilities
        </p>
        <h2 data-swarm-type="" className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Technical Skills
        </h2>
        <p data-swarm-type="" className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
          Full-stack web technologies, creative 3D UI tooling, and modern deployment workflows used across my 5 GitHub projects.
        </p>
      </div>

      <div className="bg-[#0F0F13] border border-white/10 rounded-xl p-6 sm:p-8">
        <div data-swarm-box="">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <span className="font-mono text-xs font-semibold text-[#E5192B]">
            STACK OVERVIEW
          </span>
          <span className="font-mono text-xs text-[#71717A] tabular-nums">
            Frontend · Web · Full-Stack
          </span>
        </div>

        <h3 data-swarm-type="" className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Engineering Stack &amp; Creative UI Craft
        </h3>

        <p data-swarm-type="" className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-3xl">
          From responsive interfaces in React.js, Next.js, and Tailwind CSS to backend APIs with Node.js, Python, Flask, SQL, and Supabase—paired with interactive 3D experiences in Three.js.
        </p>
        </div>

        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {OVERVIEW_METRICS.map((metric) => (
            <div
              key={metric.label}
              data-swarm-box=""
              className="bg-[#15151A] border border-white/10 rounded-lg p-4 sm:p-5"
            >
              <span data-swarm-type="" className="block font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {metric.value}
              </span>
              <span data-swarm-type="" className="block font-mono text-xs text-[#A1A1AA] mt-1">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-white/10">
          <div data-swarm-box="" className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span data-swarm-type="" className="font-mono text-xs text-[#A1A1AA]">
              Interactive Skill Categories
            </span>
            <span data-swarm-type="" className="font-mono text-xs text-[#71717A]">
              Select a domain to inspect
            </span>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Technical skill groups"
          >
            {SKILL_GROUPS.map((group) => {
              const isSelected = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  data-swarm-box=""
                  aria-selected={isSelected}
                  onClick={() => setActiveGroupId(group.id)}
                  className={`px-3.5 py-2 rounded-md text-xs font-mono border whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B] ${
                    isSelected
                      ? 'bg-[#E5192B] border-[#E5192B] text-white font-semibold'
                      : 'bg-[#15151A] border-white/10 text-[#A1A1AA] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {group.shortLabel}
                </button>
              );
            })}
          </div>

          <div
            key={activeGroup.id}
            role="tabpanel"
            data-swarm-box=""
            className="mt-4 bg-[#15151A] border border-white/10 rounded-lg p-5 sm:p-6"
          >
            <span data-swarm-type="" className="block font-mono text-xs font-semibold text-[#E5192B]">
              Domain {activeGroup.code}
            </span>
            <h4 data-swarm-type="" className="mt-1.5 font-[var(--font-display)] text-lg sm:text-xl font-bold text-white">
              {activeGroup.title}
            </h4>
            <p data-swarm-type="" className="mt-2 text-sm text-[#A1A1AA] leading-relaxed max-w-3xl">
              {activeGroup.description}
            </p>

            <dl className="mt-5 divide-y divide-white/10 border-t border-white/10">
              {activeGroup.categories.map((cat) => (
                <div
                  key={cat.label}
                  data-swarm-box=""
                  className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 text-sm"
                >
                  <dt data-swarm-type="" className="font-mono text-xs text-[#71717A] shrink-0">
                    {cat.label}
                  </dt>
                  <dd data-swarm-type="" className="text-white font-medium sm:text-right">
                    {cat.items}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* 3-Column Complete Skills Index for Instant At-a-Glance Scanning */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {SKILL_GROUPS.map((group) => (
          <article
            key={group.id}
            data-swarm-box=""
            className="bg-[#0F0F13] border border-white/10 hover:border-[#E5192B] hover:bg-[#160C0E] rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <span className="block font-mono text-xs text-[#E5192B] font-semibold mb-2 tabular-nums">
                {group.code}
              </span>
              <h3 data-swarm-type="" className="font-[var(--font-display)] text-xl font-bold text-white tracking-tight">
                {group.title}
              </h3>

              <dl className="mt-4 divide-y divide-white/10 border-t border-white/10">
                {group.categories.map((cat) => (
                  <div key={cat.label} className="py-3">
                    <dt data-swarm-type="" className="font-mono text-[11px] text-[#71717A] mb-1">
                      {cat.label}
                    </dt>
                    <dd data-swarm-type="" className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed">
                      {cat.items}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
