// import { useState } from "react";
// import { Upload, X, GraduationCap } from "lucide-react";
// import DashboardLayout from "../components/DashboardLayout";

// export default function Profile() {
//   const [skills, setSkills] = useState(["React", "Node.js", "MongoDB"]);
//   const [skillInput, setSkillInput] = useState("");

//   function addSkill(e) {
//     e.preventDefault();
//     if (skillInput.trim() && !skills.includes(skillInput.trim())) {
//       setSkills([...skills, skillInput.trim()]);
//       setSkillInput("");
//     }
//   }

//   function removeSkill(skill) {
//     setSkills(skills.filter((s) => s !== skill));
//   }

//   return (
//     <DashboardLayout searchPlaceholder="Search…">
//       <h1 className="font-display text-3xl font-semibold" style={{ color: "var(--ms-ink)" }}>
//         Profile
//       </h1>
//       <p className="text-sm mt-1 mb-8" style={{ color: "var(--ms-ink-soft)" }}>
//         Keep your profile updated so mentors and students can find you.
//       </p>

//       <div className="grid md:grid-cols-3 gap-6">
//         {/* Avatar + basic info */}
//         <div
//           className="p-6 rounded-lg border text-center h-fit"
//           style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
//         >
//           <div
//             className="w-20 h-20 rounded-full flex items-center justify-center mx-auto font-display text-2xl font-semibold"
//             style={{ backgroundColor: "var(--ms-amber)", color: "var(--ms-ink)" }}
//           >
//             AS
//           </div>
//           <p className="font-medium text-sm mt-3" style={{ color: "var(--ms-ink)" }}>Aditi Sharma</p>
//           <p className="text-xs flex items-center justify-center gap-1 mt-0.5" style={{ color: "var(--ms-ink-soft)" }}>
//             <GraduationCap size={12} /> CSE, 3rd Year
//           </p>
//           <button
//             className="mt-4 w-full text-sm py-2 rounded-md border font-medium"
//             style={{ borderColor: "var(--ms-border)", color: "var(--ms-ink)" }}
//           >
//             Change photo
//           </button>
//         </div>

//         {/* Editable details */}
//         <div className="md:col-span-2 space-y-6">
//           <div
//             className="p-6 rounded-lg border"
//             style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
//           >
//             <h2 className="font-display text-lg font-medium mb-4" style={{ color: "var(--ms-ink)" }}>
//               Basic details
//             </h2>
//             <div className="grid sm:grid-cols-2 gap-4">
//               <div>
//                 <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Full name</label>
//                 <input
//                   defaultValue="Aditi Sharma"
//                   className="w-full mt-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
//                   style={{ borderColor: "var(--ms-border)" }}
//                 />
//               </div>
//               <div>
//                 <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Branch</label>
//                 <input
//                   defaultValue="Computer Science"
//                   className="w-full mt-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
//                   style={{ borderColor: "var(--ms-border)" }}
//                 />
//               </div>
//               <div>
//                 <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Year</label>
//                 <input
//                   defaultValue="3rd Year"
//                   className="w-full mt-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
//                   style={{ borderColor: "var(--ms-border)" }}
//                 />
//               </div>
//               <div>
//                 <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Experience</label>
//                 <input
//                   placeholder="e.g. 1 internship"
//                   className="w-full mt-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
//                   style={{ borderColor: "var(--ms-border)" }}
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Skills */}
//           <div
//             className="p-6 rounded-lg border"
//             style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
//           >
//             <h2 className="font-display text-lg font-medium mb-4" style={{ color: "var(--ms-ink)" }}>
//               Skills
//             </h2>
//             <div className="flex flex-wrap gap-2 mb-3">
//               {skills.map((skill) => (
//                 <span
//                   key={skill}
//                   className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
//                   style={{ backgroundColor: "var(--ms-amber)" + "22", color: "var(--ms-amber-dark)" }}
//                 >
//                   {skill}
//                   <button onClick={() => removeSkill(skill)}>
//                     <X size={12} />
//                   </button>
//                 </span>
//               ))}
//             </div>
//             <form onSubmit={addSkill} className="flex gap-2">
//               <input
//                 value={skillInput}
//                 onChange={(e) => setSkillInput(e.target.value)}
//                 placeholder="Add a skill and press enter"
//                 className="flex-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
//                 style={{ borderColor: "var(--ms-border)" }}
//               />
//               <button
//                 type="submit"
//                 className="px-4 py-2 rounded-md text-sm font-medium"
//                 style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
//               >
//                 Add
//               </button>
//             </form>
//           </div>

