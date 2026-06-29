import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { resolveDemoDocument, setActiveDocument } from "../data/demoDocuments";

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
  .ws-fade-up { animation: fadeUp 0.6s ease both; }
  .ws-card-surface { transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s cubic-bezier(0.22,1,0.36,1), border-color 0.35s ease; will-change: transform; }
  .ws-card-surface:hover { transform: translateY(-4px); box-shadow: 0 20px 44px rgba(0,71,65,0.14) !important; border-color: rgba(0,71,65,0.18) !important; }
  .ws-qa-btn:hover   { background: #a0522d !important; border-color: #a0522d !important; color: #F0EDE4 !important; transform: translateY(-1px); box-shadow: 0 10px 26px rgba(0,71,65,0.22); }
  .ws-qa-btn-o:hover { background: #004741 !important; color: #F0EDE4 !important; transform: translateY(-1px); box-shadow: 0 10px 26px rgba(0,71,65,0.16); }
  .ws-qa-btn, .ws-qa-btn-o, .ws-upload-btn { transition: background 0.25s cubic-bezier(0.22,1,0.36,1), color 0.25s ease, border-color 0.25s ease, transform 0.15s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s ease; }
  .ws-qa-btn:active, .ws-qa-btn-o:active, .ws-upload-btn:active { transform: scale(0.97); }
  .ws-upload-btn:hover { background: #00352f !important; }
  .ws-drop-zone:hover { border-color: #004741 !important; background: rgba(0,71,65,0.035) !important; }
  .ws-drop-zone.drag  { border-color: #a0522d !important; background: rgba(160,82,45,0.06) !important; }
  .ws-drop-zone { transition: border-color 0.3s ease, background 0.3s ease; }
  @keyframes shimmer { 0% { background-position: -300px 0; } 100% { background-position: 300px 0; } }
  .ws-skeleton { background: linear-gradient(90deg, #e4e0d6 25%, #ece8de 37%, #e4e0d6 63%); background-size: 400px 100%; animation: shimmer 1.6s ease-in-out infinite; border-radius: 6px; }
  @keyframes popIn { 0% { opacity: 0; transform: scale(0.6) rotate(-8deg); } 60% { opacity: 1; transform: scale(1.08) rotate(2deg); } 100% { opacity: 1; transform: scale(1) rotate(0deg); } }
  .ws-pop-in { animation: popIn 0.55s cubic-bezier(0.22,1,0.36,1) both; }
  @keyframes pageIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  .ws-page-in { animation: pageIn 0.5s cubic-bezier(0.22,1,0.36,1) both; }
  *:focus-visible { outline: 2px solid #a0522d; outline-offset: 3px; }
  @media (max-width: 1240px) {
    .ws-workspace-grid { grid-template-columns: 1fr !important; }
    .ws-stage-row { grid-template-columns: 1fr !important; gap: 28px !important; }
  }
`;

const Ey = ({ ch, style = {} }) => (
  <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 700, color: C.accent, marginBottom: "14px", ...style }}>{ch}</div>
);

function PageHeading() {
  return (
    <div className="ws-fade-up" style={{ marginBottom: "48px" }}>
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

function Row({ k, v }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "system-ui,sans-serif", fontSize: "15px" }}>
      <span style={{ color: C.muted }}>{k}</span>
      <span style={{ color: C.ink, fontWeight: 700, textAlign: "right", maxWidth: "65%", wordBreak: "break-word" }}>{v}</span>
    </div>
  );
}

function SubmissionPanel({ file, setFile, status, stageLabel, runAnalysis }) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);
  const handleFiles = (f) => {
    if (!f) return;
    setFile({ name: f.name || "Research_Methodology.pdf", size: f.size ? `${(f.size / 1024).toFixed(0)} KB` : "1.2 MB" });
  };
  return (
    <div className="ws-fade-up ws-card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)", height: "100%" }}>
      <Ey ch="Intake" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "8px" }}>Submit Your Document</h2>
      <p style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", color: C.muted, marginBottom: "32px" }}>Accepted formats — PDF, DOCX, TXT</p>
      <div
        className={`ws-drop-zone${dragging ? " drag" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files?.[0]); }}
        style={{ border: `2px dashed ${C.rule}`, borderRadius: "16px", padding: "56px 28px", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px", cursor: "pointer", textAlign: "center", background: "rgba(0,71,65,0.015)" }}
      >
        <input ref={inputRef} type="file" accept=".pdf,.docx,.txt" style={{ display: "none" }} onChange={e => handleFiles(e.target.files?.[0])} />
        <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: C.cream2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", color: C.teal }}>↥</div>
        <div style={{ fontFamily: "Georgia,serif", fontSize: "19px", fontWeight: 700, color: C.teal }}>Drag a manuscript here</div>
        <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "14px", color: C.muted }}>or click to browse your files</div>
      </div>
      <button className="ws-upload-btn" onClick={() => inputRef.current?.click()} style={{ width: "100%", marginTop: "24px", fontFamily: "system-ui,sans-serif", fontSize: "17px", fontWeight: 700, letterSpacing: "0.3px", color: C.cream, background: C.teal, border: "none", borderRadius: "10px", padding: "18px", cursor: "pointer" }}>
        Upload Document
      </button>
      <div style={{ height: "1px", background: C.rule, margin: "32px 0" }} />
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, fontWeight: 700, marginBottom: "16px" }}>File Information</div>
      {file ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <Row k="Name" v={file.name} />
          <Row k="Size" v={file.size} />
          <Row k="Status" v={status === "idle" ? "Ready" : status === "done" ? "Analyzed" : stageLabel} />
        </div>
      ) : (
        <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", color: C.muted, fontStyle: "italic" }}>No document submitted yet.</div>
      )}
      {file && (
        <button onClick={runAnalysis} disabled={status === "scanning"} className="ws-qa-btn" style={{ width: "100%", marginTop: "28px", fontFamily: "system-ui,sans-serif", fontSize: "16px", fontWeight: 700, color: C.teal, background: "transparent", border: `1px solid ${C.teal}`, borderRadius: "10px", padding: "16px", cursor: status === "scanning" ? "default" : "pointer", opacity: status === "scanning" ? 0.6 : 1 }}>
          {status === "scanning" ? `${stageLabel}…` : "Begin Analysis"}
        </button>
      )}
    </div>
  );
}

function ParagraphLine({ width, flagged }) {
  return <div style={{ position: "relative", height: "13px", borderRadius: "3px", width, background: flagged ? C.flagBg : C.cream2 }} />;
}

function DocumentPreview({ file, status }) {
  const scanning = status === "scanning";
  const paragraphs = [
    { lines: ["94%","88%","91%"], flagged: false },
    { lines: ["97%","82%"], flagged: true },
    { lines: ["90%","85%","78%","60%"], flagged: false },
    { lines: ["89%","94%"], flagged: true },
    { lines: ["96%","70%","85%"], flagged: false },
  ];
  return (
    <div className="ws-fade-up ws-card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)", height: "100%", display: "flex", flexDirection: "column" }}>
      <Ey ch="Manuscript Preview" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "24px" }}>
        {file ? "Page One" : "No document loaded"}
      </h2>
      <div style={{ position: "relative", flex: 1, background: "#fff", border: `1px solid ${C.rule}`, borderRadius: "12px", padding: "36px 32px", overflow: "hidden" }}>
        {!file && (
          <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "18px", color: C.muted, fontFamily: "system-ui,sans-serif", fontSize: "15px", textAlign: "center" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "50%", border: `2px dashed ${C.rule}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>▤</div>
            <div>Submit a document to preview its first page.</div>
          </div>
        )}
        {file && (
          <>
            <div style={{ marginBottom: "28px" }}>
              <div style={{ height: "16px", width: "55%", background: C.cream2, borderRadius: "3px", marginBottom: "10px" }} />
              <div style={{ height: "10px", width: "30%", background: C.rule, borderRadius: "3px" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              {paragraphs.map((p, i) => (
                <div key={i} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <div style={{ flexShrink: 0, width: "26px", height: "26px", borderRadius: "50%", background: p.flagged ? C.accent : C.cream2, color: p.flagged ? C.cream : C.muted, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "system-ui,sans-serif", fontSize: "12px", fontWeight: 700 }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
                    {p.lines.map((w, j) => <ParagraphLine key={j} width={w} flagged={p.flagged} />)}
                    {p.flagged && <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", fontWeight: 700, color: C.accent, letterSpacing: "0.3px", marginTop: "2px" }}>⚑ Flagged — pattern resembles generated text</div>}
                  </div>
                </div>
              ))}
            </div>
            <AnimatePresence>
              {scanning && (
                <motion.div
                  initial={{ top: 0, opacity: 0 }} animate={{ top: ["0%","100%"], opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ top: { duration: 2.2, repeat: Infinity, ease: "linear" }, opacity: { duration: 0.3 } }}
                  style={{ position: "absolute", left: 0, right: 0, height: "3px", background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`, boxShadow: `0 0 16px ${C.accent}` }}
                />
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
}

