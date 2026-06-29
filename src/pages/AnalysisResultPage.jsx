import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { getActiveDocument, VERDICT_COPY } from "../data/demoDocuments";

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
  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  .ar-fade-up { animation: fadeUp 0.7s ease both; animation-fill-mode: both; }
  .ar-card-surface { transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s cubic-bezier(0.22,1,0.36,1), border-color 0.35s ease; will-change: transform; }
  .ar-card-surface:hover { transform: translateY(-4px); box-shadow: 0 20px 44px rgba(0,71,65,0.14) !important; border-color: rgba(0,71,65,0.18) !important; }
  .ar-qa-btn:hover   { background: #a0522d !important; border-color: #a0522d !important; color: #F0EDE4 !important; transform: translateY(-1px); box-shadow: 0 10px 26px rgba(0,71,65,0.22); }
  .ar-qa-btn-o:hover { background: #004741 !important; color: #F0EDE4 !important; transform: translateY(-1px); box-shadow: 0 10px 26px rgba(0,71,65,0.16); }
  .ar-qa-btn, .ar-qa-btn-o { transition: background 0.25s cubic-bezier(0.22,1,0.36,1), color 0.25s ease, border-color 0.25s ease, transform 0.15s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s ease; }
  .ar-qa-btn:active, .ar-qa-btn-o:active { transform: scale(0.97); }
  @keyframes popIn { 0% { opacity:0; transform: scale(0.6) rotate(-8deg); } 60% { opacity:1; transform: scale(1.08) rotate(2deg); } 100% { opacity:1; transform: scale(1) rotate(0deg); } }
  .ar-pop-in { animation: popIn 0.55s cubic-bezier(0.22,1,0.36,1) both; }
  @keyframes softPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(0,71,65,0.18); } 50% { box-shadow: 0 0 0 10px rgba(0,71,65,0); } }
  .ar-pulse-once { animation: softPulse 1.6s ease-out 1; }
  @keyframes pageIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  .ar-page-in { animation: pageIn 0.5s cubic-bezier(0.22,1,0.36,1) both; }
  *:focus-visible { outline: 2px solid #a0522d; outline-offset: 3px; }
  @media (max-width: 1240px) {
    .ar-hero-grid { grid-template-columns: 1fr !important; text-align: center; }
    .ar-hero-grid > div:first-child { order: 2; }
    .ar-score-cards { grid-template-columns: 1fr !important; }
    .ar-stage-row { grid-template-columns: 1fr !important; gap: 28px !important; }
    .ar-actions-row { flex-direction: column !important; align-items: stretch !important; }
    .ar-actions-row button { width: 100% !important; }
  }
`;

const Ey = ({ ch, style = {} }) => (
  <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 700, color: C.accent, marginBottom: "14px", ...style }}>{ch}</div>
);

function useCountUp(target, delay = 0, duration = 1300) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = now => {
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

function VerdictHero({ doc }) {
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
  const score = useCountUp(doc.originality, 200);
  const copy = VERDICT_COPY[doc.verdict] || VERDICT_COPY.Verified;
  const size = 280, r = 122, c = 2 * Math.PI * r;
  const offset = c - (inView ? (doc.originality / 100) * c : 0);
  return (
    <div className="ar-fade-up ar-card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "56px", marginBottom: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <div className="ar-hero-grid" ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "56px", alignItems: "center" }}>
        <div>
          <Ey ch="Final Verdict" />
          <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(38px,5vw,58px)", fontWeight: 700, color: C.teal, letterSpacing: "-1.5px", marginBottom: "18px", lineHeight: 1.05 }}>
            {copy.heading}
          </h1>
          <p style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", color: C.mid, maxWidth: "560px", lineHeight: 1.6, marginBottom: "24px" }}>
            {doc.fileName} {copy.summary}
          </p>
          <span className={showBadge ? "ar-pulse-once" : ""} style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", fontWeight: 700, letterSpacing: "0.3px", color: C.teal, background: "rgba(0,71,65,0.09)", padding: "10px 22px", borderRadius: "22px", display: "inline-block" }}>
            {copy.badge}
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ position: "relative", width: size, height: size }}>
            <svg width={size} height={size} viewBox="0 0 280 280" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="140" cy="140" r={r} fill="none" stroke={C.rule} strokeWidth="14" />
              <circle cx="140" cy="140" r={r} fill="none" stroke={C.teal} strokeWidth="14" strokeLinecap="round"
                strokeDasharray={c} strokeDashoffset={offset}
                style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)" }}
              />
            </svg>
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center" }}>
              <div style={{ fontFamily: "Georgia,serif", fontSize: "72px", fontWeight: 700, color: C.teal, letterSpacing: "-2px", lineHeight: 1 }}>{score}%</div>
              <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "14px", letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, fontWeight: 700, marginTop: "10px" }}>Originality Score</div>
            </div>
            {showBadge && (
              <div className="ar-pop-in" style={{ position: "absolute", top: "-6px", right: "-6px", width: "52px", height: "52px", borderRadius: "50%", background: doc.verdict === "Verified" ? C.teal : C.accent, color: C.cream, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", fontWeight: 700, border: `4px solid ${C.cream}`, boxShadow: doc.verdict === "Verified" ? "0 6px 16px rgba(0,71,65,0.25)" : "0 6px 16px rgba(160,82,45,0.25)" }}>
                {doc.verdict === "Verified" ? "✓" : "❝"}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScoreCard({ label, value, color, note, delay }) {
  const v = useCountUp(value, delay);
  return (
    <div className="ar-fade-up ar-card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, fontWeight: 700, marginBottom: "16px" }}>{label}</div>
      <div style={{ fontFamily: "Georgia,serif", fontSize: "64px", fontWeight: 700, color, letterSpacing: "-2px", lineHeight: 1, marginBottom: "16px" }}>{v}%</div>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", color: C.mid, lineHeight: 1.5 }}>{note}</div>
    </div>
  );
}

function HighlightedLine({ width, kind }) {
  const bg = kind === "flag" ? C.flagBg : kind === "citation" ? "rgba(0,71,65,0.10)" : C.cream2;
  return <div style={{ height: "14px", borderRadius: "3px", width, background: bg }} />;
}

function HighlightedContent() {
  const paragraphs = [
    { kind: "normal", lines: ["94%","88%","91%"], note: null },
    { kind: "flag", lines: ["97%","82%"], note: "Stylistic pattern resembles AI-generated phrasing." },
    { kind: "normal", lines: ["90%","85%","78%","60%"], note: null },
    { kind: "citation", lines: ["89%","94%"], note: "Reference [12] could not be verified against the source." },
    { kind: "normal", lines: ["96%","70%"], note: null },
  ];
  return (
    <div className="ar-fade-up ar-card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginBottom: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <Ey ch="Examiner's Markup" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "28px" }}>Highlighted Content</h2>
      <div style={{ display: "flex", gap: "28px", flexWrap: "wrap", marginBottom: "32px" }}>
        {[[C.cream2,"Original text"],[C.flagBg,"Flagged section"],["rgba(0,71,65,0.10)","Citation issue"]].map(([color, label]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ width: "16px", height: "16px", borderRadius: "4px", background: color, border: `1px solid ${C.rule}` }} />
            <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "14px", color: C.mid, fontWeight: 700 }}>{label}</span>
          </div>
        ))}
      </div>
      <div style={{ background: "#fff", border: `1px solid ${C.rule}`, borderRadius: "12px", padding: "36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        {paragraphs.map((p, i) => (
          <div key={i} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
            <div style={{ flexShrink: 0, width: "26px", height: "26px", borderRadius: "50%", background: p.kind === "normal" ? C.cream2 : p.kind === "flag" ? C.accent : C.teal, color: p.kind === "normal" ? C.muted : C.cream, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "system-ui,sans-serif", fontSize: "12px", fontWeight: 700 }}>
              {String(i + 1).padStart(2, "0")}
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
              {p.lines.map((w, j) => <HighlightedLine key={j} width={w} kind={p.kind} />)}
              {p.note && <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", fontWeight: 700, color: p.kind === "flag" ? C.accent : C.teal, marginTop: "2px" }}>{p.kind === "flag" ? "⚑" : "❝"} {p.note}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultTimeline() {
  const steps = ["Upload","Analysis","Review","Completed"];
  return (
    <div className="ar-fade-up ar-card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginBottom: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <Ey ch="Case File" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "40px" }}>Investigation timeline.</h2>
      <div className="ar-stage-row" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px" }}>
        {steps.map((label, i) => (
          <div key={label} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: C.teal, color: C.cream, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Georgia,serif", fontSize: "18px", fontWeight: 700 }}>
              {String(i + 1).padStart(2, "0")}
            </div>
            <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "20px", fontWeight: 700, color: C.teal }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ActionButtons({ onDownload, onVerificationReport }) {
  return (
    <div className="ar-fade-up ar-card-surface" style={{ background: C.cream2, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginBottom: "40px" }}>
      <div style={{ marginBottom: "32px" }}>
        <Ey ch="Next Steps" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal }}>Close out this report.</h2>
      </div>
      <div className="ar-actions-row" style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <button className="ar-qa-btn" onClick={onVerificationReport} style={{ flex: "1 1 240px", fontFamily: "system-ui,sans-serif", fontSize: "19px", letterSpacing: "0.3px", fontWeight: 700, color: C.cream, background: C.teal, border: `1px solid ${C.teal}`, borderRadius: "12px", padding: "22px", cursor: "pointer" }}>
          View Verification Report
        </button>
        <button className="ar-qa-btn-o" style={{ flex: "1 1 240px", fontFamily: "system-ui,sans-serif", fontSize: "19px", letterSpacing: "0.3px", fontWeight: 700, color: C.teal, background: "transparent", border: `1px solid ${C.teal}`, borderRadius: "12px", padding: "22px", cursor: "pointer" }}>
          Reanalyze
        </button>
        <button className="ar-qa-btn-o" style={{ flex: "1 1 240px", fontFamily: "system-ui,sans-serif", fontSize: "19px", letterSpacing: "0.3px", fontWeight: 700, color: C.teal, background: "transparent", border: `1px solid ${C.teal}`, borderRadius: "12px", padding: "22px", cursor: "pointer" }}>
          Share Results
        </button>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${C.rule}` }}>
      <div style={{ padding: "36px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", color: C.muted }}>© 2026 Veridoc Academic Ltd.</span>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", letterSpacing: "1px", color: C.accent, fontWeight: 700, textTransform: "uppercase" }}>
          Day 14 of 30 · 30 Day 30 SIH Solutions Series
        </span>
      </div>
    </footer>
  );
}

export default function AnalysisResultPage() {
  const navigate = useNavigate();
  const doc = getActiveDocument();
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ar-page-in" style={{ maxWidth: "1320px", margin: "0 auto", padding: "56px 48px 0" }}>
        <VerdictHero doc={doc} />
        <div className="ar-score-cards" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "28px", marginBottom: "40px" }}>
          <ScoreCard
            label="AI Probability"
            value={doc.aiProbability}
            color={C.accent}
            note={doc.aiProbability < 25 ? "Low likelihood of machine-generated text." : "Moderate likelihood of machine-assisted phrasing."}
            delay={0}
          />
          <ScoreCard
            label="Citation Quality"
            value={doc.citationQuality}
            color={C.teal}
            note={doc.citationQuality >= 80 ? "Sources are well-formed and consistently attributed." : "Several sources need correction or stronger attribution."}
            delay={150}
          />
          <ScoreCard label="Similarity Risk" value={9} color={C.teal} note="Minimal overlap found with existing published work." delay={300} />
        </div>
        <HighlightedContent />
        <ResultTimeline />
        <ActionButtons onVerificationReport={() => navigate("/verification-report")} />
        <Footer />
      </div>
    </>
  );
}
