

// import { useRef, useEffect } from "react";
// import metalImg from "../assets/metal-supermarket.png";
// import vosImg from "../assets/vos-motors.png";
// import flanneljaxImg from "../assets/flannel-jax.jpg";
// import anaImg from "../assets/ana-karina.jpg";
// import leitzImg from "../assets/leitz.jpg";
// import ghouseImg from "../assets/ghouse.png";
// import googleImg from "../assets/google.jpg";
// import lambtonImg from "../assets/lambton.png";
// import SectionHeader from "./SectionHeader";

// const CARDS = [
//   {
//     id: "metal",
//     name: "Metal Supermarkets",
//     category: "Industrial",
//     image: metalImg,
//     desc: "Global supplier of small-quantity metals for businesses and individuals.",
//   },
//   {
//     id: "vos",
//     name: "Vos Motors",
//     category: "Automotive",
//     image: vosImg,
//     desc: "Premium automotive solutions focused on performance and reliability.",
//   },
//   {
//     id: "flanneljax",
//     name: "FlannelJax",
//     category: "Entertainment",
//     image: flanneljaxImg,
//     desc: "Experiential entertainment brand redefining social gaming.",
//   },
//   {
//     id: "ana",
//     name: "Ana Karina Balloons",
//     category: "Events & Decor",
//     image: anaImg,
//     desc: "Creative balloon styling for luxury events and celebrations.",
//   },
//   {
//     id: "leitz",
//     name: "Leitz Tooling Systems",
//     category: "Manufacturing",
//     image: leitzImg,
//     desc: "Advanced precision tooling solutions for industrial applications.",
//   },
//   {
//     id: "ghouse",
//     name: "Ghouse Apparel",
//     category: "Fashion",
//     image: ghouseImg,
//     desc: "Modern apparel brand focused on quality and style.",
//   },
//   {
//     id: "google",
//     name: "Google",
//     category: "Technology",
//     image: googleImg,
//     desc: "Worked on campaigns aligned with global digital ecosystems.",
//   },
//   {
//     id: "lambton",
//     name: "Lambton College",
//     category: "Education",
//     image: lambtonImg,
//     desc: "Applied science & technology institution with global reach.",
//   },
// ];

// export default function BrandsSection() {
//   const trackRef = useRef(null);
//   const offsetRef = useRef(0);
//   const rafRef = useRef(null);
//   const pausedRef = useRef(false);

//   const isDraggingRef = useRef(false);
//   const dragStartXRef = useRef(0);
//   const dragStartOffsetRef = useRef(0);

//   const headerRef = useRef(null);
//   const trackWrapRef = useRef(null);

//   const allCards = [...CARDS, ...CARDS];

//   /* AUTO SCROLL */
//   useEffect(() => {
//     const track = trackRef.current;
//     if (!track) return;

//     const speed = window.innerWidth < 768 ? 0.45 : 0.7;

//     const animate = () => {
//       if (!pausedRef.current && !isDraggingRef.current) {
//         const halfWidth = track.scrollWidth / 2;

//         offsetRef.current += speed;

//         if (offsetRef.current >= halfWidth) {
//           offsetRef.current -= halfWidth;
//         }

//         track.style.transform = `translateX(${-offsetRef.current}px)`;
//       }

//       rafRef.current = requestAnimationFrame(animate);
//     };

//     rafRef.current = requestAnimationFrame(animate);

//     return () => cancelAnimationFrame(rafRef.current);
//   }, []);

//   /* HEADER REVEAL */
//   useEffect(() => {
//     const el = headerRef.current;
//     if (!el) return;

//     const obs = new IntersectionObserver(([entry]) => {
//       if (entry.isIntersecting) {
//         el.style.opacity = "1";
//         el.style.transform = "translateY(0) scale(1)";
//       } else {
//         el.style.opacity = "0";
//         el.style.transform = "translateY(60px) scale(0.97)";
//       }
//     });

