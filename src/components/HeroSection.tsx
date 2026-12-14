import Image from "next/image";
import { ArrowDownRight, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { withBasePath } from "@/lib/assets";
import {
  EditorialStrokeSvg,
  SmallSparkleSvg,
  SparkleClusterSvg,
  WashiTapeSvg,
} from "./WhimsicalOrnaments";

export function HeroSection() {
  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-5xl scroll-mt-24 px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-20"
    >
      <div className="grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-10">
        {/* Editorial Intro Copy */}
        <div className="order-2 md:order-1">
          <div className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-espresso/15 bg-butter/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-espresso shadow-xs transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none">
            <span className="relative flex size-2.5 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#689F77] opacity-65 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2.5 rounded-full bg-[#4E845C] ring-1 ring-espresso/20" />
            </span>
            <span>{PROFILE.statusBadge}</span>
          </div>

          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-espresso-muted">
            {PROFILE.role}
          </p>

          <h1
            id="hero-heading"
            className="text-balance font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-espresso sm:text-5xl lg:text-[3.35rem]"
          >
            Halo, saya{" "}
            <span className="relative inline-block italic font-medium">
              <span className="relative z-10">{PROFILE.fullName}</span>
              <EditorialStrokeSvg className="pointer-events-none absolute -bottom-1 left-0 z-0 h-3.5 w-full" />
            </span>
            .
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-espresso-muted sm:text-[1.0625rem]">
            {PROFILE.bio}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 text-sm text-espresso-muted">
            <MapPin className="size-4 shrink-0 text-espresso/70" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-espresso/20 bg-blush px-6 py-2.5 text-sm font-semibold text-espresso shadow-sticker transition-all duration-200 hover:-translate-y-0.5 hover:bg-blush-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-2 focus-visible:ring-offset-cream motion-reduce:transform-none"
            >
              <span>Lihat Proyek Sekolah</span>
              <ArrowDownRight className="size-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-espresso/20 bg-paper px-6 py-2.5 text-sm font-semibold text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:bg-linen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-2 focus-visible:ring-offset-cream motion-reduce:transform-none"
            >
              <Mail className="size-4 shrink-0" aria-hidden="true" />
              <span>Hubungi Saya</span>
            </a>
          </div>
        </div>

        {/* Polaroid Scrapbook Portrait */}
        <div className="order-1 flex justify-center md:order-2 md:justify-end">
          <div className="relative w-full max-w-[300px] sm:max-w-[330px]">
            {/* Washi tape pinning top center */}
            <WashiTapeSvg className="pointer-events-none absolute -top-4 left-1/2 z-20 -translate-x-1/2 -rotate-2 drop-shadow-xs" />

            {/* Sparkle star SVG ornament — top right */}
            <SparkleClusterSvg className="pointer-events-none absolute -right-5 -top-5 z-20 drop-shadow-xs sm:-right-7 sm:-top-6" />

            {/* Mini sparkle star SVG ornament — bottom left */}
            <SmallSparkleSvg className="pointer-events-none absolute -bottom-3 -left-4 z-20 rotate-12" />

            {/* Polaroid frame (-2deg tilt) */}
            <figure className="group relative -rotate-2 rounded-2xl border border-espresso/15 bg-paper p-3.5 pb-6 shadow-polaroid transition-transform duration-300 ease-out hover:rotate-0 motion-reduce:transform-none motion-reduce:hover:-rotate-2">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-espresso/10 bg-linen">
                <Image
                  src={withBasePath(PROFILE.profileImage)}
                  alt={`Foto profil ${PROFILE.fullName}, ${PROFILE.role}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 300px, 330px"
                  className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between gap-2 px-1 font-serif text-sm italic text-espresso-muted">
                <span>{PROFILE.polaroidCaption}</span>
                <span
                  aria-hidden="true"
                  className="inline-block size-2 rounded-full bg-blush border border-espresso/20"
                />
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
