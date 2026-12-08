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
        d="M 33.25 19.63 A 17.5 17.5 0 1 0 37.39 37.80 L 29.87 37.80 A 10.7 10.7 0 1 1 28.45 24.43 Z"
      />
      <path
        fill="var(--accent-vivid)"
        d="M 21.78 28.6 L 38.04 28.6 A 17.5 17.5 0 0 1 38.04 35.4 L 21.78 35.4 A 3.4 3.4 0 0 1 21.78 28.6 Z"
      />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M 41.375 14.5 L 48.975 14.5 A 10.45 10.45 0 0 1 57.24 31.35 A 10.45 10.45 0 0 1 50.175 49.5 L 41.375 49.5 A 1.5 1.5 0 0 1 39.875 48 L 39.875 16 A 1.5 1.5 0 0 1 41.375 14.5 Z M 46.675 21.3 L 48.975 21.3 A 3.65 3.65 0 0 1 48.975 28.6 L 46.675 28.6 Z M 46.675 35.4 L 50.175 35.4 A 3.65 3.65 0 0 1 50.175 42.7 L 46.675 42.7 Z"
      />
    </svg>
  );
}
