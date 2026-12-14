import type { SVGProps } from "react";

export function SparkleClusterSvg({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="52"
      height="52"
      viewBox="0 0 52 52"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Main four-point sparkle */}
      <path
        d="M27 6L30.4 18.6L43 22L30.4 25.4L27 38L23.6 25.4L11 22L23.6 18.6L27 6Z"
        fill="#F9E79F"
        stroke="#2B2623"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Secondary mini sparkle */}
      <path
        d="M12 34L13.7 39.3L19 41L13.7 42.7L12 48L10.3 42.7L5 41L10.3 39.3L12 34Z"
        fill="#F5C6CE"
        stroke="#2B2623"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Tiny ink dot */}
      <circle cx="41" cy="39" r="2.2" fill="#BFD4C3" stroke="#2B2623" strokeWidth="1.2" />
    </svg>
  );
}

export function SmallSparkleSvg({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M14 3L16.2 11.8L25 14L16.2 16.2L14 25L11.8 16.2L3 14L11.8 11.8L14 3Z"
        fill="#F5C6CE"
        stroke="#2B2623"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WashiTapeSvg({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="116"
      height="32"
      viewBox="0 0 116 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M4 5L112 2L109 10L113 18L110 27L6 30L3 21L6 13L4 5Z"
        fill="#BFD4C3"
        fillOpacity="0.88"
        stroke="#2B2623"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />
      <line x1="22" y1="5" x2="14" y2="29" stroke="#FDF8F2" strokeWidth="1.5" strokeOpacity="0.55" />
      <line x1="44" y1="4" x2="36" y2="29" stroke="#FDF8F2" strokeWidth="1.5" strokeOpacity="0.55" />
      <line x1="66" y1="3" x2="58" y2="28" stroke="#FDF8F2" strokeWidth="1.5" strokeOpacity="0.55" />
      <line x1="88" y1="3" x2="80" y2="28" stroke="#FDF8F2" strokeWidth="1.5" strokeOpacity="0.55" />
    </svg>
  );
}

export function EditorialStrokeSvg({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="180"
      height="14"
      viewBox="0 0 180 14"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
      className={className}
      {...props}
    >
      <path
        d="M3 10.5C44 4.5 112 2.5 177 8.5"
        stroke="#F5C6CE"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PostageStampSvg({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="84"
      height="98"
      viewBox="0 0 84 98"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Stamp background with perforated border look */}
      <rect
        x="4"
        y="4"
        width="76"
        height="90"
        rx="6"
        fill="#FDF8F2"
        stroke="#2B2623"
        strokeOpacity="0.22"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <rect
        x="11"
        y="11"
        width="62"
        height="76"
        rx="4"
        fill="#F5C6CE"
        fillOpacity="0.55"
        stroke="#2B2623"
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      {/* Delicate stamp sparkle & botanical arc */}
      <path
        d="M42 25L45.5 35.5L56 39L45.5 42.5L42 53L38.5 42.5L28 39L38.5 35.5L42 25Z"
        fill="#F9E79F"
        stroke="#2B2623"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M24 64C34 59 50 59 60 64"
        stroke="#2B2623"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <text
        x="42"
        y="78"
        textAnchor="middle"
        fontFamily="system-ui, sans-serif"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1.6"
        fill="#2B2623"
      >
        2026
      </text>
    </svg>
  );
}

export function SectionDividerDoodle({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="96"
      height="18"
      viewBox="0 0 96 18"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M4 9H34"
        stroke="#2B2623"
        strokeOpacity="0.2"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="3 4"
      />
      <path
        d="M48 2.5L49.8 7.2L54.5 9L49.8 10.8L48 15.5L46.2 10.8L41.5 9L46.2 7.2L48 2.5Z"
        fill="#F9E79F"
        stroke="#2B2623"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M62 9H92"
        stroke="#2B2623"
        strokeOpacity="0.2"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="3 4"
      />
    </svg>
  );
}

export function GithubIcon({
  className = "size-4",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedinIcon({
  className = "size-4",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function InstagramIcon({
  className = "size-4",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