function BigMetric({ label, value, color, delay }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - start - delay) / 1100);
      if (t < 0) { raf = requestAnimationFrame(tick); return; }
      setDisplay(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, delay]);
  return (
    <div style={{ padding: "26px 0", borderBottom: `1px solid ${C.rule}` }}>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, fontWeight: 700, marginBottom: "8px" }}>{label}</div>
      <div style={{ fontFamily: "Georgia,serif", fontSize: "60px", fontWeight: 700, color, letterSpacing: "-2px", lineHeight: 1 }}>{display}%</div>
    </div>
  );
}

function AnalysisPanel({ status, doc }) {
  const ready = status === "done";
  const scanning = status === "scanning";
  return (
    <div className="ws-fade-up ws-card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)", height: "100%" }}>
      <Ey ch="Findings" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "10px" }}>Reader's Report</h2>
      {status === "idle" && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "16px", marginTop: "36px", padding: "20px 0" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: C.cream2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", color: C.muted }}>◷</div>
          <p style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", color: C.muted, lineHeight: 1.6 }}>Scores will appear here once analysis is complete.</p>
        </div>
      )}
      {scanning && (
        <div style={{ marginTop: "16px" }}>
          {[1,2,3].map(i => (
            <div key={i} style={{ padding: "26px 0", borderBottom: `1px solid ${C.rule}` }}>
              <div className="ws-skeleton" style={{ height: "12px", width: "55%", marginBottom: "14px" }} />
              <div className="ws-skeleton" style={{ height: "48px", width: "75%" }} />
            </div>
          ))}
        </div>
      )}
      {ready && (
        <div style={{ marginTop: "4px" }}>
          <div className="ws-pop-in" style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "system-ui,sans-serif", fontSize: "13px", fontWeight: 700, color: C.teal, background: "rgba(0,71,65,0.09)", padding: "8px 16px", borderRadius: "20px", marginBottom: "18px" }}>
            ✓ Analysis Complete
          </div>
          <BigMetric label="Originality Score" value={doc.originality} color={C.teal} delay={0} />
          <BigMetric label="AI Probability" value={doc.aiProbability} color={C.accent} delay={150} />
          <BigMetric label="Citation Quality" value={doc.citationQuality} color={C.teal} delay={300} />
        </div>
      )}
    </div>
  );
}

