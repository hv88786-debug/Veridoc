import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import AppShell from "./AppShell";
import LandingPage from "./pages/LandingPage";
import DashboardPage from "./pages/DashboardPage";
import WorkspacePage from "./pages/WorkspacePage";
import AnalysisResultPage from "./pages/AnalysisResultPage";
import AcademicVerificationReport from "./components/AcademicVerificationReport";
import ProfileSettings from "./components/ProfileSettings";

import "./index.css";

const C = { teal:"#004741", cream:"#F0EDE4", cream2:"#E4E0D6", rule:"#c8c4b8", accent:"#a0522d" };

const PATCH_CSS = `
  .vd-float-nav { position: fixed; top: 16px; right: 16px; z-index: 9999; display: flex; gap: 8px; }
  .vd-float-btn { font-family: system-ui,sans-serif; font-size: 14px; font-weight: 700; color: ${C.teal}; background: ${C.cream}; border: 1px solid ${C.rule}; border-radius: 10px; padding: 10px 20px; cursor: pointer; box-shadow: 0 4px 16px rgba(0,71,65,0.12); transition: box-shadow 0.2s ease, transform 0.15s ease; }
  .vd-float-btn:hover { box-shadow: 0 8px 24px rgba(0,71,65,0.18); transform: translateY(-1px); }
  .vd-float-btn:active { transform: scale(0.97); }
`;

function FloatingNav() {
  const navigate = useNavigate();
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PATCH_CSS }} />
      <div className="vd-float-nav">
        <button className="vd-float-btn" onClick={() => window.history.back()}>← Back</button>
        <button className="vd-float-btn" onClick={() => navigate("/dashboard")}>⌂ Dashboard</button>
      </div>
    </>
  );
}

function VerificationReportWrapper() {
  return <><FloatingNav /><AcademicVerificationReport /></>;
}
function ProfileWrapper() {
  return <><FloatingNav /><ProfileSettings /></>;
}

function NotFound() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight:"100vh", background:C.cream, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"24px" }}>
      <div style={{ fontFamily:"system-ui,sans-serif", fontSize:"13px", letterSpacing:"3px", textTransform:"uppercase", fontWeight:700, color:C.accent }}>404</div>
      <h1 style={{ fontFamily:"Georgia,serif", fontSize:"48px", fontWeight:700, color:C.teal, letterSpacing:"-1px" }}>Page not found.</h1>
      <button onClick={() => navigate("/")} style={{ fontFamily:"system-ui,sans-serif", fontSize:"17px", fontWeight:700, color:C.cream, background:C.teal, border:"none", borderRadius:"10px", padding:"16px 36px", cursor:"pointer" }}>Go Home</button>
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{ minHeight: "100vh" }}
      >
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<AppShell><DashboardPage /></AppShell>} />
          <Route path="/workspace" element={<AppShell><WorkspacePage /></AppShell>} />
          <Route path="/analysis-result" element={<AppShell><AnalysisResultPage /></AppShell>} />
          <Route path="/verification-report" element={<VerificationReportWrapper />} />
          <Route path="/profile" element={<ProfileWrapper />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
