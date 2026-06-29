/* =====================================================================
   VERIDOC ACADEMIC — DOCUMENT VERIFICATION REPORT
   Official-document styling: A4 page, print-ready, letterhead + seal.
   Theme: Deep Teal #004741 / Warm Cream #F0EDE4
   ===================================================================== */

import { getActiveDocument } from "../data/demoDocuments";

const C = {
  teal: "#004741",
  tealDeep: "#00332e",
  cream: "#F0EDE4",
  paper: "#FAF8F2",
  ink: "#1f2421",
  sub: "#52605c",
  rule: "#cdc6b4",
  ruleSoft: "#e2dccb",
  gold: "#9c7a3c",
  goldSoft: "rgba(156,122,60,0.14)",
  good: "#2f6b46",
  goodBg: "rgba(47,107,70,0.10)",
  warn: "#9c6b1f",
  warnBg: "rgba(156,107,31,0.12)",
  bad: "#8a3b2b",
  badBg: "rgba(138,59,43,0.10)",
};

const CSS = `
  @page { size: A4; margin: 0; }

  .vdoc-root { background: ${C.cream}; font-family: 'Source Serif 4', Georgia, 'Times New Roman', serif; color: ${C.ink}; }
  .vdoc-page {
    width: 210mm;
    min-height: 297mm;
    margin: 0 auto;
    background: ${C.paper};
    position: relative;
    box-shadow: 0 0 0 1px ${C.rule}, 0 18px 50px rgba(0,40,36,0.18);
  }
  .vdoc-inner { padding: 16mm 16mm 14mm; position: relative; }

  .label-eyebrow {
    font-family: 'Inter', system-ui, sans-serif;
    font-size: 10.5px;
    letter-spacing: 2.6px;
    text-transform: uppercase;
    font-weight: 700;
    color: ${C.gold};
  }
  .label-small {
    font-family: 'Inter', system-ui, sans-serif;
    font-size: 11px;
    letter-spacing: 0.5px;
    color: ${C.sub};
  }
  .mono-id {
    font-family: 'JetBrains Mono', 'Courier New', monospace;
    letter-spacing: 0.5px;
  }

  .section-num {
    font-family: 'Source Serif 4', Georgia, serif;
    font-size: 13px;
    font-weight: 700;
    color: ${C.cream};
    background: ${C.teal};
    width: 26px; height: 26px;
    border-radius: 50%;
    display: inline-flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .section-title {
    font-family: 'Source Serif 4', Georgia, serif;
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0.2px;
    color: ${C.teal};
  }
  .section-block { margin-top: 9mm; }
  .section-head { display: flex; align-items: center; gap: 10px; margin-bottom: 5mm; }
  .section-rule { height: 1px; background: ${C.rule}; margin-top: 3mm; }

  .seal {
    width: 64px; height: 64px; border-radius: 50%;
    border: 1.6px solid ${C.teal};
    display: flex; align-items: center; justify-content: center;
    position: relative;
    flex-shrink: 0;
  }
  .seal::before {
    content: ""; position: absolute; inset: 5px; border-radius: 50%;
    border: 1px dashed ${C.gold};
  }
  .seal-inner {
    font-family: 'Source Serif 4', Georgia, serif;
    font-weight: 700; font-size: 18px; color: ${C.teal}; letter-spacing: 0.5px;
  }

  .stamp {
    position: absolute;
    border: 2.2px solid currentColor;
    border-radius: 10px;
    padding: 9px 18px;
    font-family: 'Inter', system-ui, sans-serif;
    font-weight: 800;
    font-size: 18px;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    transform: rotate(-7deg);
    opacity: 0.92;
    mix-blend-mode: multiply;
    pointer-events: none;
  }
  .stamp::after {
    content: "";
    position: absolute; inset: 4px;
    border: 1px solid currentColor;
    border-radius: 6px;
    opacity: 0.6;
  }

  .info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border: 1px solid ${C.rule};
    border-radius: 3px;
    overflow: hidden;
  }
  .info-cell {
    padding: 9px 16px;
    border-bottom: 1px solid ${C.ruleSoft};
    border-right: 1px solid ${C.ruleSoft};
    display: flex; flex-direction: column; gap: 3px;
  }
  .info-cell:nth-child(even) { border-right: none; }
  .info-cell-value {
    font-family: 'Source Serif 4', Georgia, serif;
    font-size: 14.5px; font-weight: 600; color: ${C.ink};
  }

  .gauge-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; }
  .gauge-card {
    border: 1px solid ${C.rule};
    border-radius: 4px;
    padding: 7mm 8mm;
    background: ${C.cream};
    display: flex; align-items: center; gap: 8mm;
  }
  .gauge-num {
    font-family: 'Source Serif 4', Georgia, serif;
    font-size: 40px; font-weight: 700; line-height: 1;
  }
  .gauge-bar-track { height: 7px; border-radius: 4px; background: ${C.ruleSoft}; overflow: hidden; margin-top: 6px; }
  .gauge-bar-fill { height: 100%; border-radius: 4px; }

  table.report-table { width: 100%; border-collapse: collapse; font-size: 13px; }
  table.report-table th {
    font-family: 'Inter', system-ui, sans-serif;
    font-size: 10.5px; letter-spacing: 1.2px; text-transform: uppercase;
    color: ${C.sub}; text-align: left; font-weight: 700;
    padding: 6px 10px; border-bottom: 1.4px solid ${C.teal};
  }
  table.report-table td {
    padding: 9px 10px;
    border-bottom: 1px solid ${C.ruleSoft};
    vertical-align: top;
  }
  table.report-table tr:last-child td { border-bottom: none; }

  .pill {
    display: inline-flex; align-items: center; gap: 5px;
    font-family: 'Inter', system-ui, sans-serif;
    font-size: 10.5px; font-weight: 700; letter-spacing: 0.4px;
    padding: 3px 9px; border-radius: 20px;
  }

  .flag-entry { display: flex; gap: 10px; padding: 8px 0; border-bottom: 1px solid ${C.ruleSoft}; }
  .flag-entry:last-child { border-bottom: none; }
  .flag-tag {
    flex-shrink: 0; width: 22px; height: 22px; border-radius: 4px;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Inter', sans-serif; font-size: 11px; font-weight: 700;
  }

  .rec-list { list-style: none; display: flex; flex-direction: column; gap: 7px; }
  .rec-list li { display: flex; gap: 10px; font-size: 13.5px; line-height: 1.5; }
  .rec-list li::before {
    content: "—"; color: ${C.gold}; font-weight: 700; flex-shrink: 0;
  }

  .verdict-box {
    border: 1.6px solid ${C.teal};
    border-radius: 4px;
    padding: 9mm 10mm;
    background: linear-gradient(180deg, ${C.cream} 0%, ${C.paper} 100%);
    position: relative;
    overflow: hidden;
  }

  .sig-line {
    border-top: 1px solid ${C.ink};
    margin-top: 26px;
    padding-top: 6px;
  }

  .watermark {
    position: absolute;
    top: 42%; left: 50%;
    transform: translate(-50%,-50%) rotate(-28deg);
    font-family: 'Source Serif 4', Georgia, serif;
    font-size: 100px;
    font-weight: 700;
    color: ${C.teal};
    opacity: 0.035;
    white-space: nowrap;
    pointer-events: none;
    z-index: 0;
  }

  .footer-bar {
    margin-top: 12mm;
    padding-top: 5mm;
    border-top: 1px solid ${C.rule};
    display: flex; justify-content: space-between; align-items: center;
    font-family: 'Inter', system-ui, sans-serif;
    font-size: 10px; color: ${C.sub}; letter-spacing: 0.3px;
  }

  .no-print { }

  @media print {
    body { background: white !important; }
    .no-print { display: none !important; }
    .vdoc-root { background: white !important; padding: 0 !important; }
    .vdoc-page { box-shadow: none !important; margin: 0 !important; width: 210mm; min-height: 297mm; }
    .vdoc-inner { padding: 14mm 16mm 12mm !important; }
  }

  @media (max-width: 880px) {
    .vdoc-page { width: 100%; min-height: auto; }
    .vdoc-inner { padding: 8mm 6mm 10mm; }
    .info-grid { grid-template-columns: 1fr; }
    .info-cell:nth-child(even) { border-right: 1px solid ${C.ruleSoft}; }
    .gauge-row { grid-template-columns: 1fr; }
    .header-flex { flex-direction: column; align-items: flex-start !important; gap: 14px; }
    .header-flex .seal { align-self: flex-end; }
  }

  .print-btn {
    font-family: 'Inter', system-ui, sans-serif;
    font-weight: 700; font-size: 14px; letter-spacing: 0.3px;
    background: ${C.teal}; color: ${C.cream};
    border: 1px solid ${C.teal}; border-radius: 8px;
    padding: 12px 22px; cursor: pointer;
    transition: transform 0.15s ease, box-shadow 0.2s ease;
  }
  .print-btn:hover { box-shadow: 0 8px 20px rgba(0,71,65,0.25); transform: translateY(-1px); }
  .print-btn:active { transform: scale(0.97); }
  .print-btn-o {
    font-family: 'Inter', system-ui, sans-serif;
    font-weight: 700; font-size: 14px; letter-spacing: 0.3px;
    background: transparent; color: ${C.teal};
    border: 1px solid ${C.teal}; border-radius: 8px;
    padding: 12px 22px; cursor: pointer;
    transition: transform 0.15s ease;
  }
  .print-btn-o:hover { background: rgba(0,71,65,0.06); }
  .print-btn-o:active { transform: scale(0.97); }
`;

