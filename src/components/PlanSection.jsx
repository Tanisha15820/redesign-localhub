


// import { useEffect, useRef } from "react";
// import SectionHeader from "./SectionHeader";

// const AuditIcon = () => (
//   <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1D4ED8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M9 11l3 3L22 4" />
//     <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
//   </svg>
// );
// const BuildIcon = () => (
//   <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
//   </svg>
// );
// const GrowIcon = () => (
//   <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
//     <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
//     <polyline points="16 7 22 7 22 13" />
//   </svg>
// );

// const steps = [
//   {
//     icon: <AuditIcon />,
//     tag: "Audit",
//     title: "We audit your entire digital ecosystem",
//     desc: "Brand, website, SEO, AEO, content, ads — we map exactly where you're losing ground and where the real opportunity is hiding.",
//     pills: ["Brand health", "Website review", "SEO & AEO gaps", "Content audit", "Paid ads analysis"],
//     colors: {
//       tag: "bg-blue-50 text-blue-800",
//       iconHover: "group-hover:bg-blue-50 group-hover:border-blue-400",
//       pillHover: "group-hover:border-blue-300 group-hover:text-blue-800",
//       line: "group-hover:bg-blue-200",
//     },
//   },
//   {
//     icon: <BuildIcon />,
//     tag: "Build",
//     title: "We build the infrastructure for scale",
//     desc: "Performance-grade Shopify or WordPress builds, content that ranks on Google and AI engines, and ads engineered to convert — not just spend.",
//     pills: ["Shopify & WordPress", "Rank-ready content", "Conversion-led ads", "AI engine optimisation"],
//     colors: {
//       tag: "bg-emerald-50 text-emerald-800",
//       iconHover: "group-hover:bg-emerald-50 group-hover:border-emerald-400",
//       pillHover: "group-hover:border-emerald-300 group-hover:text-emerald-800",
//       line: "group-hover:bg-emerald-200",
//     },
//   },
//   {
//     icon: <GrowIcon />,
//     tag: "Grow",
//     title: "We compound your growth month over month",
//     desc: "SEO, AEO, performance marketing, and brand — all working together, all measured, all improving. Growth that builds on itself.",
//     pills: ["Monthly reporting", "SEO compounding", "Performance marketing", "Brand momentum"],
//     colors: {
//       tag: "bg-violet-50 text-violet-800",
//       iconHover: "group-hover:bg-violet-50 group-hover:border-violet-400",
//       pillHover: "group-hover:border-violet-300 group-hover:text-violet-800",
//       line: "group-hover:bg-violet-200",
//     },
//   },
// ];

// function useStepReveal(ref, lineRef, index) {
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;

//     const obs = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setTimeout(() => {
//             el.style.opacity = "1";
//             el.style.transform = "translateY(0px) scale(1)";
//           }, index * 150);
//           if (lineRef?.current) {
//             setTimeout(() => {
//               lineRef.current.style.transform = "translateX(-50%) scaleY(1)";
//             }, 300 + index * 150);
//           }
//         } else {
//           el.style.opacity = "0";
//           el.style.transform = "translateY(60px) scale(0.97)";
//           if (lineRef?.current) {
//             lineRef.current.style.transform = "translateX(-50%) scaleY(0)";
//           }
//         }
//       },
//       { threshold: 0.1 }
//     );

//     obs.observe(el);
//     return () => obs.disconnect();
//   }, [ref, lineRef, index]);
// }

// function Step({ step, index, isLast }) {
//   const ref     = useRef(null);
//   const lineRef = useRef(null);

//   useStepReveal(ref, isLast ? null : lineRef, index);

