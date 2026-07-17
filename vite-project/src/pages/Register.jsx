// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { GraduationCap, User, Briefcase, Award, Mail, Lock } from "lucide-react";
// import Dotgrid from "../components/Dotgrid";

// const Roles = [
//   { value: "student", label: "Student", icon: User },
//   { value: "mentor", label: "Mentor / Alumni", icon: Award },
//   { value: "recruiter", label: "Recruiter", icon: Briefcase },
// ];

// export default function Register() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "", Role: "student" });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   function handleChange(e) {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     try {
//       // TODO: replace with real API call once backend auth route is ready
//       // await axios.post("/api/auth/Register", form);
//       await new Promise((r) => setTimeout(r, 500)); // placeholder
//       navigate("/Login");
//     } catch (err) {
//       setError("Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen grid md:grid-cols-2">
//       {/* Left — gradient panel, hidden on mobile */}
//       <div className="hidden md:flex relative overflow-hidden items-center justify-center order-2 md:order-1" style={{ background: "var(--ms-gradient)" }}>
//         <Dotgrid className="absolute inset-0 w-full h-full" opacity={0.12} />
//         <div className="relative max-w-sm px-10 text-center">
//           <GraduationCap size={40} style={{ color: "var(--ms-amber)" }} className="mx-auto" />
//           <h2 className="font-display text-2xl font-semibold text-white mt-6">
//             Every mentor here started as a first-year, too.
//           </h2>
//           <p className="mt-3 text-sm" style={{ color: "#C7CCDA" }}>
//             Join as a student, mentor, or recruiter and become part of your college's own network.
//           </p>
//         </div>
//       </div>

//       {/* Right — form */}
//       <div className="flex items-center justify-center px-6 py-12 order-1 md:order-2" style={{ backgroundColor: "var(--ms-surface)" }}>
//         <div className="w-full max-w-sm">
//           <Link to="/" className="font-display text-lg font-semibold flex items-center gap-2" style={{ color: "var(--ms-ink)" }}>
//             <GraduationCap size={20} style={{ color: "var(--ms-amber-dark)" }} />
//             MentorSphere
//           </Link>

//           <h1 className="font-display text-3xl font-semibold mt-8" style={{ color: "var(--ms-ink)" }}>
//             Create your account
//           </h1>
//           <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>
//             Join as a student, mentor, or recruiter.
//           </p>

//           <form onSubmit={handleSubmit} className="mt-6 space-y-4">
//             <div>
//               <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Full name</label>
//               <input
//                 type="text"
//                 name="name"
//                 required
//                 value={form.name}
//                 onChange={handleChange}
//                 placeholder="Aditi Sharma"
//                 className="w-full mt-1 px-3 py-2.5 rounded-md border text-sm outline-none focus:ring-2"
//                 style={{ borderColor: "var(--ms-border)" }}
//               />
//             </div>

//             <div>
//               <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Email</label>
//               <div className="relative mt-1">
//                 <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--ms-ink-soft)" }} />
//                 <input
//                   type="email"
//                   name="email"
//                   required
//                   value={form.email}
//                   onChange={handleChange}
//                   placeholder="you@college.edu"
//                   className="w-full pl-9 pr-3 py-2.5 rounded-md border text-sm outline-none focus:ring-2"
//                   style={{ borderColor: "var(--ms-border)" }}
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Password</label>
//               <div className="relative mt-1">
//                 <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--ms-ink-soft)" }} />
//                 <input
//                   type="password"
//                   name="password"
//                   required
//                   minLength={6}
//                   value={form.password}
//                   onChange={handleChange}
//                   placeholder="At least 6 characters"
//                   className="w-full pl-9 pr-3 py-2.5 rounded-md border text-sm outline-none focus:ring-2"
//                   style={{ borderColor: "var(--ms-border)" }}
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>I am joining as</label>
//               <div className="grid grid-cols-3 gap-2 mt-2">
//                 {Roles.map((r) => {
//                   const Icon = r.icon;
//                   const active = form.Role === r.value;
//                   return (
//                     <button
//                       type="button"
//                       key={r.value}
//                       onClick={() => setForm({ ...form, Role: r.value })}
//                       className="flex flex-col items-center gap-1.5 py-3 rounded-md border text-xs font-medium transition-colors"
//                       style={{
//                         borderColor: active ? "var(--ms-amber-dark)" : "var(--ms-border)",
//                         backgroundColor: active ? "var(--ms-amber)" + "22" : "transparent",
//                         color: active ? "var(--ms-amber-dark)" : "var(--ms-ink-soft)",
//                       }}
//                     >
//                       <Icon size={18} />
//                       {r.label}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             {error && <p className="text-sm" style={{ color: "var(--ms-danger)" }}>{error}</p>}

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full py-2.5 rounded-md font-medium disabled:opacity-60 shadow-sm"
//               style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
//             >
//               {loading ? "Creating account…" : "Create account"}
//             </button>
//           </form>

