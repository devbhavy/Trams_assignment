import { useState, useEffect, useRef } from "react";


const IMGS = {
  person1: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
  person2: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face",
  person3: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
  person4: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
  person5: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
  person6: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
  meeting: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&h=600&fit=crop",
  working: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop",
  testimonial1: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face",
  testimonial2: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=120&h=120&fit=crop&crop=face",
  testimonial3: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&h=120&fit=crop&crop=face",
  testimonial4: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face",
  testimonial5: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&h=120&fit=crop&crop=face",
};

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}


function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      height: 56,
      padding: "0 40px",
      background: scrolled ? "rgba(255,255,255,0.97)" : "#fff",
      boxShadow: scrolled ? "0 1px 12px rgba(0,0,0,0.06)" : "none",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      transition: "box-shadow 0.3s",
    }}>
      <span style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontWeight: 600, fontSize: 25, letterSpacing: "0.5px", color: "#111",
      }}>Elementum</span>

      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        {["Home", "Studio", "Services", "Contact", "FAQs"].map(l => (
          <a key={l} href="#" style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, color: "#333", textDecoration: "none",
            fontWeight: 400, letterSpacing: "0.1px",
          }}>{l}</a>
        ))}

        <div style={{ display: "flex", flexDirection: "column", gap: 4, cursor: "pointer", marginLeft: 8 }}>
          <span style={{ display: "block", width: 20, height: 1.5, background: "#333" }} />
          <span style={{ display: "block", width: 20, height: 1.5, background: "#333" }} />
          <span style={{ display: "block", width: 20, height: 1.5, background: "#333" }} />
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const [ref, inView] = useInView(0.05);

  const heroPhotos = [
    { src: IMGS.person1, size: 100, style: { position:"absolute", left:"2%",  top:"40px"  } },
    { src: IMGS.person2, size: 88,  style: { position:"absolute", left:"18%", top:"0px"   } },
    { src: IMGS.person3, size: 96,  style: { position:"absolute", left:"35%", top:"30px"  } },
    { src: IMGS.person4, size: 80,  style: { position:"absolute", left:"50%", top:"8px"   } },
    { src: IMGS.person5, size: 90,  style: { position:"absolute", left:"65%", top:"20px"  } },
    { src: IMGS.person6, size: 84,  style: { position:"absolute", left:"80%", top:"0px"   } },
  ];

  return (
    <section ref={ref} style={{
      paddingTop: 110, paddingBottom: 40,
      maxWidth: 900, margin: "0 auto",
      textAlign: "center",
      position: "relative",
    }}>

      <svg style={{
        position: "absolute", left: -60, top: 80, width: 55, height: 180,
        opacity: inView ? 1 : 0, transition: "opacity 0.8s 0.3s",
      }} viewBox="0 0 55 180" fill="none">
        <path d="M45 10 C5 35, 50 70, 15 105 C0 125, 30 150, 20 175" stroke="#e63946" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      </svg>


      <h1 style={{
        fontFamily: "'Syne', Georgia, serif",
        fontSize: 68,
        lineHeight: 1.08,
        fontWeight: 700,
        color: "#111",
        margin: "0 0 20px",
        letterSpacing: "-1px",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: "all 0.8s cubic-bezier(0.22,1,0.36,1)",
      }}>
        The{" "}
        <span style={{ position: "relative", display: "inline-block" }}>
          thinkers
          <svg style={{ position:"absolute", bottom:-6, left:0, width:"100%", height:12 }} viewBox="0 0 140 12" preserveAspectRatio="none">
            <path d="M2 9 Q35 3 70 9 Q105 15 138 6" fill="none" stroke="#f4a261" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        </span>
        {" "}and<br />
        doers were{" "}
        <span style={{
          background: "linear-gradient(180deg, transparent 55%, #f9c3d3 55%)",
          paddingBottom: 2,
        }}>changing</span>
        <br />
        the{" "}
        <span style={{
          background: "#c5e8c5",
          borderRadius: 8,
          padding: "0 10px 3px",
        }}>status</span>
        {" "}Quo with
      </h1>


      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 13, color: "#888", lineHeight: 1.7,
        maxWidth: 340, margin: "0 auto 56px",
        opacity: inView ? 1 : 0,
        transition: "all 0.8s 0.15s cubic-bezier(0.22,1,0.36,1)",
      }}>
        We are a team of strategists, designers communicators, researchers, Together,
        we believe that progress only happens when you refuse to play things safe.
      </p>

      <div style={{
        position: "relative", height: 180, maxWidth: 720, margin: "0 auto",
        opacity: inView ? 1 : 0,
        transition: "all 0.8s 0.25s cubic-bezier(0.22,1,0.36,1)",
      }}>
        {heroPhotos.map((p, i) => (
          <div key={i} style={{
            ...p.style,
            width: p.size, height: p.size,
            borderRadius: "50%", overflow: "hidden",
            border: "3px solid #fff",
            boxShadow: "0 6px 24px rgba(0,0,0,0.13)",
            animation: `heroFloat ${2.8 + i * 0.4}s ease-in-out infinite alternate`,
            animationDelay: `${i * 0.2}s`,
          }}>
            <img src={p.src} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes heroFloat {
          from { transform: translateY(0px); }
          to   { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
}


function TomorrowSection() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{
      padding: "80px 80px",
      display: "flex", alignItems: "center",
      gap: 80, maxWidth: 1100, margin: "0 auto",
    }}>
     
      <div style={{
        flex: "0 0 340px",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(-30px)",
        transition: "all 0.9s cubic-bezier(0.22,1,0.36,1)",
      }}>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 42, fontWeight: 700, color: "#111",
          lineHeight: 1.15, marginBottom: 20,
        }}>
          <span style={{
            textDecoration: "underline",
            textDecorationColor: "#f4a261",
            textDecorationThickness: 3,
            textUnderlineOffset: 5,
          }}>Tomorrow</span>
          {" "}should<br />be better than today
        </h2>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13, color: "#888", lineHeight: 1.8, marginBottom: 24,
        }}>
          We are a team of strategists, designers communicators, researchers,
          Toaether, we believe that progress only happens when you refuse to play things safe.
        </p>
        <a href="#" style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13, color: "#333", textDecoration: "none",
          display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 500,
        }}>
          Read more <span style={{ fontSize: 16 }}>›</span>
        </a>
      </div>

      <div style={{
        flex: 1, position: "relative", height: 360,
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(30px)",
        transition: "all 0.9s 0.1s cubic-bezier(0.22,1,0.36,1)",
      }}>

        <div style={{
          position: "absolute", top: "10%", left: "10%",
          width: 280, height: 280,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(249,195,210,0.45) 0%, transparent 70%)",
          filter: "blur(30px)",
        }} />

        <div style={{
          position: "absolute", right: 20, top: 20,
          width: 70, height: 70, background: "#e05c5c",
          borderRadius: 4,
        }} />

        <div style={{
          position: "absolute", left: "50%", top: "50%",
          transform: "translate(-50%, -50%)",
          width: 280, height: 280, borderRadius: "50%",
          overflow: "hidden",
          border: "4px solid #fff",
          boxShadow: "0 16px 50px rgba(0,0,0,0.14)",
        }}>
          <img src={IMGS.meeting} alt="Meeting" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
        </div>

        <svg style={{ position:"absolute", bottom:-40, right:0, width:200, height:80 }} viewBox="0 0 200 80" fill="none">
          <path d="M5 20 Q60 5, 100 40 Q150 75, 195 50" stroke="#e63946" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
    </section>
  );
}


