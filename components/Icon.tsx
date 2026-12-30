export function Icon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "people":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5S14 16 14.5 19" />
          <circle cx="17" cy="9" r="2.2" />
          <path d="M16 14.6c1.8.3 3.2 1.4 3.8 3.4" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M4 19V10" />
          <path d="M10 19V5" />
          <path d="M16 19v-7" />
          <path d="M3 19h18" />
        </svg>
      );
    case "hand":
      return (
        <svg {...common}>
          <path d="M8 11V6.5a1.5 1.5 0 0 1 3 0V11" />
          <path d="M11 10.5V5.5a1.5 1.5 0 0 1 3 0V11" />
          <path d="M14 11V7.5a1.5 1.5 0 0 1 3 0V13" />
          <path d="M8 11.5c0 0-1.5.2-2.2 1.4C4.8 14.4 6 18 9.2 19.2c2.2.8 5.6.3 7.3-1.2 1.2-1 1.5-2.4 1.5-3.5v-2a1.4 1.4 0 0 0-2.8 0" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 10h16" />
          <path d="M9 15l2 2 4-4" />
        </svg>
      );
    case "wrench":
      return (
        <svg {...common}>
          <path d="M14.5 6.5a3.5 3.5 0 0 0-4.8 4.6L4 16.8 7.2 20l5.7-5.7a3.5 3.5 0 0 0 4.6-4.8L15 12l-3-3 2.5-2.5z" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3.5 13.1 8l4.4 1.1L13.1 10.2 12 14.7l-1.1-4.5L6.5 9.1 10.9 8 12 3.5z" />
          <path d="M18 14.2 18.5 16l1.8.5-1.8.5L18 18.8l-.5-1.8-1.8-.5 1.8-.5.5-1.8z" />
        </svg>
      );
    case "book":
      return (
        <svg {...common}>
          <path d="M6 5.5h8.5A2.5 2.5 0 0 1 17 8v11H8.2A2.2 2.2 0 0 0 6 21.2V5.5z" />
          <path d="M6 5.5A2.5 2.5 0 0 1 8.5 3H17" />
          <path d="M9 8h5" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}
