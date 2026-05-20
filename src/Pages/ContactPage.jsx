// import { useState } from "react";
// import SectionHeader from "../components/SectionHeader";
// import Reveal from "../components/Reveal";
// import {
//   Mail,
//   Phone,
//   MapPin,
//   Send,
//   CheckCircle2,
// } from "lucide-react";

// export default function ContactPage() {
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const formData = new FormData(e.target);
//     formData.append(
//   "access_key",
//   import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
// );

//     const object = Object.fromEntries(formData);
//     const json = JSON.stringify(object);

//     const response = await fetch("https://api.web3forms.com/submit", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json",
//       },
//       body: json,
//     });

//     const result = await response.json();

//     if (result.success) {
//       setSuccess(true);
//       e.target.reset();
//     }

//     setLoading(false);
//   };

//   return (
//     <section className="min-h-screen bg-bgMain py-16 md:py-20 px-4 sm:px-6 font-main overflow-hidden relative">

//       {/* Background Glow */}
//       <div className="absolute top-[-200px] left-[-200px] w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-primary/10 blur-[120px] rounded-full" />
//       <div className="absolute bottom-[-200px] right-[-200px] w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-blue-400/10 blur-[120px] rounded-full" />

//       <div className="max-w-6xl mx-auto relative z-10">

//         {/* HEADER */}
//         <Reveal>
//           <div className="max-w-3xl mx-auto mb-12 md:mb-16">
//             <SectionHeader
//               tag="Contact Us"
//               title="Let's Turn Your"
//               highlight="Vision"
//               endText="Into Growth."
//               subtitle="Whether you're launching a brand, scaling your business, or improving your digital presence — we're here to help make it happen."
//             />
//           </div>
//         </Reveal>

//         {/* GRID */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 items-start">

//           {/* LEFT INFO */}
//           <div className="space-y-4 md:space-y-6">

//             <Reveal delay={100}>
//               <div className="bg-card border border-black/5 rounded-2xl md:rounded-3xl p-5 md:p-7 hover:shadow-xl transition duration-500">
//                 <div className="flex items-start gap-3 md:gap-4">
//                   <div className="p-3 md:p-4 rounded-2xl bg-primary/10">
//                     <Mail className="text-primary" size={24} />
//                   </div>
//                   <div>
//                     <h3 className="text-lg md:text-xl font-semibold text-textPrimary mb-1 md:mb-2">
//                       Email Us
//                     </h3>
//                     <p className="text-textSecondary text-sm md:text-base break-all">
//                       info@thelocalhubmedia.com
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </Reveal>

//             <Reveal delay={200}>
//               <div className="bg-card border border-black/5 rounded-2xl md:rounded-3xl p-5 md:p-7 hover:shadow-xl transition duration-500">
//                 <div className="flex items-start gap-3 md:gap-4">
//                   <div className="p-3 md:p-4 rounded-2xl bg-primary/10">
//                     <Phone className="text-primary" size={24} />
//                   </div>
//                   <div>
//                     <h3 className="text-lg md:text-xl font-semibold text-textPrimary mb-1 md:mb-2">
//                       Call Us
//                     </h3>
//                     <p className="text-textSecondary text-sm md:text-base">
//                       +1 437-313-5874
//                     </p>
//                     <p className="text-textSecondary text-sm md:text-base">
//                       +91 9999887009
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </Reveal>

//             <Reveal delay={300}>
//               <div className="bg-card border border-black/5 rounded-2xl md:rounded-3xl p-5 md:p-7 hover:shadow-xl transition duration-500">
//                 <div className="flex items-start gap-3 md:gap-4">
//                   <div className="p-3 md:p-4 rounded-2xl bg-primary/10">
//                     <MapPin className="text-primary" size={24} />
//                   </div>
//                   <div>
//                     <h3 className="text-lg md:text-xl font-semibold text-textPrimary mb-1 md:mb-2">
//                       Location
//                     </h3>
//                     <p className="text-textSecondary text-sm md:text-base">
//                       Delhi, India
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </Reveal>

//           </div>

//           {/* FORM */}
//           <Reveal delay={150}>
//             <div className="bg-card border border-black/5 rounded-2xl md:rounded-[32px] p-6 md:p-10 shadow-xl backdrop-blur-sm">

//               <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">

