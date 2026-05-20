
// import { useState, useRef } from "react";
// import SectionHeader from "./SectionHeader";
// import Reveal from "./Reveal";

// import brandImg from "../assets/brand-development.png";
// import contentImg from "../assets/content.png";
// import performanceImg from "../assets/performance.png";
// import onlineImg from "../assets/online.png";
// import ecommerceImg from "../assets/ecommerce.png";
// import paidImg from "../assets/paid.png";
// import seoImg from "../assets/seo.png";
// import socialImg from "../assets/social.png";
// import aeoImg from "../assets/aeo.png";

// import metaBg from "../assets/meta.jpg";
// import googleBg from "../assets/google.jpg";
// import shopifyBg from "../assets/shopify.jpg";
// import openAIBg from "../assets/openAI.jpg";
// import hubspotBg from "../assets/hubspot.jpg";
// import canvaBg from "../assets/canva.jpg";
// import wordpressBg from "../assets/wordpress.jpg";

// /* ---------------- SERVICES ---------------- */
// const SERVICES = [
//   { title: "Brand Development", sub: "Identity & positioning", size: "tall", img: brandImg },
//   { title: "Content Marketing", sub: "Authority at scale", size: "short", img: contentImg },
//   { title: "Performance Marketing", sub: "Paid that converts", size: "tall", img: performanceImg },
//   { title: "Online Marketing", sub: "Full-funnel strategy", size: "short", img: onlineImg },
//   { title: "E-commerce Growth", sub: "Shopify & WordPress", size: "short", img: ecommerceImg },
//   { title: "Paid Marketing", sub: "Ads that convert", size: "tall", img: paidImg },
//   { title: "SEO", sub: "Search dominance", size: "short", img: seoImg },
//   { title: "Social Media Marketing", sub: "Community & reach", size: "short", img: socialImg },
//   { title: "AEO", sub: "AI engine optimisation", size: "short", img: aeoImg },
// ];

// /* ---------------- SERVICE DETAILS ---------------- */
// const SERVICE_DETAILS = {
//   "Brand Development": {
//     title: "Brand Development",
//     img: brandImg,
//     para1:
//       "We craft a strong and memorable brand identity that helps your business stand out in a crowded market.",
//     para2:
//       "From positioning and messaging to visual identity, we build a brand that connects emotionally with your audience and builds long-term trust."
//   },
//   "Content Marketing": {
//     title: "Content Marketing",
//     img: contentImg,
//     para1:
//       "We create strategic content that positions your brand as an authority in your industry.",
//     para2:
//       "Our content drives engagement, builds trust, and converts audiences into loyal customers through storytelling and value-driven messaging."
//   },
//   "Performance Marketing": {
//     title: "Performance Marketing",
//     img: performanceImg,
//     para1:
//       "We run data-driven ad campaigns focused purely on results and ROI.",
//     para2:
//       "Every campaign is optimized for conversions, ensuring maximum leads and revenue at minimum cost."
//   },
//   "Online Marketing": {
//     title: "Online Marketing",
//     img: onlineImg,
//     para1:
//       "We design full-funnel digital marketing strategies tailored to your business goals.",
//     para2:
//       "From awareness to conversion, we ensure your brand reaches the right audience at every stage."
//   },
//   "E-commerce Growth": {
//     title: "E-commerce Growth",
//     img: ecommerceImg,
//     para1:
//       "We help e-commerce brands scale through optimization and marketing systems.",
//     para2:
//       "From Shopify setup to scaling sales, we focus on improving store performance and revenue."
//   },
//   "Paid Marketing": {
//     title: "Paid Marketing",
//     img: paidImg,
//     para1:
//       "We create high-performance Meta and Google ad campaigns.",
//     para2:
//       "Our goal is maximum ROI through smart targeting and optimization."
//   },
//   SEO: {
//     title: "SEO",
//     img: seoImg,
//     para1:
//       "We help your brand rank higher on Google and drive organic traffic.",
//     para2:
//       "Our SEO strategies improve visibility, authority, and long-term search performance."
//   },
//   "Social Media Marketing": {
//     title: "Social Media Marketing",
//     img: socialImg,
//     para1:
//       "We build strong social media presence through engaging content.",
//     para2:
//       "We grow audience, engagement, and conversions through consistent strategy."
//   },
//   AEO: {
//     title: "AEO (Answer Engine Optimization)",
//     img: aeoImg,
//     para1:
//       "We optimize your content for AI search and voice assistants.",
//     para2:
//       "This ensures your brand appears in AI answers, snippets, and future search systems."
//   }
// };

