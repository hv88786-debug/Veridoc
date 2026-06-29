import { useState } from "react";

/* =====================================================================
   VERIDOC — RESEARCHER PROFILE & PREFERENCES
   Day 15 · 30 Day 30 SIH Solutions Series
   Treated as a university faculty dossier, not a settings panel.
   Theme: Deep Teal #004741 / Warm Cream #F0EDE4
   ===================================================================== */

const C = {
  teal: "#004741",
  cream: "#F0EDE4",
  cream2: "#E4E0D6",
  ink: "#1a2e2c",
  mid: "#3a6b64",
  muted: "#7aada7",
  rule: "#c8c4b8",
  accent: "#a0522d",
};

const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: ${C.cream}; font-family: Georgia, serif; color: ${C.ink}; }

  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  .fade-up { animation: fadeUp 0.6s ease both; }
  @keyframes pageIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  .page-in { animation: pageIn 0.5s cubic-bezier(0.22,1,0.36,1) both; }

  .nav-row:hover  { background: rgba(0,71,65,0.06) !important; }
  .nav-row.active { background: rgba(0,71,65,0.08) !important; }
  .nav-row { transition: background 0.25s cubic-bezier(0.22,1,0.36,1), padding-left 0.25s ease; }
  .nav-row:hover { padding-left: 20px; }
  .nav-row span { transition: color 0.25s ease, transform 0.25s cubic-bezier(0.22,1,0.36,1); }
  .nav-row:hover span:first-child { transform: scale(1.12); }

  .icon-btn { transition: background 0.25s ease, transform 0.25s cubic-bezier(0.22,1,0.36,1); }
  .icon-btn:hover { background: rgba(0,71,65,0.07) !important; transform: translateY(-2px); }

  ::-webkit-scrollbar { width: 9px; height: 9px; }
  ::-webkit-scrollbar-thumb { background: ${C.rule}; border-radius: 8px; }
  *:focus-visible { outline: 2px solid ${C.accent}; outline-offset: 3px; }

  .dossier-card { transition: box-shadow 0.35s cubic-bezier(0.22,1,0.36,1), border-color 0.35s ease; }
  .dossier-card:hover { box-shadow: 0 18px 40px rgba(0,71,65,0.10) !important; border-color: rgba(0,71,65,0.16) !important; }

  /* segmented choice control */
  .seg-track { display: inline-flex; border: 1px solid ${C.rule}; border-radius: 999px; padding: 4px; background: ${C.cream2}; }
  .seg-opt {
    font-family: system-ui, sans-serif; font-size: 14px; font-weight: 600;
    padding: 10px 22px; border-radius: 999px; cursor: pointer; color: ${C.mid};
    transition: background 0.25s cubic-bezier(0.22,1,0.36,1), color 0.25s ease, box-shadow 0.25s ease;
    white-space: nowrap; user-select: none;
  }
  .seg-opt:hover { color: ${C.teal}; }
  .seg-opt.on { background: ${C.teal}; color: ${C.cream}; box-shadow: 0 6px 16px rgba(0,71,65,0.22); }

  /* quiet line-select (acts like a dropdown but styled like a CV field) */
  .line-select {
    width: 100%; background: transparent; border: none;
    border-bottom: 1px solid ${C.rule};
    font-family: Georgia, serif; font-size: 19px; font-weight: 700; color: ${C.teal};
    padding: 8px 0; appearance: none; cursor: pointer; outline: none;
    transition: border-color 0.25s ease;
  }
  .line-select:focus, .line-select:hover { border-color: ${C.teal}; }

  .text-field {
    width: 100%; background: transparent; border: none;
    border-bottom: 1px solid ${C.rule};
    font-family: Georgia, serif; font-size: 19px; font-weight: 700; color: ${C.ink};
    padding: 8px 0; outline: none; transition: border-color 0.25s ease;
  }
  .text-field:focus { border-color: ${C.teal}; }
  .text-field::placeholder { color: #9a9685; font-weight: 400; }

  /* toggle, drawn as a thin academic switch, not an iOS pill */
  .switch-track {
    width: 46px; height: 24px; border-radius: 999px; border: 1px solid ${C.rule};
    background: ${C.cream2}; position: relative; cursor: pointer; flex-shrink: 0;
    transition: background 0.25s ease, border-color 0.25s ease;
  }
  .switch-track.on { background: ${C.teal}; border-color: ${C.teal}; }
  .switch-knob {
    position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%;
    background: ${C.cream}; transition: transform 0.25s cubic-bezier(0.22,1,0.36,1);
  }
  .switch-track.on .switch-knob { transform: translateX(20px); background: ${C.cream}; }

  .row-divider { height: 1px; background: ${C.rule}; opacity: 0.7; }

  .ghost-link {
    font-family: system-ui, sans-serif; font-size: 15px; font-weight: 600; color: ${C.mid};
    cursor: pointer; transition: color 0.2s ease;
  }
  .ghost-link:hover { color: ${C.teal}; }
  .ghost-link.danger { color: #8a4a3a; }
  .ghost-link.danger:hover { color: #6b3326; }

  .save-btn {
    font-family: system-ui, sans-serif; font-size: 16px; font-weight: 700; letter-spacing: 0.3px;
    color: ${C.cream}; background: ${C.teal}; border: 1px solid ${C.teal};
    border-radius: 10px; padding: 14px 30px; cursor: pointer;
    transition: background 0.25s ease, box-shadow 0.25s ease, transform 0.15s ease;
  }
  .save-btn:hover { background: #00352f; box-shadow: 0 10px 24px rgba(0,71,65,0.24); }
  .save-btn:active { transform: scale(0.97); }

  .crest-ring {
    position: relative;
  }
  .crest-ring::before {
    content: ""; position: absolute; inset: -7px; border-radius: 50%;
    border: 1px dashed ${C.accent}; opacity: 0.55;
  }

  @media (max-width: 1080px) {
    .sidebar { display: none !important; }
    .main-shell { margin-left: 0 !important; }
    .dossier-head { flex-direction: column !important; text-align: center; gap: 24px !important; }
    .dossier-head .crest-ring { margin: 0 auto; }
    .cred-grid { grid-template-columns: 1fr !important; }
    .pref-grid { grid-template-columns: 1fr !important; }
  }
`;

/* ---------- shared bits ---------- */
const Ey = ({ ch }) => (
  <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: 700, color: C.accent, marginBottom: "10px" }}>{ch}</div>
);

const SectionNum = ({ n }) => (
  <div style={{
    width: "30px", height: "30px", borderRadius: "50%", flexShrink: 0,
    background: C.teal, color: C.cream, display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "Georgia,serif", fontSize: "14px", fontWeight: 700,
  }}>
    {n}
  </div>
);

function Card({ children, style = {} }) {
  return (
    <div className="fade-up dossier-card" style={{ background: C.cream, border: `1px solid ${C.rule}`, borderRadius: "22px", padding: "44px", marginBottom: "40px", boxShadow: "0 4px 16px rgba(0,71,65,0.06)", ...style }}>
      {children}
    </div>
  );
}

/* ---------- sidebar (same shell as rest of product) ---------- */
function Sidebar() {
  const items = [
    ["Dashboard", "▦"],
    ["Documents", "▤"],
    ["Reports", "▥"],
    ["Citations", "❝"],
    ["History", "◷"],
    ["Settings", "⚙"],
  ];
  return (
    <aside className="sidebar" style={{ position: "fixed", top: 0, left: 0, bottom: 0, width: "300px", background: C.cream2, borderRight: `1px solid ${C.rule}`, display: "flex", flexDirection: "column", zIndex: 50 }}>
      <div style={{ padding: "36px 32px 28px", borderBottom: `1px solid ${C.rule}` }}>
        <span style={{ fontFamily: "Georgia,serif", fontSize: "24px", fontWeight: 700, color: C.teal, letterSpacing: "-0.3px" }}>Veridoc</span>
        <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", color: C.muted, marginTop: "6px" }}>Research Workspace</div>
      </div>
      <div style={{ padding: "28px 18px", flex: 1 }}>
        {items.map(([label, icon]) => (
          <div
            key={label}
            className={`nav-row${label === "Settings" ? " active" : ""}`}
            style={{
              display: "flex", alignItems: "center", gap: "16px",
              padding: "16px 16px", margin: "4px 0", borderRadius: "10px",
              cursor: "pointer",
              borderLeft: label === "Settings" ? `3px solid ${C.accent}` : "3px solid transparent",
            }}
          >
            <span style={{ fontSize: "20px", color: label === "Settings" ? C.accent : C.muted, width: "24px", textAlign: "center" }}>{icon}</span>
            <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", color: label === "Settings" ? C.teal : C.mid, fontWeight: label === "Settings" ? 700 : 500 }}>{label}</span>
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

function TopBar() {
  return (
    <div style={{ height: "92px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px", borderBottom: `1px solid ${C.rule}`, background: C.cream, position: "sticky", top: 0, zIndex: 40 }}>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", color: C.muted, fontWeight: 700 }}>
        Researcher Dossier
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "26px" }}>
        <div className="icon-btn" style={{ width: "48px", height: "48px", borderRadius: "10px", border: `1px solid ${C.rule}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
          <span style={{ fontSize: "19px", color: C.mid }}>🔔</span>
          <span style={{ position: "absolute", top: "10px", right: "11px", width: "8px", height: "8px", borderRadius: "50%", background: C.accent }} />
        </div>
      </div>
    </div>
  );
}

/* ===================== 1. RESEARCHER PROFILE — dossier header ===================== */
function ResearcherProfile() {
  return (
    <Card style={{ padding: "52px 48px" }}>
      <div className="dossier-head" style={{ display: "flex", alignItems: "center", gap: "40px" }}>
        <div className="crest-ring" style={{
          width: "128px", height: "128px", borderRadius: "50%", flexShrink: 0,
          background: C.teal, color: C.cream, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "Georgia,serif", fontSize: "46px", fontWeight: 700,
        }}>
          HK
        </div>
        <div style={{ flex: 1 }}>
          <Ey ch="Researcher Profile" />
          <h1 style={{ fontFamily: "Georgia,serif", fontSize: "38px", fontWeight: 700, color: C.teal, lineHeight: 1.1 }}>
            Harish Kumar
          </h1>
          <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "17px", color: C.mid, marginTop: "10px", lineHeight: 1.6 }}>
            Government Engineering College, Ajmer
          </div>
          <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "15px", color: C.muted, marginTop: "2px" }}>
            Department of Computer Science &amp; Engineering
          </div>
          <div style={{ display: "flex", gap: "12px", marginTop: "18px", flexWrap: "wrap" }}>
            <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: C.accent, border: `1px solid ${C.accent}`, borderRadius: "999px", padding: "6px 16px" }}>
              Student Researcher
            </span>
            <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: C.mid, border: `1px solid ${C.rule}`, borderRadius: "999px", padding: "6px 16px" }}>
              Roll No. 25CS38
            </span>
          </div>
        </div>
      </div>

      <div className="row-divider" style={{ margin: "40px 0 32px" }} />

      <div className="cred-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "36px" }}>
        <div>
          <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", color: C.muted, marginBottom: "10px" }}>Full Name</div>
          <input className="text-field" defaultValue="Harish Kumar" />
        </div>
        <div>
          <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", color: C.muted, marginBottom: "10px" }}>Institution</div>
          <input className="text-field" defaultValue="GEC Ajmer" />
        </div>
        <div>
          <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", color: C.muted, marginBottom: "10px" }}>Department</div>
          <input className="text-field" defaultValue="Computer Science & Engineering" />
        </div>
        <div>
          <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", color: C.muted, marginBottom: "10px" }}>Role</div>
          <select className="line-select" defaultValue="Student Researcher">
            <option>Student Researcher</option>
            <option>Faculty Reviewer</option>
            <option>Examination Cell</option>
            <option>Department Admin</option>
          </select>
        </div>
      </div>
    </Card>
  );
}