/* ---------------------------------------------------------------------
   Data — one report payload per predefined demo document. Each report's
   originality / AI probability figures match the corresponding entry in
   DEMO_DOCUMENTS; citations, flags, and recommendations are illustrative
   detail consistent with that document's verdict, not separate stats.
   --------------------------------------------------------------------- */
const REPORTS_BY_FILE = {
  "Research_Methodology.pdf": {
    documentId: "VD-2026-040112-RM",
    issuedOn: "29 June 2026, 14:32 IST",
    institution: "Government Engineering College, Ajmer",
    department: "Department of Computer Science & Engineering",
    doc: {
      title: "Research Methodology for Applied Computer Science Projects",
      author: "Harish Kumar",
      rollNo: "25CS38",
      course: "B.Tech CSE · Batch 2025–2029",
      fileName: "Research_Methodology.pdf",
      pages: 14,
      words: 4820,
      submittedOn: "27 June 2026",
      checkedOn: "29 June 2026",
    },
    originality: 94,
    aiProbability: 18,
    citations: {
      total: 16,
      verified: 15,
      unverifiable: 1,
      missing: 0,
      style: "IEEE",
      rows: [
        { ref: "[02]", source: "Creswell, Research Design: Qualitative, Quantitative, and Mixed Methods Approaches (2018)", status: "verified" },
        { ref: "[05]", source: "Saunders et al., Research Methods for Business Students (2019)", status: "verified" },
        { ref: "[09]", source: "IEEE Citation Reference Guide (2024)", status: "verified" },
        { ref: "[11]", source: "Departmental Style Guide, Examination Cell Archive", status: "unverifiable" },
      ],
    },
    flagged: [
      { id: "2.3", kind: "ai", text: "A short passage describing sampling methodology shows uniform sentence rhythm worth a second read." },
      { id: "4.1", kind: "similarity", text: "Brief phrase overlap with a commonly used definition of mixed-methods research; standard terminology, low concern." },
    ],
    recommendations: [
      "No corrective action required before this report is marked Verified.",
      "Optional: revisit Section 2.3 if a stricter AI-detection sensitivity is preferred for resubmission.",
    ],
    verdict: {
      label: "Verified",
      tone: "good",
      summary:
        "The submission shows strong original authorship, a low probability of AI generation, and well-formed citations. No outstanding issues were found.",
    },
    reviewer: { name: "Dr. A. Sharma", role: "Examination Cell · Academic Integrity Office" },
  },

  "Climate_Change_Study.pdf": {
    documentId: "VD-2026-040118-CC",
    issuedOn: "29 June 2026, 14:46 IST",
    institution: "Government Engineering College, Ajmer",
    department: "Department of Environmental Studies",
    doc: {
      title: "Observed Trends in Regional Climate Change: A Comparative Study",
      author: "Harish Kumar",
      rollNo: "25CS38",
      course: "B.Tech CSE · Batch 2025–2029",
      fileName: "Climate_Change_Study.pdf",
      pages: 21,
      words: 7150,
      submittedOn: "28 June 2026",
      checkedOn: "29 June 2026",
    },
    originality: 89,
    aiProbability: 12,
    citations: {
      total: 24,
      verified: 22,
      unverifiable: 2,
      missing: 0,
      style: "APA 7th Edition",
      rows: [
        { ref: "[04]", source: "IPCC, Sixth Assessment Report — Working Group I (2021)", status: "verified" },
        { ref: "[10]", source: "Ministry of Earth Sciences, India Climate Atlas (2023)", status: "verified" },
        { ref: "[16]", source: "Regional rainfall dataset, open repository mirror", status: "unverifiable" },
        { ref: "[19]", source: "NOAA, Global Surface Temperature Anomalies (2024)", status: "verified" },
      ],
    },
    flagged: [
      { id: "3.4", kind: "similarity", text: "Paraphrased summary of IPCC findings closely tracks the source structure; attribution is present but could be tightened." },
    ],
    recommendations: [
      "No corrective action required before this report is marked Verified.",
      "Optional: add a direct quotation or page reference for the IPCC summary in Section 3.4 for stronger traceability.",
    ],
    verdict: {
      label: "Verified",
      tone: "good",
      summary:
        "The submission demonstrates strong original authorship and a low probability of AI generation. Citation quality is high, with only minor traceability suggestions.",
    },
    reviewer: { name: "Dr. A. Sharma", role: "Examination Cell · Academic Integrity Office" },
  },

  "AI_in_Education.docx": {
    documentId: "VD-2026-040125-AE",
    issuedOn: "29 June 2026, 15:02 IST",
    institution: "Government Engineering College, Ajmer",
    department: "Department of Computer Science & Engineering",
    doc: {
      title: "The Role of Artificial Intelligence in Modern Educational Practice",
      author: "Harish Kumar",
      rollNo: "25CS38",
      course: "B.Tech CSE · Batch 2025–2029",
      fileName: "AI_in_Education.docx",
      pages: 12,
      words: 3960,
      submittedOn: "26 June 2026",
      checkedOn: "29 June 2026",
    },
    originality: 76,
    aiProbability: 41,
    citations: {
      total: 13,
      verified: 8,
      unverifiable: 2,
      missing: 3,
      style: "APA 7th Edition",
      rows: [
        { ref: "[01]", source: "UNESCO, AI and Education: Guidance for Policy-Makers (2021)", status: "verified" },
        { ref: "[05]", source: "Untitled web source cited in paragraph 2.1", status: "missing" },
        { ref: "[08]", source: "Holmes et al., Artificial Intelligence in Education (2019)", status: "verified" },
        { ref: "[10]", source: "Blog post on adaptive learning platforms, no publication date", status: "unverifiable" },
        { ref: "[12]", source: "In-text claim about classroom adoption rates with no listed source", status: "missing" },
      ],
    },
    flagged: [
      { id: "1.4", kind: "ai", text: "Introductory paragraph shows uniform sentence rhythm and generic phrasing consistent with model-generated text." },
      { id: "2.1", kind: "citation", text: "In-text reference lacks a corresponding entry in the bibliography." },
      { id: "3.3", kind: "ai", text: "Transition sentence pattern recurs identically in two separate sections." },
      { id: "4.2", kind: "citation", text: "Statistical claim about classroom adoption is unattributed." },
    ],
    recommendations: [
      "Add bibliography entries for the sources referenced in Sections 2.1 and 4.2 before resubmission.",
      "Rewrite the introductory paragraph in Section 1.4 in the author's own words and re-run detection.",
      "Replace the unattributed adoption-rate statistic in Section 4.2 with a cited source or remove the claim.",
      "Re-verify reference [10] once a publication date or author can be identified.",
    ],
    verdict: {
      label: "Citation Required",
      tone: "warn",
      summary:
        "The submission shows a moderate likelihood of AI-assisted phrasing and several citation gaps. Three missing citations and one unattributed statistic must be resolved before this report can be marked Verified.",
    },
    reviewer: { name: "Dr. A. Sharma", role: "Examination Cell · Academic Integrity Office" },
  },
};

