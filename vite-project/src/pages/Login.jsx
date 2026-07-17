// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { GraduationCap, Mail, Lock } from "lucide-react";
// import Dotgrid from "../components/Dotgrid";

// export default function Login() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ email: "", password: "" });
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
//       // const res = await axios.post("/api/auth/Login", form);
//       // localStorage.setItem("token", res.data.token);
//       await new Promise((r) => setTimeout(r, 500)); // placeholder
//       navigate("/Dashboard");
//     } catch (err) {
//       setError("Invalid email or password. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen grid md:grid-cols-2">
//       {/* Left — form */}
//       <div className="flex items-center justify-center px-6 py-12" style={{ backgroundColor: "var(--ms-surface)" }}>
//         <div className="w-full max-w-sm">
//           <Link to="/" className="font-display text-lg font-semibold flex items-center gap-2" style={{ color: "var(--ms-ink)" }}>
//             <GraduationCap size={20} style={{ color: "var(--ms-amber-dark)" }} />
//             MentorSphere
//           </Link>

//           <h1 className="font-display text-3xl font-semibold mt-8" style={{ color: "var(--ms-ink)" }}>
//             Welcome back
//           </h1>
//           <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>
//             Log in to continue your mentorship journey.
//           </p>

//           <form onSubmit={handleSubmit} className="mt-8 space-y-4">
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
//                   value={form.password}
//                   onChange={handleChange}
//                   placeholder="••••••••"
//                   className="w-full pl-9 pr-3 py-2.5 rounded-md border text-sm outline-none focus:ring-2"
//                   style={{ borderColor: "var(--ms-border)" }}
//                 />
//               </div>
//             </div>

//             {error && <p className="text-sm" style={{ color: "var(--ms-danger)" }}>{error}</p>}

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full py-2.5 rounded-md font-medium disabled:opacity-60 shadow-sm"
//               style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
//             >
//               {loading ? "Logging in…" : "Log in"}
//             </button>
//           </form>

//           <p className="text-sm mt-6 text-center" style={{ color: "var(--ms-ink-soft)" }}>
//             New to MentorSphere?{" "}
//             <Link to="/Register" className="font-medium" style={{ color: "var(--ms-amber-dark)" }}>
//               Create an account
//             </Link>
//           </p>
//         </div>
//       </div>

//       {/* Right — gradient panel, hidden on mobile */}
//       <div className="hidden md:flex relative overflow-hidden items-center justify-center" style={{ background: "var(--ms-gradient)" }}>
//         <Dotgrid className="absolute inset-0 w-full h-full" opacity={0.12} />
//         <div className="relative max-w-sm px-10 text-center">
//           <GraduationCap size={40} style={{ color: "var(--ms-amber)" }} className="mx-auto" />
//           <h2 className="font-display text-2xl font-semibold text-white mt-6">
//             Your senior is just one request away.
//           </h2>
//           <p className="mt-3 text-sm" style={{ color: "#C7CCDA" }}>
//             Real guidance from people who sat in your classroom, not generic internet advice.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Mail, Lock } from "lucide-react";
import Dotgrid from "../components/Dotgrid";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { Login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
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
      await Login(form.email, form.password);
      alert("Login succesfully ");
      navigate("/Dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Left — form */}
      <div className="flex items-center justify-center px-6 py-12" style={{ backgroundColor: "var(--ms-surface)" }}>
        <div className="w-full max-w-sm">
          <Link to="/" className="font-display text-lg font-semibold flex items-center gap-2" style={{ color: "var(--ms-ink)" }}>
            <GraduationCap size={20} style={{ color: "var(--ms-amber-dark)" }} />
            MentorSphere
          </Link>

          <h1 className="font-display text-3xl font-semibold mt-8" style={{ color: "var(--ms-ink)" }}>
            Welcome back
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>
            Log in to continue your mentorship journey.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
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
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 rounded-md border text-sm outline-none focus:ring-2"
                  style={{ borderColor: "var(--ms-border)" }}
                />
              </div>
            </div>

            {error && <p className="text-sm" style={{ color: "var(--ms-danger)" }}>{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-md font-medium disabled:opacity-60 shadow-sm"
              style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
            >
              {loading ? "Logging in…" : "Log in"}
            </button>
          </form>

          <p className="text-sm mt-6 text-center" style={{ color: "var(--ms-ink-soft)" }}>
            New to MentorSphere?{" "}
            <Link to="/Register" className="font-medium" style={{ color: "var(--ms-amber-dark)" }}>
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {/* Right — gradient panel, hidden on mobile */}
      <div className="hidden md:flex relative overflow-hidden items-center justify-center" style={{ background: "var(--ms-gradient)" }}>
        <Dotgrid className="absolute inset-0 w-full h-full" opacity={0.12} />
        <div className="relative max-w-sm px-10 text-center">
          <GraduationCap size={40} style={{ color: "var(--ms-amber)" }} className="mx-auto" />
          <h2 className="font-display text-2xl font-semibold text-white mt-6">
            Your senior is just one request away.
          </h2>
          <p className="mt-3 text-sm" style={{ color: "#C7CCDA" }}>
            Real guidance from people who sat in your classroom, not generic internet advice.
          </p>
        </div>
      </div>
    </div>
  );
}