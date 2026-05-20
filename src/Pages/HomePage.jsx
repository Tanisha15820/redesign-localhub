// import { useEffect, useRef, useState } from "react";
// import BrandsSection from "../components/BrandsSection";
// import ContactCTA from "../components/ContactCTA";
// import Footer from "../components/Footer";
// import GuideSection from "../components/GuideSection";
// import PlanSection from "../components/PlanSection";
// import ProblemSection from "../components/ProblemSection";
// import ResultsSection from "../components/ResultsSection";
// import ServicesSection from "../components/ServicesSection";
// import StakesSection from "../components/StakesSection";
// import TestimonialsSection from "../components/TestimonialsSection";
// import Reveal from "../components/Reveal";
// import { Link } from "react-router-dom";

// const featureItems = [
//   "Brand Identity",
//   "Content Marketing",
//   "Performance Marketing",
//   "SEO & AEO",
//   "Shopify Growth",
//   "Web Development",
//   "Paid Ads",
// ];

// const doubled = [...featureItems, ...featureItems];

// const STATS = [
//   { num: "120", suffix: "+", label: "brands scaled" },
//   { num: "98",  suffix: "%", label: "client retention" },
//   { num: "4",   suffix: "+", label: "years experience" },
// ];

// /* ── Counter hook ── */
// function useCountUp(target, duration = 1800, isVisible = false) {
//   const [val, setVal] = useState(0);
//   const started = useRef(false);

//   useEffect(() => {
//     if (!isVisible || started.current) return;
//     started.current = true;
//     const numeric = parseFloat(String(target).replace(/[^0-9.]/g, ""));
//     const start = performance.now();
//     const tick = (now) => {
//       const progress = Math.min((now - start) / duration, 1);
//       const eased = 1 - Math.pow(1 - progress, 3);
//       setVal(Math.floor(eased * numeric));
//       if (progress < 1) requestAnimationFrame(tick);
//       else setVal(numeric);
//     };
//     requestAnimationFrame(tick);
//   }, [isVisible, target, duration]);

//   return val;
// }

// /* ── Stat pill ── */
// function StatPill({ s }) {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => { if (entry.isIntersecting) setVisible(true); },
//       { threshold: 0.05 }
//     );
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, []);

//   const count = useCountUp(s.num, 1500, visible);

//   return (
//     <div
//       ref={ref}
//       className="hero-stat"
//       style={{
//         background: "#fff",
//         border: "1.5px solid rgba(32,150,243,0.18)",
//         borderRadius: 12,
//         padding: "12px 20px",
//         display: "flex",
//         alignItems: "center",
//         gap: 10,
//         boxShadow: "0 2px 16px rgba(32,150,243,0.08)",
//       }}
//     >
//       <span style={{ fontSize: "1.25rem", fontWeight: 800, color: "#2096F3", letterSpacing: "-0.03em", lineHeight: 1 }}>
//         {count}{s.suffix}
//       </span>
//       <span style={{ fontSize: "0.78rem", fontWeight: 500, color: "#7a7a9a", lineHeight: 1.3 }}>
//         {s.label}
//       </span>
//     </div>
//   );
// }

// export default function HomePage() {
//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');

//         @keyframes hero-fade-up {
//           from { opacity: 0; transform: translateY(28px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         .hero-animate {
//           opacity: 0;
//           animation: hero-fade-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards;
//         }

//         @keyframes scroll-up {
//           from { transform: translateY(0); }
//           to   { transform: translateY(-50%); }
//         }
//         .feat-scroll-inner {
//           display: flex;
//           flex-direction: column;
//           animation: scroll-up 14s linear infinite;
//         }
//         .feat-scroll-inner:hover { animation-play-state: paused; }