//     obs.observe(el);
//     return () => obs.disconnect();
//   }, []);

//   /* TRACK REVEAL */
//   useEffect(() => {
//     const el = trackWrapRef.current;
//     if (!el) return;

//     const obs = new IntersectionObserver(([entry]) => {
//       if (entry.isIntersecting) {
//         el.style.opacity = "1";
//         el.style.transform = "translateY(0) scale(1)";
//       } else {
//         el.style.opacity = "0";
//         el.style.transform = "translateY(60px) scale(0.97)";
//       }
//     });

//     obs.observe(el);
//     return () => obs.disconnect();
//   }, []);

//   const handleMouseEnter = () => {
//     pausedRef.current = true;
//   };

//   const handleMouseLeave = () => {
//     pausedRef.current = false;
//     isDraggingRef.current = false;
//   };

//   const handleMouseDown = (e) => {
//     isDraggingRef.current = true;
//     dragStartXRef.current = e.clientX;
//     dragStartOffsetRef.current = offsetRef.current;
//   };

//   const handleMouseMove = (e) => {
//     if (!isDraggingRef.current) return;

//     const track = trackRef.current;
//     const halfWidth = track.scrollWidth / 2;

//     let newOffset =
//       dragStartOffsetRef.current +
//       (dragStartXRef.current - e.clientX);

//     if (newOffset < 0) newOffset += halfWidth;
//     if (newOffset >= halfWidth) newOffset -= halfWidth;

//     offsetRef.current = newOffset;
//     track.style.transform = `translateX(${-newOffset}px)`;
//   };

//   const handleMouseUp = () => {
//     isDraggingRef.current = false;
//   };

//   const revealStyle = {
//     opacity: 0,
//     transform: "translateY(60px) scale(0.97)",
//     transition:
//       "opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1)",
//     willChange: "opacity, transform",
//   };

//   return (
//     <>
//       <style>{`
//         .bs-section {
//           width: 100%;
//           background: #ffffff;
//           padding: 90px 20px 70px;
//           box-sizing: border-box;
//           overflow: hidden;
//           font-family: 'Poppins', sans-serif;
//         }

//         .bs-track-outer {
//           position: relative;
//           overflow-x: hidden;
//           width: 100%;
//           margin-top: 40px;
//         }

//         .bs-track {
//           display: flex;
//           gap: 24px;
//           width: max-content;
//           cursor: grab;
//           padding: 10px 0;
//         }

//         .bs-track:active {
//           cursor: grabbing;
//         }

//         .bs-card {
//           flex: 0 0 320px;
//           height: 380px;
//           background: #f5fbff;
//           border-radius: 22px;
//           overflow: hidden;
//           border: 1px solid rgba(17,4,41,0.08);
//           box-shadow: 0 10px 30px rgba(17,4,41,0.05);
//           transition: all 0.35s ease;
//         }

//         .bs-card:hover {
//           transform: translateY(-8px);
//           box-shadow: 0 20px 60px rgba(32,150,243,0.15);
//         }

//         .bs-img-wrap {
//           height: 210px;
//           overflow: hidden;
//         }

//         .bs-img-wrap img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           transition: transform 0.45s ease;
//         }

//         .bs-card:hover img {
//           transform: scale(1.06);
//         }

//         .bs-card-body {
//           padding: 22px;
//         }

//         .bs-card-name {
//           font-size: 1.1rem;
//           font-weight: 700;
//           color: #110429;
//           margin-bottom: 8px;
//         }

//         .bs-card-cat {
//           font-size: 0.72rem;
//           font-weight: 600;
//           letter-spacing: 1px;
//           color: #2096F3;
//           text-transform: uppercase;
//           margin-bottom: 14px;
//         }

//         .bs-card-desc {
//           font-size: 0.9rem;
//           color: rgba(17,4,41,0.65);
//           line-height: 1.7;
//         }
//       `}</style>

//       <section className="bs-section">

