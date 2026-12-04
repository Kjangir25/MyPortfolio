import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  MATRIX_PROJECTS,
  MatrixCategory,
  MatrixProject,
} from '../data/portfolio';

interface MatrixSectionProps {
  onSelectProject: (project: MatrixProject) => void;
}

const CATEGORIES: ReadonlyArray<MatrixCategory> = [
  'All',
  'Full-Stack',
  '3D & Creative',
  'Frontend',
];

export function MatrixSection({ onSelectProject }: MatrixSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MatrixCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? MATRIX_PROJECTS
      : MATRIX_PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="matrix"
      data-swarm-section=""
      className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 border-b border-white/10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div data-swarm-box="" className="max-w-2xl">
          <p data-swarm-type="" className="font-mono text-xs font-medium text-[#E5192B] mb-2">
            03 · GitHub &amp; Live Deployments
          </p>
          <h2 data-swarm-type="" className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Selected Projects (05)
          </h2>
          <p data-swarm-type="" className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Five deployed applications hosted on Vercel and{' '}
            <a
              href="https://github.com/Kjangir25"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-[#E5192B] underline underline-offset-4 decoration-[#E5192B]"
            >
              github.com/Kjangir25
            </a>
            . Open any live demo, repository, or project specification card.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'All'
                ? MATRIX_PROJECTS.length
                : MATRIX_PROJECTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                data-swarm-box=""
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`px-3.5 py-2 rounded-md text-xs font-mono border whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B] ${
                  isActive
                    ? 'bg-[#E5192B] border-[#E5192B] text-white font-semibold'
                    : 'bg-[#0F0F13] border-white/10 text-[#A1A1AA] hover:border-white/30 hover:text-white'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProjects.map((project) => (
          <article
            key={`${selectedCategory}-${project.id}`}
            data-swarm-box=""
            className="group bg-[#0F0F13] border border-white/10 hover:border-[#E5192B] hover:bg-[#160C0E] rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4 font-mono text-xs">
                <span className="text-[#E5192B] font-semibold tabular-nums">
                  {project.code}
                </span>
                <span className="text-[#71717A]">{project.category}</span>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
              >
                <h3 data-swarm-type="" className="font-[var(--font-display)] text-xl font-bold text-white group-hover:text-[#E5192B] tracking-tight">
                  {project.title}
                </h3>

                <p data-swarm-type="" className="mt-1 font-mono text-[11px] text-[#E4E4E7]">
                  {project.tagline}
                </p>

                <p data-swarm-type="" className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                  {project.description}
                </p>
              </button>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
              <p className="font-mono text-[11px] text-[#71717A] truncate">
                {project.stack}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                <div className="flex items-center gap-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#E5192B] hover:text-white font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#A1A1AA] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-white hover:text-[#E5192B] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
                >
                  Details →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
