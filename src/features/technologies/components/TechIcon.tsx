import type { TechIconKey } from "@/shared/types/portfolio";

interface TechIconProps {
  iconKey: TechIconKey;
  className?: string;
}

/**
 * Ícones vetoriais próprios para todas as tecnologias da constelação,
 * garantindo nitidez em qualquer resolução sem depender de ativos externos.
 */
export function TechIcon({ iconKey, className = "h-6 w-6" }: TechIconProps) {
  switch (iconKey) {
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M10.5 9.5v5.2c0 1.4-.7 2.2-2 2.2-.8 0-1.4-.3-1.8-.9M17.2 10.6c-.4-.7-1.1-1.1-2-1.1-1.1 0-1.9.6-1.9 1.5 0 1 .7 1.3 2 1.8 1.4.5 2.2 1 2.2 2.3 0 1.2-1 2-2.5 2-1.2 0-2.1-.5-2.6-1.3"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M6.5 10h5m-2.5 0v7M17.3 11c-.4-.6-1-.9-1.8-.9-1 0-1.7.6-1.7 1.4 0 .9.6 1.2 1.8 1.6 1.2.4 1.9.9 1.9 2s-.9 1.9-2.2 1.9c-1 0-1.8-.4-2.2-1"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.9" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.9"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.9"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M9 15.8V8.4l8.3 10.6M15 8.4v4.6"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.2V9.8l5 4.4V9.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "nestjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.2c4.4 0 8 3.1 8 7.4 0 5-4 8.7-8 10.2-4-1.5-8-5.2-8-10.2 0-4.3 3.6-7.4 8-7.4Z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M8.8 14.5 11.4 9l3.8 5.5 1.8-4.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 15.5c.8 1.2 2 1.9 3.5 1.9 1.6 0 2.9-.8 3.5-2.1M4.2 12.2h7.3c0-2.4-1.4-4-3.6-4-2.2 0-3.7 1.7-3.7 4Zm9.6-3.7 5.7 8.8m0-8.8-5.7 8.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.2 3.5h15.6l-1.4 14.8L12 20.5l-6.4-2.2L4.2 3.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.5h7l-.3 3.2H9l.3 3.3 2.7.9 2.7-.9.2-1.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.2 3.5h15.6l-1.4 14.8L12 20.5l-6.4-2.2L4.2 3.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8.2 8.4h7.5l-.4 3.4H9.6m5.7 0-.4 3.4-2.9 1-2.8-1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "sass":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M18.8 7.5c-.8-2.3-4.2-3.4-8.1-2.2-4.2 1.3-7 4.4-6.2 7 .5 1.8 2.6 2.5 5 2.4-1.5 1.2-2.4 2.5-1.9 3.6.5 1.1 2.2 1.1 3.7 0 1.4-1.1 2-2.6 1.5-3.9 2.8-.6 6.8-4.3 6-6.9Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7.5 10c1-2.7 2.8-4 5.3-4 3.5 0 4 2.6 5.7 3 .9.2 1.7 0 2.5-.8-1 2.7-2.8 4-5.3 4-3.5 0-4-2.6-5.7-3-.9-.2-1.7 0-2.5.8ZM3 15.5c1-2.7 2.8-4 5.3-4 3.5 0 4 2.6 5.7 3 .9.2 1.7 0 2.5-.8-1 2.7-2.8 4-5.3 4-3.5 0-4-2.6-5.7-3-.9-.2-1.7 0-2.5.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.2" ry="3.1" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M4.8 6.5v5.5c0 1.7 3.2 3.1 7.2 3.1s7.2-1.4 7.2-3.1V6.5M4.8 12v5.5c0 1.7 3.2 3.1 7.2 3.1s7.2-1.4 7.2-3.1V12"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.8c3.6 3.5 5.4 6.9 5.4 10.2 0 3.3-2.2 5.9-5.4 7.4-3.2-1.5-5.4-4.1-5.4-7.4 0-3.3 1.8-6.7 5.4-10.2Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M12 7.5v13.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "git":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="17" cy="8.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="7" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M7 8.2v7.6M9.2 6.4c3.4.3 5.7 1.1 6.5 2.1M7 15.8c0-3 3.5-4.3 8.2-5.4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
