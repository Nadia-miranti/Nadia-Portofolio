"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";
import {
  GithubIcon,
  InstagramIcon,
  PostageStampSvg,
} from "./WhimsicalOrnaments";

export function PostcardFooter() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      }
      document.body.removeChild(textarea);
    }

    if (success) {
      setCopied(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 3500);
    }
  }

  const hasGithub = Boolean(PROFILE.socials.github?.trim());
  const hasInstagram = Boolean(PROFILE.socials.instagram?.trim());

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-5xl scroll-mt-24 px-5 pb-14 pt-12 md:px-8 md:pb-20 md:pt-16"
    >
      {/* Postcard Outer Frame with Airmail Stripes */}
      <ScrollReveal>
      <div className="postcard-airmail-border rounded-3xl p-1.5 shadow-polaroid">
        <div className="relative overflow-hidden rounded-[calc(1.5rem-6px)] border border-espresso/15 bg-paper p-6 sm:p-8 md:p-10">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.9fr] md:gap-10">
            {/* Left Side: Collaboration Letter */}
            <div className="flex flex-col justify-between md:border-r md:border-dashed md:border-espresso/20 md:pr-10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-butter/80 px-3 py-1 text-xs font-semibold tracking-wide text-espresso">
                  <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Kartu Pos Kolaborasi</span>
                </div>

                <h2
                  id="contact-heading"
                  className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-espresso sm:text-[2.1rem]"
                >
                  Mari merangkai ide <span className="italic font-medium">hangat</span> bersama.
                </h2>

                <p className="mt-3 max-w-md text-sm leading-relaxed text-espresso-muted sm:text-[0.9375rem]">
                  Tertarik berdiskusi tentang proyek web, desain UI/UX, atau kolaborasi belajar?
                  Kirim sapaan hangat melalui GitHub maupun Instagram—saya selalu senang
                  berkenalan!
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-espresso/15 px-5 py-2.5 text-sm font-semibold text-espresso shadow-sticker transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-2 focus-visible:ring-offset-paper motion-reduce:transform-none ${
                    copied ? "bg-sage" : "bg-blush hover:bg-blush-hover"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="size-4 shrink-0" aria-hidden="true" />
                      <span>Email Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-4 shrink-0" aria-hidden="true" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-espresso/20 bg-linen px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-butter/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  <span className="wrap-anywhere">{PROFILE.email}</span>
                </a>
              </div>
            </div>

            {/* Right Side: Stamp, Address Lines & Active Socials */}
            <div className="flex flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-3 pt-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-espresso-muted">
                    Dikirim Dari
                  </p>
                  <div className="space-y-2 text-sm text-espresso">
                    <p className="border-b border-dashed border-espresso/20 pb-1.5 font-serif text-base italic">
                      {PROFILE.fullName}
                    </p>
                    <p className="border-b border-dashed border-espresso/20 pb-1.5 text-espresso-muted">
                      {PROFILE.role}
                    </p>
                    <p className="border-b border-dashed border-espresso/20 pb-1.5 text-espresso-muted">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>

                <PostageStampSvg className="shrink-0 rotate-3 transition-transform duration-300 hover:rotate-0 motion-reduce:transform-none" />
              </div>

              {(hasGithub || hasInstagram) && (
                <div className="mt-8">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-muted">
                    Temui Saya di
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    {hasGithub && (
                      <a
                        href={PROFILE.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Kunjungi GitHub Nadia Miranti (tab baru)"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-espresso/20 bg-cream px-4 py-2 text-sm font-semibold text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:bg-butter/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-2 focus-visible:ring-offset-paper motion-reduce:transform-none"
                      >
                        <GithubIcon className="size-4 shrink-0" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {hasInstagram && (
                      <a
                        href={PROFILE.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Kunjungi Instagram Nadia Miranti (tab baru)"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-espresso/20 bg-cream px-4 py-2 text-sm font-semibold text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:bg-blush/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-2 focus-visible:ring-offset-paper motion-reduce:transform-none"
                      >
                        <InstagramIcon className="size-4 shrink-0" />
                        <span>Instagram</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      </ScrollReveal>

      {/* Accessible Sweet Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed left-1/2 top-20 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 justify-center transition-all duration-300 ${
          copied ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
        }`}
      >
        {copied && (
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-espresso/20 bg-paper px-4 py-3 text-sm font-medium text-espresso shadow-polaroid">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-espresso/15 bg-sage">
              <Sparkles className="size-3.5 text-espresso" aria-hidden="true" />
            </span>
            <span className="wrap-anywhere">
              Alamat email <strong>{PROFILE.email}</strong> berhasil disalin!
            </span>
          </div>
        )}
      </div>

      {/* Copyright */}
      <div className="mt-8 text-center text-xs text-espresso-muted">
        <p>&copy; 2026 {PROFILE.fullName}</p>
      </div>
    </footer>
  );
}