//           {/* Resume upload */}
//           <div
//             className="p-6 rounded-lg border"
//             style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
//           >
//             <h2 className="font-display text-lg font-medium mb-4" style={{ color: "var(--ms-ink)" }}>
//               Resume
//             </h2>
//             <div
//               className="border-2 border-dashed rounded-lg p-8 text-center"
//               style={{ borderColor: "var(--ms-border)" }}
//             >
//               <Upload size={24} className="mx-auto" style={{ color: "var(--ms-ink-soft)" }} />
//               <p className="text-sm mt-2" style={{ color: "var(--ms-ink-soft)" }}>
//                 Drag & drop your resume, or{" "}
//                 <span style={{ color: "var(--ms-amber-dark)" }} className="font-medium">browse</span>
//               </p>
//               <p className="text-xs mt-1" style={{ color: "var(--ms-ink-soft)" }}>PDF, up to 5MB</p>
//             </div>
//           </div>

//           <button
//             className="px-6 py-2.5 rounded-md font-medium"
//             style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
//           >
//             Save changes
//           </button>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// }


import { useState, useRef } from "react";
import { Upload, X, GraduationCap } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { updateProfile, updateAvatar, updateResume } from "../api/auth";

export default function Profile() {
  const { user, setUser } = useAuth();

  const [form, setForm] = useState({
    bio: user?.bio || "",
    branch: user?.branch || "",
    year: user?.year || "",
    company: user?.company || "",
    experience: user?.experience || "",
    companyName: user?.companyName || "",
    designation: user?.designation || "",
  });
  const [skills, setSkills] = useState(user?.skills || []);
  const [skillInput, setSkillInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const avatarInputRef = useRef(null);
  const resumeInputRef = useRef(null);

  const initials = user?.fullName
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  function addSkill(e) {
    e.preventDefault();
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput("");
    }
  }

  function removeSkill(skill) {
    setSkills(skills.filter((s) => s !== skill));
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const res = await updateProfile({ ...form, skills });
      setUser(res.data.data);
      setMessage("Profile updated successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  }

  async function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingAvatar(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("avatar", file);
      const res = await updateAvatar(formData);
      setUser(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update photo");
    } finally {
      setUploadingAvatar(false);
    }
  }

  async function handleResumeChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingResume(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("resume", file);
      const res = await updateResume(formData);
      setUser(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to upload resume");
    } finally {
      setUploadingResume(false);
    }
  }

  return (
    <DashboardLayout searchPlaceholder="Search…">
      <h1 className="font-display text-3xl font-semibold" style={{ color: "var(--ms-ink)" }}>
        Profile
      </h1>
      <p className="text-sm mt-1 mb-8" style={{ color: "var(--ms-ink-soft)" }}>
        Keep your profile updated so mentors and students can find you.
      </p>

      {message && <p className="text-sm mb-4" style={{ color: "var(--ms-sage)" }}>{message}</p>}
      {error && <p className="text-sm mb-4" style={{ color: "var(--ms-danger)" }}>{error}</p>}

      <div className="grid md:grid-cols-3 gap-6">
        {/* Avatar + basic info */}
        <div
          className="p-6 rounded-lg border text-center h-fit"
          style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto font-display text-2xl font-semibold overflow-hidden"
            style={{ backgroundColor: "var(--ms-amber)", color: "var(--ms-ink)" }}
          >
            {user?.avatar ? (
              <img src={user.avatar} alt={user.fullName} className="w-full h-full object-cover" />
            ) : (
              initials || "?"
            )}
          </div>
          <p className="font-medium text-sm mt-3" style={{ color: "var(--ms-ink)" }}>{user?.fullName}</p>
          <p className="text-xs flex items-center justify-center gap-1 mt-0.5 capitalize" style={{ color: "var(--ms-ink-soft)" }}>
            <GraduationCap size={12} /> {user?.role} {user?.branch ? `· ${user.branch}` : ""}
          </p>

          <input
            type="file"
            accept="image/*"
            ref={avatarInputRef}
            onChange={handleAvatarChange}
            className="hidden"
          />
          <button
            onClick={() => avatarInputRef.current?.click()}
            disabled={uploadingAvatar}
            className="mt-4 w-full text-sm py-2 rounded-md border font-medium disabled:opacity-50"
            style={{ borderColor: "var(--ms-border)", color: "var(--ms-ink)" }}
          >
            {uploadingAvatar ? "Uploading…" : "Change photo"}
          </button>
        </div>

        {/* Editable details */}
        <div className="md:col-span-2 space-y-6">
          <div
            className="p-6 rounded-lg border"
            style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
          >
            <h2 className="font-display text-lg font-medium mb-4" style={{ color: "var(--ms-ink)" }}>
              Basic details
            </h2>

            <div className="mb-4">
              <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Bio</label>
              <textarea
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                placeholder="A short line about yourself"
                rows={2}
                className="w-full mt-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
                style={{ borderColor: "var(--ms-border)" }}
              />
            </div>

            {/* Role ke hisaab se alag fields — student/mentor/recruiter */}
            {user?.role === "student" && (
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Branch</label>
                  <input
                    value={form.branch}
                    onChange={(e) => setForm({ ...form, branch: e.target.value })}
                    placeholder="e.g. Computer Science"
                    className="w-full mt-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
                    style={{ borderColor: "var(--ms-border)" }}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Year</label>
                  <input
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    placeholder="e.g. 3rd Year"
                    className="w-full mt-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
                    style={{ borderColor: "var(--ms-border)" }}
                  />
                </div>
              </div>
            )}

            {user?.role === "mentor" && (
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Company</label>
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="e.g. Google"
                    className="w-full mt-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
                    style={{ borderColor: "var(--ms-border)" }}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Experience</label>
                  <input
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    placeholder="e.g. 3 years"
                    className="w-full mt-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
                    style={{ borderColor: "var(--ms-border)" }}
                  />
                </div>
              </div>
            )}

            {user?.role === "recruiter" && (
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Company name</label>
                  <input
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    placeholder="e.g. Microsoft"
                    className="w-full mt-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
                    style={{ borderColor: "var(--ms-border)" }}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Designation</label>
                  <input
                    value={form.designation}
                    onChange={(e) => setForm({ ...form, designation: e.target.value })}
                    placeholder="e.g. Talent Acquisition Lead"
                    className="w-full mt-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
                    style={{ borderColor: "var(--ms-border)" }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Skills */}
          <div
            className="p-6 rounded-lg border"
            style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
          >
            <h2 className="font-display text-lg font-medium mb-4" style={{ color: "var(--ms-ink)" }}>
              Skills
            </h2>
            <div className="flex flex-wrap gap-2 mb-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
                  style={{ backgroundColor: "var(--ms-amber)" + "22", color: "var(--ms-amber-dark)" }}
                >
                  {skill}
                  <button onClick={() => removeSkill(skill)}>
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
            <form onSubmit={addSkill} className="flex gap-2">
              <input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                placeholder="Add a skill and press enter"
                className="flex-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
                style={{ borderColor: "var(--ms-border)" }}
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-md text-sm font-medium"
                style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
              >
                Add
              </button>
            </form>
          </div>

          {/* Resume upload */}
          <div
            className="p-6 rounded-lg border"
            style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
          >
            <h2 className="font-display text-lg font-medium mb-4" style={{ color: "var(--ms-ink)" }}>
              Resume
            </h2>

            {user?.resumeUrl && (
              <a
                href={user.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium block mb-3"
                style={{ color: "var(--ms-amber-dark)" }}
              >
                View current resume →
              </a>
            )}

            <input
              type="file"
              accept=".pdf"
              ref={resumeInputRef}
              onChange={handleResumeChange}
              className="hidden"
            />
            <div
              onClick={() => resumeInputRef.current?.click()}
              className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer"
              style={{ borderColor: "var(--ms-border)" }}
            >
              <Upload size={24} className="mx-auto" style={{ color: "var(--ms-ink-soft)" }} />
              <p className="text-sm mt-2" style={{ color: "var(--ms-ink-soft)" }}>
                {uploadingResume ? "Uploading…" : (
                  <>Drag & drop your resume, or <span style={{ color: "var(--ms-amber-dark)" }} className="font-medium">browse</span></>
                )}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--ms-ink-soft)" }}>PDF only</p>
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-2.5 rounded-md font-medium disabled:opacity-50"
            style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}