import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const C = {
  teal:   "#004741",
  cream:  "#F0EDE4",
  cream2: "#E4E0D6",
  ink:    "#1a2e2c",
  mid:    "#3a6b64",
  muted:  "#7aada7",
  rule:   "#c8c4b8",
  accent: "#a0522d",
  flagBg: "rgba(160,82,45,0.13)",
};

const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #F0EDE4; font-family: Georgia, serif; color: #1a2e2c; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  .fade-up { animation: fadeUp 0.7s ease both; }
  .nav-row:hover     { background: rgba(0,71,65,0.06) !important; }
  .nav-row.active    { background: rgba(0,71,65,0.08) !important; }
  .qa-btn:hover      { background: #a0522d !important; border-color: #a0522d !important; color: #F0EDE4 !important; transform: translateY(-1px); }
  .qa-btn-o:hover    { background: #004741 !important; color: #F0EDE4 !important; transform: translateY(-1px); }
  .icon-btn:hover    { background: rgba(0,71,65,0.07) !important; }
  .search-in:focus   { border-color: #004741 !important; }
  input::placeholder { color: #9a9685; }
  ::-webkit-scrollbar { width: 9px; height: 9px; }
  ::-webkit-scrollbar-thumb { background: #c8c4b8; border-radius: 8px; }
    /* ===== premium polish layer ===== */
  .card-surface { transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s cubic-bezier(0.22,1,0.36,1), border-color 0.35s ease; will-change: transform; }
  .card-surface:hover { transform: translateY(-4px); box-shadow: 0 20px 44px rgba(0,71,65,0.14) !important; border-color: rgba(0,71,65,0.18) !important; }
  .nav-row { transition: background 0.25s cubic-bezier(0.22,1,0.36,1), border-color 0.25s ease, padding-left 0.25s ease; }
  .nav-row:hover { padding-left: 20px; }
  .nav-row span { transition: color 0.25s ease, transform 0.25s cubic-bezier(0.22,1,0.36,1); }
  .nav-row:hover span:first-child { transform: scale(1.12); }
  .icon-btn { transition: background 0.25s ease, transform 0.25s cubic-bezier(0.22,1,0.36,1); }
  .icon-btn:hover { transform: translateY(-2px); }
  .qa-btn, .qa-btn-o, .upload-btn, .recheck-btn { transition: background 0.25s cubic-bezier(0.22,1,0.36,1), color 0.25s ease, border-color 0.25s ease, transform 0.15s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s ease; }
  .qa-btn:active, .qa-btn-o:active, .upload-btn:active, .recheck-btn:active { transform: scale(0.97); }
  .qa-btn:hover, .upload-btn:hover { box-shadow: 0 10px 26px rgba(0,71,65,0.22); }
  .qa-btn-o:hover { box-shadow: 0 10px 26px rgba(0,71,65,0.16); }
  .doc-row { transition: background 0.25s ease, transform 0.2s ease; }
  .doc-row:hover { transform: translateX(2px); }
  .drop-zone { transition: border-color 0.3s ease, background 0.3s ease, transform 0.2s ease; }
  .drop-zone:active { transform: scale(0.995); }
  @keyframes shimmer { 0% { background-position: -300px 0; } 100% { background-position: 300px 0; } }
  .skeleton { background: linear-gradient(90deg, #e4e0d6 25%, #ece8de 37%, #e4e0d6 63%); background-size: 400px 100%; animation: shimmer 1.6s ease-in-out infinite; border-radius: 6px; }
  @keyframes popIn { 0% { opacity: 0; transform: scale(0.6) rotate(-8deg); } 60% { opacity: 1; transform: scale(1.08) rotate(2deg); } 100% { opacity: 1; transform: scale(1) rotate(0deg); } }
  .pop-in { animation: popIn 0.55s cubic-bezier(0.22,1,0.36,1) both; }
  @keyframes softPulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(0,71,65,0.18); } 50% { box-shadow: 0 0 0 10px rgba(0,71,65,0); } }
  .pulse-once { animation: softPulse 1.6s ease-out 1; }
  @keyframes pageIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  .page-in { animation: pageIn 0.5s cubic-bezier(0.22,1,0.36,1) both; }
  .fade-up { animation-fill-mode: both; }
  *:focus-visible { outline: 2px solid #a0522d; outline-offset: 3px; }

  @media (max-width: 1240px) {
    .sidebar { display: none !important; }
    .main-shell { margin-left: 0 !important; }
    .hero-grid { grid-template-columns: 1fr !important; text-align: center; }
    .hero-grid > div:first-child { order: 2; }
    .score-cards { grid-template-columns: 1fr !important; }
    .stage-row { grid-template-columns: 1fr !important; gap: 28px !important; }
    .actions-row { flex-direction: column !important; align-items: stretch !important; }
    .actions-row button { width: 100% !important; }
  }
`;

/* ---------- shared bits ---------- */
const Ey = ({ ch, style = {} }) => (
  <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 700, color: C.accent, marginBottom: "14px", ...style }}>{ch}</div>
);
const Rule = ({ style = {} }) => <div style={{ height: "1px", background: C.rule, ...style }} />;

/* ---------- sidebar ---------- */
function Sidebar({ active, setActive }) {
  const items = [
    ["Dashboard", "▦"],
    ["Documents", "▤"],
    ["Reports", "▥"],
    ["Citations", "❝"],
    ["History", "◷"],
    ["Settings", "⚙"],
  ];
  return (
    <aside className="sidebar" style={{ position: "fixed", top: 0, left: 0, bottom: 0, width: "300px", background: C.cream2, borderRight: `1px solid ${C.rule}`, display: "flex", flexDirection: "column", zIndex: 50, transition: "box-shadow 0.3s ease" }}>
      <div style={{ padding: "36px 32px 28px", borderBottom: `1px solid ${C.rule}` }}>
        <span style={{ fontFamily: "Georgia,serif", fontSize: "24px", fontWeight: 700, color: C.teal, letterSpacing: "-0.3px" }}>Veridoc</span>
        <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", color: C.muted, marginTop: "6px" }}>Research Workspace</div>
      </div>

      <div style={{ padding: "28px 18px", flex: 1 }}>
        {items.map(([label, icon]) => (
          <div
            key={label}
            className={`nav-row${active === label ? " active" : ""}`}
            onClick={() => setActive(label)}
            style={{
              display: "flex", alignItems: "center", gap: "16px",
              padding: "16px 16px", margin: "4px 0", borderRadius: "10px",
              cursor: "pointer", transition: "background 0.2s",
              borderLeft: active === label ? `3px solid ${C.accent}` : "3px solid transparent",
            }}
          >
            <span style={{ fontSize: "20px", color: active === label ? C.accent : C.muted, width: "24px", textAlign: "center" }}>{icon}</span>
            <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", color: active === label ? C.teal : C.mid, fontWeight: active === label ? 700 : 500, letterSpacing: "0.1px" }}>{label}</span>
          </div>
        ))}
      </div>

      <div style={{ padding: "24px 32px", borderTop: `1px solid ${C.rule}` }}>
        <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", color: C.muted, lineHeight: 1.6 }}>
          Academic Integrity Platform
        </div>
      </div>
    </aside>
  );
}

/* ---------- top bar ---------- */
function TopBar() {
  return (
    <div style={{ height: "92px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px", borderBottom: `1px solid ${C.rule}`, background: C.cream, position: "sticky", top: 0, zIndex: 40 }}>
      <div style={{ position: "relative", width: "400px" }}>
        <span style={{ position: "absolute", left: "18px", top: "50%", transform: "translateY(-50%)", color: C.muted, fontSize: "17px" }}>⌕</span>
        <input
          className="search-in"
          placeholder="Search documents…"
          style={{ width: "100%", fontFamily: "system-ui,sans-serif", fontSize: "16px", padding: "14px 18px 14px 46px", background: C.cream2, border: `1px solid ${C.rule}`, borderRadius: "10px", outline: "none", color: C.ink, transition: "border-color 0.2s" }}
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "26px" }}>
        <div className="icon-btn" style={{ width: "48px", height: "48px", borderRadius: "10px", border: `1px solid ${C.rule}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "background 0.2s", position: "relative" }}>
          <span style={{ fontSize: "19px", color: C.mid }}>🔔</span>
          <span style={{ position: "absolute", top: "10px", right: "11px", width: "8px", height: "8px", borderRadius: "50%", background: C.accent }} />
        </div>
        <Rule style={{ width: "1px", height: "36px" }} />
        <div style={{ display: "flex", alignItems: "center", gap: "14px", cursor: "pointer" }}>
          <div style={{ width: "46px", height: "46px", borderRadius: "50%", background: C.teal, color: C.cream, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Georgia,serif", fontSize: "18px", fontWeight: 700 }}>H</div>
          <div>
            <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", fontWeight: 700, color: C.teal, lineHeight: 1.25 }}>Harish Kumar</div>
            <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", color: C.muted, lineHeight: 1.25 }}>Researcher</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- count-up hook ---------- */
function useCountUp(target, delay = 0, duration = 1300) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start - delay) / duration);
      if (t < 0) { raf = requestAnimationFrame(tick); return; }
      setVal(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, delay]);
  return val;
}

/* ===================== TOP SECTION — VERDICT ===================== */
function VerdictHero() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [showBadge, setShowBadge] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setShowBadge(true), 1500);
    return () => clearTimeout(t);
  }, [inView]);

  const score = useCountUp(94, 200);
  const size = 280, r = 122, c = 2 * Math.PI * r;
  const offset = c - (inView ? (94 / 100) * c : 0);

  return (
    <div className="fade-up card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "56px", marginBottom: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <div className="hero-grid" ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "56px", alignItems: "center" }}>
        <div>
          <Ey ch="Final Verdict" />
          <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(38px,5vw,58px)", fontWeight: 700, color: C.teal, letterSpacing: "-1.5px", marginBottom: "18px", lineHeight: 1.05 }}>
            Document Verified.
          </h1>
          <p style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", color: C.mid, maxWidth: "560px", lineHeight: 1.6, marginBottom: "24px" }}>
            Pathmark_Research_Thesis.pdf has been examined against academic integrity standards and shows strong markers of original authorship.
          </p>
          <span className={showBadge ? "pulse-once" : ""} style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", fontWeight: 700, letterSpacing: "0.3px", color: C.teal, background: "rgba(0,71,65,0.09)", padding: "10px 22px", borderRadius: "22px", display: "inline-block" }}>
            Cleared for Submission
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ position: "relative", width: size, height: size }}>
            <svg width={size} height={size} viewBox="0 0 280 280" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="140" cy="140" r={r} fill="none" stroke={C.rule} strokeWidth="14" />
              <circle
                cx="140" cy="140" r={r} fill="none" stroke={C.teal} strokeWidth="14" strokeLinecap="round"
                strokeDasharray={c} strokeDashoffset={offset}
                style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)" }}
              />
            </svg>
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center" }}>
              <div style={{ fontFamily: "Georgia,serif", fontSize: "72px", fontWeight: 700, color: C.teal, letterSpacing: "-2px", lineHeight: 1 }}>{score}%</div>
              <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "14px", letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, fontWeight: 700, marginTop: "10px" }}>
                Originality Score
              </div>
            </div>
            {showBadge && (
              <div className="pop-in" style={{
                position: "absolute", top: "-6px", right: "-6px", width: "52px", height: "52px", borderRadius: "50%",
                background: C.teal, color: C.cream, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "22px", fontWeight: 700, border: `4px solid ${C.cream}`, boxShadow: "0 6px 16px rgba(0,71,65,0.25)",
              }}>
                ✓
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== SECOND SECTION — SCORE CARDS ===================== */
function ScoreCard({ label, value, color, note, delay }) {
  const v = useCountUp(value, delay);
  return (
    <div className="fade-up card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, fontWeight: 700, marginBottom: "16px" }}>
        {label}
      </div>
      <div style={{ fontFamily: "Georgia,serif", fontSize: "64px", fontWeight: 700, color, letterSpacing: "-2px", lineHeight: 1, marginBottom: "16px" }}>
        {v}%
      </div>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", color: C.mid, lineHeight: 1.5 }}>{note}</div>
    </div>
  );
}

function ScoreCards() {
  return (
    <div className="score-cards" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "28px", marginBottom: "40px" }}>
      <ScoreCard label="AI Probability" value={18} color={C.accent} note="Low likelihood of machine-generated text." delay={0} />
      <ScoreCard label="Citation Quality" value={87} color={C.teal} note="Sources are well-formed and consistently attributed." delay={150} />
      <ScoreCard label="Similarity Risk" value={9} color={C.teal} note="Minimal overlap found with existing published work." delay={300} />
    </div>
  );
}