/* ===================== shared: segmented choice ===================== */
function Segmented({ options, value, onChange }) {
  return (
    <div className="seg-track">
      {options.map((opt) => (
        <span key={opt} className={`seg-opt${value === opt ? " on" : ""}`} onClick={() => onChange(opt)}>
          {opt}
        </span>
      ))}
    </div>
  );
}

function PreferenceRow({ eyebrow, title, description, control }) {
  return (
    <div className="pref-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "start", padding: "30px 0" }}>
      <div>
        <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "11px", letterSpacing: "1.6px", textTransform: "uppercase", color: C.accent, fontWeight: 700, marginBottom: "8px" }}>{eyebrow}</div>
        <div style={{ fontFamily: "Georgia,serif", fontSize: "21px", fontWeight: 700, color: C.teal, marginBottom: "6px" }}>{title}</div>
        <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "14.5px", color: C.mid, lineHeight: 1.6, maxWidth: "420px" }}>{description}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end" }}>{control}</div>
    </div>
  );
}

/* ===================== 2. VERIFICATION PREFERENCES ===================== */
function VerificationPreferences() {
  const [sensitivity, setSensitivity] = useState("Balanced");
  const [standard, setStandard] = useState("IEEE");
  const [mode, setMode] = useState("Standard");

  return (
    <Card>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "8px" }}>
        <SectionNum n="2" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "26px", fontWeight: 700, color: C.teal }}>Verification Preferences</h2>
      </div>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "14.5px", color: C.muted, marginLeft: "46px", marginBottom: "8px" }}>
        How Veridoc examines work submitted under your name.
      </div>

      <div className="row-divider" style={{ margin: "8px 0" }} />
      <PreferenceRow
        eyebrow="Detection"
        title="AI Detection Sensitivity"
        description="A stricter setting flags more borderline phrasing; a lenient setting reserves flags for stronger signals."
        control={<Segmented options={["Lenient", "Balanced", "Strict"]} value={sensitivity} onChange={setSensitivity} />}
      />
      <div className="row-divider" />
      <PreferenceRow
        eyebrow="Citations"
        title="Citation Standards"
        description="The referencing convention used to validate citations against your department's requirements."
        control={
          <select className="line-select" style={{ textAlign: "right", maxWidth: "220px" }} value={standard} onChange={(e) => setStandard(e.target.value)}>
            <option>IEEE</option>
            <option>APA 7th Edition</option>
            <option>MLA 9th Edition</option>
            <option>Chicago</option>
          </select>
        }
      />
      <div className="row-divider" />
      <PreferenceRow
        eyebrow="Depth"
        title="Analysis Mode"
        description="Quick mode is suited to drafts; thorough mode runs a full pass, including line-level citation tracing."
        control={<Segmented options={["Quick", "Standard", "Thorough"]} value={mode} onChange={setMode} />}
      />
    </Card>
  );
}

