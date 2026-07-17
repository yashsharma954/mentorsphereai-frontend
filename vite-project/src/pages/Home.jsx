import { Link } from "react-router-dom";
import {
  Search,
  CalendarCheck,
  FileText,
  MessageCircle,
  ArrowRight,
  GraduationCap,
  Mail,
  Globe,
} from "lucide-react";
import dotgrid from "../components/dotgrid";
import mentorpath from "../components/mentorpath";

const features = [
  {
    icon: Search,
    color: "var(--ms-amber)",
    title: "Find the right mentor",
    desc: "Filter by branch, skills, and year to find seniors and alumni who've walked your path.",
  },
  {
    icon: CalendarCheck,
    color: "var(--ms-sage)",
    title: "Book a slot, not a favour",
    desc: "Mentors set their availability. You book directly — no awkward DMs.",
  },
  {
    icon: FileText,
    color: "var(--ms-amber)",
    title: "Notes that don't get lost",
    desc: "Upload and access study material with proper access control, organised by subject.",
  },
  {
    icon: MessageCircle,
    color: "var(--ms-sage)",
    title: "Chat once you're connected",
    desc: "Real-time messaging unlocks only after a connection is accepted.",
  },
];

const stats = [
  { value: "500+", label: "Active mentors" },
  { value: "2,000+", label: "Students onboarded" },
  { value: "120+", label: "Colleges represented" },
  { value: "10k+", label: "Sessions booked" },
];

const testimonials = [
  {
    quote:
      "I found a senior from my own branch who'd already cracked the interviews I was scared of. That specificity is what generic LinkedIn advice never gives you.",
    name: "Sample Student",
    Role: "3rd Year, CSE",
  },
  {
    quote:
      "As an alumnus, MentorSphere made it easy to give back in 30-minute slots instead of open-ended commitments. Low effort, real impact.",
    name: "Sample Alumnus",
    Role: "Software Engineer, Batch of 2021",
  },
];

export default function home() {
  return (
    <div style={{ backgroundColor: "var(--ms-bg)" }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 max-w-6xl mx-auto">
        <span className="font-display text-xl font-semibold flex items-center gap-2" style={{ color: "var(--ms-ink)" }}>
          <GraduationCap size={22} style={{ color: "var(--ms-amber-dark)" }} />
          MentorSphere
        </span>
        <div className="flex items-center gap-6">
          <Link to="/login" className="text-sm font-medium" style={{ color: "var(--ms-ink-soft)" }}>
            Log in
          </Link>
          <Link
            to="/register"
            className="text-sm font-medium px-4 py-2 rounded-md shadow-sm"
            style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
          >
            Join free
          </Link>
        </div>
      </nav>

      {/* Hero — gradient band with dot-grid texture */}
      <section className="relative overflow-hidden" style={{ background: "var(--ms-gradient)" }}>
        <dotgrid className="absolute inset-0 w-full h-full" opacity={0.12} />
        <div className="relative max-w-6xl mx-auto px-8 pt-20 pb-24">
          <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "var(--ms-amber)" }}>
            College ka apna mentorship platform
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold leading-tight max-w-2xl text-white">
            Every senior was once
            <br />
            someone's <span style={{ color: "var(--ms-amber)" }}>junior</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg" style={{ color: "#C7CCDA" }}>
            MentorSphere connects students with mentors, alumni, and recruiters from their
            own college — for guidance, notes, and placement help that actually understands
            your campus.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/register"
              className="px-6 py-3 rounded-md font-medium flex items-center gap-2 shadow-lg"
              style={{ backgroundColor: "var(--ms-amber)", color: "var(--ms-ink)" }}
            >
              Get started free <ArrowRight size={18} />
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 rounded-md font-medium border text-white"
              style={{ borderColor: "rgba(255,255,255,0.3)" }}
            >
              I already have an account
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-b" style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}>
        <div className="max-w-6xl mx-auto px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-semibold" style={{ color: "var(--ms-ink)" }}>{s.value}</p>
              <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-8 py-20">
        <p className="font-mono text-xs tracking-widest uppercase mb-2" style={{ color: "var(--ms-sage)" }}>
          How it works
        </p>
        <h2 className="font-display text-3xl font-semibold mb-10" style={{ color: "var(--ms-ink)" }}>
          Built around one connection at a time
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="p-6 rounded-lg border flex gap-4 hover:shadow-md transition-shadow"
                style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
              >
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: f.color + "22" }}
                >
                  <Icon size={22} style={{ color: f.color }} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-medium" style={{ color: "var(--ms-ink)" }}>
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm" style={{ color: "var(--ms-ink-soft)" }}>{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <mentorpath className="w-full max-w-md h-12 mt-14 mx-auto" />
      </section>

      {/* Testimonials */}
      <section style={{ backgroundColor: "var(--ms-surface-alt)" }}>
        <div className="max-w-6xl mx-auto px-8 py-20">
          <h2 className="font-display text-3xl font-semibold mb-10" style={{ color: "var(--ms-ink)" }}>
            What the community says
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="p-6 rounded-lg border"
                style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
              >
                <p className="text-sm leading-relaxed" style={{ color: "var(--ms-ink)" }}>
                  "{t.quote}"
                </p>
                <p className="font-medium text-sm mt-4" style={{ color: "var(--ms-ink)" }}>{t.name}</p>
                <p className="text-xs" style={{ color: "var(--ms-ink-soft)" }}>{t.Role}</p>
              </div>
            ))}
          </div>
          <p className="text-xs mt-4" style={{ color: "var(--ms-ink-soft)" }}>
            * Sample testimonials — replace with real feedback once you have users.
          </p>
        </div>
      </section>

      {/* CTA band */}
      <section className="relative overflow-hidden" style={{ background: "var(--ms-gradient)" }}>
        <dotgrid className="absolute inset-0 w-full h-full" opacity={0.1} />
        <div className="relative max-w-6xl mx-auto px-8 py-16 text-center">
          <h2 className="font-display text-3xl font-semibold text-white">
            Ready to find your mentor?
          </h2>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-md font-medium"
            style={{ backgroundColor: "var(--ms-amber)", color: "var(--ms-ink)" }}
          >
            Join MentorSphere <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: "var(--ms-ink)" }}>
        <div className="max-w-6xl mx-auto px-8 py-12 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <span className="font-display text-lg font-semibold text-white flex items-center gap-2">
              <GraduationCap size={20} style={{ color: "var(--ms-amber)" }} />
              MentorSphere
            </span>
            <p className="mt-3" style={{ color: "#9AA3B5" }}>
              College ka apna mentorship platform.
            </p>
          </div>
          <div>
            <p className="font-medium text-white mb-3">Product</p>
            <ul className="space-y-2" style={{ color: "#9AA3B5" }}>
              <li>Find a mentor</li>
              <li>Book a session</li>
              <li>resources</li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-white mb-3">Company</p>
            <ul className="space-y-2" style={{ color: "#9AA3B5" }}>
              <li>About</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-white mb-3">Connect</p>
            <div className="flex gap-3">
              <Mail size={18} style={{ color: "#9AA3B5" }} />
              <Globe size={18} style={{ color: "#9AA3B5" }} />
            </div>
          </div>
        </div>
        <div className="text-center text-xs py-4 border-t" style={{ borderColor: "rgba(255,255,255,0.1)", color: "#6B7386" }}>
          © 2026 MentorSphere. Built for campuses, not for everyone.
        </div>
      </footer>
    </div>
  );
}