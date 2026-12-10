import { Terminal } from "lucide-react";

interface TechLogoProps {
  name: string;
  className?: string;
}

function renderIcon(key: string, className: string) {
  if (key.includes("vue")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M3.5 5H8.5L12 11L15.5 5H20.5L12 19.5L3.5 5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M7.8 5L12 12.2L16.2 5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="1.8" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  if (key.includes("typescript")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M7 10.5H12M9.5 10.5V17M14 16.2C14.6 16.8 15.5 17 16.2 16.8C17 16.6 17.4 16 17.3 15.3C17.2 14.5 16.2 14.2 15.3 13.8C14.4 13.4 14 12.8 14.1 12C14.2 11.1 15 10.5 16 10.6C16.6 10.6 17.1 10.8 17.4 11.1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("inertia")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M5 7L10 12L5 17M12.5 7L17.5 12L12.5 17"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("tailwind")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M6.5 10.5C7.5 7.5 9.5 6.5 12 7C13.8 7.4 14.5 8.8 15.5 9.6C16.7 10.5 18.2 10.4 19.5 9C18.5 12 16.5 13 14 12.5C12.2 12.1 11.5 10.7 10.5 9.9C9.3 9 7.8 9.1 6.5 10.5ZM4.5 16C5.5 13 7.5 12 10 12.5C11.8 12.9 12.5 14.3 13.5 15.1C14.7 16 16.2 15.9 17.5 14.5C16.5 17.5 14.5 18.5 12 18C10.2 17.6 9.5 16.2 8.5 15.4C7.3 14.5 5.8 14.6 4.5 16Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("vite")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M19.5 4.5L12 19.5L4.5 4.5L12 7L19.5 4.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M13.5 6.5L11 11.5H13.5L11.5 16"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("laravel")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M4.5 6.5L8.5 4.5L12.5 6.5V12.5L16.5 10.5L20 12.2V16.5L12.5 20L4.5 16V6.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M4.5 6.5L8.5 8.5L12.5 6.5M8.5 8.5V14.5L12.5 16.5M12.5 12.5L16.5 14.5L20 12.2"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("php")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <ellipse cx="12" cy="12" rx="9.5" ry="6" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M7 14V10H8.7C9.5 10 10 10.4 10 11.2C10 12 9.5 12.4 8.7 12.4H7M12 14V10M12 11.8H14V14M15.8 14V10H17.5C18.3 10 18.8 10.4 18.8 11.2C18.8 12 18.3 12.4 17.5 12.4H15.8"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("postgres") || key.includes("sql")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M5 6.5V17.5C5 19 8.1 20.3 12 20.3C15.9 20.3 19 19 19 17.5V6.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M5 12C5 13.5 8.1 14.8 12 14.8C15.9 14.8 19 13.5 19 12"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    );
  }

  if (key.includes("next")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M8.5 16V8L16.5 18.5M15.5 8V13.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("docker")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M3 13.5H20.5C20 17.5 17 19.5 12 19.5C7 19.5 3.5 17 3 13.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <rect x="6" y="10" width="2.8" height="2.4" stroke="currentColor" strokeWidth="1.3" />
        <rect x="10" y="10" width="2.8" height="2.4" stroke="currentColor" strokeWidth="1.3" />
        <rect x="14" y="10" width="2.8" height="2.4" stroke="currentColor" strokeWidth="1.3" />
        <rect x="10" y="6.5" width="2.8" height="2.4" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    );
  }

  if (key.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 3.5C8.5 3.5 8 5.2 8 7V9.5H13.5V11H6.5C4.8 11 3.5 12.2 3.5 14C3.5 15.8 4.8 17 6.5 17H8V14.5C8 12.8 9.2 11.5 11 11.5H15C16.7 11.5 18 10.2 18 8.5V6.5C18 4.8 16.5 3.5 12 3.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M12 20.5C15.5 20.5 16 18.8 16 17V14.5H10.5V13H17.5C19.2 13 20.5 11.8 20.5 10C20.5 8.2 19.2 7 17.5 7H16V9.5C16 11.2 14.8 12.5 13 12.5H9C7.3 12.5 6 13.8 6 15.5V17.5C6 19.2 7.5 20.5 12 20.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (key.includes("yolo")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M4 8V5.5C4 4.7 4.7 4 5.5 4H8M16 4H18.5C19.3 4 20 4.7 20 5.5V8M20 16V18.5C20 19.3 19.3 20 18.5 20H16M8 20H5.5C4.7 20 4 19.3 4 18.5V16"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <rect x="7.5" y="7.5" width="9" height="9" rx="1.8" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    );
  }

  if (key.includes("ocr")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="4" y="6" width="16" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M7.5 10H13.5M7.5 13.5H11.5M15.5 10V14"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key.includes("roboflow")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="7" cy="7" r="2.3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17" cy="7" r="2.3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="17" r="2.3" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M9.2 7H14.8M8.3 9L10.8 15M15.7 9L13.2 15"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key.includes("git")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="7" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="7" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M7 8.2V15.8M17 11.2C17 14 14 14 7 15.8"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key.includes("vercel")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 4.5L21 19.5H3L12 4.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return <Terminal className={className} aria-hidden="true" />;
}

export function TechLogo({ name, className = "size-5" }: TechLogoProps) {
  return renderIcon(name.toLowerCase(), className);
}