//   return (
//     <div
//       ref={ref}
//       className="group grid"
//       style={{
//         gridTemplateColumns: "96px minmax(0,1fr)",
//         gap: "0 2.5rem",
//         opacity: 0,
//         transform: "translateY(60px) scale(0.97)",
//         transition: "opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1)",
//         willChange: "opacity, transform",
//       }}
//     >
//       {/* Icon column */}
//       <div className="flex flex-col items-center pt-1 relative">
//         <div
//           className={`w-20 h-20 rounded-full border-2 border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-center relative z-10 transition-all duration-300 ${step.colors.iconHover} group-hover:scale-110 shadow-sm`}
//         >
//           {step.icon}
//         </div>
//         {!isLast && (
//           <div
//             ref={lineRef}
//             className={`absolute w-px bg-[#E2E8F0] transition-colors duration-300 ${step.colors.line}`}
//             style={{
//               left: "50%",
//               transform: "translateX(-50%) scaleY(0)",
//               transformOrigin: "top",
//               top: "84px",
//               bottom: "-48px",
//               transition: "transform 0.5s ease, background-color 0.3s ease",
//             }}
//           />
//         )}
//       </div>

//       {/* Content */}
//       <div className="pb-16">
//         <span
//           className={`inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase px-3 py-1 rounded-full mb-5 transition-transform duration-200 group-hover:translate-x-1 ${step.colors.tag}`}
//         >
//           {step.tag}
//         </span>
//         <h3 className="text-[24px] md:text-[28px] font-semibold text-[#16163f] leading-snug mb-4">
//           {step.title}
//         </h3>
//         <p className="text-[15px] text-[#6B6B8A] leading-relaxed mb-7 max-w-xl">
//           {step.desc}
//         </p>
//         <div className="flex flex-wrap gap-3">
//           {step.pills.map((pill) => (
//             <span
//               key={pill}
//               className={`text-xs text-[#6B6B8A] border border-[#E2E8F0] rounded-full px-4 py-2 bg-white transition-all duration-200 cursor-default hover:-translate-y-0.5 ${step.colors.pillHover}`}
//             >
//               {pill}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function PlanSection() {
//   return (
//     <section className="py-24 px-6" style={{ background: "#ffffff" }}>
//       <div className="max-w-6xl mx-auto">

//         <div className="max-w-6xl mx-auto">
//           <SectionHeader
//             theme="light"
//             tag="The plan"
//             title="A complete growth system"
//             highlight="built in three moves."
//           />
//         </div>

//         <div className="relative">
//           {steps.map((step, i) => (
//             <Step key={step.tag} step={step} index={i} isLast={i === steps.length - 1} />
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }





import { useEffect, useRef } from "react";
import SectionHeader from "./SectionHeader";

const AuditIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1D4ED8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11l3 3L22 4" />
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
  </svg>
);
const BuildIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);
const GrowIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);

const steps = [
  {
    icon: <AuditIcon />,
    tag: "Audit",
    title: "We audit your entire digital ecosystem",
    desc: "Brand, website, SEO, AEO, content, ads — we map exactly where you're losing ground and where the real opportunity is hiding.",
    pills: ["Brand health", "Website review", "SEO & AEO gaps", "Content audit", "Paid ads analysis"],
    colors: {
      tag: "bg-blue-50 text-blue-800",
      iconHover: "group-hover:bg-blue-50 group-hover:border-blue-400",
      pillHover: "group-hover:border-blue-300 group-hover:text-blue-800",
      line: "group-hover:bg-blue-200",
    },
  },
  {
    icon: <BuildIcon />,
    tag: "Build",
    title: "We build the infrastructure for scale",
    desc: "Performance-grade Shopify or WordPress builds, content that ranks on Google and AI engines, and ads engineered to convert — not just spend.",
    pills: ["Shopify & WordPress", "Rank-ready content", "Conversion-led ads", "AI engine optimisation"],
    colors: {
      tag: "bg-emerald-50 text-emerald-800",
      iconHover: "group-hover:bg-emerald-50 group-hover:border-emerald-400",
      pillHover: "group-hover:border-emerald-300 group-hover:text-emerald-800",
      line: "group-hover:bg-emerald-200",
    },
  },
  {
    icon: <GrowIcon />,
    tag: "Grow",
    title: "We compound your growth month over month",
    desc: "SEO, AEO, performance marketing, and brand — all working together, all measured, all improving. Growth that builds on itself.",
    pills: ["Monthly reporting", "SEO compounding", "Performance marketing", "Brand momentum"],
    colors: {
      tag: "bg-violet-50 text-violet-800",
      iconHover: "group-hover:bg-violet-50 group-hover:border-violet-400",
      pillHover: "group-hover:border-violet-300 group-hover:text-violet-800",
      line: "group-hover:bg-violet-200",
    },
  },
];