function buildReport() {
  const active = getActiveDocument();
  return REPORTS_BY_FILE[active?.fileName] || REPORTS_BY_FILE["Research_Methodology.pdf"];
}

const VERDICT_STYLES = {
  good: { color: C.good, bg: C.goodBg },
  warn: { color: C.warn, bg: C.warnBg },
  bad: { color: C.bad, bg: C.badBg },
};

const FLAG_STYLES = {
  ai: { color: C.bad, bg: C.badBg, glyph: "AI" },
  citation: { color: C.warn, bg: C.warnBg, glyph: "CT" },
  similarity: { color: C.gold, bg: C.goldSoft, glyph: "SM" },
};

const CITATION_STATUS = {
  verified: { label: "Verified", color: C.good, bg: C.goodBg },
  unverifiable: { label: "Unverifiable", color: C.warn, bg: C.warnBg },
  missing: { label: "Missing", color: C.bad, bg: C.badBg },
};

/* ---------------------------------------------------------------------
   Small building blocks
   --------------------------------------------------------------------- */
function SectionHead({ n, title }) {
  return (
    <div className="section-head">
      <span className="section-num">{n}</span>
      <span className="section-title">{title}</span>
    </div>
  );
}

function InfoCell({ label, value }) {
  return (
    <div className="info-cell">
      <span className="label-small">{label}</span>
      <span className="info-cell-value">{value}</span>
    </div>
  );
}