//           <p className="text-sm mt-6 text-center" style={{ color: "var(--ms-ink-soft)" }}>
//             Already have an account?{" "}
//             <Link to="/Login" className="font-medium" style={{ color: "var(--ms-amber-dark)" }}>
//               Log in
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, User, Briefcase, Award, Mail, Lock } from "lucide-react";
import Dotgrid from "../components/Dotgrid";
import { RegisterUser } from "../api/auth";

const Roles = [
  { value: "student", label: "Student", icon: User },
  { value: "mentor", label: "Mentor / Alumni", icon: Award },
  { value: "recruiter", label: "Recruiter", icon: Briefcase },
];

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", Role: "student" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await RegisterUser({
        fullName: form.name, // backend "fullName" expect karta hai, form field "name" hai
        email: form.email,
        password: form.password,
        Role: form.Role,
      });
      alert(" succesfully Register ho gya ha ")
      navigate("/Login");
    } catch (err) {
      // Backend ApiError format: { message: "..." }
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Left — gradient panel, hidden on mobile */}
      <div className="hidden md:flex relative overflow-hidden items-center justify-center order-2 md:order-1" style={{ background: "var(--ms-gradient)" }}>
        <Dotgrid className="absolute inset-0 w-full h-full" opacity={0.12} />
        <div className="relative max-w-sm px-10 text-center">
          <GraduationCap size={40} style={{ color: "var(--ms-amber)" }} className="mx-auto" />
          <h2 className="font-display text-2xl font-semibold text-white mt-6">
            Every mentor here started as a first-year, too.
          </h2>
          <p className="mt-3 text-sm" style={{ color: "#C7CCDA" }}>
            Join as a student, mentor, or recruiter and become part of your college's own network.
          </p>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex items-center justify-center px-6 py-12 order-1 md:order-2" style={{ backgroundColor: "var(--ms-surface)" }}>
        <div className="w-full max-w-sm">
          <Link to="/" className="font-display text-lg font-semibold flex items-center gap-2" style={{ color: "var(--ms-ink)" }}>
            <GraduationCap size={20} style={{ color: "var(--ms-amber-dark)" }} />
            MentorSphere
          </Link>

          <h1 className="font-display text-3xl font-semibold mt-8" style={{ color: "var(--ms-ink)" }}>
            Create your account
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>
            Join as a student, mentor, or recruiter.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Full name</label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Aditi Sharma"
                className="w-full mt-1 px-3 py-2.5 rounded-md border text-sm outline-none focus:ring-2"
                style={{ borderColor: "var(--ms-border)" }}
              />
            </div>

            <div>
              <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Email</label>
              <div className="relative mt-1">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--ms-ink-soft)" }} />
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@college.edu"
                  className="w-full pl-9 pr-3 py-2.5 rounded-md border text-sm outline-none focus:ring-2"
                  style={{ borderColor: "var(--ms-border)" }}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Password</label>
              <div className="relative mt-1">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--ms-ink-soft)" }} />
                <input
                  type="password"
                  name="password"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="At least 6 characters"
                  className="w-full pl-9 pr-3 py-2.5 rounded-md border text-sm outline-none focus:ring-2"
                  style={{ borderColor: "var(--ms-border)" }}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>I am joining as</label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {Roles.map((r) => {
                  const Icon = r.icon;
                  const active = form.Role === r.value;
                  return (
                    <button
                      type="button"
                      key={r.value}
                      onClick={() => setForm({ ...form, Role: r.value })}
                      className="flex flex-col items-center gap-1.5 py-3 rounded-md border text-xs font-medium transition-colors"
                      style={{
                        borderColor: active ? "var(--ms-amber-dark)" : "var(--ms-border)",
                        backgroundColor: active ? "var(--ms-amber)" + "22" : "transparent",
                        color: active ? "var(--ms-amber-dark)" : "var(--ms-ink-soft)",
                      }}
                    >
                      <Icon size={18} />
                      {r.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && <p className="text-sm" style={{ color: "var(--ms-danger)" }}>{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-md font-medium disabled:opacity-60 shadow-sm"
              style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
            >
              {loading ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p className="text-sm mt-6 text-center" style={{ color: "var(--ms-ink-soft)" }}>
            Already have an account?{" "}
            <Link to="/Login" className="font-medium" style={{ color: "var(--ms-amber-dark)" }}>
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}