//         .feat-item {
//           padding: 14px 22px;
//           margin-bottom: 10px;
//           border-radius: 12px;
//           font-size: 0.82rem;
//           font-weight: 600;
//           font-family: 'Poppins', sans-serif;
//           letter-spacing: 0.01em;
//           white-space: nowrap;
//           cursor: default;
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           transition: background 0.22s ease, color 0.22s ease, transform 0.2s ease;
//           background: #f0f6ff;
//           color: #110429;
//           border: 1px solid rgba(32,150,243,0.14);
//           box-shadow: 0 2px 8px rgba(32,150,243,0.06);
//         }
//         .feat-item:hover {
//           background: #2096F3;
//           color: #fff;
//           transform: translateX(4px);
//           border-color: transparent;
//           box-shadow: 0 6px 20px rgba(32,150,243,0.25);
//         }
//         .feat-item:hover .feat-arrow { color: #fff; }
//         .feat-arrow {
//           color: #2096F3;
//           font-size: 1rem;
//           font-weight: 700;
//           flex-shrink: 0;
//           transition: color 0.22s ease;
//         }

//         @keyframes dot-pulse {
//           0%, 100% { box-shadow: 0 0 0 0 rgba(32,150,243,0.45); }
//           50%       { box-shadow: 0 0 0 7px rgba(32,150,243,0); }
//         }
//         .pulse-dot { animation: dot-pulse 2s ease infinite; }

//         .hero-stat {
//           transition: transform 0.25s ease;
//           cursor: default;
//         }
//         .hero-stat:hover { transform: translateY(-3px); }

//         /* Primary CTA */
//         .hero-btn-primary {
//           position: relative;
//           overflow: hidden;
//           isolation: isolate;
//           background: #2096F3;
//           color: #fff;
//           padding: 15px 30px;
//           border-radius: 12px;
//           font-weight: 700;
//           font-size: 0.9rem;
//           border: none;
//           cursor: pointer;
//           font-family: 'Poppins', sans-serif;
//           transition: all 0.3s ease;
//           box-shadow: 0 8px 28px rgba(32,150,243,0.32);
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           text-decoration: none;
//         }
//         .hero-btn-primary::before {
//           content: "";
//           position: absolute;
//           width: 20px; height: 20px;
//           border-radius: 50%;
//           background: #110429;
//           top: 50%; left: 50%;
//           transform: translate(-50%, -50%) scale(0);
//           transition: transform 0.55s cubic-bezier(0.22,1,0.36,1);
//           z-index: -1;
//         }
//         .hero-btn-primary:hover::before {
//           transform: translate(-50%, -50%) scale(18);
//         }
//         .hero-btn-primary:hover {
//           color: #fff;
//           transform: translateY(-3px);
//           box-shadow: 0 16px 40px rgba(17,4,41,0.28);
//         }

//         /* Secondary CTA */
//         .hero-btn-secondary {
//           position: relative;
//           overflow: hidden;
//           isolation: isolate;
//           background: #fff;
//           color: #110429;
//           padding: 15px 30px;
//           border-radius: 12px;
//           font-weight: 600;
//           font-size: 0.9rem;
//           border: 1.5px solid rgba(17,4,41,0.15);
//           cursor: pointer;
//           font-family: 'Poppins', sans-serif;
//           transition: all 0.3s ease;
//           box-shadow: 0 2px 12px rgba(0,0,0,0.06);
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           text-decoration: none;
//         }
//         .hero-btn-secondary::before {
//           content: "";
//           position: absolute;
//           width: 20px; height: 20px;
//           border-radius: 50%;
//           background: #2096F3;
//           top: 50%; left: 50%;
//           transform: translate(-50%, -50%) scale(0);
//           transition: transform 0.55s cubic-bezier(0.22,1,0.36,1);
//           z-index: -1;
//         }
//         .hero-btn-secondary:hover::before {
//           transform: translate(-50%, -50%) scale(18);
//         }
//         .hero-btn-secondary:hover {
//           color: #fff;
//           border-color: #2096F3;
//           transform: translateY(-3px);
//           box-shadow: 0 12px 30px rgba(32,150,243,0.22);
//         }

