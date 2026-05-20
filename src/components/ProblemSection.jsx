import { useState } from "react";
import onlineImg from "../assets/online.png";
import socialImg from "../assets/social.png";
import performanceImg from "../assets/performance.png";
import brandImg from "../assets/brand-development.png";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

const PROBLEMS = [
  {
    img: onlineImg,
    title: "You run ads",
    desc: "but your landing page doesn't convert.",
    badge: "Low ROAS",
    badgeColor: "#22c55e",
  },
  {
    img: socialImg,
    title: "You publish content",
    desc: "but no one finds it on Google or AI search.",
    badge: "0 Rankings",
    badgeColor: "#f59e0b",
  },
  {
    img: performanceImg,
    title: "You have a website",
    desc: "but it's slow, unbranded, and leaking revenue.",
    badge: "High Bounce",
    badgeColor: "#a855f7",
  },
  {
    img: brandImg,
    title: "You have a brand",
    desc: "but it doesn't speak to the right buyer.",
    badge: "No Connect",
    badgeColor: "var(--primary)",
  },
];

export default function ProblemSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

        .prob-section {
          background: var(--dark);
          padding: 100px 24px 110px;
          font-family: 'Poppins', sans-serif;
          overflow: hidden;
          position: relative;
        }

        .prob-row {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          gap: 20px;
          margin-top: 70px;
        }

        .prob-node {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex: 1;
          opacity: 0;
          transform: translateY(40px) scale(0.95);
          animation: nodeIn 0.9s ease forwards;
        }

        @keyframes nodeIn {
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .prob-node:nth-child(1) { animation-delay: 0.1s; }
        .prob-node:nth-child(2) { animation-delay: 0.25s; }
        .prob-node:nth-child(3) { animation-delay: 0.4s; }
        .prob-node:nth-child(4) { animation-delay: 0.55s; }

        .prob-img-wrapper {
          width: 185px;
          height: 185px;
          border-radius: 50%;
          padding: 6px;
          background: radial-gradient(circle at top left, #1e1e4a, var(--dark));
          box-shadow: 0 18px 45px rgba(0,0,0,0.35);
          position: relative;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          animation: float 4s ease-in-out infinite;
        }

        @keyframes float {
          0%,100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .prob-img-wrapper:hover {
          transform: translateY(-8px) scale(1.08);
          box-shadow: 0 35px 70px rgba(32,150,243,0.25);
        }

        .prob-img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
        }

        .prob-img-wrapper::before {
          content: "";
          position: absolute;
          inset: 10px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(32,150,243,0.15),
            transparent 70%
          );
          animation: glow 3s ease-in-out infinite;
        }

        @keyframes glow {
          0%,100% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
        }

        .prob-ring-outer,
        .prob-ring-inner {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          opacity: 1;
          filter: drop-shadow(0 0 6px var(--ring-color));
        }

        .prob-ring-outer {
          width: 240px;
          height: 240px;
          border: 2px dashed var(--ring-color);
          top: -28px;
          left: -28px;
          animation: spin 16s linear infinite;
        }

        .prob-ring-inner {
          width: 210px;
          height: 210px;
          border: 2px dashed var(--ring-color);
          top: -12px;
          left: -12px;
          animation: spin-rev 10s linear infinite;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes spin-rev {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(-360deg);
          }
        }

        .prob-badge {
          position: absolute;
          bottom: -8px;
          right: -10px;
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 800;
          color: var(--dark);
          text-transform: uppercase;
          animation: pop 2s ease infinite alternate;
        }

        @keyframes pop {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(1.08);
          }
        }

        .prob-title {
          margin-top: 26px;
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--white);
        }

        .prob-desc {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.55);
          max-width: 180px;
          line-height: 1.6;
        }

        .bottom-text {
          text-align: center;
          margin-top: 80px;
        }

        .bottom-main {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--white);
        }

        .pill {
          display: inline-flex;
          margin-top: 22px;
          padding: 12px 28px;
          border-radius: 999px;
          background: linear-gradient(135deg, var(--primary), #1a6fd4);
          color: var(--white);
          font-weight: 700;
          font-size: 0.95rem;
          box-shadow: 0 8px 24px rgba(32,150,243,0.30);
        }

        @media (max-width: 820px) {
          .prob-row {
            flex-direction: column;
            gap: 50px;
            align-items: center;
          }
        }
      `}</style>

      <section className="prob-section">
        <Reveal>
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              tag="The Problem"
              title="Most D2C brands are"
              highlight="losing money"
              endText="on their digital presence."
              subtitle="Not because they're not working hard enough. Because they're working in silos."
            />
          </div>
        </Reveal>

        <div className="prob-row">
          {PROBLEMS.map((item, i) => (
            <div
              key={i}
              className="prob-node"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div
                style={{
                  position: "relative",
                  width: 185,
                  height: 185,
                  "--ring-color": item.badgeColor,
                }}
              >
                <div className="prob-ring-outer" />
                <div className="prob-ring-inner" />

                <div className="prob-img-wrapper">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="prob-img"
                  />
                </div>

                <div
                  className="prob-badge"
                  style={{ background: item.badgeColor }}
                >
                  {item.badge}
                </div>
              </div>

              <p className="prob-title">{item.title}</p>
              <p className="prob-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        <Reveal>
          <div className="bottom-text">
            <div className="bottom-main">
              The brands winning in 2025 don't fix problems one by one.
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <div className="pill">
                They build systems — and so do we.
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}