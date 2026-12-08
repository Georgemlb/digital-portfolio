interface BrandMarkProps {
  className?: string;
  decorative?: boolean;
  label?: string;
}

/**
 * Orbit GB monogram mark for George Balungay.
 * Uses currentColor for monochrome geometry and --accent-vivid for the Kahel spur.
 */
export function BrandMark({
  className,
  decorative = true,
  label = "George Balungay monogram",
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={decorative ? "true" : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
    >
      <path
        fill="currentColor"
        d="M 31.14 21.29 A 16 16 0 1 0 34.51 36.80 L 27.79 36.80 A 9.8 9.8 0 1 1 26.53 25.44 Z"
      />
      <path
        fill="var(--accent-vivid)"
        d="M 19.25 28.4 L 34.84 28.4 A 16 16 0 0 1 35.04 34.6 L 19.25 34.6 Z"
      />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M 36.75 16 L 50.25 16 A 9.3 9.3 0 0 1 57.60 31.00 A 9.8 9.8 0 0 1 50.95 48 L 36.75 48 Z M 42.95 22.2 L 50.25 22.2 A 3.1 3.1 0 0 1 50.25 28.4 L 42.95 28.4 Z M 42.95 34.6 L 50.95 34.6 A 3.6 3.6 0 0 1 50.95 41.8 L 42.95 41.8 Z"
      />
    </svg>
  );
}