//         {/* HEADER */}
//         <div ref={headerRef} style={revealStyle}>
//           <SectionHeader
//             tag="Brands"
//             title="Trusted by"
//             highlight="Global Brands."
//             subtitle="As a leading digital marketing company in India, ThelocalHub Media works with global brands to deliver consistent, growth-focused results."
//           />
//         </div>

//         {/* CAROUSEL */}
//         <div
//           ref={trackWrapRef}
//           style={{ ...revealStyle, transitionDelay: "120ms" }}
//           className="bs-track-outer"
//         >
//           <div
//             ref={trackRef}
//             className="bs-track"
//             onMouseEnter={handleMouseEnter}
//             onMouseLeave={handleMouseLeave}
//             onMouseDown={handleMouseDown}
//             onMouseMove={handleMouseMove}
//             onMouseUp={handleMouseUp}
//           >
//             {CARDS.concat(CARDS).map((card, i) => (
//               <div key={i} className="bs-card">
//                 <div className="bs-img-wrap">
//                   <img src={card.image} alt={card.name} draggable={false} />
//                 </div>

//                 <div className="bs-card-body">
//                   <p className="bs-card-name">{card.name}</p>
//                   <p className="bs-card-cat">{card.category}</p>
//                   <p className="bs-card-desc">{card.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//       </section>
//     </>
//   );
// }



import { useRef, useEffect } from "react";
import metalImg from "../assets/metal-supermarket.png";
import vosImg from "../assets/vos-motors.png";
import flanneljaxImg from "../assets/flannel-jax.jpg";
import anaImg from "../assets/ana-karina.jpg";
import leitzImg from "../assets/leitz.jpg";
import ghouseImg from "../assets/ghouse.png";
import googleImg from "../assets/google.jpg";
import lambtonImg from "../assets/lambton.png";
import SectionHeader from "./SectionHeader";

const CARDS = [
  {
    id: "metal",
    name: "Metal Supermarkets",
    category: "Industrial",
    image: metalImg,
    desc: "Global supplier of small-quantity metals for businesses and individuals.",
  },
  {
    id: "vos",
    name: "Vos Motors",
    category: "Automotive",
    image: vosImg,
    desc: "Premium automotive solutions focused on performance and reliability.",
  },
  {
    id: "flanneljax",
    name: "FlannelJax",
    category: "Entertainment",
    image: flanneljaxImg,
    desc: "Experiential entertainment brand redefining social gaming.",
  },
  {
    id: "ana",
    name: "Ana Karina Balloons",
    category: "Events & Decor",
    image: anaImg,
    desc: "Creative balloon styling for luxury events and celebrations.",
  },
  {
    id: "leitz",
    name: "Leitz Tooling Systems",
    category: "Manufacturing",
    image: leitzImg,
    desc: "Advanced precision tooling solutions for industrial applications.",
  },
  {
    id: "ghouse",
    name: "Ghouse Apparel",
    category: "Fashion",
    image: ghouseImg,
    desc: "Modern apparel brand focused on quality and style.",
  },
  {
    id: "google",
    name: "Google",
    category: "Technology",
    image: googleImg,
    desc: "Worked on campaigns aligned with global digital ecosystems.",
  },
  {
    id: "lambton",
    name: "Lambton College",
    category: "Education",
    image: lambtonImg,
    desc: "Applied science & technology institution with global reach.",
  },
];