/* ===================== 3. REPORT PREFERENCES ===================== */
function ReportPreferences() {
  const [format, setFormat] = useState("A4");
  const [watermark, setWatermark] = useState(true);
  const [signature, setSignature] = useState("Dr. A. Sharma");

  return (
    <Card>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "8px" }}>
        <SectionNum n="3" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "26px", fontWeight: 700, color: C.teal }}>Report Preferences</h2>
      </div>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "14.5px", color: C.muted, marginLeft: "46px", marginBottom: "8px" }}>
        How your verification reports are formatted and signed.
      </div>

      <div className="row-divider" style={{ margin: "8px 0" }} />
      <PreferenceRow
        eyebrow="Layout"
        title="PDF Format"
        description="The paper size used when a verification report is exported or printed."
        control={<Segmented options={["A4", "Letter"]} value={format} onChange={setFormat} />}
      />
      <div className="row-divider" />
      <PreferenceRow
        eyebrow="Branding"
        title="Watermark"
        description="Stamp a faint institutional watermark across the body of every exported report."
        control={
          <div className={`switch-track${watermark ? " on" : ""}`} onClick={() => setWatermark(!watermark)}>
            <div className="switch-knob" />
          </div>
        }
      />
      <div className="row-divider" />
      <PreferenceRow
        eyebrow="Sign-off"
        title="Signature"
        description="The reviewer name printed on the signature line of the Final Verdict section."
        control={<input className="text-field" style={{ textAlign: "right", maxWidth: "240px" }} value={signature} onChange={(e) => setSignature(e.target.value)} />}
      />
    </Card>
  );
}