/* ===================== THIRD SECTION — HIGHLIGHTED CONTENT ===================== */
function HighlightedLine({ width, kind }) {
  const bg = kind === "flag" ? C.flagBg : kind === "citation" ? "rgba(0,71,65,0.10)" : C.cream2;
  return <div style={{ height: "14px", borderRadius: "3px", width, background: bg }} />;
}

function HighlightLegend() {
  const items = [
    [C.cream2, "Original text"],
    [C.flagBg, "Flagged section"],
    ["rgba(0,71,65,0.10)", "Citation issue"],
  ];
  return (
    <div style={{ display: "flex", gap: "28px", flexWrap: "wrap", marginBottom: "32px" }}>
      {items.map(([color, label]) => (
        <div key={label} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ width: "16px", height: "16px", borderRadius: "4px", background: color, border: `1px solid ${C.rule}` }} />
          <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "14px", color: C.mid, fontWeight: 700 }}>{label}</span>
        </div>
      ))}
    </div>
  );
}

function HighlightedContent() {
  const paragraphs = [
    { kind: "normal", lines: ["94%", "88%", "91%"], note: null },
    { kind: "flag", lines: ["97%", "82%"], note: "Stylistic pattern resembles AI-generated phrasing." },
    { kind: "normal", lines: ["90%", "85%", "78%", "60%"], note: null },
    { kind: "citation", lines: ["89%", "94%"], note: "Reference [12] could not be verified against the source." },
    { kind: "normal", lines: ["96%", "70%"], note: null },
  ];

  return (
    <div className="fade-up card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginBottom: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <Ey ch="Examiner's Markup" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "28px" }}>
        Highlighted Content
      </h2>
      <HighlightLegend />

      <div style={{ background: "#fff", border: `1px solid ${C.rule}`, borderRadius: "12px", padding: "36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        {paragraphs.map((p, i) => (
          <div key={i} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
            <div style={{
              flexShrink: 0, width: "26px", height: "26px", borderRadius: "50%",
              background: p.kind === "normal" ? C.cream2 : p.kind === "flag" ? C.accent : C.teal,
              color: p.kind === "normal" ? C.muted : C.cream,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "system-ui,sans-serif", fontSize: "12px", fontWeight: 700,
            }}>
              {String(i + 1).padStart(2, "0")}
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
              {p.lines.map((w, j) => <HighlightedLine key={j} width={w} kind={p.kind} />)}
              {p.note && (
                <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", fontWeight: 700, color: p.kind === "flag" ? C.accent : C.teal, marginTop: "2px" }}>
                  {p.kind === "flag" ? "⚑" : "❝"} {p.note}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===================== FOURTH SECTION — TIMELINE ===================== */
function ResultTimeline() {
  const steps = ["Upload", "Analysis", "Review", "Completed"];
  return (
    <div className="fade-up card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginBottom: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <Ey ch="Case File" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "40px" }}>
        Investigation timeline.
      </h2>
      <div className="stage-row" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px" }}>
        {steps.map((label, i) => (
          <div key={label} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{
              width: "56px", height: "56px", borderRadius: "50%",
              background: C.teal, color: C.cream,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Georgia,serif", fontSize: "18px", fontWeight: 700,
            }}>
              {String(i + 1).padStart(2, "0")}
            </div>
            <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "20px", fontWeight: 700, color: C.teal }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===================== FINAL SECTION — ACTIONS ===================== */
function ActionButtons() {
  return (
    <div className="fade-up card-surface" style={{ background: C.cream2, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginBottom: "40px" }}>
      <div style={{ marginBottom: "32px" }}>
        <Ey ch="Next Steps" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal }}>
          Close out this report.
        </h2>
      </div>
      <div className="actions-row" style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <button className="qa-btn" style={{ flex: "1 1 240px", fontFamily: "system-ui,sans-serif", fontSize: "19px", letterSpacing: "0.3px", fontWeight: 700, color: C.cream, background: C.teal, border: `1px solid ${C.teal}`, borderRadius: "12px", padding: "22px", cursor: "pointer", transition: "all 0.2s" }}>
          Download Report
        </button>
        <button className="qa-btn-o" style={{ flex: "1 1 240px", fontFamily: "system-ui,sans-serif", fontSize: "19px", letterSpacing: "0.3px", fontWeight: 700, color: C.teal, background: "transparent", border: `1px solid ${C.teal}`, borderRadius: "12px", padding: "22px", cursor: "pointer", transition: "all 0.2s" }}>
          Reanalyze
        </button>
        <button className="qa-btn-o" style={{ flex: "1 1 240px", fontFamily: "system-ui,sans-serif", fontSize: "19px", letterSpacing: "0.3px", fontWeight: 700, color: C.teal, background: "transparent", border: `1px solid ${C.teal}`, borderRadius: "12px", padding: "22px", cursor: "pointer", transition: "all 0.2s" }}>
          Share Results
        </button>
      </div>
    </div>
  );
}

/* ---------- footer ---------- */
function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${C.rule}` }}>
      <div style={{ padding: "36px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", color: C.muted }}>© 2024 Veridoc Academic Ltd.</span>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", letterSpacing: "1px", color: C.accent, fontWeight: 700, textTransform: "uppercase" }}>
          Day 14 of 30 · 30 Day 30 SIH Solutions Series
        </span>
      </div>
    </footer>
  );
}

/* ===================== APP ===================== */
export default function App() {
  const [active, setActive] = useState("Reports");
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Sidebar active={active} setActive={setActive} />
      <div className="main-shell" style={{ marginLeft: "300px", minHeight: "100vh", background: C.cream, transition: "margin-left 0.3s ease" }}>
        <TopBar />
        <div className="page-in" style={{ maxWidth: "1320px", margin: "0 auto", padding: "56px 48px 0" }}>
          <VerdictHero />
          <ScoreCards />
          <HighlightedContent />
          <ResultTimeline />
          <ActionButtons />
          <Footer />
        </div>
      </div>
    </>
  );
}
