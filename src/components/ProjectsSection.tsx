import Image from "next/image";
import { ArrowUpRight, Users } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { withBasePath } from "@/lib/assets";
import { ScrollReveal } from "./ScrollReveal";
import { GithubIcon, SectionDividerDoodle } from "./WhimsicalOrnaments";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-5xl scroll-mt-24 px-5 py-14 md:px-8 md:py-20"
    >
      <ScrollReveal>
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-espresso-muted">
              Arsip Karya
            </p>
            <h2
              id="projects-heading"
              className="mt-1.5 text-balance font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl"
            >
              Proyek Selama <span className="italic font-medium">Sekolah</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-espresso-muted">
            Aplikasi web yang saya rancang dan bangun selama sekolah—baik karya mandiri maupun
            proyek kolaborasi tim.
          </p>
        </div>
      </ScrollReveal>

      {/* 2-Column Editorial Project Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
        {PROJECTS.map((project, idx) => {
          const hasDemoUrl = Boolean(project.demoUrl && project.demoUrl.trim().length > 0);
          const hasRepoUrl = Boolean(project.repoUrl && project.repoUrl.trim().length > 0);

          return (
            <ScrollReveal key={project.title} delayMs={idx * 70} className="h-full">
              <article
                data-cursor="card"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-espresso/15 bg-paper shadow-paper transition-all duration-200 ease-out hover:-translate-y-1.5 hover:border-[#E899A8] hover:bg-[#FCE8EC] hover:shadow-[0_18px_36px_-14px_rgba(232,153,168,0.42)] motion-reduce:transform-none"
              >
              {/* Top Thumbnail */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-espresso/15 bg-linen transition-colors duration-200 group-hover:border-[#E899A8]/70">
                <Image
                  src={withBasePath(project.image)}
                  alt={`Pratinjau antarmuka proyek ${project.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                />

                {project.category && (
                  <div className="pointer-events-none absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-full border border-espresso/15 bg-cream/95 px-3 py-1 text-[11px] font-semibold text-espresso backdrop-blur-xs">
                    <span>{project.category}</span>
                  </div>
                )}

                {project.badge && (
                  <div className="pointer-events-none absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-espresso/20 bg-butter px-3 py-1 text-[11px] font-bold text-espresso shadow-xs">
                    <Users className="size-3 shrink-0" aria-hidden="true" />
                    <span>{project.badge}</span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl font-semibold leading-snug text-espresso sm:text-[1.35rem]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-espresso-muted sm:text-[0.9375rem]">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <ul
                  aria-label={`Teknologi pada ${project.title}`}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {project.techStack.map((tech) => (
                    <li key={tech}>
                      <span className="inline-flex items-center rounded-full border border-espresso/15 bg-linen px-3 py-1 text-xs font-medium text-espresso transition-colors duration-200 group-hover:bg-paper">
                        {tech}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Conditional Action Pill Links */}
                {(hasDemoUrl || hasRepoUrl) && (
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    {hasDemoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-espresso/15 bg-blush px-5 py-2 text-sm font-semibold text-espresso transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-blush-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-2 focus-visible:ring-offset-paper motion-reduce:transform-none"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight
                          className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                          aria-hidden="true"
                        />
                      </a>
                    )}

                    {hasRepoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-espresso/20 bg-paper px-5 py-2 text-sm font-semibold text-espresso transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-blush/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-2 focus-visible:ring-offset-paper motion-reduce:transform-none"
                      >
                        <GithubIcon className="size-4 shrink-0" />
                        <span>GitHub / Source Code</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>

      <div className="mt-14 flex justify-center">
        <SectionDividerDoodle />
      </div>
    </section>
  );
}
