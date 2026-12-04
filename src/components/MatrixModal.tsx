import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { MATRIX_PROJECTS, MatrixProject } from '../data/portfolio';

interface MatrixModalProps {
  project: MatrixProject | null;
  onClose: () => void;
  onSelectProject: (project: MatrixProject) => void;
}

export function MatrixModal({
  project,
  onClose,
  onSelectProject,
}: MatrixModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = MATRIX_PROJECTS.findIndex((item) => item.id === project.id);
  const previousProject =
    MATRIX_PROJECTS[(currentIndex - 1 + MATRIX_PROJECTS.length) % MATRIX_PROJECTS.length];
  const nextProject = MATRIX_PROJECTS[(currentIndex + 1) % MATRIX_PROJECTS.length];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 overflow-y-auto px-4 py-6 sm:px-8 sm:py-10 flex items-start justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="matrix-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        key={project.id}
        className="w-full max-w-3xl bg-[#111114] border border-white/15 border-t-4 border-t-[#E5192B] text-[#F4F4F5] my-auto"
      >
        <div data-swarm-box="" className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-white/10">
          <div className="flex items-center gap-3 font-mono text-xs text-[#A1A1AA] tabular-nums">
            <span data-swarm-type="" className="text-[#E5192B] font-semibold">{project.code}</span>
            <span aria-hidden="true">·</span>
            <span data-swarm-type="">{project.category}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 text-[#A1A1AA] hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div data-swarm-box="">
            <p data-swarm-type="" className="font-mono text-xs text-[#E5192B] font-medium mb-2">
              {project.tagline}
            </p>
            <h2
              id="matrix-modal-title"
              data-swarm-type=""
              className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              {project.title}
            </h2>
            <p data-swarm-type="" className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                data-swarm-box=""
                className="bg-[#09090B] border border-white/10 p-4"
              >
                <span data-swarm-type="" className="block font-mono text-base sm:text-lg font-bold text-[#E5192B] tabular-nums truncate">
                  {metric.value}
                </span>
                <span data-swarm-type="" className="block font-mono text-[11px] text-[#A1A1AA] mt-1">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          <div data-swarm-box="" className="mt-8 pt-6 border-t border-white/10">
            <h3 data-swarm-type="" className="font-mono text-xs font-semibold text-[#E5192B] mb-4">
              Key Features
            </h3>
            <ul className="space-y-3">
              {project.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="text-sm text-[#D4D4D8] leading-relaxed flex items-start gap-2.5"
                >
                  <span className="text-[#E5192B] font-mono shrink-0" aria-hidden="true">
                    –
                  </span>
                  <span data-swarm-type="">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-swarm-box="" className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <span data-swarm-type="" className="text-[#71717A]">
              Tech Stack: <span className="text-[#E4E4E7]">{project.stack}</span>
            </span>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/20 hover:border-[#E5192B] text-white px-4 py-2 rounded-md font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
              >
                <span>GitHub Repo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#E5192B] hover:bg-[#C81424] text-white px-4 py-2 rounded-md font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div data-swarm-box="" className="px-5 sm:px-8 py-4 border-t border-white/10 flex items-center justify-between gap-4 font-mono text-xs">
          <button
            type="button"
            onClick={() => onSelectProject(previousProject)}
            className="inline-flex items-center gap-2 py-2 text-[#A1A1AA] hover:text-white cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#E5192B]" aria-hidden="true" />
            <span>
              {previousProject.number} · {previousProject.title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-2 py-2 text-[#A1A1AA] hover:text-white cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5192B]"
          >
            <span>
              {nextProject.number} · {nextProject.title}
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E5192B]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
