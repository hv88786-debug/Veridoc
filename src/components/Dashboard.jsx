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
};

const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #F0EDE4; font-family: Georgia, serif; color: #1a2e2c; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  .fade-up { animation: fadeUp 0.6s ease both; }
  .nav-row:hover     { background: rgba(0,71,65,0.06) !important; }
  .nav-row.active    { background: rgba(0,71,65,0.08) !important; }
  .qa-btn:hover      { background: #a0522d !important; border-color: #a0522d !important; color: #F0EDE4 !important; transform: translateY(-1px); }
  .qa-btn-o:hover    { background: #004741 !important; color: #F0EDE4 !important; transform: translateY(-1px); }
  .doc-row:hover     { background: rgba(0,71,65,0.03) !important; }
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

  @media (max-width: 1080px) {
    .sidebar { display: none !important; }
    .main-shell { margin-left: 0 !important; }
    .stat-grid { grid-template-columns: 1fr !important; }
    .score-row { grid-template-columns: 1fr !important; }
    .timeline-row { grid-template-columns: 1fr !important; gap: 36px !important; }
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

/* ---------- greeting ---------- */
function Greeting() {
  return (
    <div className="fade-up" style={{ marginBottom: "64px" }}>
      <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(40px,5vw,58px)", fontWeight: 700, color: C.teal, letterSpacing: "-1px", marginBottom: "14px" }}>
        Welcome back, Researcher.
      </h1>
      <p style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", color: C.mid }}>
        Continue reviewing academic documents.
      </p>
    </div>
  );
}

/* ---------- recent documents table ---------- */
function StatusTag({ status }) {
  const map = {
    Completed: { c: C.teal, b: "rgba(0,71,65,0.09)" },
    Reviewed:  { c: C.accent, b: "rgba(160,82,45,0.09)" },
    Pending:   { c: C.muted, b: "rgba(122,173,167,0.14)" },
  };
  const s = map[status];
  return (
    <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", fontWeight: 700, letterSpacing: "0.3px", color: s.c, background: s.b, padding: "8px 18px", borderRadius: "22px", display: "inline-block" }}>
      {status}
    </span>
  );
}

function TableSkeleton() {
  const rows = [1, 2, 3, 4];
  return (
    <div>
      {rows.map((r) => (
        <div key={r} style={{ display: "flex", gap: "36px", padding: "28px 36px", borderBottom: `1px solid ${C.rule}`, alignItems: "center" }}>
          <div className="skeleton" style={{ height: "20px", width: "38%" }} />
          <div className="skeleton" style={{ height: "30px", width: "100px", borderRadius: "22px" }} />
          <div className="skeleton" style={{ height: "22px", width: "60px" }} />
        </div>
      ))}
    </div>
  );
}

function RecentDocuments() {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 900); return () => clearTimeout(t); }, []);
  const docs = [
    ["Pathmark_Research_Thesis.pdf", "Completed", "94%"],
    ["Rainwater_Harvesting_Paper.docx", "Reviewed", "88%"],
    ["SmartTimetable_LitReview.pdf", "Pending", "—"],
    ["Meridian_Sentiment_Study.docx", "Completed", "91%"],
  ];
  return (
    <div className="fade-up card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", marginBottom: "48px", overflow: "hidden", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <div style={{ padding: "32px 36px", borderBottom: `1px solid ${C.rule}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, letterSpacing: "-0.5px" }}>Recent Documents</h2>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", color: C.accent, cursor: "pointer", fontWeight: 700, transition: "transform 0.2s ease" }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateX(3px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateX(0)"}
        >View all →</span>
      </div>
      {loading && <TableSkeleton />}
      {!loading && (
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["Document", "Status", "Score"].map((h) => (
                <th key={h} style={{ textAlign: "left", fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, fontWeight: 700, padding: "18px 36px", borderBottom: `1px solid ${C.rule}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {docs.map(([name, status, score], i) => (
              <tr key={name} className="doc-row" style={{ transition: "background 0.2s", borderBottom: i < docs.length - 1 ? `1px solid ${C.rule}` : "none" }}>
                <td style={{ padding: "28px 36px", fontFamily: "system-ui,sans-serif", fontSize: "19px", color: C.ink, fontWeight: 600 }}>{name}</td>
                <td style={{ padding: "28px 36px" }}><StatusTag status={status} /></td>
                <td style={{ padding: "28px 36px", fontFamily: "Georgia,serif", fontSize: "20px", color: C.teal, fontWeight: 700 }}>{score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      )}
    </div>
  );
}

/* ---------- score ring ---------- */
function ScoreRing({ value, label, size = 220 }) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const r = 52, c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div ref={ref} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 120 120" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="60" cy="60" r={r} fill="none" stroke={C.rule} strokeWidth="9" />
          <circle
            cx="60" cy="60" r={r} fill="none" stroke={C.teal} strokeWidth="9" strokeLinecap="round"
            strokeDasharray={c} strokeDashoffset={v ? offset : c}
            style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(0.4,0,0.2,1)" }}
          />
        </svg>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center" }}>
          <div style={{ fontFamily: "Georgia,serif", fontSize: "56px", fontWeight: 700, color: C.teal, letterSpacing: "-1px" }}>{value}%</div>
        </div>
      </div>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "17px", color: C.mid, fontWeight: 700 }}>{label}</div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div style={{ padding: "28px 0" }}>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "14px", letterSpacing: "1px", textTransform: "uppercase", color: C.muted, fontWeight: 700, marginBottom: "12px" }}>{label}</div>
      <div style={{ fontFamily: "Georgia,serif", fontSize: "44px", fontWeight: 700, color: C.teal, letterSpacing: "-1px" }}>{value}</div>
    </div>
  );
}

