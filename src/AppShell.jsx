import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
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
};

const SHELL_CSS = `
  .shell-nav-row {
    display: flex; align-items: center; gap: 16px;
    padding: 15px 16px; margin: 4px 0; border-radius: 10px;
    cursor: pointer;
    border-left: 3px solid transparent;
    transition: background 0.25s cubic-bezier(0.22,1,0.36,1), border-color 0.25s ease, padding-left 0.25s ease;
    text-decoration: none;
  }
  .shell-nav-row:hover { background: rgba(0,71,65,0.06); padding-left: 20px; }
  .shell-nav-row.active { background: rgba(0,71,65,0.08); border-left-color: ${C.accent}; }
  .shell-nav-row span { transition: color 0.25s ease, transform 0.25s cubic-bezier(0.22,1,0.36,1); }
  .shell-nav-row:hover span:first-child { transform: scale(1.12); }
  .shell-icon-btn:hover { background: rgba(0,71,65,0.07) !important; transform: translateY(-2px); }
  .shell-icon-btn { transition: background 0.25s ease, transform 0.25s cubic-bezier(0.22,1,0.36,1); }
  .shell-search-in:focus { border-color: ${C.teal} !important; }
  input::placeholder { color: #9a9685; }
  .shell-hamburger:hover { background: rgba(0,71,65,0.07) !important; }
  .shell-hamburger { transition: background 0.25s ease; }
  @media (max-width: 1080px) {
    .shell-sidebar-fixed { display: none !important; }
    .shell-main { margin-left: 0 !important; }
    .shell-mobile-toggle { display: flex !important; }
    .shell-search { display: none !important; }
  }
  @media (min-width: 1081px) {
    .shell-mobile-toggle { display: none !important; }
    .shell-mobile-drawer { display: none !important; }
  }
`;

// Map route paths → sidebar item labels
const ROUTE_TO_LABEL = {
  "/dashboard": "Dashboard",
  "/workspace": "Documents",
  "/analysis-result": "Reports",
  "/verification-report": "Reports",
  "/profile": "Settings",
};

const NAV_ITEMS = [
  { label: "Dashboard",  icon: "▦", path: "/dashboard" },
  { label: "Documents",  icon: "▤", path: "/workspace" },
  { label: "Reports",    icon: "▥", path: "/analysis-result" },
  { label: "Citations",  icon: "❝", path: "/analysis-result" },
  { label: "History",    icon: "◷", path: "/dashboard" },
  { label: "Settings",   icon: "⚙", path: "/profile" },
];

/* -------- Sidebar contents -------- */
function SidebarContent({ activeLabel, onNavigate, onClose }) {
  return (
    <>
      <div style={{ padding: "36px 32px 28px", borderBottom: `1px solid ${C.rule}` }}>
        <span
          onClick={() => { onNavigate("/"); onClose?.(); }}
          style={{ fontFamily: "Georgia,serif", fontSize: "24px", fontWeight: 700, color: C.teal, letterSpacing: "-0.3px", cursor: "pointer" }}
        >Veridoc</span>
        <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", color: C.muted, marginTop: "6px" }}>
          Research Workspace
        </div>
      </div>

      <div style={{ padding: "28px 18px", flex: 1 }}>
        {NAV_ITEMS.map(({ label, icon, path }) => {
          const isActive = activeLabel === label;
          return (
            <div
              key={label}
              className={`shell-nav-row${isActive ? " active" : ""}`}
              onClick={() => { onNavigate(path); onClose?.(); }}
              style={{ borderLeftColor: isActive ? C.accent : "transparent" }}
            >
              <span style={{ fontSize: "20px", color: isActive ? C.accent : C.muted, width: "24px", textAlign: "center" }}>{icon}</span>
              <span style={{ fontFamily: "system-ui,sans-serif", fontSize: "18px", color: isActive ? C.teal : C.mid, fontWeight: isActive ? 700 : 500, letterSpacing: "0.1px" }}>
                {label}
              </span>
            </div>
          );
        })}
      </div>

      <div style={{ padding: "24px 32px", borderTop: `1px solid ${C.rule}` }}>
        <div style={{ fontFamily: "system-ui,sans-serif", fontSize: "13px", color: C.muted, lineHeight: 1.6 }}>
          Academic Integrity Platform
        </div>
      </div>
    </>
  );
}

/* -------- Desktop Sidebar -------- */
function DesktopSidebar({ activeLabel, onNavigate }) {
  return (
    <aside
      className="shell-sidebar-fixed"
      style={{
        position: "fixed", top: 0, left: 0, bottom: 0, width: "300px",
        background: C.cream2, borderRight: `1px solid ${C.rule}`,
        display: "flex", flexDirection: "column", zIndex: 50,
      }}
    >
      <SidebarContent activeLabel={activeLabel} onNavigate={onNavigate} />
    </aside>
  );
}