function ProgressSection() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{
      padding: "40px 80px 80px",
      display: "flex", alignItems: "center",
      gap: 80, maxWidth: 1100, margin: "0 auto",
    }}>

      <div style={{
        flex: 1, position: "relative", height: 360,
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(-30px)",
        transition: "all 0.9s cubic-bezier(0.22,1,0.36,1)",
      }}>

        <svg style={{ position:"absolute", left:10, top:0 }} width="70" height="80" viewBox="0 0 70 80">
          <polygon points="0,80 70,80 35,0" fill="#e05c5c"/>
        </svg>

        <svg style={{ position:"absolute", right:40, bottom:20 }} width="55" height="65" viewBox="0 0 55 65">
          <polygon points="0,65 55,65 27,0" fill="#e05c5c"/>
        </svg>

        <div style={{
          position: "absolute", left: "50%", top: "50%",
          transform: "translate(-50%, -50%)",
          width: 260, height: 260, borderRadius: "50%",
          overflow: "hidden",
          border: "4px solid #fff",
          boxShadow: "0 16px 50px rgba(0,0,0,0.14)",
        }}>
          <img src={IMGS.working} alt="Working" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
        </div>
      </div>

      <div style={{
        flex: "0 0 380px",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(30px)",
        transition: "all 0.9s 0.1s cubic-bezier(0.22,1,0.36,1)",
      }}>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 42, fontWeight: 700, color: "#111",
          lineHeight: 1.2, marginBottom: 20,
        }}>
          See how we can<br />help you progress
        </h2>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13, color: "#888", lineHeight: 1.8, marginBottom: 24,
        }}>
          We add a layer of fearless insights and action that allows change makers to accelerate
          their progress in areas such as brand, design digital, comms and social research.
        </p>
        <a href="#" style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13, color: "#333", textDecoration: "none",
          display: "inline-flex", alignItems: "center", gap: 12, fontWeight: 500,
        }}>
          Read more
          <span style={{ display:"inline-block", width:40, height:1, background:"#333", verticalAlign:"middle" }} />
        </a>
      </div>
    </section>
  );
}