//                 {/* NAME */}
//                 <div>
//                   <label className="text-sm font-medium text-textPrimary block mb-2">
//                     Full Name <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     name="name"
//                     required
//                     placeholder="Enter your name"
//                     className="w-full px-4 md:px-5 py-3 md:py-4 rounded-xl md:rounded-2xl bg-white border border-black/10 outline-none focus:border-primary transition"
//                   />
//                 </div>

//                 {/* EMAIL */}
//                 <div>
//                   <label className="text-sm font-medium text-textPrimary block mb-2">
//                     Email Address <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     required
//                     placeholder="Enter your email"
//                     className="w-full px-4 md:px-5 py-3 md:py-4 rounded-xl md:rounded-2xl bg-white border border-black/10 outline-none focus:border-primary transition"
//                   />
//                 </div>

//                 {/* PHONE */}
//                 <div>
//                   <label className="text-sm font-medium text-textPrimary block mb-2">
//                     Phone Number
//                   </label>
//                   <input
//                     type="tel"
//                     name="phone"
//                     placeholder="Enter your phone number"
//                     className="w-full px-4 md:px-5 py-3 md:py-4 rounded-xl md:rounded-2xl bg-white border border-black/10 outline-none focus:border-primary transition"
//                   />
//                 </div>

//                 {/* MESSAGE */}
//                 <div>
//                   <label className="text-sm font-medium text-textPrimary block mb-2">
//                     Message <span className="text-red-500">*</span>
//                   </label>
//                   <textarea
//                     name="message"
//                     required
//                     placeholder="Tell us about your project"
//                     rows="5"
//                     className="w-full px-4 md:px-5 py-3 md:py-4 rounded-xl md:rounded-2xl bg-white border border-black/10 outline-none focus:border-primary transition resize-none"
//                   />
//                 </div>

//                 {/* BUTTON */}
//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="w-full bg-primary text-white py-3 md:py-4 rounded-xl md:rounded-2xl font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] transition duration-300 text-sm md:text-base"
//                 >
//                   {loading ? "Sending..." : (
//                     <>
//                       Send Message
//                       <Send size={18} />
//                     </>
//                   )}
//                 </button>

//                 {/* SUCCESS */}
//                 {success && (
//                   <div className="flex items-center gap-2 text-green-600 bg-green-50 border border-green-200 rounded-xl md:rounded-2xl px-4 py-3 mt-4">
//                     <CheckCircle2 size={20} />
//                     <p className="text-sm font-medium">
//                       Message sent successfully!
//                     </p>
//                   </div>
//                 )}

//               </form>

//             </div>
//           </Reveal>

//         </div>

//       </div>
//     </section>
//   );
// }


import { useState } from "react";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

