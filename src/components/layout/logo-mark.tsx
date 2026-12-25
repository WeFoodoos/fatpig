/**
 * Inline pig-head brand mark. Decorative on its own: `SiteLogo` pairs it with the wordmark
 * and carries the brand name for assistive technology.
 */
export function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M6 11.5V5.5l5.4 3.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M26 11.5V5.5l-5.4 3.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M6 12.4c0-.5.35-.9.84-.98C9.3 11 12.4 10.6 16 10.6s6.7.4 9.16.82c.49.08.84.48.84.98v6.5c0 4.2-4.48 7.5-10 7.5S6 23.1 6 18.9v-6.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M10.6 15.6h2.6M18.8 15.6h2.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="11.6" y="18.6" width="8.8" height="5.2" rx="2.6" className="fill-brand" />
      <path
        d="M14.6 20.5v1.4M17.4 20.5v1.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  )
}
