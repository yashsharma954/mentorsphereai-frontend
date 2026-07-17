// Signature element: a dotted path connecting a Junior node to a Mentor node,
// representing the guided connection at the core of MentorSphere.
export default function mentorpath({ className = "" }) {
  return (
    <svg
      viewBox="0 0 600 60"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line
        x1="20" y1="30" x2="580" y2="30"
        stroke="var(--ms-border)"
        strokeWidth="2"
        strokeDasharray="1 10"
        strokeLinecap="round"
      />
      <circle cx="20" cy="30" r="7" fill="var(--ms-sage)" />
      <circle cx="300" cy="30" r="5" fill="var(--ms-amber)" />
      <circle cx="580" cy="30" r="7" fill="var(--ms-ink)" />
      <text x="20" y="52" textAnchor="middle" className="font-mono" fontSize="10" fill="var(--ms-ink-soft)">JUNIOR</text>
      <text x="580" y="52" textAnchor="middle" className="font-mono" fontSize="10" fill="var(--ms-ink-soft)">MENTOR</text>
    </svg>
  );
}