/* -------- Mobile Drawer -------- */
function MobileDrawer({ open, onClose, activeLabel, onNavigate }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 200 }}
          />
          <motion.aside
            key="drawer"
            initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 38 }}
            style={{
              position: "fixed", top: 0, left: 0, bottom: 0, width: "300px",
              background: C.cream2, borderRight: `1px solid ${C.rule}`,
              display: "flex", flexDirection: "column", zIndex: 210,
            }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              style={{
                position: "absolute", top: "16px", right: "16px",
                width: "36px", height: "36px", borderRadius: "8px",
                border: `1px solid ${C.rule}`, background: C.cream,
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "18px", color: C.mid,
              }}
            >×</button>
            <SidebarContent activeLabel={activeLabel} onNavigate={onNavigate} onClose={onClose} />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* -------- TopBar -------- */
function TopBar({ onMenuClick }) {
  const navigate = useNavigate();
  return (
    <div style={{
      height: "92px", display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 48px", borderBottom: `1px solid ${C.rule}`, background: C.cream,
      position: "sticky", top: 0, zIndex: 40,
    }}>
      {/* Mobile hamburger */}
      <button
        className="shell-mobile-toggle shell-hamburger"
        onClick={onMenuClick}
        style={{
          display: "none", // overridden by media query
          width: "48px", height: "48px", borderRadius: "10px",
          border: `1px solid ${C.rule}`, background: "transparent",
          cursor: "pointer", alignItems: "center", justifyContent: "center",
          fontSize: "20px", color: C.mid,
        }}
      >☰</button>

      {/* Search (hidden on mobile) */}
      <div className="shell-search" style={{ position: "relative", width: "400px" }}>
        <span style={{ position: "absolute", left: "18px", top: "50%", transform: "translateY(-50%)", color: C.muted, fontSize: "17px" }}>⌕</span>
        <input
          className="shell-search-in"
          placeholder="Search documents…"
          style={{ width: "100%", fontFamily: "system-ui,sans-serif", fontSize: "16px", padding: "14px 18px 14px 46px", background: C.cream2, border: `1px solid ${C.rule}`, borderRadius: "10px", outline: "none", color: C.ink, transition: "border-color 0.2s" }}
        />
      </div>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: "26px" }}>
        {/* Back/Forward */}
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => window.history.back()}
            title="Go back"
            className="shell-icon-btn"
            style={{ width: "40px", height: "40px", borderRadius: "8px", border: `1px solid ${C.rule}`, background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", color: C.mid }}
          >←</button>
          <button
            onClick={() => window.history.forward()}
            title="Go forward"
            className="shell-icon-btn"
            style={{ width: "40px", height: "40px", borderRadius: "8px", border: `1px solid ${C.rule}`, background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", color: C.mid }}
          >→</button>
        </div>

        {/* Bell */}
        <div className="shell-icon-btn" style={{ width: "48px", height: "48px", borderRadius: "10px", border: `1px solid ${C.rule}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
          <span style={{ fontSize: "19px", color: C.mid }}>🔔</span>
          <span style={{ position: "absolute", top: "10px", right: "11px", width: "8px", height: "8px", borderRadius: "50%", background: C.accent }} />
        </div>

        <div style={{ width: "1px", height: "36px", background: C.rule }} />

        {/* Avatar */}
        <div
          onClick={() => navigate("/profile")}
          style={{ display: "flex", alignItems: "center", gap: "14px", cursor: "pointer" }}
        >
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

/* -------- Scroll restoration -------- */
function useScrollRestoration() {
  const location = useLocation();
  const scrollPositions = useRef({});

  useEffect(() => {
    const save = () => { scrollPositions.current[location.pathname] = window.scrollY; };
    window.addEventListener("beforeunload", save);
    return () => window.removeEventListener("beforeunload", save);
  }, [location.pathname]);

  useEffect(() => {
    const saved = scrollPositions.current[location.pathname];
    if (saved !== undefined) {
      setTimeout(() => window.scrollTo(0, saved), 50);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  // Save on route leave
  useEffect(() => {
    return () => { scrollPositions.current[location.pathname] = window.scrollY; };
  }, [location.pathname]);
}

/* -------- Page transition wrapper -------- */
export function PageTransition({ children }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/* -------- AppShell -------- */
export default function AppShell({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useScrollRestoration();

  const activeLabel = ROUTE_TO_LABEL[location.pathname] || "Dashboard";

  const onNavigate = (path) => navigate(path);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: SHELL_CSS }} />
      <DesktopSidebar activeLabel={activeLabel} onNavigate={onNavigate} />
      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeLabel={activeLabel}
        onNavigate={onNavigate}
      />
      <div
        className="shell-main"
        style={{ marginLeft: "300px", minHeight: "100vh", background: C.cream, transition: "margin-left 0.3s ease" }}
      >
        <TopBar onMenuClick={() => setDrawerOpen(true)} />
        {children}
      </div>
    </>
  );
}