//         @keyframes drift {
//           0%, 100% { transform: translate(0, 0) scale(1); }
//           33%       { transform: translate(18px, -22px) scale(1.04); }
//           66%       { transform: translate(-12px, 14px) scale(0.97); }
//         }
//         .hero-blob {
//           position: absolute;
//           border-radius: 50%;
//           filter: blur(80px);
//           pointer-events: none;
//           animation: drift 12s ease-in-out infinite;
//         }

//         .hero-inner {
//           position: relative;
//           z-index: 10;
//           width: 100%;
//           max-width: 1280px;
//           margin: 0 auto;
//           padding: 120px 40px 80px;
//           display: grid;
//           grid-template-columns: 1fr 260px;
//           align-items: center;
//           gap: 56px;
//         }
//         @media (max-width: 960px) {
//           .hero-inner {
//             grid-template-columns: 1fr;
//             padding: 100px 28px 64px;
//             gap: 40px;
//           }
//           .hero-scroll-col { display: none !important; }
//         }
//         @media (max-width: 600px) {
//           .hero-inner { padding: 88px 20px 56px; }
//           .hero-cta-row { flex-direction: column !important; }
//           .hero-cta-row a { width: 100%; justify-content: center; }
//         }

//         .hero-noise {
//           position: absolute;
//           inset: 0;
//           pointer-events: none;
//           z-index: 1;
//           opacity: 0.018;
//           background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
//         }
//       `}</style>

//       <div>
//         <section
//           style={{
//             position: "relative",
//             minHeight: "100svh",
//             display: "flex",
//             alignItems: "center",
//             fontFamily: "'Poppins', sans-serif",
//             background: "#ffffff",
//             overflow: "hidden",
//           }}
//         >
//           <div className="hero-noise" />

//           {/* Soft blue blobs on white */}
//           <div className="hero-blob" style={{ width: 520, height: 520, background: "rgba(32,150,243,0.10)", top: -100, right: -60, animationDelay: "0s" }} />
//           <div className="hero-blob" style={{ width: 340, height: 340, background: "rgba(17,4,41,0.05)", bottom: -40, left: -60, animationDelay: "-5s" }} />
//           <div className="hero-blob" style={{ width: 240, height: 240, background: "rgba(32,150,243,0.06)", top: "40%", left: "42%", animationDelay: "-8s" }} />

//           {/* Dot grid top-right */}
//           <div style={{ position: "absolute", top: 60, right: 40, display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 14, opacity: 0.18, pointerEvents: "none", zIndex: 1 }}>
//             {Array.from({ length: 48 }).map((_, i) => (
//               <div key={i} style={{ width: 3, height: 3, borderRadius: "50%", background: "#2096F3" }} />
//             ))}
//           </div>

//           {/* Dot grid bottom-left */}
//           <div style={{ position: "absolute", bottom: 60, left: 40, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14, opacity: 0.10, pointerEvents: "none", zIndex: 1 }}>
//             {Array.from({ length: 30 }).map((_, i) => (
//               <div key={i} style={{ width: 3, height: 3, borderRadius: "50%", background: "#110429" }} />
//             ))}
//           </div>

//           {/* Left accent bar */}
//           <div style={{ position: "absolute", left: 0, top: "15%", bottom: "15%", width: 3, background: "linear-gradient(to bottom, transparent, #2096F3 30%, #2096F3 70%, transparent)", borderRadius: 99, opacity: 0.4, zIndex: 1 }} />

//           <div className="hero-inner">

//             {/* ══ LEFT CONTENT ══ */}
//             <div>