// /* ---------------- TOOLS ---------------- */
// const TOOLS = [
//   { name: "Meta Ads", sub: "Social campaigns", bgImg: metaBg },
//   { name: "Google Ads", sub: "Search & display", bgImg: googleBg },
//   { name: "Shopify", sub: "E-commerce", bgImg: shopifyBg },
//   { name: "OpenAI", sub: "AI automation", bgImg: openAIBg },
//   { name: "HubSpot", sub: "CRM & marketing", bgImg: hubspotBg },
//   { name: "Canva Pro", sub: "Design & creatives", bgImg: canvaBg },
//   { name: "WordPress", sub: "Development", bgImg: wordpressBg },
// ];

// /* ---------------- SERVICE CARD ---------------- */
// function ServiceCard({ s, onClick }) {
//   const [hovered, setHovered] = useState(false);

//   return (
//     <div
//       onClick={onClick}
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       style={{
//         borderRadius: 18,
//         overflow: "hidden",
//         position: "relative",
//         width: "100%",
//         height: "100%",
//         cursor: "pointer",
//         transform: hovered ? "translateY(-6px) scale(1.02)" : "translateY(0)",
//         boxShadow: hovered
//           ? "0 20px 50px rgba(32,150,243,0.25)"
//           : "0 4px 16px rgba(17,4,41,0.08)",
//         border: "1px solid rgba(32,150,243,0.08)",
//         transition: "all 0.35s ease",
//       }}
//     >
//       <img
//         src={s.img}
//         alt={s.title}
//         style={{
//           position: "absolute",
//           inset: 0,
//           width: "100%",
//           height: "100%",
//           objectFit: "cover",
//         }}
//       />

//       {/* ORIGINAL DARK OVERLAY */}
//       <div
//         style={{
//           position: "absolute",
//           inset: 0,
//           background:
//             "linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.15))",
//         }}
//       />

//       <div
//         style={{
//           position: "relative",
//           zIndex: 2,
//           padding: "18px 20px",
//           display: "flex",
//           flexDirection: "column",
//           justifyContent: "flex-end",
//           height: "100%",
//           color: "#fff",
//         }}
//       >
//         <div style={{ fontWeight: 700, fontSize: "1rem" }}>
//           {s.title}
//         </div>

//         <div
//           style={{
//             fontSize: "0.78rem",
//             opacity: 0.88,
//             color: "#E3F2FD",
//             marginTop: 4,
//           }}
//         >
//           {s.sub}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ---------------- TOOLS MARQUEE ---------------- */
// function ToolCard({ tool }) {
//   const [hovered, setHovered] = useState(false);

//   return (
//     <div
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       style={{
//         flex: "0 0 160px",
//         height: 110,
//         borderRadius: 14,
//         overflow: "hidden",
//         position: "relative",
//         cursor: "pointer",
//         transform: hovered ? "translateY(-4px)" : "none",
//         transition: "all 0.25s ease",
//         border: "1px solid rgba(255,255,255,0.08)",
//       }}
//     >
//       <img
//         src={tool.bgImg}
//         alt={tool.name}
//         style={{
//           position: "absolute",
//           inset: 0,
//           width: "100%",
//           height: "100%",
//           objectFit: "cover",
//         }}
//       />

//       {/* ORIGINAL DARK OVERLAY */}
//       <div
//         style={{
//           position: "absolute",
//           inset: 0,
//           background:
//             "linear-gradient(to top, rgba(0,0,0,0.68), rgba(0,0,0,0.12))",
//         }}
//       />

//       <div
//         style={{
//           position: "absolute",
//           bottom: 0,
//           padding: 10,
//           color: "#fff",
//         }}
//       >
//         <div style={{ fontSize: 13, fontWeight: 600 }}>
//           {tool.name}
//         </div>

//         <div
//           style={{
//             fontSize: 11,
//             opacity: 0.8,
//             color: "#E3F2FD",
//           }}
//         >
//           {tool.sub}
//         </div>
//       </div>
//     </div>
//   );
// }

// function ToolsMarquee() {
//   const items = [...TOOLS, ...TOOLS];

//   return (
//     <div style={{ overflow: "hidden" }}>
//       <div
//         style={{
//           display: "flex",
//           gap: 16,
//           width: "max-content",
//           animation: "marqueeScroll 18s linear infinite",
//         }}
//       >
//         {items.map((t, i) => (
//           <ToolCard key={i} tool={t} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default function ServicesSection() {
//   const [activeService, setActiveService] = useState(null);
//   const detailsRef = useRef(null);

//   return (
//     <section
//       style={{
//         background: "#FFFFFF",
//         padding: "80px 20px",
//       }}
//     >
//       <SectionHeader
//         tag="What we do"
//         title="Every lever your brand"
//         highlight="needs to grow."
//         subtitle="No referrals. No hand-offs. One team that owns the full picture."
//       />

//       {/* SERVICES GRID */}
//       <div className="services-grid">
//         {SERVICES.map((s, i) => (
//           <Reveal
//             key={i}
//             delay={i * 80}
//             style={{
//               gridRow: s.size === "tall" ? "span 2" : "span 1",
//               minHeight: s.size === "tall" ? "320px" : "155px",
//             }}
//           >
//             <ServiceCard
//               s={s}
//               onClick={() => {
//                 setActiveService(s.title);

//                 setTimeout(() => {
//                   detailsRef.current?.scrollIntoView({
//                     behavior: "smooth",
//                     block: "start",
//                     inline: "nearest",
//                   });
//                 }, 100);
//               }}
//             />
//           </Reveal>
//         ))}
//       </div>

//       {/* DETAILS */}
//       {activeService && (
//         <Reveal>
//           <div
//             ref={detailsRef}
//             style={{
//               marginTop: 90,
//               maxWidth: 1000,
//               marginInline: "auto",
//               display: "grid",
//               gridTemplateColumns: "1fr 1fr",
//               gap: 40,
//               alignItems: "center",
//               padding: "32px",
//               borderRadius: 28,
//               background: "#110429",
//               color: "#fff",
//               border: "1px solid rgba(32,150,243,0.12)",
//               boxShadow: "0 20px 60px rgba(17,4,41,0.18)",
//             }}
//           >
//             <div>
//               <h2
//                 style={{
//                   fontSize: "2rem",
//                   marginBottom: 15,
//                   color: "#FFFFFF",
//                 }}
//               >
//                 {SERVICE_DETAILS[activeService].title}
//               </h2>

//               <p
//                 style={{
//                   opacity: 0.9,
//                   lineHeight: 1.9,
//                   marginBottom: 12,
//                   color: "#E3F2FD",
//                 }}
//               >
//                 {SERVICE_DETAILS[activeService].para1}
//               </p>

//               <p
//                 style={{
//                   opacity: 0.82,
//                   lineHeight: 1.9,
//                   color: "#D6ECFF",
//                 }}
//               >
//                 {SERVICE_DETAILS[activeService].para2}
//               </p>

//               <button
//                 onClick={() => setActiveService(null)}
//                 style={{
//                   marginTop: 28,
//                   padding: "11px 20px",
//                   borderRadius: 12,
//                   background: "#2096F3",
//                   color: "#fff",
//                   border: "none",
//                   cursor: "pointer",
//                   fontWeight: 600,
//                   boxShadow: "0 10px 24px rgba(32,150,243,0.28)",
//                   transition: "all 0.3s ease",
//                 }}
//               >
//                 Close
//               </button>
//             </div>

//             <div>
//               <img
//                 src={SERVICE_DETAILS[activeService].img}
//                 alt={activeService}
//                 style={{
//                   width: "100%",
//                   height: "350px",
//                   objectFit: "cover",
//                   borderRadius: 22,
//                   border: "1px solid rgba(255,255,255,0.08)",
//                 }}
//               />
//             </div>
//           </div>
//         </Reveal>
//       )}

//       {/* TOOLS */}
//       <Reveal delay={200}>
//         <div style={{ marginTop: 60, textAlign: "center" }}>
//           <p
//             style={{
//               marginBottom: 20,
//               color: "#5B6B88",
//               letterSpacing: "0.08em",
//               fontWeight: 500,
//             }}
//           >
//             Tools we use
//           </p>

//           <ToolsMarquee />
//         </div>
//       </Reveal>

//       <style>{`
//         @keyframes marqueeScroll {
//           0% { transform: translateX(0); }
//           100% { transform: translateX(-50%); }
//         }

//         .services-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           grid-auto-rows: 160px;
//           gap: 18px;
//           max-width: 1040px;
//           margin: 0 auto;
//         }

//         @media (max-width: 900px) {
//           .services-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         @media (max-width: 600px) {
//           .services-grid {
//             gap: 14px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }






import { useState, useRef } from "react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

import brandImg from "../assets/brand-development.png";
import contentImg from "../assets/content.png";
import performanceImg from "../assets/performance.png";
import onlineImg from "../assets/online.png";
import ecommerceImg from "../assets/ecommerce.png";
import paidImg from "../assets/paid.png";
import seoImg from "../assets/seo.png";
import socialImg from "../assets/social.png";
import aeoImg from "../assets/aeo.png";

import metaBg from "../assets/meta.jpg";
import googleBg from "../assets/google.jpg";
import shopifyBg from "../assets/shopify.jpg";
import openAIBg from "../assets/openAI.jpg";
import hubspotBg from "../assets/hubspot.jpg";
import canvaBg from "../assets/canva.jpg";
import wordpressBg from "../assets/wordpress.jpg";

/* ---------------- SERVICES ---------------- */
const SERVICES = [
  { title: "Brand Development", sub: "Identity & positioning", size: "tall", img: brandImg },
  { title: "Content Marketing", sub: "Authority at scale", size: "short", img: contentImg },
  { title: "Performance Marketing", sub: "Paid that converts", size: "tall", img: performanceImg },
  { title: "Online Marketing", sub: "Full-funnel strategy", size: "short", img: onlineImg },
  { title: "E-commerce Growth", sub: "Shopify & WordPress", size: "short", img: ecommerceImg },
  { title: "Paid Marketing", sub: "Ads that convert", size: "tall", img: paidImg },
  { title: "SEO", sub: "Search dominance", size: "short", img: seoImg },
  { title: "Social Media Marketing", sub: "Community & reach", size: "short", img: socialImg },
  { title: "AEO", sub: "AI engine optimisation", size: "short", img: aeoImg },
];

/* ---------------- SERVICE DETAILS ---------------- */
const SERVICE_DETAILS = {
  "Brand Development": {
    title: "Brand Development",
    img: brandImg,
    para1:
      "We craft a strong and memorable brand identity that helps your business stand out in a crowded market.",
    para2:
      "From positioning and messaging to visual identity, we build a brand that connects emotionally with your audience and builds long-term trust.",
  },
  "Content Marketing": {
    title: "Content Marketing",
    img: contentImg,
    para1:
      "We create strategic content that positions your brand as an authority in your industry.",
    para2:
      "Our content drives engagement, builds trust, and converts audiences into loyal customers through storytelling and value-driven messaging.",
  },
  "Performance Marketing": {
    title: "Performance Marketing",
    img: performanceImg,
    para1:
      "We run data-driven ad campaigns focused purely on results and ROI.",
    para2:
      "Every campaign is optimized for conversions, ensuring maximum leads and revenue at minimum cost.",
  },
  "Online Marketing": {
    title: "Online Marketing",
    img: onlineImg,
    para1:
      "We design full-funnel digital marketing strategies tailored to your business goals.",
    para2:
      "From awareness to conversion, we ensure your brand reaches the right audience at every stage.",
  },
  "E-commerce Growth": {
    title: "E-commerce Growth",
    img: ecommerceImg,
    para1:
      "We help e-commerce brands scale through optimization and marketing systems.",
    para2:
      "From Shopify setup to scaling sales, we focus on improving store performance and revenue.",
  },
  "Paid Marketing": {
    title: "Paid Marketing",
    img: paidImg,
    para1:
      "We create high-performance Meta and Google ad campaigns.",
    para2:
      "Our goal is maximum ROI through smart targeting and optimization.",
  },
  SEO: {
    title: "SEO",
    img: seoImg,
    para1:
      "We help your brand rank higher on Google and drive organic traffic.",
    para2:
      "Our SEO strategies improve visibility, authority, and long-term search performance.",
  },
  "Social Media Marketing": {
    title: "Social Media Marketing",
    img: socialImg,
    para1:
      "We build strong social media presence through engaging content.",
    para2:
      "We grow audience, engagement, and conversions through consistent strategy.",
  },
  AEO: {
    title: "AEO (Answer Engine Optimization)",
    img: aeoImg,
    para1:
      "We optimize your content for AI search and voice assistants.",
    para2:
      "This ensures your brand appears in AI answers, snippets, and future search systems.",
  },
};

/* ---------------- TOOLS ---------------- */
const TOOLS = [
  { name: "Meta Ads", sub: "Social campaigns", bgImg: metaBg },
  { name: "Google Ads", sub: "Search & display", bgImg: googleBg },
  { name: "Shopify", sub: "E-commerce", bgImg: shopifyBg },
  { name: "OpenAI", sub: "AI automation", bgImg: openAIBg },
  { name: "HubSpot", sub: "CRM & marketing", bgImg: hubspotBg },
  { name: "Canva Pro", sub: "Design & creatives", bgImg: canvaBg },
  { name: "WordPress", sub: "Development", bgImg: wordpressBg },
];

/* ---------------- SERVICE CARD ---------------- */
function ServiceCard({ s, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 18,
        overflow: "hidden",
        position: "relative",
        width: "100%",
        height: "100%",
        cursor: "pointer",
        transform: hovered
          ? "translateY(-6px) scale(1.02)"
          : "translateY(0)",
        boxShadow: hovered
          ? "0 20px 50px rgba(32,150,243,0.30)"
          : "0 4px 16px rgba(0,0,0,0.20)",
        border: hovered
          ? "1px solid rgba(32,150,243,0.35)"
          : "1px solid rgba(255,255,255,0.08)",
        transition: "all 0.35s ease",
      }}
    >
      <img
        src={s.img}
        alt={s.title}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.20))",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "18px 20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          height: "100%",
          color: "#fff",
        }}
      >
        <div style={{ fontWeight: 700, fontSize: "1rem" }}>
          {s.title}
        </div>

        <div
          style={{
            fontSize: "0.78rem",
            opacity: 0.88,
            color: "#E3F2FD",
            marginTop: 4,
          }}
        >
          {s.sub}
        </div>
      </div>
    </div>
  );
}

