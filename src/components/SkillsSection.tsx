import { SKILL_CATEGORIES } from "@/data/portfolio";
import { PASTEL_SURFACE_MAP } from "@/lib/pastel";
import { ScrollReveal } from "./ScrollReveal";
import { SectionDividerDoodle } from "./WhimsicalOrnaments";

const HOVER_TILT_MAP = {
  left: "hover:-translate-y-1 hover:-rotate-2",
  right: "hover:-translate-y-1 hover:rotate-2",
} as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-5xl scroll-mt-24 px-5 py-14 md:px-8 md:py-20"
    >
      <ScrollReveal>
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-espresso-muted">
              Kotak Perkakas
            </p>
            <h2
              id="skills-heading"
              className="mt-1.5 text-balance font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl"
            >
              Keahlian &amp; <span className="italic font-medium">Teknologi</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-espresso-muted">
            Kumpulan teknologi yang biasa saya gunakan layaknya stiker catatan di buku sketsa—dari
            perancangan UI hingga basis data.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid gap-6 md:grid-cols-3">
        {SKILL_CATEGORIES.map((group, idx) => {
          const groupPalette = PASTEL_SURFACE_MAP[group.accent];
          return (
            <ScrollReveal key={group.id} delayMs={idx * 70} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-espresso/15 bg-paper p-6 shadow-paper">
              <div className="mb-4 flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={`size-3 shrink-0 rounded-full border border-espresso/20 ${groupPalette.dotBg}`}
                />
                <h3 className="font-serif text-xl font-semibold text-espresso">
                  {group.title}
                </h3>
              </div>

              <p className="mb-5 text-sm leading-relaxed text-espresso-muted">
                {group.subtitle}
              </p>

              <ul
                aria-label={`Daftar keahlian ${group.title}`}
                className="flex flex-wrap gap-2.5"
              >
                {group.items.map((skill) => {
                  const palette = PASTEL_SURFACE_MAP[skill.tone];
                  const tiltClass = HOVER_TILT_MAP[skill.hoverTilt];
                  return (
                    <li key={skill.name}>
                      <span
                        className={`inline-flex cursor-default select-none items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold text-espresso shadow-sticker transition-all duration-200 ease-out sm:text-[0.8125rem] ${palette.bg} ${palette.hoverBg} ${palette.border} ${tiltClass} motion-reduce:transform-none`}
                      >
                        {skill.name}
                      </span>
                    </li>
                  );
                })}
              </ul>
              </div>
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
