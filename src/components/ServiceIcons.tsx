import React from "react";

export type ServiceIconType =
  | "import"
  | "export"
  | "merchant-trading"
  | "distribution"
  | "b2b-sourcing"
  | "ship"
  | "search"
  | "network"
  | "shield-check"
  | "file-text";

interface ServiceIconProps {
  name: ServiceIconType;
  className?: string;
  size?: number;
}

export default function ServiceIcon({ name, className = "w-7 h-7 text-trade-cyan", size = 28 }: ServiceIconProps) {
  switch (name) {
    case "import":
      // Forklift carrying pallet (matching client reference image)
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
        >
          {/* Forklift Body */}
          <path
            d="M6 34V22C6 19.8 7.8 18 10 18H20L28 26V34H6Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Cabin window */}
          <path d="M12 22H19L23 26H12V22Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" />
          {/* Roll cage / overhead guard */}
          <path d="M10 18L13 10H22L25 18" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          {/* Mast and Fork */}
          <line x1="32" y1="8" x2="32" y2="36" stroke="currentColor" strokeWidth="2.5" />
          <path d="M32 34H42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          {/* Pallet & Cargo on Fork */}
          <rect x="34" y="24" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.8" />
          <line x1="33" y1="32" x2="43" y2="32" stroke="currentColor" strokeWidth="2" />
          {/* Wheels */}
          <circle cx="12" cy="36" r="4" stroke="currentColor" strokeWidth="2.2" fill="#080E1E" />
          <circle cx="12" cy="36" r="1.5" fill="currentColor" />
          <circle cx="26" cy="36" r="4" stroke="currentColor" strokeWidth="2.2" fill="#080E1E" />
          <circle cx="26" cy="36" r="1.5" fill="currentColor" />
        </svg>
      );

    case "export":
    case "ship":
      // Cargo container ship (matching client reference image)
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
        >
          {/* Hull */}
          <path
            d="M4 35L8 26H40L44 35C38 37 34 37 28 35C22 33 16 33 10 35C7 36 5 36 4 35Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Bridge / Cabin */}
          <path
            d="M32 17H38V26H32V17Z"
            fill="currentColor"
            fillOpacity="0.3"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <line x1="35" y1="12" x2="35" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          {/* Stacks of Cargo Containers */}
          <rect x="10" y="20" width="6" height="6" rx="0.8" stroke="currentColor" strokeWidth="1.8" />
          <rect x="16" y="20" width="6" height="6" rx="0.8" stroke="currentColor" strokeWidth="1.8" />
          <rect x="22" y="20" width="6" height="6" rx="0.8" stroke="currentColor" strokeWidth="1.8" />
          <rect x="13" y="14" width="6" height="6" rx="0.8" stroke="currentColor" strokeWidth="1.8" />
          <rect x="19" y="14" width="6" height="6" rx="0.8" stroke="currentColor" strokeWidth="1.8" />
          {/* Waves */}
          <path
            d="M2 40C7 38 12 38 17 40C22 42 27 42 32 40C37 38 42 38 46 40"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "merchant-trading":
      // Handshake icon (matching client reference image)
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
        >
          {/* Left Cuff */}
          <path d="M4 22L12 16L18 20L10 26Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          {/* Right Cuff */}
          <path d="M44 22L36 16L30 20L38 26Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          {/* Interlocking Hands */}
          <path
            d="M18 20L23 25L28 20L34 23L31 28L25 33L21 29L16 26L18 20Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Thumb grip */}
          <path d="M22 18L26 22L24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          {/* Fingers detail */}
          <path d="M23 25L25 27M26 28L28 30M29 31L31 33" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "distribution":
      // Wireframe Globe with Package Box (matching client reference image)
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
        >
          {/* Globe in background */}
          <circle cx="21" cy="21" r="15" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
          <ellipse cx="21" cy="21" rx="7" ry="15" stroke="currentColor" strokeWidth="1.5" />
          <line x1="6" y1="21" x2="36" y2="21" stroke="currentColor" strokeWidth="1.5" />
          <line x1="21" y1="6" x2="21" y2="36" stroke="currentColor" strokeWidth="1.5" />
          {/* Cardboard Delivery Box in foreground right */}
          <g transform="translate(18, 18)">
            <path
              d="M12 2L2 7V17L12 22L22 17V7L12 2Z"
              fill="#080E1E"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M12 2V12M2 7L12 12M22 7L12 12" stroke="currentColor" strokeWidth="1.8" />
            <path d="M12 12V22" stroke="currentColor" strokeWidth="1.8" />
            {/* Tape detail on box */}
            <path d="M8 5L16 9" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
          </g>
        </svg>
      );

    case "b2b-sourcing":
    case "network":
      // Team of 3 people / network (matching client reference image)
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
        >
          {/* Central Person (Leader) */}
          <circle cx="24" cy="14" r="5" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.2" />
          <path
            d="M16 32C16 27.6 19.6 24 24 24C28.4 24 32 27.6 32 32V34H16V32Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Left Person */}
          <circle cx="10" cy="18" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M4 33C4 29.5 6.8 26.5 10.3 26.5C11.6 26.5 12.8 26.9 13.8 27.6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Right Person */}
          <circle cx="38" cy="18" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M34.2 27.6C35.2 26.9 36.4 26.5 37.7 26.5C41.2 26.5 44 29.5 44 33"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "search":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
          <circle cx="22" cy="22" r="14" stroke="currentColor" strokeWidth="2.5" />
          <line x1="32" y1="32" x2="42" y2="42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case "shield-check":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
          <path d="M24 4L8 10V22C8 32 15 41 24 44C33 41 40 32 40 22V10L24 4Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M17 24L22 29L31 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "file-text":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
          <path d="M10 6C10 4.9 10.9 4 12 4H26L38 16V42C38 43.1 37.1 44 36 44H12C10.9 44 10 43.1 10 42V6Z" stroke="currentColor" strokeWidth="2.5" />
          <path d="M26 4V16H38" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
  }
}