function ServicesSection() {
  const [ref, inView] = useInView();
  const rows = [
    { label: "Office of multiple\ninterest content",     title: "Colaborative & partnership" },
    { label: "The hanger US Air force\ndigital experimental", title: "We talk about our weight"    },
    { label: "Delta faucet content,\nsocial, digital",   title: "Piloting digital confidence"  },
  ];

  return (
    <section ref={ref} style={{ padding: "60px 80px 80px", maxWidth: 1100, margin: "0 auto" }}>

      <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom: 40 }}>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 58, fontWeight: 700, color: "#111",
          lineHeight: 1.05, margin: 0,
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.8s cubic-bezier(0.22,1,0.36,1)",
        }}>
          What we{" "}
          <span style={{
            background: "#c5e8c5",
            borderRadius: 7,
            padding: "0 8px 4px",
          }}>can</span>
          <br />offer you!
        </h2>

        <svg style={{ width:220, height:60, marginBottom:8, opacity:0.6 }} viewBox="0 0 220 60" fill="none">
          <path d="M5 50 Q60 10, 110 35 Q160 60, 215 20" stroke="#e63946" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>

      <div style={{ borderTop: "1px solid #e8e8e8" }}>
        {rows.map((r, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center",
            padding: "26px 0",
            borderBottom: "1px solid #e8e8e8",
            gap: 0,
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(15px)",
            transition: `all 0.7s ${0.12 * i + 0.1}s cubic-bezier(0.22,1,0.36,1)`,
            cursor: "pointer",
          }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = "#fafafa"}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
          >
            <span style={{
              width: 200, flexShrink: 0,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12, color: "#999", lineHeight: 1.6,
              whiteSpace: "pre-line",
            }}>{r.label}</span>
            <span style={{
              flex: 1,
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 34, fontWeight: 600, color: "#111",
              letterSpacing: "-0.3px",
            }}>{r.title}</span>
            <span style={{
              width: 36, height: 36, borderRadius: "50%",
              border: "1px solid #ccc",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, color: "#666", flexShrink: 0,
            }}>→</span>
          </div>
        ))}
      </div>
    </section>
  );
}