function Gauge({ value, label, color, sub }) {
  return (
    <div className="gauge-card">
      <div className="gauge-num" style={{ color }}>{value}%</div>
      <div style={{ flex: 1 }}>
        <div className="label-small" style={{ fontWeight: 700, color: C.ink, marginBottom: 2 }}>{label}</div>
        <div className="gauge-bar-track">
          <div className="gauge-bar-fill" style={{ width: `${value}%`, background: color }} />
        </div>
        <div className="label-small" style={{ marginTop: 6 }}>{sub}</div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------
   Main report
   --------------------------------------------------------------------- */
export default function AcademicVerificationReport() {
  const r = buildReport();
  const vTone = VERDICT_STYLES[r.verdict.tone];

  const handlePrint = () => window.print();

  return (
    <div className="vdoc-root" style={{ minHeight: "100vh", padding: "28px 0 56px" }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* toolbar — hidden on print */}
      <div
        className="no-print"
        style={{
          maxWidth: "210mm", margin: "0 auto 18px", padding: "0 4px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}
      >
        <div>
          <div className="label-eyebrow">Veridoc Academic</div>
          <div style={{ fontFamily: "'Source Serif 4',Georgia,serif", fontSize: 20, fontWeight: 700, color: C.teal, marginTop: 2 }}>
            Document Verification Report
          </div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="print-btn-o" onClick={handlePrint}>Export to PDF</button>
          <button className="print-btn" onClick={handlePrint}>Print Report</button>
        </div>
      </div>

      <div className="vdoc-page">
        <div className="vdoc-inner">
          <div className="watermark">VERIFIED</div>

          {/* ============ 1. INSTITUTION HEADER ============ */}
          <div className="header-flex" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 1 }}>
            <div>
              <div className="label-eyebrow">Office of Academic Integrity</div>
              <div style={{ fontFamily: "'Source Serif 4',Georgia,serif", fontSize: 25, fontWeight: 700, color: C.teal, marginTop: 4, lineHeight: 1.15 }}>
                {r.institution}
              </div>
              <div className="label-small" style={{ marginTop: 4 }}>{r.department}</div>
            </div>
            <div className="seal">
              <span className="seal-inner">VD</span>
            </div>
          </div>

          <div style={{ marginTop: "8mm", display: "flex", justifyContent: "space-between", alignItems: "baseline", position: "relative", zIndex: 1 }}>
            <div className="label-small">
              Document ID&nbsp; <span className="mono-id" style={{ color: C.ink, fontWeight: 700 }}>{r.documentId}</span>
            </div>
            <div className="label-small">Issued&nbsp; {r.issuedOn}</div>
          </div>

          <div className="section-rule" style={{ marginTop: "5mm", background: C.teal, height: "2px" }} />

          {/* ============ 2. DOCUMENT INFORMATION ============ */}
          <div className="section-block">
            <SectionHead n="2" title="Document Information" />
            <div style={{ fontFamily: "'Source Serif 4',Georgia,serif", fontSize: 19, fontWeight: 700, color: C.ink, marginBottom: "5mm", lineHeight: 1.35 }}>
              {r.doc.title}
            </div>
            <div className="info-grid">
              <InfoCell label="Author" value={r.doc.author} />
              <InfoCell label="Roll Number" value={r.doc.rollNo} />
              <InfoCell label="Programme" value={r.doc.course} />
              <InfoCell label="File Submitted" value={r.doc.fileName} />
              <InfoCell label="Pages / Word Count" value={`${r.doc.pages} pages · ${r.doc.words.toLocaleString()} words`} />
              <InfoCell label="Submitted On" value={r.doc.submittedOn} />
              <InfoCell label="Checked On" value={r.doc.checkedOn} />
              <InfoCell label="Citation Style" value={r.citations.style} />
            </div>
          </div>

          {/* ============ 3. ORIGINALITY SCORE ============ */}
          <div className="section-block">
            <SectionHead n="3" title="Originality Score" />
            <Gauge
              value={r.originality}
              label="Originality Score"
              color={C.good}
              sub="Proportion of content with no substantive match to existing sources."
            />
          </div>

          {/* ============ 4. AI PROBABILITY ============ */}
          <div className="section-block">
            <SectionHead n="4" title="AI Probability" />
            <Gauge
              value={r.aiProbability}
              label="AI Probability"
              color={r.aiProbability > 40 ? C.bad : r.aiProbability > 15 ? C.warn : C.good}
              sub="Estimated likelihood the text was produced by a generative model."
            />
          </div>

          {/* ============ 5. CITATION ANALYSIS ============ */}
          <div className="section-block">
            <SectionHead n="5" title="Citation Analysis" />
            <div style={{ display: "flex", gap: "10mm", marginBottom: "4mm" }}>
              <div className="label-small"><b style={{ color: C.ink }}>{r.citations.total}</b> total references</div>
              <div className="label-small" style={{ color: C.good }}><b>{r.citations.verified}</b> verified</div>
              <div className="label-small" style={{ color: C.warn }}><b>{r.citations.unverifiable}</b> unverifiable</div>
              <div className="label-small" style={{ color: C.bad }}><b>{r.citations.missing}</b> missing</div>
            </div>
            <table className="report-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>Ref</th>
                  <th style={{ width: "62%" }}>Source</th>
                  <th style={{ width: "30%" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {r.citations.rows.map((row) => {
                  const s = CITATION_STATUS[row.status];
                  return (
                    <tr key={row.ref}>
                      <td className="mono-id" style={{ fontWeight: 700, color: C.teal }}>{row.ref}</td>
                      <td>{row.source}</td>
                      <td>
                        <span className="pill" style={{ color: s.color, background: s.bg }}>{s.label}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* ============ 6. FLAGGED SECTIONS ============ */}
          <div className="section-block">
            <SectionHead n="6" title="Flagged Sections" />
            <div style={{ border: `1px solid ${C.rule}`, borderRadius: 4, padding: "5mm 6mm", background: C.cream }}>
              {r.flagged.map((f) => {
                const s = FLAG_STYLES[f.kind];
                return (
                  <div className="flag-entry" key={f.id}>
                    <div className="flag-tag" style={{ color: s.color, background: s.bg }}>{s.glyph}</div>
                    <div style={{ flex: 1 }}>
                      <span className="mono-id label-small" style={{ fontWeight: 700, color: C.ink, marginRight: 8 }}>§{f.id}</span>
                      <span style={{ fontSize: 13.5 }}>{f.text}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ============ 7. RECOMMENDATIONS ============ */}
          <div className="section-block">
            <SectionHead n="7" title="Recommendations" />
            <ul className="rec-list">
              {r.recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
            </ul>
          </div>

          {/* ============ 8. FINAL VERDICT ============ */}
          <div className="section-block">
            <SectionHead n="8" title="Final Verdict" />
            <div className="verdict-box">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8mm" }}>
                <div style={{ flex: 1 }}>
                  <span className="pill" style={{ color: vTone.color, background: vTone.bg, fontSize: 13, padding: "5px 14px" }}>
                    {r.verdict.label}
                  </span>
                  <p style={{ marginTop: "4mm", fontSize: 14, lineHeight: 1.65, color: C.ink, maxWidth: "120mm" }}>
                    {r.verdict.summary}
                  </p>

                  <div className="sig-line" style={{ maxWidth: "70mm" }}>
                    <div style={{ fontFamily: "'Source Serif 4',Georgia,serif", fontSize: 14, fontWeight: 700, color: C.ink }}>
                      {r.reviewer.name}
                    </div>
                    <div className="label-small">{r.reviewer.role}</div>
                  </div>
                </div>

                <div className="stamp" style={{ color: vTone.color, position: "relative", top: 0, right: 0 }}>
                  {r.verdict.label}
                </div>
              </div>
            </div>
          </div>

          {/* footer */}
          <div className="footer-bar">
            <span>Generated by Veridoc Academic Integrity Platform</span>
            <span className="mono-id">{r.documentId}</span>
          </div>
        </div>
      </div>

      <div className="no-print" style={{ maxWidth: "210mm", margin: "16px auto 0", padding: "0 4px" }}>
        <div className="label-small" style={{ textAlign: "center" }}>
          This is a preview. Use “Export to PDF” to save an A4, print-ready copy of this report.
        </div>
      </div>
    </div>
  );
}
