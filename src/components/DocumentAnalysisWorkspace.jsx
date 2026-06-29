import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
  .fade-up { animation: fadeUp 0.6s ease both; }
  .nav-row:hover     { background: rgba(0,71,65,0.06) !important; }
  .nav-row.active    { background: rgba(0,71,65,0.08) !important; }
  .qa-btn:hover      { background: #a0522d !important; border-color: #a0522d !important; color: #F0EDE4 !important; transform: translateY(-1px); }
  .qa-btn-o:hover    { background: #004741 !important; color: #F0EDE4 !important; transform: translateY(-1px); }
  .icon-btn:hover    { background: rgba(0,71,65,0.07) !important; }
  .search-in:focus   { border-color: #004741 !important; }
  .drop-zone:hover   { border-color: #004741 !important; background: rgba(0,71,65,0.035) !important; }
  .drop-zone.drag    { border-color: #a0522d !important; background: rgba(160,82,45,0.06) !important; }
  .upload-btn:hover  { background: #00352f !important; }
  .recheck-btn:hover { background: rgba(0,71,65,0.07) !important; }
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
    .workspace-grid { grid-template-columns: 1fr !important; }
    .stage-row { grid-template-columns: 1fr !important; gap: 28px !important; }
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

/* ---------- page heading ---------- */
function PageHeading() {
  return (
    <div className="fade-up" style={{ marginBottom: "48px" }}>
      <Ey ch="Document Analysis Workspace" />
      <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(36px,4.5vw,52px)", fontWeight: 700, color: C.teal, letterSpacing: "-1px", marginBottom: "12px" }}>
        The review desk.
      </h1>
      <p style={{ fontFamily: "system-ui,sans-serif", fontSize: "17px", color: C.mid, maxWidth: "640px" }}>
        Submit a manuscript and watch the desk work — scanning, cross-referencing, and marking it up like a careful reader.
      </p>
    </div>
  );
}

/* ===================== LEFT PANEL — SUBMISSION ===================== */
function SubmissionPanel({ file, setFile, status, runAnalysis }) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFiles = (f) => {
    if (!f) return;
    setFile({ name: f.name || "Pathmark_Research_Thesis.pdf", size: f.size ? `${(f.size / 1024).toFixed(0)} KB` : "1.2 MB" });
  };

  return (
    <div className="fade-up card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)", height: "100%" }}>
      <Ey ch="Intake" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "8px" }}>Submit Your Document</h2>
      <p style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", color: C.muted, marginBottom: "32px" }}>
        Accepted formats — PDF, DOCX, TXT
      </p>

      <div
        className={`drop-zone${dragging ? " drag" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files?.[0]); }}
        style={{
          border: `2px dashed ${C.rule}`, borderRadius: "16px", padding: "56px 28px",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "18px",
          cursor: "pointer", transition: "all 0.2s", textAlign: "center", background: "rgba(0,71,65,0.015)",
        }}
      >
        <input ref={inputRef} type="file" accept=".pdf,.docx,.txt" style={{ display: "none" }} onChange={(e) => handleFiles(e.target.files?.[0])} />
        <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: C.cream2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", color: C.teal }}>
          ↥
        </div>
        <div style={{ fontFamily: "Georgia,serif", fontSize: "19px", fontWeight: 700, color: C.teal }}>
          Drag a manuscript here
        </div>
        <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "14px", color: C.muted }}>
          or click to browse your files
        </div>
      </div>

      <button
        className="upload-btn"
        onClick={() => inputRef.current?.click()}
        style={{
          width: "100%", marginTop: "24px", fontFamily: "system-ui,sans-serif", fontSize: "17px",
          fontWeight: 700, letterSpacing: "0.3px", color: C.cream, background: C.teal,
          border: "none", borderRadius: "10px", padding: "18px", cursor: "pointer", transition: "background 0.2s",
        }}
      >
        Upload Document
      </button>

      <Rule style={{ margin: "32px 0" }} />

      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, fontWeight: 700, marginBottom: "16px" }}>
        File Information
      </div>

      {file ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <Row k="Name" v={file.name} />
          <Row k="Size" v={file.size} />
          <Row k="Status" v={status === "idle" ? "Ready" : status === "done" ? "Analyzed" : "Processing…"} />
        </div>
      ) : (
        <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", color: C.muted, fontStyle: "italic" }}>
          No document submitted yet.
        </div>
      )}

      {file && (
        <button
          onClick={runAnalysis}
          disabled={status === "scanning"}
          className="qa-btn"
          style={{
            width: "100%", marginTop: "28px", fontFamily: "system-ui,sans-serif", fontSize: "16px",
            fontWeight: 700, color: C.teal, background: "transparent", border: `1px solid ${C.teal}`,
            borderRadius: "10px", padding: "16px", cursor: status === "scanning" ? "default" : "pointer",
            opacity: status === "scanning" ? 0.6 : 1, transition: "all 0.2s",
          }}
        >
          {status === "scanning" ? "Scanning…" : "Begin Analysis"}
        </button>
      )}
    </div>
  );
}

function Row({ k, v }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "system-ui,sans-serif", fontSize: "15px" }}>
      <span style={{ color: C.muted }}>{k}</span>
      <span style={{ color: C.ink, fontWeight: 700, textAlign: "right", maxWidth: "65%", wordBreak: "break-word" }}>{v}</span>
    </div>
  );
}

/* ===================== CENTER PANEL — PREVIEW ===================== */
function ParagraphLine({ width, flagged }) {
  return (
    <div style={{ position: "relative", height: "13px", borderRadius: "3px", width, background: flagged ? C.flagBg : C.cream2 }} />
  );
}

function DocumentPreview({ file, status }) {
  const scanning = status === "scanning";
  const paragraphs = [
    { lines: ["94%", "88%", "91%"], flagged: false },
    { lines: ["97%", "82%"], flagged: true },
    { lines: ["90%", "85%", "78%", "60%"], flagged: false },
    { lines: ["89%", "94%"], flagged: true },
    { lines: ["96%", "70%", "85%"], flagged: false },
  ];

  return (
    <div className="fade-up card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)", height: "100%", display: "flex", flexDirection: "column" }}>
      <Ey ch="Manuscript Preview" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "24px" }}>
        {file ? "Page One" : "No document loaded"}
      </h2>

      <div style={{ position: "relative", flex: 1, background: "#fff", border: `1px solid ${C.rule}`, borderRadius: "12px", padding: "36px 32px", overflow: "hidden", boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.02)" }}>
        {!file && (
          <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "18px", color: C.muted, fontFamily: "system-ui,sans-serif", fontSize: "15px", textAlign: "center" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "50%", border: `2px dashed ${C.rule}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", color: C.muted }}>
              ▤
            </div>
            <div>Submit a document to preview its first page.</div>
          </div>
        )}

        {file && (
          <>
            {/* page header */}
            <div style={{ marginBottom: "28px" }}>
              <div style={{ height: "16px", width: "55%", background: C.cream2, borderRadius: "3px", marginBottom: "10px" }} />
              <div style={{ height: "10px", width: "30%", background: C.rule, borderRadius: "3px" }} />
            </div>

            {/* paragraphs with markers */}
            <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              {paragraphs.map((p, i) => (
                <div key={i} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <div style={{
                    flexShrink: 0, width: "26px", height: "26px", borderRadius: "50%",
                    background: p.flagged ? C.accent : C.cream2, color: p.flagged ? C.cream : C.muted,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "system-ui,sans-serif", fontSize: "12px", fontWeight: 700,
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
                    {p.lines.map((w, j) => <ParagraphLine key={j} width={w} flagged={p.flagged} />)}
                    {p.flagged && (
                      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", fontWeight: 700, color: C.accent, letterSpacing: "0.3px", marginTop: "2px" }}>
                        ⚑ Flagged — pattern resembles generated text
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* scanning line animation */}
            <AnimatePresence>
              {scanning && (
                <motion.div
                  initial={{ top: 0, opacity: 0 }}
                  animate={{ top: ["0%", "100%"], opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ top: { duration: 2.2, repeat: Infinity, ease: "linear" }, opacity: { duration: 0.3 } }}
                  style={{
                    position: "absolute", left: 0, right: 0, height: "3px",
                    background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`,
                    boxShadow: `0 0 16px ${C.accent}`,
                  }}
                />
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
}

/* ===================== RIGHT PANEL — ANALYSIS ===================== */
function BigMetric({ label, value, color, delay }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 1100;
    const tick = (now) => {
      const t = Math.min(1, (now - start - delay) / duration);
      if (t < 0) { raf = requestAnimationFrame(tick); return; }
      setDisplay(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, delay]);

  return (
    <div style={{ padding: "26px 0", borderBottom: `1px solid ${C.rule}` }}>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, fontWeight: 700, marginBottom: "8px" }}>
        {label}
      </div>
      <div style={{ fontFamily: "Georgia,serif", fontSize: "60px", fontWeight: 700, color, letterSpacing: "-2px", lineHeight: 1 }}>
        {display}%
      </div>
    </div>
  );
}

function AnalysisPanel({ status }) {
  const ready = status === "done";
  const scanning = status === "scanning";
  return (
    <div className="fade-up card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)", height: "100%" }}>
      <Ey ch="Findings" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "10px" }}>
        Reader's Report
      </h2>

      {status === "idle" && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "16px", marginTop: "36px", padding: "20px 0" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: C.cream2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", color: C.muted }}>
            ◷
          </div>
          <p style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", color: C.muted, lineHeight: 1.6 }}>
            Scores will appear here once analysis is complete.
          </p>
        </div>
      )}

      {scanning && (
        <div style={{ marginTop: "16px" }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{ padding: "26px 0", borderBottom: `1px solid ${C.rule}` }}>
              <div className="skeleton" style={{ height: "12px", width: "55%", marginBottom: "14px" }} />
              <div className="skeleton" style={{ height: "48px", width: "75%" }} />
            </div>
          ))}
        </div>
      )}

      {ready && (
        <div style={{ marginTop: "4px" }}>
          <div className="pop-in" style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "system-ui,sans-serif", fontSize: "13px", fontWeight: 700, color: C.teal, background: "rgba(0,71,65,0.09)", padding: "8px 16px", borderRadius: "20px", marginBottom: "18px" }}>
            ✓ Analysis Complete
          </div>
          <BigMetric label="Originality Score" value={92} color={C.teal} delay={0} />
          <BigMetric label="AI Probability" value={18} color={C.accent} delay={150} />
          <BigMetric label="Citation Quality" value={87} color={C.teal} delay={300} />
        </div>
      )}
    </div>
  );
}

/* ===================== STAGE TRACKER ===================== */
function StageTracker({ status }) {
  const order = ["Upload", "Scan", "Review", "Report"];
  const stageIndex = { idle: -1, scanning: 1, done: 3 }[status];

  return (
    <div className="fade-up card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginTop: "48px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <Ey ch="Process" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "40px" }}>
        Tracking the desk's progress.
      </h2>
      <div className="stage-row" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px" }}>
        {order.map((label, i) => {
          const done = i <= stageIndex && status !== "idle";
          const active = status === "scanning" && i === stageIndex;
          return (
            <div key={label} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ position: "relative", width: "56px", height: "56px" }}>
                <div className={status === "done" && i === 3 ? "pop-in" : ""} style={{
                  width: "56px", height: "56px", borderRadius: "50%",
                  background: done ? C.teal : C.cream2, color: done ? C.cream : C.muted,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "Georgia,serif", fontSize: "18px", fontWeight: 700,
                  border: done ? "none" : `1px solid ${C.rule}`, transition: "all 0.3s",
                }}>
                  {status === "done" && i === 3 ? "✓" : String(i + 1).padStart(2, "0")}
                </div>
                {active && (
                  <motion.div
                    animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                    style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `2px solid ${C.accent}` }}
                  />
                )}
              </div>
              <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "20px", fontWeight: 700, color: done ? C.teal : C.muted }}>
                {label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ===================== QUICK ACTIONS ===================== */
function QuickActions({ status, runAnalysis }) {
  return (
    <div className="fade-up card-surface" style={{ background: C.cream2, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "40px 44px", marginTop: "48px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "28px" }}>
      <div>
        <Ey ch="Quick Actions" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "24px", fontWeight: 700, color: C.teal }}>What would you like to do?</h2>
      </div>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        <button className="qa-btn" style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", letterSpacing: "0.3px", fontWeight: 700, color: C.cream, background: C.teal, border: `1px solid ${C.teal}`, borderRadius: "10px", padding: "16px 32px", height: "58px", cursor: "pointer", transition: "all 0.2s" }}>
          Generate Report
        </button>
        <button className="qa-btn-o" style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", letterSpacing: "0.3px", fontWeight: 700, color: C.teal, background: "transparent", border: `1px solid ${C.teal}`, borderRadius: "10px", padding: "16px 32px", height: "58px", cursor: "pointer", transition: "all 0.2s" }}>
          Download PDF
        </button>
        <button onClick={runAnalysis} className="qa-btn-o" style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", letterSpacing: "0.3px", fontWeight: 700, color: C.teal, background: "transparent", border: `1px solid ${C.teal}`, borderRadius: "10px", padding: "16px 32px", height: "58px", cursor: "pointer", transition: "all 0.2s" }}>
          Recheck Document
        </button>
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

/* ===================== APP ===================== */
export default function App() {
  const [active, setActive] = useState("Documents");
  const [file, setFile] = useState({ name: "Pathmark_Research_Thesis.pdf", size: "842 KB" });
  const [status, setStatus] = useState("idle"); // idle | scanning | done

  const runAnalysis = () => {
    setStatus("scanning");
    setTimeout(() => setStatus("done"), 3200);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Sidebar active={active} setActive={setActive} />
      <div className="main-shell" style={{ marginLeft: "300px", minHeight: "100vh", background: C.cream, transition: "margin-left 0.3s ease" }}>
        <TopBar />
        <div className="page-in" style={{ maxWidth: "1480px", margin: "0 auto", padding: "56px 48px 0" }}>
          <PageHeading />

          <div className="workspace-grid" style={{ display: "grid", gridTemplateColumns: "35% 40% 25%", gap: "28px", alignItems: "stretch" }}>
            <SubmissionPanel file={file} setFile={setFile} status={status} runAnalysis={runAnalysis} />
            <DocumentPreview file={file} status={status} />
            <AnalysisPanel status={status} />
          </div>

          <StageTracker status={status} />
          <QuickActions status={status} runAnalysis={runAnalysis} />
          <Footer />
        </div>
      </div>
    </>
  );
}
