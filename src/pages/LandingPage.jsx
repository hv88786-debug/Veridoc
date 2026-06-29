import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { DEMO_DOCUMENTS } from "../data/demoDocuments";

const C = {
  teal:   "#004741",
  tealDeep: "#00332e",
  cream:  "#F0EDE4",
  cream2: "#E4E0D6",
  ink:    "#1a2e2c",
  mid:    "#3a6b64",
  muted:  "#7aada7",
  rule:   "#c8c4b8",
  accent: "#a0522d",
};

const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: ${C.cream}; font-family: Georgia, serif; color: ${C.ink}; }
  input::placeholder { color: #9a9685; }
  ::-webkit-scrollbar { width: 9px; }
  ::-webkit-scrollbar-thumb { background: ${C.rule}; border-radius: 8px; }
  *:focus-visible { outline: 2px solid ${C.accent}; outline-offset: 3px; }

  @keyframes fadeUp { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
  @keyframes slowFloat { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
  @keyframes rotateSeal { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

  .lp-cta-primary {
    font-family: system-ui, sans-serif; font-size: 18px; font-weight: 700; letter-spacing: 0.3px;
    color: ${C.cream}; background: ${C.teal}; border: 1.5px solid ${C.teal};
    border-radius: 12px; padding: 18px 44px; cursor: pointer;
    transition: background 0.25s ease, box-shadow 0.25s ease, transform 0.15s ease;
  }
  .lp-cta-primary:hover { background: ${C.tealDeep}; box-shadow: 0 14px 36px rgba(0,71,65,0.28); transform: translateY(-2px); }
  .lp-cta-primary:active { transform: scale(0.97); }

  .lp-cta-ghost {
    font-family: system-ui, sans-serif; font-size: 18px; font-weight: 700; letter-spacing: 0.3px;
    color: ${C.teal}; background: transparent; border: 1.5px solid ${C.teal};
    border-radius: 12px; padding: 18px 44px; cursor: pointer;
    transition: background 0.25s ease, box-shadow 0.25s ease, transform 0.15s ease;
  }
  .lp-cta-ghost:hover { background: rgba(0,71,65,0.07); box-shadow: 0 10px 28px rgba(0,71,65,0.14); transform: translateY(-2px); }
  .lp-cta-ghost:active { transform: scale(0.97); }

  .feature-card {
    border: 1px solid ${C.rule}; border-radius: 20px; padding: 36px;
    transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s cubic-bezier(0.22,1,0.36,1), border-color 0.35s ease;
  }
  .feature-card:hover { transform: translateY(-6px); box-shadow: 0 24px 52px rgba(0,71,65,0.12); border-color: rgba(0,71,65,0.2); }

  @media (max-width: 900px) {
    .lp-hero-grid { grid-template-columns: 1fr !important; text-align: center; }
    .lp-feature-grid { grid-template-columns: 1fr !important; }
    .lp-stat-row { grid-template-columns: 1fr 1fr !important; }
    .lp-cta-row { flex-direction: column !important; align-items: center !important; }
    .lp-hero-visual { display: none !important; }
    .lp-nav-links { display: none !important; }
  }
`;

/* ---------- Navbar ---------- */
function Navbar({ onEnter }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 48px", height: "76px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(240,237,228,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? `1px solid ${C.rule}` : "1px solid transparent",
      transition: "background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease",
    }}>
      <span style={{ fontFamily: "Georgia,serif", fontSize: "22px", fontWeight: 700, color: C.teal, letterSpacing: "-0.3px" }}>
        Veridoc
      </span>
      <div className="lp-nav-links" style={{ display: "flex", gap: "36px", alignItems: "center" }}>
        {["Platform", "Academic", "Research", "About"].map(l => (
          <span key={l} style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", color: C.mid, cursor: "pointer", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = C.teal}
            onMouseLeave={e => e.target.style.color = C.mid}
          >{l}</span>
        ))}
      </div>
      <button className="lp-cta-primary" style={{ padding: "12px 28px", fontSize: "16px", borderRadius: "10px" }} onClick={onEnter}>
        Sign In
      </button>
    </nav>
  );
}

/* ---------- Hero ---------- */
function Hero({ onEnter }) {
  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 48px 80px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
        <div className="lp-hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 520px", gap: "80px", alignItems: "center" }}>
          {/* Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 700, color: C.accent, marginBottom: "20px" }}>
                Academic Integrity Platform
              </div>
              <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(44px,6vw,76px)", fontWeight: 700, color: C.teal, letterSpacing: "-2px", lineHeight: 1.0, marginBottom: "28px" }}>
                Every word,<br />accounted for.
              </h1>
              <p style={{ fontFamily: "system-ui,sans-serif", fontSize: "19px", color: C.mid, maxWidth: "520px", lineHeight: 1.65, marginBottom: "44px" }}>
                Veridoc examines academic manuscripts with the precision of a careful reader — scanning, cross-referencing, and marking up work like a trusted examiner.
              </p>
              <div className="lp-cta-row" style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
                <button className="lp-cta-primary" onClick={onEnter}>Open Dashboard</button>
                <button className="lp-cta-ghost" onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}>
                  See how it works
                </button>
              </div>
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            className="lp-hero-visual"
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  const previewDoc = DEMO_DOCUMENTS["Research_Methodology.pdf"];
  const [score, setScore] = useState(0);
  useEffect(() => {
    let frame;
    const start = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - start) / 1400);
      setScore(Math.round(previewDoc.originality * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    const delay = setTimeout(() => { frame = requestAnimationFrame(tick); }, 600);
    return () => { clearTimeout(delay); cancelAnimationFrame(frame); };
  }, []);

  const r = 120, c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;

  return (
    <div style={{ background: C.cream2, borderRadius: "24px", padding: "40px", border: `1px solid ${C.rule}`, boxShadow: "0 12px 48px rgba(0,71,65,0.10)", animation: "slowFloat 6s ease-in-out infinite" }}>
      {/* Mock topbar */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "28px" }}>
        {["#ff6b6b", "#ffd93d", "#6bcb77"].map(col => <div key={col} style={{ width: "12px", height: "12px", borderRadius: "50%", background: col }} />)}
      </div>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: C.accent, fontWeight: 700, marginBottom: "20px" }}>
        Analysis Complete
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "32px", marginBottom: "28px" }}>
        <div style={{ position: "relative", width: "160px", height: "160px", flexShrink: 0 }}>
          <svg width="160" height="160" viewBox="0 0 280 280" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="140" cy="140" r={r} fill="none" stroke={C.rule} strokeWidth="14" />
            <circle cx="140" cy="140" r={r} fill="none" stroke={C.teal} strokeWidth="14" strokeLinecap="round"
              strokeDasharray={c} strokeDashoffset={offset}
              style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)" }}
            />
          </svg>
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center" }}>
            <div style={{ fontFamily: "Georgia,serif", fontSize: "36px", fontWeight: 700, color: C.teal, lineHeight: 1 }}>{score}%</div>
            <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "10px", letterSpacing: "1px", color: C.muted, fontWeight: 700, textTransform: "uppercase", marginTop: "4px" }}>Originality</div>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          {[["AI Probability", `${previewDoc.aiProbability}%`, C.accent], ["Citation Quality", `${previewDoc.citationQuality}%`, C.teal]].map(([l, v, col]) => (
            <div key={l} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", color: C.muted, fontWeight: 600 }}>{l}</span>
                <span style={{ fontFamily: "Georgia,serif", fontSize: "14px", fontWeight: 700, color: col }}>{v}</span>
              </div>
              <div style={{ height: "5px", background: C.rule, borderRadius: "3px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: v, background: col, borderRadius: "3px", transition: "width 1.4s cubic-bezier(0.4,0,0.2,1)" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ borderTop: `1px solid ${C.rule}`, paddingTop: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "Georgia,serif", fontSize: "14px", fontWeight: 700, color: C.teal }}>Document Verified.</div>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "11px", fontWeight: 700, color: C.teal, background: "rgba(0,71,65,0.09)", padding: "6px 14px", borderRadius: "20px" }}>
          Cleared for Submission
        </span>
      </div>
    </div>
  );
}

/* ---------- Stats ---------- */
function Stats() {
  return (
    <section style={{ padding: "0 48px 100px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div className="lp-stat-row" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1px", background: C.rule, borderRadius: "20px", overflow: "hidden", border: `1px solid ${C.rule}` }}>
          {[["3", "Documents Under Review"], ["2", "Completed Reports"], ["1", "Pending Review"], ["A4", "Report Format"]].map(([num, label]) => (
            <div key={label} style={{ background: C.cream, padding: "44px 36px" }}>
              <div style={{ fontFamily: "Georgia,serif", fontSize: "52px", fontWeight: 700, color: C.teal, letterSpacing: "-2px", lineHeight: 1 }}>{num}</div>
              <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", color: C.muted, marginTop: "10px", fontWeight: 600 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Features ---------- */
function Features() {
  const features = [
    { n: "01", title: "AI Detection", desc: "Flags sections with phrasing patterns that resemble generative-model text, for a reviewer to take a closer look at." },
    { n: "02", title: "Citation Verification", desc: "Cross-references in-text citations against the reference list. Missing or unverifiable sources are surfaced for review." },
    { n: "03", title: "Similarity Scan", desc: "Compares manuscript passages against known sources to highlight sections that may need attribution." },
    { n: "04", title: "Official Reports", desc: "Generates a print-ready A4 verification report with institution letterhead, examiner signature, and verdict." },
    { n: "05", title: "Examiner's Markup", desc: "Annotated document preview shows which passages were flagged and why, alongside the original text." },
    { n: "06", title: "Audit Trail", desc: "Each analysis is timestamped and recorded, giving the examination cell a record of what was checked and when." },
  ];

  return (
    <section id="how-it-works" style={{ padding: "80px 48px 100px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ marginBottom: "64px" }}>
          <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 700, color: C.accent, marginBottom: "16px" }}>
            Platform Capabilities
          </div>
          <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(36px,4vw,54px)", fontWeight: 700, color: C.teal, letterSpacing: "-1.5px", maxWidth: "580px", lineHeight: 1.1 }}>
            A complete integrity desk.
          </h2>
        </div>

        <div className="lp-feature-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "24px" }}>
          {features.map((f, i) => (
            <motion.div
              key={f.n}
              className="feature-card"
              style={{ background: C.cream }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, fontWeight: 700, marginBottom: "16px" }}>
                {f.n}
              </div>
              <h3 style={{ fontFamily: "Georgia,serif", fontSize: "24px", fontWeight: 700, color: C.teal, marginBottom: "14px" }}>{f.title}</h3>
              <p style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", color: C.mid, lineHeight: 1.7 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA Band ---------- */
function CTABand({ onEnter }) {
  return (
    <section style={{ padding: "0 48px 100px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ background: C.teal, borderRadius: "24px", padding: "72px 64px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "48px", flexWrap: "wrap" }}>
          <div>
            <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 700, color: C.muted, marginBottom: "16px" }}>
              Ready to start?
            </div>
            <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(32px,3.5vw,48px)", fontWeight: 700, color: C.cream, letterSpacing: "-1px", lineHeight: 1.1 }}>
              Submit your first<br />document today.
            </h2>
          </div>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <button onClick={onEnter} style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", fontWeight: 700, color: C.teal, background: C.cream, border: "1.5px solid transparent", borderRadius: "12px", padding: "18px 44px", cursor: "pointer", transition: "box-shadow 0.2s ease, transform 0.15s ease" }}
              onMouseEnter={e => { e.target.style.boxShadow = "0 12px 32px rgba(0,0,0,0.2)"; e.target.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.target.style.boxShadow = "none"; e.target.style.transform = "none"; }}>
              Open Dashboard
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function LandingFooter() {
  return (
    <footer style={{ borderTop: `1px solid ${C.rule}`, padding: "36px 48px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", color: C.muted }}>© 2026 Veridoc Academic Ltd.</span>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", letterSpacing: "1px", color: C.accent, fontWeight: 700, textTransform: "uppercase" }}>
          Day 13–15 of 30 · 30 Day 30 SIH Solutions Series
        </span>
      </div>
    </footer>
  );
}

/* ===================== LANDING PAGE ===================== */
export default function LandingPage() {
  const navigate = useNavigate();
  const onEnter = () => navigate("/dashboard");

  return (
    <div style={{ minHeight: "100vh", background: C.cream }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Navbar onEnter={onEnter} />
      <Hero onEnter={onEnter} />
      <Stats />
      <Features />
      <CTABand onEnter={onEnter} />
      <LandingFooter />
    </div>
  );
}