const primary = "#2096F3";
const dark = "#16163f";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.target);
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);
    const json = JSON.stringify(Object.fromEntries(formData));
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: json,
    });
    const result = await response.json();
    if (result.success) { setSuccess(true); e.target.reset(); }
    setLoading(false);
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#f8faff",      // ← light background
        paddingTop: 100,            // ← header offset
        paddingBottom: 80,
        paddingInline: 24,
        fontFamily: "'Poppins', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Soft background glows */}
      <div style={{ position: "absolute", top: -200, left: -200, width: 500, height: 500, background: "rgba(32,150,243,0.08)", borderRadius: "50%", filter: "blur(120px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -200, right: -200, width: 500, height: 500, background: "rgba(32,150,243,0.06)", borderRadius: "50%", filter: "blur(120px)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 10 }}>

        {/* HEADER */}
        <Reveal>
          <div style={{ maxWidth: 700, margin: "0 auto 56px" }}>
            <SectionHeader
              theme="light"
              tag="Contact Us"
              title="Let's Turn Your"
              highlight="Vision"
              endText="Into Growth."
              subtitle="Whether you're launching a brand, scaling your business, or improving your digital presence — we're here to help make it happen."
            />
          </div>
        </Reveal>

        {/* GRID */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}
          className="contact-grid"
        >

          {/* LEFT — info cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              {
                icon: <Mail size={22} color={primary} />,
                title: "Email Us",
                lines: ["info@thelocalhubmedia.com"],
                delay: 100,
              },
              {
                icon: <Phone size={22} color={primary} />,
                title: "Call Us",
                lines: ["+1 437-313-5874", "+91 9999887009"],
                delay: 200,
              },
              {
                icon: <MapPin size={22} color={primary} />,
                title: "Location",
                lines: ["Delhi, India"],
                delay: 300,
              },
            ].map((card, i) => (
              <Reveal key={i} delay={card.delay}>
                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(32,150,243,0.12)",
                    borderRadius: 20,
                    padding: "24px 28px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 16,
                    boxShadow: "0 4px 20px rgba(32,150,243,0.06)",
                    transition: "box-shadow 0.3s ease, transform 0.3s ease",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 12px 36px rgba(32,150,243,0.14)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 4px 20px rgba(32,150,243,0.06)"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <div style={{ padding: 12, borderRadius: 14, background: "rgba(32,150,243,0.08)", flexShrink: 0 }}>
                    {card.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: "1rem", fontWeight: 600, color: dark, marginBottom: 6 }}>{card.title}</h3>
                    {card.lines.map((line, j) => (
                      <p key={j} style={{ fontSize: "0.9rem", color: "rgba(22,22,63,0.60)", lineHeight: 1.7 }}>{line}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* RIGHT — form */}
          <Reveal delay={150}>
            <div
              style={{
                background: "#ffffff",
                border: "1px solid rgba(32,150,243,0.12)",
                borderRadius: 28,
                padding: "40px 36px",
                boxShadow: "0 8px 40px rgba(32,150,243,0.08)",
              }}
            >
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>

                {[
                  { label: "Full Name", name: "name", type: "text", placeholder: "Enter your name", required: true },
                  { label: "Email Address", name: "email", type: "email", placeholder: "Enter your email", required: true },
                  { label: "Phone Number", name: "phone", type: "tel", placeholder: "Enter your phone number", required: false },
                ].map((field) => (
                  <div key={field.name}>
                    <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 500, color: dark, marginBottom: 8 }}>
                      {field.label} {field.required && <span style={{ color: "#ef4444" }}>*</span>}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      required={field.required}
                      placeholder={field.placeholder}
                      style={{
                        width: "100%",
                        padding: "13px 16px",
                        borderRadius: 14,
                        border: "1.5px solid rgba(22,22,63,0.10)",
                        outline: "none",
                        fontSize: "0.9rem",
                        fontFamily: "'Poppins', sans-serif",
                        color: dark,
                        background: "#f8faff",
                        transition: "border-color 0.2s",
                        boxSizing: "border-box",
                      }}
                      onFocus={e => e.target.style.borderColor = primary}
                      onBlur={e => e.target.style.borderColor = "rgba(22,22,63,0.10)"}
                    />
                  </div>
                ))}

                {/* MESSAGE */}
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 500, color: dark, marginBottom: 8 }}>
                    Message <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    placeholder="Tell us about your project"
                    rows={5}
                    style={{
                      width: "100%",
                      padding: "13px 16px",
                      borderRadius: 14,
                      border: "1.5px solid rgba(22,22,63,0.10)",
                      outline: "none",
                      fontSize: "0.9rem",
                      fontFamily: "'Poppins', sans-serif",
                      color: dark,
                      background: "#f8faff",
                      resize: "none",
                      transition: "border-color 0.2s",
                      boxSizing: "border-box",
                    }}
                    onFocus={e => e.target.style.borderColor = primary}
                    onBlur={e => e.target.style.borderColor = "rgba(22,22,63,0.10)"}
                  />
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: "100%",
                    background: primary,
                    color: "#fff",
                    padding: "15px",
                    borderRadius: 14,
                    border: "none",
                    cursor: loading ? "not-allowed" : "pointer",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    fontFamily: "'Poppins', sans-serif",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    boxShadow: "0 8px 24px rgba(32,150,243,0.28)",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    opacity: loading ? 0.75 : 1,
                  }}
                  onMouseEnter={e => { if (!loading) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 14px 32px rgba(32,150,243,0.35)"; }}}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(32,150,243,0.28)"; }}
                >
                  {loading ? "Sending..." : <><span>Send Message</span><Send size={17} /></>}
                </button>

                {success && (
                  <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: "12px 16px", color: "#16a34a" }}>
                    <CheckCircle2 size={20} />
                    <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>Message sent successfully!</span>
                  </div>
                )}

              </form>
            </div>
          </Reveal>

        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}