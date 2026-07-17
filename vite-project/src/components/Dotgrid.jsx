// Decorative dot-grid pattern — represents the network of connections
// (students, mentors, alumni) underlying the platform.
export default function dotgrid({ className = "", opacity = 0.15 }) {
  return (
    <svg className={className} aria-hidden="true">
      <defs>
        <pattern id="ms-dot-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill="white" opacity={opacity} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#ms-dot-grid)" />
    </svg>
  );
}