export default function BrandsSection() {
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const rafRef = useRef(null);
  const pausedRef = useRef(false);

  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  const headerRef = useRef(null);
  const trackWrapRef = useRef(null);

  const allCards = [...CARDS, ...CARDS];

  /* AUTO SCROLL */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const speed = window.innerWidth < 768 ? 0.45 : 0.7;

    const animate = () => {
      if (!pausedRef.current && !isDraggingRef.current) {
        const halfWidth = track.scrollWidth / 2;
        offsetRef.current += speed;
        if (offsetRef.current >= halfWidth) {
          offsetRef.current -= halfWidth;
        }
        track.style.transform = `translateX(${-offsetRef.current}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  /* HEADER REVEAL */
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.opacity = "1";
        el.style.transform = "translateY(0) scale(1)";
      } else {
        el.style.opacity = "0";
        el.style.transform = "translateY(60px) scale(0.97)";
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* TRACK REVEAL */
  useEffect(() => {
    const el = trackWrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.opacity = "1";
        el.style.transform = "translateY(0) scale(1)";
      } else {
        el.style.opacity = "0";
        el.style.transform = "translateY(60px) scale(0.97)";
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleMouseEnter = () => { pausedRef.current = true; };
  const handleMouseLeave = () => { pausedRef.current = false; isDraggingRef.current = false; };
  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
  };
  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const track = trackRef.current;
    const halfWidth = track.scrollWidth / 2;
    let newOffset = dragStartOffsetRef.current + (dragStartXRef.current - e.clientX);
    if (newOffset < 0) newOffset += halfWidth;
    if (newOffset >= halfWidth) newOffset -= halfWidth;
    offsetRef.current = newOffset;
    track.style.transform = `translateX(${-newOffset}px)`;
  };
  const handleMouseUp = () => { isDraggingRef.current = false; };

  const revealStyle = {
    opacity: 0,
    transform: "translateY(60px) scale(0.97)",
    transition: "opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1)",
    willChange: "opacity, transform",
  };

  return (
    <>
      <style>{`
        .bs-section {
          width: 100%;
          background: #16163f;
          padding: 90px 20px 70px;
          box-sizing: border-box;
          overflow: hidden;
          font-family: 'Poppins', sans-serif;
        }

        .bs-track-outer {
          position: relative;
          overflow-x: hidden;
          width: 100%;
          margin-top: 40px;
        }

        .bs-track {
          display: flex;
          gap: 24px;
          width: max-content;
          cursor: grab;
          padding: 10px 0;
        }

        .bs-track:active {
          cursor: grabbing;
        }

        .bs-card {
          flex: 0 0 320px;
          height: 380px;
          background: rgba(255,255,255,0.05);
          border-radius: 22px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 10px 30px rgba(0,0,0,0.20);
          transition: all 0.35s ease;
        }

        .bs-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 60px rgba(32,150,243,0.18);
          border-color: rgba(32,150,243,0.25);
        }

        .bs-img-wrap {
          height: 210px;
          overflow: hidden;
        }

        .bs-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.45s ease;
        }

        .bs-card:hover img {
          transform: scale(1.06);
        }

        .bs-card-body {
          padding: 22px;
        }

        .bs-card-name {
          font-size: 1.1rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 8px;
        }

        .bs-card-cat {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 1px;
          color: #2096F3;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .bs-card-desc {
          font-size: 0.9rem;
          color: rgba(255,255,255,0.55);
          line-height: 1.7;
        }
      `}</style>

      <section className="bs-section">

        {/* HEADER */}
        <div ref={headerRef} style={revealStyle}>
          <SectionHeader
            theme="dark"
            tag="Brands"
            title="Trusted by"
            highlight="Global Brands."
            subtitle="As a leading digital marketing company in India, ThelocalHub Media works with global brands to deliver consistent, growth-focused results."
          />
        </div>

        {/* CAROUSEL */}
        <div
          ref={trackWrapRef}
          style={{ ...revealStyle, transitionDelay: "120ms" }}
          className="bs-track-outer"
        >
          <div
            ref={trackRef}
            className="bs-track"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
          >
            {CARDS.concat(CARDS).map((card, i) => (
              <div key={i} className="bs-card">
                <div className="bs-img-wrap">
                  <img src={card.image} alt={card.name} draggable={false} />
                </div>
                <div className="bs-card-body">
                  <p className="bs-card-name">{card.name}</p>
                  <p className="bs-card-cat">{card.category}</p>
                  <p className="bs-card-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>
    </>
  );
}