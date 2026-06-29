// ============================================================
// Predefined demo document analysis results.
// Every score shown anywhere in the app for these three files
// comes from this single object — nothing is randomly generated.
// ============================================================

export const DEMO_DOCUMENTS = {
  "Research_Methodology.pdf": {
    fileName: "Research_Methodology.pdf",
    originality: 94,
    aiProbability: 18,
    citationQuality: 87,
    verdict: "Verified",
  },
  "Climate_Change_Study.pdf": {
    fileName: "Climate_Change_Study.pdf",
    originality: 89,
    aiProbability: 12,
    citationQuality: 92,
    verdict: "Verified",
  },
  "AI_in_Education.docx": {
    fileName: "AI_in_Education.docx",
    originality: 76,
    aiProbability: 41,
    citationQuality: 71,
    verdict: "Citation Required",
  },
};

// Fallback used only if a file outside the predefined demo set is
// somehow submitted (keeps the UI from breaking, still no randomness).
export const DEFAULT_DOCUMENT = DEMO_DOCUMENTS["Research_Methodology.pdf"];

// Matches an uploaded/dropped File's name against the predefined set.
// Falls back to the default demo document for any unrecognized name,
// since this is a predefined-results demo, not a live analyzer.
export function resolveDemoDocument(fileName) {
  if (fileName && DEMO_DOCUMENTS[fileName]) {
    return DEMO_DOCUMENTS[fileName];
  }
  return DEFAULT_DOCUMENT;
}

// Verdict copy used on the result hero — keeps presentation logic
// (not the numbers) centralized alongside the data it describes.
export const VERDICT_COPY = {
  Verified: {
    heading: "Document Verified.",
    badge: "Cleared for Submission",
    summary:
      "has been examined against academic integrity standards and shows strong markers of original authorship.",
  },
  "Citation Required": {
    heading: "Citation Required.",
    badge: "Needs Citation Review",
    summary:
      "has been examined against academic integrity standards and shows sections that need stronger or corrected source attribution before it can be cleared.",
  },
};

const STORAGE_KEY = "veridoc_active_document";

// Lightweight cross-route handoff for the demo: the workspace page
// stores which predefined document was analyzed, and the result page
// reads it back. No backend, no randomness — just passing along which
// of the three fixed records to render.
export function setActiveDocument(doc) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
  } catch {
    // sessionStorage unavailable — page will fall back to default doc
  }
}

export function getActiveDocument() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore parse/storage errors
  }
  return DEFAULT_DOCUMENT;
}

// ------------------------------------------------------------
// Dashboard summary — derived from the same three demo records,
// not separate marketing numbers. Reflects the actual state of
// each of the three predefined documents in this prototype:
//   Research_Methodology.pdf   -> Completed (Verified)
//   Climate_Change_Study.pdf   -> Completed (Verified)
//   AI_in_Education.docx       -> Pending (Citation Required, awaiting resubmission)
// ------------------------------------------------------------
export const DASHBOARD_DOCUMENTS = [
  { ...DEMO_DOCUMENTS["Research_Methodology.pdf"], status: "Completed" },
  { ...DEMO_DOCUMENTS["Climate_Change_Study.pdf"], status: "Completed" },
  { ...DEMO_DOCUMENTS["AI_in_Education.docx"], status: "Pending" },
];

export const DASHBOARD_SUMMARY = {
  documentsUnderReview: DASHBOARD_DOCUMENTS.length,
  completedReports: DASHBOARD_DOCUMENTS.filter(d => d.status === "Completed").length,
  pendingReview: DASHBOARD_DOCUMENTS.filter(d => d.status === "Pending").length,
};
