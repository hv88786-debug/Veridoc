import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { DASHBOARD_DOCUMENTS, DASHBOARD_SUMMARY, setActiveDocument } from "../data/demoDocuments";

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
  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  .dash-fade-up { animation: fadeUp 0.6s ease both; }
  .dash-card-surface { transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s cubic-bezier(0.22,1,0.36,1), border-color 0.35s ease; will-change: transform; }
  .dash-card-surface:hover { transform: translateY(-4px); box-shadow: 0 20px 44px rgba(0,71,65,0.14) !important; border-color: rgba(0,71,65,0.18) !important; }
  .dash-qa-btn:hover      { background: #a0522d !important; border-color: #a0522d !important; color: #F0EDE4 !important; transform: translateY(-1px); box-shadow: 0 10px 26px rgba(0,71,65,0.22); }
  .dash-qa-btn-o:hover    { background: #004741 !important; color: #F0EDE4 !important; transform: translateY(-1px); box-shadow: 0 10px 26px rgba(0,71,65,0.16); }
  .dash-doc-row:hover     { background: rgba(0,71,65,0.03) !important; transform: translateX(2px); }
  .dash-qa-btn, .dash-qa-btn-o { transition: background 0.25s cubic-bezier(0.22,1,0.36,1), color 0.25s ease, border-color 0.25s ease, transform 0.15s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s ease; }
  .dash-qa-btn:active, .dash-qa-btn-o:active { transform: scale(0.97); }
  .dash-doc-row { transition: background 0.25s ease, transform 0.2s ease; }
  @keyframes shimmer { 0% { background-position: -300px 0; } 100% { background-position: 300px 0; } }
  .dash-skeleton { background: linear-gradient(90deg, #e4e0d6 25%, #ece8de 37%, #e4e0d6 63%); background-size: 400px 100%; animation: shimmer 1.6s ease-in-out infinite; border-radius: 6px; }
  @keyframes pageIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  .dash-page-in { animation: pageIn 0.5s cubic-bezier(0.22,1,0.36,1) both; }
  *:focus-visible { outline: 2px solid #a0522d; outline-offset: 3px; }

  @media (max-width: 1080px) {
    .dash-stat-grid { grid-template-columns: 1fr !important; }
    .dash-score-row { grid-template-columns: 1fr !important; }
    .dash-timeline-row { grid-template-columns: 1fr !important; gap: 36px !important; }
  }
`;

const Ey = ({ ch, style = {} }) => (
  <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 700, color: C.accent, marginBottom: "14px", ...style }}>{ch}</div>
);

function Greeting() {
  return (
    <div className="dash-fade-up" style={{ marginBottom: "64px" }}>
      <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(40px,5vw,58px)", fontWeight: 700, color: C.teal, letterSpacing: "-1px", marginBottom: "14px" }}>
        Welcome back, Researcher.
      </h1>
      <p style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", color: C.mid }}>
        Continue reviewing academic documents.
      </p>
    </div>
  );
}

function MetricCard({ value, label }) {
  return (
    <div className="dash-fade-up dash-card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "36px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <div style={{ fontFamily: "Georgia,serif", fontSize: "48px", fontWeight: 700, color: C.teal, letterSpacing: "-1.5px", lineHeight: 1 }}>{value}</div>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "14px", letterSpacing: "0.5px", color: C.mid, marginTop: "10px", fontWeight: 600 }}>{label}</div>
    </div>
  );
}

function MetricsRow() {
  return (
    <div className="dash-stat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "24px", marginBottom: "48px" }}>
      <MetricCard value={DASHBOARD_SUMMARY.documentsUnderReview} label="Documents Under Review" />
      <MetricCard value={DASHBOARD_SUMMARY.completedReports} label="Completed Reports" />
      <MetricCard value={DASHBOARD_SUMMARY.pendingReview} label="Pending Review" />
    </div>
  );
}

function StatusTag({ status }) {
  const map = {
    Completed: { c: C.teal, b: "rgba(0,71,65,0.09)" },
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
  return (
    <div>
      {[1,2,3,4].map(r => (
        <div key={r} style={{ display: "flex", gap: "36px", padding: "28px 36px", borderBottom: `1px solid ${C.rule}`, alignItems: "center" }}>
          <div className="dash-skeleton" style={{ height: "20px", width: "38%" }} />
          <div className="dash-skeleton" style={{ height: "30px", width: "100px", borderRadius: "22px" }} />
          <div className="dash-skeleton" style={{ height: "22px", width: "60px" }} />
        </div>
      ))}
    </div>
  );
}

function RecentDocuments({ onViewResult }) {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 900); return () => clearTimeout(t); }, []);
  const docs = DASHBOARD_DOCUMENTS.map(d => [
    d.fileName,
    d.status,
    d.status === "Pending" ? "—" : `${d.originality}%`,
  ]);
  return (
    <div className="dash-fade-up dash-card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", marginBottom: "48px", overflow: "hidden", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <div style={{ padding: "32px 36px", borderBottom: `1px solid ${C.rule}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, letterSpacing: "-0.5px" }}>Recent Documents</h2>
        <span
          onClick={onViewResult}
          style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", color: C.accent, cursor: "pointer", fontWeight: 700, transition: "transform 0.2s ease" }}
          onMouseEnter={e => e.currentTarget.style.transform = "translateX(3px)"}
          onMouseLeave={e => e.currentTarget.style.transform = "translateX(0)"}
        >View all →</span>
      </div>
      {loading && <TableSkeleton />}
      {!loading && (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Document", "Status", "Score"].map(h => (
                  <th key={h} style={{ textAlign: "left", fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, fontWeight: 700, padding: "18px 36px", borderBottom: `1px solid ${C.rule}` }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {docs.map(([name, status, score], i) => (
                <tr key={name} className="dash-doc-row" style={{ cursor: "pointer", borderBottom: i < docs.length - 1 ? `1px solid ${C.rule}` : "none" }} onClick={status !== "Pending" ? () => { setActiveDocument(DASHBOARD_DOCUMENTS[i]); onViewResult(); } : undefined}>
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
          <circle cx="60" cy="60" r={r} fill="none" stroke={C.teal} strokeWidth="9" strokeLinecap="round"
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

function DocumentAnalysis({ onGoToWorkspace }) {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1100); return () => clearTimeout(t); }, []);
  const doc = DASHBOARD_DOCUMENTS[0]; // Research_Methodology.pdf — most recently completed
  return (
    <div className="dash-fade-up dash-card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginBottom: "48px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <div style={{ marginBottom: "36px" }}>
        <Ey ch="Document Analysis" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal }}>{doc.fileName}</h2>
      </div>
      {loading ? (
        <div className="dash-score-row" style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "56px", alignItems: "center" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="dash-skeleton" style={{ width: "220px", height: "220px", borderRadius: "50%" }} />
          </div>
          <div className="dash-stat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "36px" }}>
            {[1,2,3].map(i => (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div className="dash-skeleton" style={{ height: "14px", width: "70%" }} />
                <div className="dash-skeleton" style={{ height: "40px", width: "85%" }} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="dash-score-row" style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "56px", alignItems: "center" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <ScoreRing value={doc.originality} label="Originality Score" />
          </div>
          <div className="dash-stat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: `1px solid ${C.rule}`, borderLeft: `1px solid ${C.rule}` }}>
            <div style={{ borderRight: `1px solid ${C.rule}`, borderBottom: `1px solid ${C.rule}`, padding: "0 36px" }}><MiniStat label="Originality" value={`${doc.originality}%`} /></div>
            <div style={{ borderRight: `1px solid ${C.rule}`, borderBottom: `1px solid ${C.rule}`, padding: "0 36px" }}><MiniStat label="AI Probability" value={`${doc.aiProbability}%`} /></div>
            <div style={{ borderBottom: `1px solid ${C.rule}`, padding: "0 36px" }}><MiniStat label="Citation Quality" value={`${doc.citationQuality}%`} /></div>
          </div>
        </div>
      )}
    </div>
  );
}

function ActivityTimeline() {
  const steps = [["01","Upload",true],["02","Analysis",true],["03","Review",false],["04","Report",false]];
  return (
    <div className="dash-fade-up dash-card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginBottom: "48px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <Ey ch="Activity Timeline" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "40px" }}>Document progress.</h2>
      <div className="dash-timeline-row" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px" }}>
        {steps.map(([n,t,done]) => (
          <div key={t} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "18px" }}>
            <div style={{ width: "56px", height: "56px", borderRadius: "50%", flexShrink: 0, background: done ? C.teal : C.cream2, color: done ? C.cream : C.muted, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Georgia,serif", fontSize: "18px", fontWeight: 700, border: done ? "none" : `1px solid ${C.rule}` }}>{n}</div>
            <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "20px", fontWeight: 700, color: done ? C.teal : C.muted }}>{t}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickActions({ onUpload, onReport, onReview }) {
  const actions = [
    ["Upload Document", "primary", onUpload],
    ["Generate Report", "outline", onReport],
    ["Review Analysis", "outline", onReview],
  ];
  return (
    <div className="dash-fade-up dash-card-surface" style={{ background: C.cream2, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "40px 44px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "28px" }}>
      <div>
        <Ey ch="Quick Actions" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "24px", fontWeight: 700, color: C.teal }}>What would you like to do?</h2>
      </div>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        {actions.map(([label, kind, handler]) =>
          kind === "primary" ? (
            <button key={label} className="dash-qa-btn" onClick={handler} style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", letterSpacing: "0.3px", fontWeight: 700, color: C.cream, background: C.teal, border: `1px solid ${C.teal}`, borderRadius: "10px", padding: "16px 32px", height: "58px", cursor: "pointer" }}>{label}</button>
          ) : (
            <button key={label} className="dash-qa-btn-o" onClick={handler} style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", letterSpacing: "0.3px", fontWeight: 700, color: C.teal, background: "transparent", border: `1px solid ${C.teal}`, borderRadius: "10px", padding: "16px 32px", height: "58px", cursor: "pointer" }}>{label}</button>
          )
        )}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${C.rule}`, marginTop: "56px" }}>
      <div style={{ padding: "36px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", color: C.muted }}>© 2026 Veridoc Academic Ltd.</span>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", letterSpacing: "1px", color: C.accent, fontWeight: 700, textTransform: "uppercase" }}>
          Day 13 of 30 · 30 Day 30 SIH Solutions Series
        </span>
      </div>
    </footer>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="dash-page-in" style={{ maxWidth: "1320px", margin: "0 auto", padding: "56px 48px 0" }}>
        <Greeting />
        <MetricsRow />
        <RecentDocuments onViewResult={() => navigate("/analysis-result")} />
        <DocumentAnalysis onGoToWorkspace={() => navigate("/workspace")} />
        <ActivityTimeline />
        <QuickActions
          onUpload={() => navigate("/workspace")}
          onReport={() => navigate("/analysis-result")}
          onReview={() => navigate("/analysis-result")}
        />
        <Footer />
      </div>
    </>
  );
}