function DocumentAnalysis() {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1100); return () => clearTimeout(t); }, []);
  return (
    <div className="fade-up card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginBottom: "48px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <div style={{ marginBottom: "36px" }}>
        <Ey ch="Document Analysis" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal }}>Pathmark_Research_Thesis.pdf</h2>
      </div>
      {loading ? (
        <div className="score-row" style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "56px", alignItems: "center" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="skeleton" style={{ width: "220px", height: "220px", borderRadius: "50%" }} />
          </div>
          <div className="stat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "36px" }}>
            {[1, 2, 3].map((i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div className="skeleton" style={{ height: "14px", width: "70%" }} />
                <div className="skeleton" style={{ height: "40px", width: "85%" }} />
              </div>
            ))}
          </div>
        </div>
      ) : (
      <div className="score-row" style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "56px", alignItems: "center" }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <ScoreRing value={89} label="Authenticity Score" />
        </div>
        <div className="stat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: `1px solid ${C.rule}`, borderLeft: `1px solid ${C.rule}` }}>
          <div style={{ borderRight: `1px solid ${C.rule}`, borderBottom: `1px solid ${C.rule}`, padding: "0 36px" }}>
            <MiniStat label="Originality" value="94%" />
          </div>
          <div style={{ borderRight: `1px solid ${C.rule}`, borderBottom: `1px solid ${C.rule}`, padding: "0 36px" }}>
            <MiniStat label="AI Probability" value="12%" />
          </div>
          <div style={{ borderBottom: `1px solid ${C.rule}`, padding: "0 36px" }}>
            <MiniStat label="Citation Quality" value="76%" />
          </div>
        </div>
      </div>
      )}
    </div>
  );
}

/* ---------- timeline ---------- */
function ActivityTimeline() {
  const steps = [
    ["01", "Upload", true],
    ["02", "Analysis", true],
    ["03", "Review", false],
    ["04", "Report", false],
  ];
  return (
    <div className="fade-up card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginBottom: "48px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <Ey ch="Activity Timeline" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "40px" }}>Document progress.</h2>
      <div className="timeline-row" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px" }}>
        {steps.map(([n, t, done]) => (
          <div key={t} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "18px" }}>
            <div style={{
              width: "56px", height: "56px", borderRadius: "50%", flexShrink: 0,
              background: done ? C.teal : C.cream2, color: done ? C.cream : C.muted,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Georgia,serif", fontSize: "18px", fontWeight: 700,
              border: done ? "none" : `1px solid ${C.rule}`,
            }}>{n}</div>
            <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "20px", fontWeight: 700, color: done ? C.teal : C.muted }}>{t}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- quick actions ---------- */
function QuickActions() {
  const actions = [
    ["Upload Document", "primary"],
    ["Generate Report", "outline"],
    ["Review Analysis", "outline"],
  ];
  return (
    <div className="fade-up card-surface" style={{ background: C.cream2, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "40px 44px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "28px" }}>
      <div>
        <Ey ch="Quick Actions" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "24px", fontWeight: 700, color: C.teal }}>What would you like to do?</h2>
      </div>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        {actions.map(([label, kind]) =>
          kind === "primary" ? (
            <button key={label} className="qa-btn" style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", letterSpacing: "0.3px", fontWeight: 700, color: C.cream, background: C.teal, border: `1px solid ${C.teal}`, borderRadius: "10px", padding: "16px 32px", height: "58px", cursor: "pointer", transition: "all 0.2s" }}>{label}</button>
          ) : (
            <button key={label} className="qa-btn-o" style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", letterSpacing: "0.3px", fontWeight: 700, color: C.teal, background: "transparent", border: `1px solid ${C.teal}`, borderRadius: "10px", padding: "16px 32px", height: "58px", cursor: "pointer", transition: "all 0.2s" }}>{label}</button>
          )
        )}
      </div>
    </div>
  );
}

/* ---------- footer ---------- */
function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${C.rule}`, marginTop: "56px" }}>
      <div style={{ padding: "36px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", color: C.muted }}>© 2024 Veridoc Academic Ltd.</span>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", letterSpacing: "1px", color: C.accent, fontWeight: 700, textTransform: "uppercase" }}>
          Day 13 of 30 · 30 Day 30 SIH Solutions Series
        </span>
      </div>
    </footer>
  );
}

/* ---------- app ---------- */
export default function App() {
  const [active, setActive] = useState("Dashboard");
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Sidebar active={active} setActive={setActive} />
      <div className="main-shell" style={{ marginLeft: "300px", minHeight: "100vh", background: C.cream, transition: "margin-left 0.3s ease" }}>
        <TopBar />
        <div className="page-in" style={{ maxWidth: "1320px", margin: "0 auto", padding: "56px 48px 0" }}>
          <Greeting />
          <RecentDocuments />
          <DocumentAnalysis />
          <ActivityTimeline />
          <QuickActions />
          <Footer />
        </div>
      </div>
    </>
  );
}
