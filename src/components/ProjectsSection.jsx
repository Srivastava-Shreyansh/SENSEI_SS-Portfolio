import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Hackathon', 'React & State', 'Creative UI', 'Open Source'];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[var(--border-subtle)] scroll-mt-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-text)]">
            Selected Works
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Frontend Projects &amp; Builds
          </h2>
        </div>

        {/* Filterable Category Pills */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 font-mono text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'font-bold shadow-md'
                    : 'bg-[var(--bg-pill)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)]'
                }`}
                style={
                  isActive
                    ? { backgroundColor: 'var(--cta-bg)', color: 'var(--cta-text)' }
                    : undefined
                }
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
        {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
      </p>

      {/* Project Grid — always opacity: 1 so every card is crisp and visible */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <article
            key={`${activeCategory}-${project.id}`}
            className={`animate-card-in group relative glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1.5 ${project.borderAccent}`}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500`}
            />

            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center min-w-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  <span className="truncate">{project.badge}</span>
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="CODE"
                      aria-label={`${project.title} GitHub repository`}
                      className="h-9 w-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    aria-label={project.isRepo ? `Open ${project.title} on GitHub` : `Open ${project.title} live demo`}
                    className="h-9 w-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] flex items-center justify-center text-[var(--text-primary)] group-hover:bg-[#C46A28] group-hover:text-white group-hover:border-[#C46A28] transition-all duration-300"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="relative z-10 pt-5 mt-6 border-t border-[var(--border-subtle)]">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