function useStepReveal(ref, lineRef, index) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0px) scale(1)";
          }, index * 150);
          if (lineRef?.current) {
            setTimeout(() => {
              lineRef.current.style.transform = "translateX(-50%) scaleY(1)";
            }, 300 + index * 150);
          }
        } else {
          el.style.opacity = "0";
          el.style.transform = "translateY(60px) scale(0.97)";
          if (lineRef?.current) {
            lineRef.current.style.transform = "translateX(-50%) scaleY(0)";
          }
        }
      },
      { threshold: 0.1 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, lineRef, index]);
}

function Step({ step, index, isLast }) {
  const ref     = useRef(null);
  const lineRef = useRef(null);

  useStepReveal(ref, isLast ? null : lineRef, index);

  return (
    <div
      ref={ref}
      className="group grid"
      style={{
        gridTemplateColumns: "96px minmax(0,1fr)",
        gap: "0 2.5rem",
        opacity: 0,
        transform: "translateY(60px) scale(0.97)",
        transition: "opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1)",
        willChange: "opacity, transform",
      }}
    >
      {/* Icon column */}
      <div className="flex flex-col items-center pt-1 relative">
        <div
          className={`w-20 h-20 rounded-full border-2 border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-center relative z-10 transition-all duration-300 ${step.colors.iconHover} group-hover:scale-110 shadow-sm`}
        >
          {step.icon}
        </div>
        {!isLast && (
          <div
            ref={lineRef}
            className={`absolute w-px bg-[#E2E8F0] transition-colors duration-300 ${step.colors.line}`}
            style={{
              left: "50%",
              transform: "translateX(-50%) scaleY(0)",
              transformOrigin: "top",
              top: "84px",
              bottom: "-48px",
              transition: "transform 0.5s ease, background-color 0.3s ease",
            }}
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-16">
        <span
          className={`inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase px-3 py-1 rounded-full mb-5 transition-transform duration-200 group-hover:translate-x-1 ${step.colors.tag}`}
        >
          {step.tag}
        </span>
        <h3 className="text-[24px] md:text-[28px] font-semibold text-[#16163f] leading-snug mb-4">
          {step.title}
        </h3>
        <p className="text-[15px] text-[#6B6B8A] leading-relaxed mb-7 max-w-xl">
          {step.desc}
        </p>
        <div className="flex flex-wrap gap-3">
          {step.pills.map((pill) => (
            <span
              key={pill}
              className={`text-xs text-[#6B6B8A] border border-[#E2E8F0] rounded-full px-4 py-2 bg-white transition-all duration-200 cursor-default hover:-translate-y-0.5 ${step.colors.pillHover}`}
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PlanSection() {
  return (
    <section className="py-24 px-6" style={{ background: "#ffffff" }}>
      <div className="max-w-6xl mx-auto">

        <div className="max-w-6xl mx-auto">
          <SectionHeader
            theme="light"
            tag="The plan"
            title="A complete growth system"
            highlight="built in three moves."
          />
        </div>

        <div className="relative">
          {steps.map((step, i) => (
            <Step key={step.tag} step={step} index={i} isLast={i === steps.length - 1} />
          ))}
        </div>

      </div>
    </section>
  );
}