//               {/* Badge */}
//               <div className="hero-animate" style={{ animationDelay: "0.05s" }}>
//                 <div style={{
//                   display: "inline-flex", alignItems: "center", gap: 8,
//                   background: "rgba(32,150,243,0.08)",
//                   border: "1px solid rgba(32,150,243,0.25)",
//                   borderRadius: 999, padding: "8px 18px", marginBottom: 28
//                 }}>
//                   <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "#2096F3", flexShrink: 0 }} />
//                   <span style={{ color: "#2096F3", fontSize: "0.82rem", fontWeight: 600 }}>
//                     #1 Digital Human + AI Lead Growth Agency
//                   </span>
//                 </div>
//               </div>

//               {/* Headline — inline, not reusable */}
//               <div className="hero-animate" style={{ animationDelay: "0.15s" }}>
//                 <h1 style={{
//                   fontSize: "clamp(2.4rem, 5vw, 4rem)",
//                   fontWeight: 700,
//                   // color: "#110429",
//                   color: "#16163f",
//                   lineHeight: 1.08,
//                   letterSpacing: "-0.035em",
//                   margin: "0 0 22px",
//                 }}>
//                   Your brand deserves
//                   <br />
//                   more than{" "}
//                   <span style={{ color: "#2096F3", position: "relative", display: "inline-block" }}>
//                     a good-looking
//                     <svg
//                       viewBox="0 0 300 10"
//                       style={{ position: "absolute", bottom: -4, left: 0, width: "100%", height: 8 }}
//                       preserveAspectRatio="none"
//                     >
//                       <path
//                         d="M0,7 Q37,1 75,7 Q112,13 150,7 Q187,1 225,7 Q262,13 300,7"
//                         stroke="#2096F3"
//                         strokeWidth="2.5"
//                         fill="none"
//                         strokeLinecap="round"
//                         opacity="0.45"
//                       />
//                     </svg>
//                   </span>{" "}
//                   website.
//                 </h1>
//               </div>

//               {/* Subtext */}
//               <div className="hero-animate" style={{ animationDelay: "0.25s" }}>
//                 <p style={{ color: "#5a5a7a", fontSize: "clamp(0.95rem, 1.8vw, 1.08rem)", lineHeight: 1.8, maxWidth: 540, margin: "0 0 10px" }}>
//                   D2C brands that are scaling need a full-stack growth engine — one that builds authority, drives traffic, converts buyers, and compounds over time.
//                 </p>
//                 <p style={{ color: "#5a5a7a", fontSize: "clamp(0.95rem, 1.8vw, 1.08rem)", lineHeight: 1.8, maxWidth: 540, margin: "0 0 36px" }}>
//                   <strong style={{ color: "#110429", fontWeight: 700 }}>TheLocalHub Media</strong> builds the complete digital infrastructure your brand needs to grow — and keep growing.
//                 </p>
//               </div>

//               {/* Stats */}
//               <div className="hero-animate" style={{ animationDelay: "0.35s" }}>
//                 <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 38 }}>
//                   {STATS.map((s, i) => (
//                     <StatPill key={i} s={s} />
//                   ))}
//                 </div>
//               </div>

//               {/* CTAs */}
//               <div
//   className="hero-animate hero-cta-row"
//   style={{
//     animationDelay: "0.45s",
//     display: "flex",
//     flexWrap: "wrap",
//     gap: 14,
//   }}
// >
//   <a
//     href="https://calendly.com/connect-kushgupta/screening-meeting"
//     target="_blank"
//     rel="noopener noreferrer"
//     className="hero-btn-primary"
//   >
//     Ready For Strategy Call
//     <span style={{ fontSize: "1rem" }}>{"→"}</span>
//   </a>

//   <Link to="/contact" className="hero-btn-secondary">
//     Book A Brand Performance Audit
//   </Link>
// </div>

//             </div>