function StageTracker({ status, stageLabel }) {
  const order = ["Upload","Scan","Review","Report"];
  // Map the 3 timed sub-stages onto the existing 4 visual steps:
  // Uploading -> step 0, Analyzing -> steps 1-2, Generating Report -> step 3.
  const scanningIndex = stageLabel === "Uploading" ? 0 : stageLabel === "Analyzing" ? 2 : 3;
  const stageIndex = { idle: -1, scanning: scanningIndex, done: 3 }[status];
  return (
    <div className="ws-fade-up ws-card-surface" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginTop: "48px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)" }}>
      <Ey ch="Process" />
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: "28px", fontWeight: 700, color: C.teal, marginBottom: "40px" }}>Tracking the desk's progress.</h2>
      <div className="ws-stage-row" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px" }}>
        {order.map((label, i) => {
          const done = i <= stageIndex && status !== "idle";
          const active = status === "scanning" && i === stageIndex;
          return (
            <div key={label} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ position: "relative", width: "56px", height: "56px" }}>
                <div className={status === "done" && i === 3 ? "ws-pop-in" : ""} style={{ width: "56px", height: "56px", borderRadius: "50%", background: done ? C.teal : C.cream2, color: done ? C.cream : C.muted, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Georgia,serif", fontSize: "18px", fontWeight: 700, border: done ? "none" : `1px solid ${C.rule}`, transition: "all 0.3s" }}>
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
              <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "20px", fontWeight: 700, color: done ? C.teal : C.muted }}>{label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function QuickActions({ status, runAnalysis, onViewResult }) {
  return (
    <div className="ws-fade-up ws-card-surface" style={{ background: C.cream2, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "40px 44px", marginTop: "48px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "28px" }}>
      <div>
        <Ey ch="Quick Actions" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "24px", fontWeight: 700, color: C.teal }}>What would you like to do?</h2>
      </div>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        <button className="ws-qa-btn" onClick={onViewResult} style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", letterSpacing: "0.3px", fontWeight: 700, color: C.cream, background: C.teal, border: `1px solid ${C.teal}`, borderRadius: "10px", padding: "16px 32px", height: "58px", cursor: "pointer" }}>
          View Results
        </button>
        <button className="ws-qa-btn-o" style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", letterSpacing: "0.3px", fontWeight: 700, color: C.teal, background: "transparent", border: `1px solid ${C.teal}`, borderRadius: "10px", padding: "16px 32px", height: "58px", cursor: "pointer" }}>
          Download PDF
        </button>
        <button onClick={runAnalysis} className="ws-qa-btn-o" style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", letterSpacing: "0.3px", fontWeight: 700, color: C.teal, background: "transparent", border: `1px solid ${C.teal}`, borderRadius: "10px", padding: "16px 32px", height: "58px", cursor: "pointer" }}>
          Recheck Document
        </button>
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

export default function WorkspacePage() {
  const navigate = useNavigate();
  const [file, setFile] = useState({ name: "Research_Methodology.pdf", size: "842 KB" });
  const [status, setStatus] = useState("idle");
  const [stageLabel, setStageLabel] = useState("Uploading");
  const timers = useRef([]);

  // Resolve the currently loaded file against the predefined demo set.
  // Every score on this page and the result page comes from this object.
  const doc = resolveDemoDocument(file?.name);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const runAnalysis = () => {
    clearTimers();
    setStatus("scanning");
    setStageLabel("Uploading");

    // Fixed mock timeline — no randomness:
    // 0–2s Uploading, 2–4s Analyzing, 4–6s Generating Report, then navigate.
    timers.current.push(setTimeout(() => setStageLabel("Analyzing"), 2000));
    timers.current.push(setTimeout(() => setStageLabel("Generating Report"), 4000));
    timers.current.push(
      setTimeout(() => {
        setStatus("done");
        setActiveDocument(doc);
        navigate("/analysis-result");
      }, 6000)
    );
  };

  const onViewResult = () => {
    setActiveDocument(doc);
    navigate("/analysis-result");
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ws-page-in" style={{ maxWidth: "1480px", margin: "0 auto", padding: "56px 48px 0" }}>
        <PageHeading />
        <div className="ws-workspace-grid" style={{ display: "grid", gridTemplateColumns: "35% 40% 25%", gap: "28px", alignItems: "stretch" }}>
          <SubmissionPanel file={file} setFile={setFile} status={status} stageLabel={stageLabel} runAnalysis={runAnalysis} />
          <DocumentPreview file={file} status={status} />
          <AnalysisPanel status={status} doc={doc} />
        </div>
        <StageTracker status={status} stageLabel={stageLabel} />
        <QuickActions status={status} runAnalysis={runAnalysis} onViewResult={onViewResult} />
        <Footer />
      </div>
    </>
  );
}