/* ---------------- TOOLS CARD ---------------- */
function ToolCard({ tool }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: "0 0 160px",
        height: 110,
        borderRadius: 14,
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
        transform: hovered ? "translateY(-4px)" : "none",
        transition: "all 0.25s ease",
        border: hovered
          ? "1px solid rgba(32,150,243,0.35)"
          : "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <img
        src={tool.bgImg}
        alt={tool.name}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.15))",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          padding: 10,
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 600 }}>
          {tool.name}
        </div>

        <div
          style={{
            fontSize: 11,
            opacity: 0.8,
            color: "#E3F2FD",
          }}
        >
          {tool.sub}
        </div>
      </div>
    </div>
  );
}

/* ---------------- MARQUEE ---------------- */
function ToolsMarquee() {
  const items = [...TOOLS, ...TOOLS];

  return (
    <div style={{ overflow: "hidden" }}>
      <div
        style={{
          display: "flex",
          gap: 16,
          width: "max-content",
          animation: "marqueeScroll 18s linear infinite",
        }}
      >
        {items.map((t, i) => (
          <ToolCard key={i} tool={t} />
        ))}
      </div>
    </div>
  );
}

/* ---------------- MAIN ---------------- */
export default function ServicesSection({ theme = "dark" }) {
  const [activeService, setActiveService] = useState(null);
  const detailsRef = useRef(null);

  const isLight = theme === "light";

  const bgColor = isLight ? "#ffffff" : "#16163f";
  const cardBg = isLight
    ? "rgba(32,150,243,0.04)"
    : "rgba(255,255,255,0.06)";
  const textColor = isLight ? "#16163f" : "#ffffff";
  const subText = isLight
    ? "rgba(22,22,63,0.65)"
    : "#E3F2FD";

  const borderColor = isLight
    ? "1px solid rgba(32,150,243,0.12)"
    : "1px solid rgba(32,150,243,0.20)";

  return (
    <section
      style={{
        background: bgColor,
        padding: "80px 20px",
      }}
    >
      <SectionHeader
        theme={isLight ? "light" : "dark"}
        tag="What we do"
        title="Every lever your brand"
        highlight="needs to grow."
        subtitle="No referrals. No hand-offs. One team that owns the full picture."
      />

      {/* SERVICES GRID */}
      <div className="services-grid">
        {SERVICES.map((s, i) => (
          <Reveal
            key={i}
            delay={i * 80}
            style={{
              gridRow: s.size === "tall" ? "span 2" : "span 1",
              minHeight: s.size === "tall" ? "320px" : "155px",
            }}
          >
            <ServiceCard
              s={s}
              onClick={() => {
                setActiveService(s.title);

                setTimeout(() => {
                  detailsRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }, 100);
              }}
            />
          </Reveal>
        ))}
      </div>

      {/* DETAILS */}
      {activeService && (
        <Reveal>
          <div
            ref={detailsRef}
            style={{
              marginTop: 90,
              maxWidth: 1000,
              marginInline: "auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 40,
              alignItems: "center",
              padding: "32px",
              borderRadius: 28,
              background: cardBg,
              color: textColor,
              border: borderColor,
              boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: "2rem",
                  marginBottom: 15,
                  color: textColor,
                }}
              >
                {SERVICE_DETAILS[activeService].title}
              </h2>

              <p
                style={{
                  opacity: 0.85,
                  lineHeight: 1.9,
                  marginBottom: 12,
                  color: subText,
                }}
              >
                {SERVICE_DETAILS[activeService].para1}
              </p>

              <p
                style={{
                  opacity: 0.75,
                  lineHeight: 1.9,
                  color: subText,
                }}
              >
                {SERVICE_DETAILS[activeService].para2}
              </p>

              <button
                onClick={() => setActiveService(null)}
                style={{
                  marginTop: 28,
                  padding: "11px 20px",
                  borderRadius: 12,
                  background: "#2096F3",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Close
              </button>
            </div>

            <div>
              <img
                src={SERVICE_DETAILS[activeService].img}
                alt={activeService}
                style={{
                  width: "100%",
                  height: "350px",
                  objectFit: "cover",
                  borderRadius: 22,
                  border: isLight
                    ? "1px solid rgba(32,150,243,0.10)"
                    : "1px solid rgba(255,255,255,0.10)",
                }}
              />
            </div>
          </div>
        </Reveal>
      )}

      {/* TOOLS */}
      <Reveal delay={200}>
        <div style={{ marginTop: 60, textAlign: "center" }}>
          <p
            style={{
              marginBottom: 20,
              color: isLight
                ? "rgba(22,22,63,0.55)"
                : "rgba(255,255,255,0.50)",
              letterSpacing: "0.08em",
              fontWeight: 500,
            }}
          >
            Tools we use
          </p>

          <ToolsMarquee />
        </div>
      </Reveal>

      <style>{`
        @keyframes marqueeScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 160px;
          gap: 18px;
          max-width: 1040px;
          margin: 0 auto;
        }

        @media (max-width: 900px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {

          .services-grid {
            grid-template-columns: 1fr;
          }

          .services-grid > * {
            min-height: 220px !important;
            grid-row: span 1 !important;
          }
        }
      `}</style>
    </section>
  );
}