/* ===================== 4. NOTIFICATION SETTINGS ===================== */
function NotificationSettings() {
  const [analysisComplete, setAnalysisComplete] = useState(true);
  const [citationIssues, setCitationIssues] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  const rows = [
    { key: "a", label: "Analysis Complete", desc: "Notify me once a submitted document finishes verification.", state: analysisComplete, set: setAnalysisComplete },
    { key: "b", label: "Citation Issues Found", desc: "Notify me immediately if a missing or unverifiable citation is detected.", state: citationIssues, set: setCitationIssues },
    { key: "c", label: "Weekly Digest", desc: "A short summary of all documents checked under my profile this week.", state: weeklyDigest, set: setWeeklyDigest },
  ];

  return (
    <Card>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "8px" }}>
        <SectionNum n="4" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "26px", fontWeight: 700, color: C.teal }}>Notification Settings</h2>
      </div>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "14.5px", color: C.muted, marginLeft: "46px", marginBottom: "8px" }}>
        Choose what's worth interrupting you for.
      </div>

      <div className="row-divider" style={{ margin: "8px 0" }} />
      {rows.map((row, i) => (
        <div key={row.key}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "26px 0", gap: "24px" }}>
            <div>
              <div style={{ fontFamily: "Georgia,serif", fontSize: "19px", fontWeight: 700, color: C.ink, marginBottom: "4px" }}>{row.label}</div>
              <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "14px", color: C.mid, maxWidth: "480px" }}>{row.desc}</div>
            </div>
            <div className={`switch-track${row.state ? " on" : ""}`} onClick={() => row.set(!row.state)}>
              <div className="switch-knob" />
            </div>
          </div>
          {i < rows.length - 1 && <div className="row-divider" />}
        </div>
      ))}
    </Card>
  );
}