//             {/* ══ RIGHT — Vertical scroll feature list ══ */}
//             <div className="hero-scroll-col" style={{ height: 420, overflow: "hidden", position: "relative" }}>
//               <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 80, background: "linear-gradient(to bottom, #ffffff, transparent)", zIndex: 2, pointerEvents: "none" }} />
//               <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80, background: "linear-gradient(to top, #ffffff, transparent)", zIndex: 2, pointerEvents: "none" }} />
//               <div className="feat-scroll-inner">
//                 {doubled.map((item, i) => (
//                   <div key={i} className="feat-item">
//                     <span className="feat-arrow">{"→"}</span>
//                     {item}
//                   </div>
//                 ))}
//               </div>
//             </div>

//           </div>

//           {/* Bottom wave into ProblemSection (#1e1e4a) */}
//           <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 5, lineHeight: 0, pointerEvents: "none" }}>
//             <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", width: "100%" }}>
//               <path d="M0,24 C240,48 480,0 720,24 C960,48 1200,0 1440,24 L1440,48 L0,48 Z" fill="#16163f" />
//             </svg>
//           </div>

//         </section>

//         {/* ══ SECTIONS ══ */}
//         <Reveal><ProblemSection /></Reveal>
//         <Reveal delay={50}><GuideSection /></Reveal>
//         <Reveal delay={50}><ResultsSection /></Reveal>
//         <Reveal delay={50}><TestimonialsSection /></Reveal>
//         <Reveal delay={50}><BrandsSection /></Reveal>
//         <Reveal delay={50}><PlanSection /></Reveal>
//         <Reveal delay={50}><ServicesSection /></Reveal>
//         <Reveal delay={50}><StakesSection /></Reveal>
//         <Reveal delay={50}><ContactCTA /></Reveal>
//       </div>
//     </>
//   );
// }





import { useEffect, useRef, useState } from "react";
import BrandsSection from "../components/BrandsSection";
import ContactCTA from "../components/ContactCTA";
import Footer from "../components/Footer";
import GuideSection from "../components/GuideSection";
import PlanSection from "../components/PlanSection";
import ProblemSection from "../components/ProblemSection";
import ResultsSection from "../components/ResultsSection";
import ServicesSection from "../components/ServicesSection";
import StakesSection from "../components/StakesSection";
import TestimonialsSection from "../components/TestimonialsSection";
import Reveal from "../components/Reveal";
import { Link } from "react-router-dom";

const featureItems = [
  "Brand Identity",
  "Content Marketing",
  "Performance Marketing",
  "SEO & AEO",
  "Shopify Growth",
  "Web Development",
  "Paid Ads",
];

const doubled = [...featureItems, ...featureItems];

const STATS = [
  { num: "120", suffix: "+", label: "brands scaled" },
  { num: "98",  suffix: "%", label: "client retention" },
  { num: "4",   suffix: "+", label: "years experience" },
];

/* ── Counter hook ── */
function useCountUp(target, duration = 1800, isVisible = false) {
  const [val, setVal] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!isVisible || started.current) return;
    started.current = true;
    const numeric = parseFloat(String(target).replace(/[^0-9.]/g, ""));
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(eased * numeric));
      if (progress < 1) requestAnimationFrame(tick);
      else setVal(numeric);
    };
    requestAnimationFrame(tick);
  }, [isVisible, target, duration]);

  return val;
}

