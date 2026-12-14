import { Award } from "lucide-react";
import { CERTIFICATES, EXPERIENCES } from "@/data/portfolio";
import { PASTEL_SURFACE_MAP } from "@/lib/pastel";
import { ScrollReveal } from "./ScrollReveal";
import { SectionDividerDoodle } from "./WhimsicalOrnaments";

const CERT_TILT_MAP = {
  left: "sm:-rotate-1",
  right: "sm:rotate-1",
} as const;

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-5xl scroll-mt-24 px-5 py-16 md:px-8 md:py-20"
    >
      <ScrollReveal>
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-espresso-muted">
              Jejak Langkah
            </p>
            <h2
              id="experience-heading"
              className="mt-1.5 text-balance font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl"
            >
              Pengalaman &amp; <span className="italic font-medium">Organisasi</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-espresso-muted">
            Rangkaian pengalaman praktik kerja lapangan, organisasi sekolah, dan pelatihan teknis
            yang membentuk ketekunan kolaboratif saya.
          </p>
        </div>
      </ScrollReveal>

      {/* Vertical dashed timeline */}
      <div className="relative pl-7 sm:pl-9">
        <div
          aria-hidden="true"
          className="absolute bottom-3 left-2.5 top-3 border-l-2 border-dashed border-espresso/20 sm:left-3"
        />

        <ol className="space-y-6">
          {EXPERIENCES.map((item, idx) => {
            const palette = PASTEL_SURFACE_MAP[item.accent];
            return (
              <li key={item.id} className="relative">
                {/* Timeline node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-6 flex size-4 items-center justify-center rounded-full border border-espresso/30 ring-4 ring-cream sm:-left-[31px] ${palette.dotBg}`}
                />

                <ScrollReveal delayMs={idx * 60}>
                  <article className="rounded-2xl border border-espresso/15 bg-paper p-5 shadow-paper transition-transform duration-200 hover:-translate-y-0.5 sm:p-6 motion-reduce:transform-none">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center rounded-full border border-espresso/15 px-3 py-0.5 text-xs font-semibold text-espresso ${palette.badgeBg}`}
                        >
                          {item.category}
                        </span>
                        <span className="text-xs font-medium tracking-wide text-espresso-muted">
                          {item.organization}
                        </span>
                      </div>

                      <time className="rounded-full border border-espresso/10 bg-linen px-3 py-0.5 text-xs font-semibold text-espresso-muted">
                        {item.period}
                      </time>
                    </div>

                    <h3 className="mt-3 font-serif text-xl font-semibold text-espresso">
                      {item.role}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-espresso-muted sm:text-[0.9375rem]">
                      {item.summary}
                    </p>
                  </article>
                </ScrollReveal>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mini Scrapbook Block: Certificates & Highlights */}
      <ScrollReveal delayMs={100}>
        <div
          aria-labelledby="certificates-heading"
          className="mt-14 rounded-3xl border border-dashed border-espresso/20 bg-linen/70 p-5 sm:p-7"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-full border border-espresso/15 bg-butter">
                <Award className="size-4 text-espresso" aria-hidden="true" />
              </span>
              <h3
                id="certificates-heading"
                className="font-serif text-xl font-semibold text-espresso sm:text-2xl"
              >
                Certificates &amp; <span className="italic font-medium">Highlights</span>
              </h3>
            </div>
            <span className="text-xs font-medium text-espresso-muted">
              Pencapaian &amp; sertifikasi kompetensi
            </span>
          </div>

          <ul className="grid grid-cols-1 gap-7 pt-2 sm:grid-cols-3 sm:gap-4">
            {CERTIFICATES.map((cert) => {
              const palette = PASTEL_SURFACE_MAP[cert.accent];
              const tiltClass = CERT_TILT_MAP[cert.tilt];
              return (
                <li key={cert.id} className="h-full">
                  <div
                    className={`relative flex h-full flex-col justify-between rounded-2xl border border-espresso/15 bg-paper p-4 shadow-paper transition-all duration-200 ease-out hover:-translate-y-1 hover:rotate-0 motion-reduce:transform-none ${tiltClass}`}
                  >
                    {/* Tiny pastel tape tab */}
                    <span
                      aria-hidden="true"
                      className={`mx-auto -mt-6 mb-3 h-3 w-12 rounded-sm border border-espresso/15 ${palette.badgeBg}`}
                    />

                    <div>
                      <span
                        className={`inline-flex items-center rounded-full border border-espresso/15 px-2.5 py-0.5 text-[11px] font-semibold text-espresso ${palette.badgeBg}`}
                      >
                        {cert.tag}
                      </span>
                      <p className="mt-2.5 font-serif text-base font-semibold leading-snug text-espresso">
                        {cert.title}
                      </p>
                    </div>

                    <p className="mt-3 text-xs font-medium text-espresso-muted">{cert.issuer}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </ScrollReveal>

      <div className="mt-14 flex justify-center">
        <SectionDividerDoodle />
      </div>
    </section>
  );
}