/* ===================== 5. SECURITY & PRIVACY ===================== */
function SecurityPrivacy() {
  const [twoFactor, setTwoFactor] = useState(true);

  return (
    <Card>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "8px" }}>
        <SectionNum n="5" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "26px", fontWeight: 700, color: C.teal }}>Security &amp; Privacy</h2>
      </div>
      <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "14.5px", color: C.muted, marginLeft: "46px", marginBottom: "8px" }}>
        How your work and identity are protected on Veridoc.
      </div>

      <div className="row-divider" style={{ margin: "8px 0" }} />
      <PreferenceRow
        eyebrow="Login"
        title="Two-Factor Authentication"
        description="Require a one-time code from your device each time you sign in to your profile."
        control={<div className={`switch-track${twoFactor ? " on" : ""}`} onClick={() => setTwoFactor(!twoFactor)}><div className="switch-knob" /></div>}
      />
      <div className="row-divider" />
      <PreferenceRow
        eyebrow="Retention"
        title="Document Storage"
        description="Submitted documents and their reports are retained for the current academic year, then archived."
        control={<div style={{ fontFamily: "Georgia,serif", fontSize: 19, fontWeight: 700, color: C.teal }}>Academic Year</div>}
      />
      <div className="row-divider" />
      <PreferenceRow
        eyebrow="Visibility"
        title="Profile Visibility"
        description="Control who at your institution can see your verification history and originality record."
        control={
          <select className="line-select" style={{ textAlign: "right", maxWidth: "220px" }} defaultValue="Faculty Only">
            <option>Private</option>
            <option>Faculty Only</option>
            <option>Department</option>
          </select>
        }
      />
    </Card>
  );
}

/* ===================== 6. ACCOUNT ACTIONS ===================== */
function AccountActions() {
  return (
    <Card style={{ background: C.cream2, marginBottom: "0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "28px" }}>
        <SectionNum n="6" />
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "26px", fontWeight: 700, color: C.teal }}>Account Actions</h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginLeft: "46px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "Georgia,serif", fontSize: "17px", fontWeight: 700, color: C.ink }}>Download my records</div>
            <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13.5px", color: C.mid, marginTop: "2px" }}>Export every report filed under your profile as a single archive.</div>
          </div>
          <span className="ghost-link">Request export →</span>
        </div>
        <div className="row-divider" />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "Georgia,serif", fontSize: "17px", fontWeight: 700, color: C.ink }}>Transfer department</div>
            <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13.5px", color: C.mid, marginTop: "2px" }}>Move your profile to a new department or institution.</div>
          </div>
          <span className="ghost-link">Start transfer →</span>
        </div>
        <div className="row-divider" />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "Georgia,serif", fontSize: "17px", fontWeight: 700, color: "#6b3326" }}>Deactivate profile</div>
            <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13.5px", color: C.mid, marginTop: "2px" }}>Your verification history is preserved; you may reactivate at any time.</div>
          </div>
          <span className="ghost-link danger">Deactivate →</span>
        </div>
      </div>
    </Card>
  );
}

/* ---------- footer ---------- */
function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${C.rule}`, marginTop: "48px" }}>
      <div style={{ padding: "36px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", color: C.muted }}>© 2024 Veridoc Academic Ltd.</span>
        <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "16px", letterSpacing: "1px", color: C.accent, fontWeight: 700, textTransform: "uppercase" }}>
          Day 15 of 30 · 30 Day 30 SIH Solutions Series
        </span>
      </div>
    </footer>
  );
}

/* ===================== APP ===================== */
export default function App() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Sidebar />
      <div className="main-shell" style={{ marginLeft: "300px", minHeight: "100vh", background: C.cream }}>
        <TopBar />
        <div className="page-in" style={{ maxWidth: "1320px", margin: "0 auto", padding: "56px 48px 0" }}>
          <ResearcherProfile />
          <VerificationPreferences />
          <ReportPreferences />
          <NotificationSettings />
          <SecurityPrivacy />
          <AccountActions />

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "16px", marginTop: "8px" }}>
            <span className="ghost-link" style={{ alignSelf: "center" }}>Discard changes</span>
            <button className="save-btn">Save Profile</button>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
}