/* ── Stat pill ── */
function StatPill({ s }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const count = useCountUp(s.num, 1500, visible);

  return (
    <div
      ref={ref}
      className="hero-stat"
      style={{
        /* White pill on blue bg */
        background: "rgba(255,255,255,0.15)",
        border: "1.5px solid rgba(255,255,255,0.35)",
        borderRadius: 12,
        padding: "12px 20px",
        display: "flex",
        alignItems: "center",
        gap: 10,
        backdropFilter: "blur(8px)",
      }}
    >
      <span style={{ fontSize: "1.25rem", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.03em", lineHeight: 1 }}>
        {count}{s.suffix}
      </span>
      <span style={{ fontSize: "0.78rem", fontWeight: 500, color: "rgba(255,255,255,0.75)", lineHeight: 1.3 }}>
        {s.label}
      </span>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');

        @keyframes hero-fade-up {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-animate {
          opacity: 0;
          animation: hero-fade-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards;
        }

        @keyframes scroll-up {
          from { transform: translateY(0); }
          to   { transform: translateY(-50%); }
        }
        .feat-scroll-inner {
          display: flex;
          flex-direction: column;
          animation: scroll-up 14s linear infinite;
        }
        .feat-scroll-inner:hover { animation-play-state: paused; }

        /* Feature pill on blue bg — white/translucent */
        .feat-item {
          padding: 14px 22px;
          margin-bottom: 10px;
          border-radius: 12px;
          font-size: 0.82rem;
          font-weight: 600;
          font-family: 'Poppins', sans-serif;
          letter-spacing: 0.01em;
          white-space: nowrap;
          cursor: default;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: background 0.22s ease, color 0.22s ease, transform 0.2s ease;
          background: rgba(255,255,255,0.15);
          color: #ffffff;
          border: 1px solid rgba(255,255,255,0.28);
          backdrop-filter: blur(6px);
        }
        .feat-item:hover {
          background: #ffffff;
          color: #2096F3;
          transform: translateX(4px);
          border-color: transparent;
          box-shadow: 0 6px 20px rgba(0,0,0,0.12);
        }
        .feat-item:hover .feat-arrow { color: #2096F3; }
        .feat-arrow {
          color: rgba(255,255,255,0.8);
          font-size: 1rem;
          font-weight: 700;
          flex-shrink: 0;
          transition: color 0.22s ease;
        }

        @keyframes dot-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(255,255,255,0.5); }
          50%       { box-shadow: 0 0 0 7px rgba(255,255,255,0); }
        }
        .pulse-dot { animation: dot-pulse 2s ease infinite; }

        .hero-stat {
          transition: transform 0.25s ease;
          cursor: default;
        }
        .hero-stat:hover { transform: translateY(-3px); }

        /* Primary CTA — dark on blue bg */
        .hero-btn-primary {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          background: #16163f;
          color: #fff;
          padding: 15px 30px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 0.9rem;
          border: none;
          cursor: pointer;
          font-family: 'Poppins', sans-serif;
          transition: all 0.3s ease;
          box-shadow: 0 8px 28px rgba(22,22,63,0.35);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
        }
        .hero-btn-primary::before {
          content: "";
          position: absolute;
          width: 20px; height: 20px;
          border-radius: 50%;
          background: #0d5db5;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%) scale(0);
          transition: transform 0.55s cubic-bezier(0.22,1,0.36,1);
          z-index: -1;
        }
        .hero-btn-primary:hover::before {
          transform: translate(-50%, -50%) scale(18);
        }
        .hero-btn-primary:hover {
          color: #fff;
          transform: translateY(-3px);
          box-shadow: 0 16px 40px rgba(22,22,63,0.4);
        }

        /* Secondary CTA — white outline on blue bg */
        .hero-btn-secondary {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          background: transparent;
          color: #ffffff;
          padding: 15px 30px;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.9rem;
          border: 1.5px solid rgba(255,255,255,0.6);
          cursor: pointer;
          font-family: 'Poppins', sans-serif;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
        }
        .hero-btn-secondary::before {
          content: "";
          position: absolute;
          width: 20px; height: 20px;
          border-radius: 50%;
          background: #ffffff;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%) scale(0);
          transition: transform 0.55s cubic-bezier(0.22,1,0.36,1);
          z-index: -1;
        }
        .hero-btn-secondary:hover::before {
          transform: translate(-50%, -50%) scale(18);
        }
        .hero-btn-secondary:hover {
          color: #2096F3;
          border-color: #ffffff;
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.15);
        }

        @keyframes drift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33%       { transform: translate(18px, -22px) scale(1.04); }
          66%       { transform: translate(-12px, 14px) scale(0.97); }
        }
        .hero-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          animation: drift 12s ease-in-out infinite;
        }

        .hero-inner {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 120px 40px 80px;
          display: grid;
          grid-template-columns: 1fr 260px;
          align-items: center;
          gap: 56px;
        }
        @media (max-width: 960px) {
          .hero-inner {
            grid-template-columns: 1fr;
            padding: 100px 28px 64px;
            gap: 40px;
          }
          .hero-scroll-col { display: none !important; }
        }
        @media (max-width: 600px) {
          .hero-inner { padding: 88px 20px 56px; }
          .hero-cta-row { flex-direction: column !important; }
          .hero-cta-row a { width: 100%; justify-content: center; }
        }

        .hero-noise {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          opacity: 0.04;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
        }
      `}</style>

      <div>
        <section
          style={{
            position: "relative",
            minHeight: "100svh",
            display: "flex",
            alignItems: "center",
            fontFamily: "'Poppins', sans-serif",
            /* ── HERO BG: PRIMARY BLUE ── */
            background: "#2096F3",
            overflow: "hidden",
          }}
        >
          <div className="hero-noise" />

          {/* Depth blobs on blue bg */}
          <div className="hero-blob" style={{ width: 560, height: 560, background: "rgba(255,255,255,0.08)", top: -120, right: -80, animationDelay: "0s" }} />
          <div className="hero-blob" style={{ width: 360, height: 360, background: "rgba(22,22,63,0.18)", bottom: -60, left: -80, animationDelay: "-5s" }} />
          <div className="hero-blob" style={{ width: 260, height: 260, background: "rgba(255,255,255,0.06)", top: "40%", left: "42%", animationDelay: "-8s" }} />

          {/* Dot grid top-right — white dots */}
          <div style={{ position: "absolute", top: 60, right: 40, display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 14, opacity: 0.22, pointerEvents: "none", zIndex: 1 }}>
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} style={{ width: 3, height: 3, borderRadius: "50%", background: "#ffffff" }} />
            ))}
          </div>

          {/* Dot grid bottom-left — dark dots */}
          <div style={{ position: "absolute", bottom: 60, left: 40, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14, opacity: 0.14, pointerEvents: "none", zIndex: 1 }}>
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} style={{ width: 3, height: 3, borderRadius: "50%", background: "#16163f" }} />
            ))}
          </div>

          {/* Left accent bar — white on blue */}
          <div style={{ position: "absolute", left: 0, top: "15%", bottom: "15%", width: 3, background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.6) 30%, rgba(255,255,255,0.6) 70%, transparent)", borderRadius: 99, opacity: 0.5, zIndex: 1 }} />

          <div className="hero-inner">

            {/* ══ LEFT CONTENT ══ */}
            <div>

              {/* Badge — white translucent on blue */}
              <div className="hero-animate" style={{ animationDelay: "0.05s" }}>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: "rgba(255,255,255,0.15)",
                  border: "1px solid rgba(255,255,255,0.35)",
                  borderRadius: 999, padding: "8px 18px", marginBottom: 28,
                  backdropFilter: "blur(8px)",
                }}>
                  <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "#ffffff", flexShrink: 0 }} />
                  <span style={{ color: "#ffffff", fontSize: "0.82rem", fontWeight: 600 }}>
                    #1 Digital Human + AI Lead Growth Agency
                  </span>
                </div>
              </div>

              {/* Headline — white on blue */}
              <div className="hero-animate" style={{ animationDelay: "0.15s" }}>
                <h1 style={{
                  fontSize: "clamp(2.4rem, 5vw, 4rem)",
                  fontWeight: 700,
                  color: "#ffffff",
                  lineHeight: 1.08,
                  letterSpacing: "-0.035em",
                  margin: "0 0 22px",
                }}>
                  Your brand deserves
                  <br />
                  more than{" "}
                  <span style={{ color: "#16163f", position: "relative", display: "inline-block" }}>
                    a good-looking
                    {/* Underline wave — dark on blue for contrast */}
                    <svg
                      viewBox="0 0 300 10"
                      style={{ position: "absolute", bottom: -4, left: 0, width: "100%", height: 8 }}
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0,7 Q37,1 75,7 Q112,13 150,7 Q187,1 225,7 Q262,13 300,7"
                        stroke="#16163f"
                        strokeWidth="2.5"
                        fill="none"
                        strokeLinecap="round"
                        opacity="0.6"
                      />
                    </svg>
                  </span>{" "}
                  website.
                </h1>
              </div>

              {/* Subtext — white/translucent on blue */}
              <div className="hero-animate" style={{ animationDelay: "0.25s" }}>
                <p style={{ color: "rgba(255,255,255,0.82)", fontSize: "clamp(0.95rem, 1.8vw, 1.08rem)", lineHeight: 1.8, maxWidth: 540, margin: "0 0 10px" }}>
                  D2C brands that are scaling need a full-stack growth engine — one that builds authority, drives traffic, converts buyers, and compounds over time.
                </p>
                <p style={{ color: "rgba(255,255,255,0.82)", fontSize: "clamp(0.95rem, 1.8vw, 1.08rem)", lineHeight: 1.8, maxWidth: 540, margin: "0 0 36px" }}>
                  <strong style={{ color: "#ffffff", fontWeight: 700 }}>TheLocalHub Media</strong> builds the complete digital infrastructure your brand needs to grow — and keep growing.
                </p>
              </div>

              {/* Stats */}
              <div className="hero-animate" style={{ animationDelay: "0.35s" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 38 }}>
                  {STATS.map((s, i) => (
                    <StatPill key={i} s={s} />
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div
                className="hero-animate hero-cta-row"
                style={{
                  animationDelay: "0.45s",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 14,
                }}
              >
                <a
                  href="https://calendly.com/connect-kushgupta/screening-meeting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-btn-primary"
                >
                  Ready For Strategy Call
                  <span style={{ fontSize: "1rem" }}>{"→"}</span>
                </a>

                <Link to="/contact" className="hero-btn-secondary">
                  Book A Brand Performance Audit
                </Link>
              </div>

            </div>

            {/* ══ RIGHT — Vertical scroll feature list ══ */}
            <div className="hero-scroll-col" style={{ height: 420, overflow: "hidden", position: "relative" }}>
              {/* Fade masks match blue bg */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 80, background: "linear-gradient(to bottom, #2096F3, transparent)", zIndex: 2, pointerEvents: "none" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80, background: "linear-gradient(to top, #2096F3, transparent)", zIndex: 2, pointerEvents: "none" }} />
              <div className="feat-scroll-inner">
                {doubled.map((item, i) => (
                  <div key={i} className="feat-item">
                    <span className="feat-arrow">{"→"}</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom wave into ProblemSection (#16163f) */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 5, lineHeight: 0, pointerEvents: "none" }}>
            <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", width: "100%" }}>
              <path d="M0,24 C240,48 480,0 720,24 C960,48 1200,0 1440,24 L1440,48 L0,48 Z" fill="#16163f" />
            </svg>
          </div>

        </section>

        {/* ══ SECTIONS ══ */}
        <Reveal><ProblemSection /></Reveal>
        <Reveal delay={50}><GuideSection /></Reveal>
        <Reveal delay={50}><ResultsSection /></Reveal>
        <Reveal delay={50}><TestimonialsSection /></Reveal>
        <Reveal delay={50}><BrandsSection /></Reveal>
        <Reveal delay={50}><PlanSection /></Reveal>
        <Reveal delay={50}><ServicesSection /></Reveal>
        <Reveal delay={50}><StakesSection /></Reveal>
        <Reveal delay={50}><ContactCTA /></Reveal>
      </div>
    </>
  );
}