function TestimonialsSection() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{ padding: "80px 40px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 40,
        opacity: inView ? 1 : 0,
        transition: "all 0.9s cubic-bezier(0.22,1,0.36,1)",
      }}>

        <div style={{ display:"flex", flexDirection:"column", gap:20, flexShrink:0, alignItems:"center" }}>
          {[IMGS.testimonial1, IMGS.testimonial2, IMGS.testimonial3].map((src, i) => (
            <div key={i} style={{
              width: i===1?44:54, height: i===1?44:54,
              borderRadius:"50%", overflow:"hidden",
              border:"2px solid #fff",
              boxShadow:"0 4px 16px rgba(0,0,0,0.1)",
            }}>
              <img src={src} alt="" style={{ width:"100%",height:"100%",objectFit:"cover" }} />
            </div>
          ))}
        </div>


        <div style={{ flex:1, textAlign:"center" }}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 38, fontWeight: 700, color: "#111",
            lineHeight: 1.2, marginBottom: 30,
          }}>
            What our customer<br />says{" "}
            <span style={{
              textDecoration: "underline",
              textDecorationColor: "#f4a261",
              textDecorationThickness: 3,
              textUnderlineOffset: 6,
            }}>About Us</span>
          </h2>

          <div style={{
            background: "#f9f9f9",
            borderRadius: 16,
            padding: "32px 40px 24px",
            position: "relative",
            textAlign: "center",
          }}>

            <span style={{
              position:"absolute", top:12, left:20,
              fontFamily:"Georgia", fontSize:72, color:"#e0e0e0",
              lineHeight:1,
            }}>"</span>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13, color: "#555", lineHeight: 1.9,
              fontStyle: "normal",
              maxWidth: 440, margin: "0 auto",
            }}>
              Elementum delivered the site with in the timeline as they requested.
              Inthe end, the client found a 50% increase in traffic with in days since
              its launch. They also had an impressive ability to use technologies that
              the company hasn't used, which have also proved to be easy to use and reliable
            </p>

            <span style={{
              display:"block", textAlign:"right",
              fontFamily:"Georgia", fontSize:72, color:"#e0e0e0",
              lineHeight:0.5, marginTop:16,
            }}>"</span>
          </div>
        </div>


        <div style={{ display:"flex", flexDirection:"column", gap:20, flexShrink:0, alignItems:"center" }}>
          {[IMGS.testimonial4, IMGS.testimonial5].map((src, i) => (
            <div key={i} style={{
              width: i===0?76:52, height: i===0?76:52,
              borderRadius:"50%", overflow:"hidden",
              border:"2px solid #fff",
              boxShadow:"0 4px 16px rgba(0,0,0,0.1)",
            }}>
              <img src={src} alt="" style={{ width:"100%",height:"100%",objectFit:"cover" }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function NewsletterSection() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{
      background: "#dce9dc",
      padding: "90px 40px 80px",
      position: "relative", overflow: "hidden",
      textAlign: "center",
    }}>

      <div style={{
        position: "absolute", right: 80, top: 40,
        width: 90, height: 120,
        background: "#7c3aed",
        borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
        transform: "rotate(20deg)",
        opacity: 0.85,
      }} />

      <svg style={{ position:"absolute", left:60, top:20, width:80, height:80, opacity:0.5 }} viewBox="0 0 80 80" fill="none">
        <path d="M5 70 Q20 10, 75 40" stroke="#4a7c59" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>

      <div style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: "all 0.9s cubic-bezier(0.22,1,0.36,1)",
      }}>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 62, fontWeight: 700, color: "#111",
          lineHeight: 1.1, marginBottom: 16,
        }}>
          Subscribe to<br />our newsletter
        </h2>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13, color: "#666", marginBottom: 36,
        }}>
          To make your stay special and even more memorable.
        </p>
        <button style={{
          background: "#111", color: "#fff",
          border: "none", borderRadius: 50,
          padding: "13px 34px", fontSize: 13,
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 500, cursor: "pointer",
          letterSpacing: "0.2px",
          transition: "opacity 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          Subscribe Now
        </button>
      </div>
    </section>
  );
}


function Footer() {
  return (
    <footer style={{ background: "#dce9dc", borderTop: "1px solid rgba(0,0,0,0.07)", padding: "48px 80px 28px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 32, marginBottom: 36 }}>
        {[
          { head: "Company",          items: ["Home","Studio","Service","Blog"] },
          { head: "Terms & Policies", items: ["Privacy Policy","Terms & Conditions","License","Accessibility"] },
          { head: "Follow Us",        items: ["Instagram","LinkedIn","YouTube","Twitter"] },
          { head: "Terms & Policies", items: ["1498w Fluton ste, STE\n2D Chicgo, IL 63867","(123) 456789000","Info@elementum.com"], contact: true },
        ].map((col, i) => (
          <div key={i}>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600, fontSize: 13, color: "#222",
              marginBottom: 14, letterSpacing: "0.2px",
            }}>{col.head}</p>
            {col.items.map((l, j) => (
              <p key={j} style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12, color: "#666",
                marginBottom: 9, cursor: "pointer",
                whiteSpace: "pre-line",
                transition: "color 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.color = "#111"}
                onMouseLeave={e => e.currentTarget.style.color = "#666"}
              >{l}</p>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(0,0,0,0.08)", paddingTop: 18, textAlign: "center" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#999" }}>
          ©2023 Elementum. All rights reserved.
        </p>
      </div>
    </footer>
  );
}


export default function Elementum() {
  useEffect(() => {
 
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap";
    document.head.appendChild(link);
    document.body.style.cssText = "margin:0;padding:0;background:#fff;";
  }, []);

  return (
    <div style={{ background: "#fff", overflowX: "hidden" }}>
      <Navbar />
      <Hero />
      <TomorrowSection />
      <ProgressSection />
      <ServicesSection />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}