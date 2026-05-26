import { useState, useEffect, useRef, useCallback, useMemo } from "react";

// ═══════════════════════════════════════════════════════════════════════════
// DESIGN SYSTEM
// ═══════════════════════════════════════════════════════════════════════════
const T = {
  orange: "#FF6B2B",
  orangeGlow: "0 0 20px #FF6B2B55, 0 0 48px #FF6B2B18",
  orangeDim: "#FF6B2B22",
  bg: "#090909",
  card: "#101010",
  cardHover: "#141414",
  border: "#1C1C1C",
  borderHi: "#FF6B2B44",
  text: "#E2E2E2",
  muted: "#505050",
  dim: "#2A2A2A",
  cyan: "#22D3EE",
  violet: "#A78BFA",
  green: "#34D399",
};

// ═══════════════════════════════════════════════════════════════════════════
// GLOBAL STYLES
// ═══════════════════════════════════════════════════════════════════════════
const GS = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&family=DM+Sans:wght@300;400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      background: ${T.bg};
      color: ${T.text};
      font-family: 'DM Sans', sans-serif;
      font-weight: 300;
      min-height: 100vh;
      overflow-x: hidden;
    }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: ${T.bg}; }
    ::-webkit-scrollbar-thumb { background: #FF6B2B44; border-radius: 4px; }

    .syne  { font-family: 'Syne', sans-serif; }
    .mono  { font-family: 'DM Mono', monospace; }

    @keyframes slideUp    { from { opacity:0; transform:translateY(20px) } to { opacity:1; transform:none } }
    @keyframes fadeIn     { from { opacity:0 } to { opacity:1 } }
    @keyframes pulse      { 0%,100%{opacity:1} 50%{opacity:.25} }
    @keyframes glowRing   { 0%,100%{box-shadow:0 0 6px #FF6B2B44} 50%{box-shadow:0 0 22px #FF6B2BAA,0 0 44px #FF6B2B33} }
    @keyframes tagSlide   { 0%{opacity:0;transform:translateY(10px)} 15%,80%{opacity:1;transform:none} 95%,100%{opacity:0;transform:translateY(-10px)} }
    @keyframes heatPop    { from{transform:scale(0);opacity:0} to{transform:scale(1);opacity:1} }
    @keyframes timerPulse { 0%,100%{opacity:1} 50%{opacity:.55} }
    @keyframes spin       { to{transform:rotate(360deg)} }
    @keyframes barFill    { from{width:0} }
    @keyframes shimmer    { 0%{background-position:-200% center} 100%{background-position:200% center} }
    @keyframes popIn      { 0%{opacity:0;transform:scale(.92)} 100%{opacity:1;transform:scale(1)} }

    .slide-up  { animation: slideUp .48s cubic-bezier(.16,1,.3,1) both; }
    .fade-in   { animation: fadeIn .3s ease both; }
    .pop-in    { animation: popIn .3s cubic-bezier(.16,1,.3,1) both; }

    .card {
      background: ${T.card};
      border: 1px solid ${T.border};
      border-radius: 14px;
      transition: border-color .2s, box-shadow .2s, background .2s;
    }
    .card:hover { border-color: ${T.borderHi}; }
    .card-glow:hover { box-shadow: ${T.orangeGlow}; }

    .btn-orange {
      background: ${T.orange};
      color: #080808;
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 13px;
      letter-spacing: .04em;
      border: none;
      border-radius: 9px;
      padding: 10px 22px;
      cursor: pointer;
      transition: box-shadow .2s, transform .15s, opacity .2s;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 7px;
    }
    .btn-orange:hover  { box-shadow: ${T.orangeGlow}; transform: translateY(-1px); }
    .btn-orange:active { transform: none; }
    .btn-orange:disabled { opacity:.35; cursor:not-allowed; transform:none; box-shadow:none; }

    .btn-ghost {
      background: transparent;
      color: ${T.text};
      font-family: 'Syne', sans-serif;
      font-weight: 600;
      font-size: 13px;
      letter-spacing: .04em;
      border: 1px solid ${T.border};
      border-radius: 9px;
      padding: 10px 22px;
      cursor: pointer;
      transition: border-color .2s, color .2s;
      white-space: nowrap;
    }
    .btn-ghost:hover { border-color: ${T.orange}; color: ${T.orange}; }

    .btn-icon {
      background: transparent;
      border: 1px solid ${T.border};
      border-radius: 8px;
      padding: 7px 9px;
      cursor: pointer;
      color: ${T.muted};
      transition: all .15s;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .btn-icon:hover { border-color: ${T.borderHi}; color: ${T.orange}; background: ${T.orangeDim}; }

    .btn-del {
      background: transparent;
      border: 1px solid transparent;
      border-radius: 7px;
      padding: 4px 6px;
      cursor: pointer;
      color: ${T.dim};
      transition: all .15s;
      display: flex;
      align-items: center;
      flex-shrink: 0;
      opacity: 0;
    }
    .btn-del:hover { border-color: #ff444455; color: #ff5555; background: #ff44440D; }
    .hoverable:hover .btn-del { opacity: 1; }

    input, textarea, select {
      background: #141414;
      border: 1px solid ${T.border};
      border-radius: 9px;
      color: ${T.text};
      font-family: 'DM Sans', sans-serif;
      font-size: 13.5px;
      padding: 10px 13px;
      outline: none;
      transition: border-color .2s, box-shadow .2s;
      width: 100%;
    }
    input:focus, textarea:focus, select:focus {
      border-color: ${T.orange};
      box-shadow: 0 0 0 3px #FF6B2B1A;
    }
    input::placeholder, textarea::placeholder { color: #303030; }
    select option { background: #141414; color: ${T.text}; }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 13px;
      border-radius: 9px;
      cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      font-size: 13px;
      color: ${T.muted};
      transition: color .2s, background .2s;
      border: 1px solid transparent;
      user-select: none;
      white-space: nowrap;
    }
    .nav-item:hover  { color: #bbb; background: #181818; }
    .nav-item.active { color: ${T.orange}; background: #FF6B2B10; border-color: #FF6B2B20; }

    .chat-user {
      background: ${T.orange};
      color: #080808;
      border-radius: 14px 14px 2px 14px;
      padding: 10px 14px;
      font-size: 13px;
      max-width: 74%;
      align-self: flex-end;
      font-weight: 500;
      line-height: 1.5;
    }
    .chat-ai {
      background: #161616;
      border: 1px solid ${T.border};
      border-radius: 14px 14px 14px 2px;
      padding: 10px 14px;
      font-size: 13px;
      max-width: 82%;
      align-self: flex-start;
      line-height: 1.6;
      color: #C8C8C8;
    }

    .tag {
      font-size: 10px;
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      letter-spacing: .06em;
      border-radius: 5px;
      padding: 2px 7px;
      white-space: nowrap;
    }
    .heat-cell { animation: heatPop .2s ease both; }
    .modal-bg {
      position: fixed; inset: 0; z-index: 400;
      background: #00000099;
      backdrop-filter: blur(12px);
      display: flex; align-items: center; justify-content: center;
    }
    .modal {
      background: #111;
      border: 1px solid #282828;
      border-radius: 18px;
      padding: 28px;
      width: 460px;
      max-width: 95vw;
      box-shadow: 0 32px 80px #000000BB;
      animation: popIn .28s cubic-bezier(.16,1,.3,1) both;
    }
    .seg {
      display: flex;
      background: #141414;
      border-radius: 9px;
      padding: 3px;
    }
    .seg-btn {
      flex: 1;
      padding: 7px 0;
      border: none;
      border-radius: 7px;
      cursor: pointer;
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 12px;
      letter-spacing: .04em;
      transition: all .2s;
    }
    .progress-bar-track {
      height: 4px;
      background: #1A1A1A;
      border-radius: 4px;
      overflow: hidden;
    }
    .progress-bar-fill {
      height: 100%;
      border-radius: 4px;
      transition: width .5s cubic-bezier(.16,1,.3,1);
    }
    .timer-digit {
      font-family: 'DM Mono', monospace;
      font-size: 64px;
      font-weight: 400;
      letter-spacing: -.02em;
      color: ${T.text};
      line-height: 1;
    }
    .race-bar-track {
      height: 10px;
      background: #1A1A1A;
      border-radius: 99px;
      overflow: hidden;
      flex: 1;
    }
    .race-bar-fill {
      height: 100%;
      border-radius: 99px;
      transition: width .6s cubic-bezier(.16,1,.3,1);
    }
  `}</style>
);

// ═══════════════════════════════════════════════════════════════════════════
// ICONS
// ═══════════════════════════════════════════════════════════════════════════
const Ic = ({ n, s = 15, c = "currentColor", fill = "none" }) => {
  const d = {
    dash: (<><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>),
    chat: (<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />),
    focus: (<><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>),
    map: (<><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" /><line x1="9" y1="3" x2="9" y2="18" /><line x1="15" y1="6" x2="15" y2="21" /></>),
    trophy: (<><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2z" /></>),
    plus: (<><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>),
    trash: (<><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4h6v2" /></>),
    edit: (<><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></>),
    check: <polyline points="20 6 9 17 4 12" />,
    send: (<><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></>),
    zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
    logout: (<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>),
    close: (<><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>),
    play: <polygon points="5 3 19 12 5 21 5 3" />,
    pause: (<><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></>),
    reset: (<><polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 .49-3.5" /></>),
    users: (<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>),
    sword: (<><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" /><line x1="13" y1="19" x2="19" y2="13" /><line x1="16" y1="16" x2="20" y2="20" /><line x1="19" y1="21" x2="21" y2="19" /></>),
    flag: (<><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" y1="22" x2="4" y2="15" /></>),
    key: (<><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" /></>),
  };
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {d[n]}
    </svg>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// ISOLATED USER LOCALSTORAGE HOOK
// Keys are namespaced by user email so multiple users don't collide.
// ═══════════════════════════════════════════════════════════════════════════
function useLS(key, init) {
  const [v, setV] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s !== null ? JSON.parse(s) : typeof init === "function" ? init() : init;
    } catch {
      return typeof init === "function" ? init() : init;
    }
  });
  const set = useCallback((u) => {
    setV((prev) => {
      const next = typeof u === "function" ? u(prev) : u;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
      return next;
    });
  }, [key]);
  return [v, set];
}

// ═══════════════════════════════════════════════════════════════════════════
// ACTIVITY HELPERS
// ═══════════════════════════════════════════════════════════════════════════
const dateKey = (d = new Date()) => d.toISOString().slice(0, 10);

function logAct(setLog) {
  const k = dateKey();
  setLog((p) => ({ ...p, [k]: (p[k] || 0) + 1 }));
}

// ═══════════════════════════════════════════════════════════════════════════
// HEATMAP
// ═══════════════════════════════════════════════════════════════════════════
function Heatmap({ log }) {
  const WEEKS = 16;
  const today = new Date();
  const todayK = dateKey(today);
  const startD = new Date(today);
  startD.setDate(today.getDate() - (WEEKS * 7 - 1));

  const weeks = Array.from({ length: WEEKS }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const dt = new Date(startD);
      dt.setDate(startD.getDate() + w * 7 + d);
      const k = dateKey(dt);
      const cnt = log[k] || 0;
      return { k, cnt, level: cnt === 0 ? 0 : cnt === 1 ? 1 : cnt <= 3 ? 2 : cnt <= 6 ? 3 : 4, isToday: k === todayK };
    })
  );

  const cols = ["#181818", "#FF6B2B18", "#FF6B2B44", "#FF6B2B88", T.orange];
  return (
    <div>
      <div style={{ display: "flex", gap: 3 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 3, marginRight: 4 }}>
          {["S","M","T","W","T","F","S"].map((l, i) => (
            <div key={i} style={{ height: 11, fontSize: 9, color: "#2A2A2A", lineHeight: "11px", width: 8 }}>{l}</div>
          ))}
        </div>
        {weeks.map((wk, wi) => (
          <div key={wi} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {wk.map((cell) => (
              <div
                key={cell.k}
                className="heat-cell"
                title={`${cell.k}: ${cell.cnt} action${cell.cnt !== 1 ? "s" : ""}`}
                style={{
                  width: 11, height: 11, borderRadius: 2,
                  background: cols[cell.level],
                  outline: cell.isToday ? `1.5px solid ${T.orange}` : "none",
                  outlineOffset: 1,
                  animationDelay: `${wi * 12}ms`,
                }}
              />
            ))}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 10, fontSize: 10, color: "#2A2A2A" }}>
        <span>Less</span>
        {cols.map((c, i) => (<div key={i} style={{ width: 10, height: 10, borderRadius: 2, background: c }} />))}
        <span>More</span>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MOCK GOOGLE PROFILES (for demo login)
// ═══════════════════════════════════════════════════════════════════════════
const MOCK_PROFILES = [
  { name: "Aman Zahi",    email: "aman.zahi@gmail.com",   avatar: "AZ" },
  { name: "Priya Sharma", email: "priya.sharma@gmail.com", avatar: "PS" },
  { name: "Alex Carter",  email: "alex.carter@gmail.com",  avatar: "AC" },
  { name: "Jordan Kim",   email: "jordan.kim@gmail.com",   avatar: "JK" },
];

// ═══════════════════════════════════════════════════════════════════════════
// LANDING PAGE
// ═══════════════════════════════════════════════════════════════════════════
const TAGLINES = ["• Track", "• Upskill", "• Level Up"];

function Landing({ onLogin }) {
  const [tagIdx, setTagIdx] = useState(0);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    setTimeout(() => setReady(true), 60);
    const iv = setInterval(() => setTagIdx((i) => (i + 1) % TAGLINES.length), 2400);
    return () => clearInterval(iv);
  }, []);

  const handleProfileSelect = async (profile) => {
    setShowPicker(false);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    onLogin(profile);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", position: "relative" }}>
      <div style={{ position: "fixed", top: "-20%", left: "50%", transform: "translateX(-50%)", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle,#FF6B2B0A 0%,transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 48px", borderBottom: `1px solid ${T.border}`, position: "relative", zIndex: 10, opacity: ready ? 1 : 0, transition: "opacity .5s" }}>
        <span className="syne" style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-.02em" }}>Skill<span style={{ color: T.orange }}>Max</span></span>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn-ghost" style={{ padding: "9px 20px" }} onClick={() => setShowPicker(true)}>Sign In</button>
          <button className="btn-orange" style={{ padding: "9px 20px" }} onClick={() => setShowPicker(true)}>Get Started</button>
        </div>
      </nav>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "60px 24px", position: "relative", zIndex: 2, opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(24px)", transition: "all .7s cubic-bezier(.16,1,.3,1)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "1px solid #FF6B2B33", borderRadius: 99, padding: "4px 14px", marginBottom: 28, fontSize: 11, color: T.orange, fontFamily: "'Syne',sans-serif", fontWeight: 600, letterSpacing: ".08em" }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: T.orange, animation: "glowRing 2s infinite" }} />
          LEARNING REIMAGINED
        </div>

        <h1 className="syne" style={{ fontSize: "clamp(48px,8vw,94px)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-.04em", marginBottom: 16 }}>
          Your Learning,<br /><span style={{ color: T.orange }}>Amplified.</span>
        </h1>

        <div style={{ height: 42, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", marginBottom: 32 }}>
          <span key={tagIdx} className="syne" style={{ fontSize: 20, fontWeight: 700, color: T.muted, animation: "tagSlide 2.4s ease both" }}>{TAGLINES[tagIdx]}</span>
        </div>

        <p style={{ color: "#404040", fontSize: 15, maxWidth: 460, margin: "0 auto 40px", lineHeight: 1.75 }}>
          Custom roadmaps. Live heatmaps. AI coaching. Focus timers. Challenge friends.<br />Your entire learning OS in one place.
        </p>

        <button
          onClick={() => setShowPicker(true)}
          disabled={loading}
          style={{ display: "flex", alignItems: "center", gap: 12, background: "#FFF", color: "#1A1A1A", border: "none", borderRadius: 10, padding: "13px 28px", cursor: loading ? "not-allowed" : "pointer", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, boxShadow: "0 2px 20px #00000055", transition: "transform .15s, box-shadow .2s", opacity: loading ? 0.6 : 1 }}
          onMouseEnter={(e) => !loading && ((e.currentTarget.style.transform = "translateY(-2px)"), (e.currentTarget.style.boxShadow = "0 8px 32px #00000077"))}
          onMouseLeave={(e) => ((e.currentTarget.style.transform = "none"), (e.currentTarget.style.boxShadow = "0 2px 20px #00000055"))}
        >
          {loading ? (
            <div style={{ width: 20, height: 20, border: "2px solid #ddd", borderTopColor: "#1A1A1A", borderRadius: "50%", animation: "spin .8s linear infinite" }} />
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
          )}
          {loading ? "Connecting…" : "Continue with Google"}
        </button>

        <p style={{ marginTop: 16, fontSize: 12, color: "#2A2A2A" }}>No credit card required · Free forever</p>

        <div style={{ display: "flex", gap: 48, marginTop: 68 }}>
          {[["12K+","Active Learners"],["340+","Skill Roadmaps"],["98%","Completion Rate"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div className="syne" style={{ fontSize: 24, fontWeight: 800 }}>{n}</div>
              <div style={{ fontSize: 11, color: "#2A2A2A", marginTop: 4, letterSpacing: ".06em" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {showPicker && (
        <div className="modal-bg" onClick={() => setShowPicker(false)}>
          <div className="modal" style={{ width: 380 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <div className="syne" style={{ fontWeight: 700, fontSize: 16 }}>Choose account</div>
              <button className="btn-icon" onClick={() => setShowPicker(false)}><Ic n="close" s={14} /></button>
            </div>
            <div style={{ fontSize: 12, color: T.muted, marginBottom: 20 }}>Sign in to SkillMax</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {MOCK_PROFILES.map((p) => (
                <div key={p.email} onClick={() => handleProfileSelect(p)} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 14px", borderRadius: 10, cursor: "pointer", border: `1px solid ${T.border}`, background: "#141414", transition: "all .15s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.borderHi; e.currentTarget.style.background = "#181818"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = "#141414"; }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#FF6B2B22", border: "1.5px solid #FF6B2B44", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, color: T.orange, flexShrink: 0 }}>{p.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 14 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: T.muted }}>{p.email}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════
function Dashboard({ todos, setTodos, milestones, setMilestones, actLog, setActLog }) {
  const [newTask, setNewTask] = useState("");
  const [newMile, setNewMile] = useState("");

  const addTask = () => { const t = newTask.trim(); if (!t) return; setTodos((p) => [...p, { id: Date.now(), text: t, done: false }]); setNewTask(""); };
  const toggleTask = (id) => setTodos((p) => p.map((t) => { if (t.id !== id) return t; if (!t.done) logAct(setActLog); return { ...t, done: !t.done }; }));
  const delTask = (id) => setTodos((p) => p.filter((t) => t.id !== id));

  const addMile = () => { const t = newMile.trim(); if (!t) return; setMilestones((p) => [...p, { id: Date.now(), text: t, done: false }]); setNewMile(""); };
  const toggleMile = (id) => setMilestones((p) => p.map((m) => { if (m.id !== id) return m; if (!m.done) logAct(setActLog); return { ...m, done: !m.done }; }));
  const delMile = (id) => setMilestones((p) => p.filter((m) => m.id !== id));

  const tDone = todos.filter((t) => t.done).length;
  const tPct = todos.length ? Math.round((tDone / todos.length) * 100) : 0;
  const mDone = milestones.filter((m) => m.done).length;
  const mPct = milestones.length ? Math.round((mDone / milestones.length) * 100) : 0;
  const total = Object.values(actLog).reduce((a, b) => a + b, 0);

  let streak = 0;
  const cur = new Date();
  for (let i = 0; i < 365; i++) {
    const k = dateKey(cur);
    if (!actLog[k] && k !== dateKey()) break;
    if (actLog[k]) streak++;
    cur.setDate(cur.getDate() - 1);
  }

  return (
    <div className="slide-up" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {[
          { label: "Day Streak", val: streak, unit: "days", color: T.orange },
          { label: "Total Actions", val: total, unit: "logged", color: T.cyan },
          { label: "Tasks Done", val: `${tDone}/${todos.length}`, unit: "today", color: T.violet },
        ].map(({ label, val, unit, color }) => (
          <div key={label} className="card card-glow" style={{ padding: "18px 20px" }}>
            <div style={{ fontSize: 10, color: "#383838", letterSpacing: ".08em", marginBottom: 7 }}>{label.toUpperCase()}</div>
            <div className="syne" style={{ fontSize: 26, fontWeight: 800, color }}>{val}</div>
            <div style={{ fontSize: 11, color: "#2E2E2E", marginTop: 3 }}>{unit}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div className="card" style={{ padding: 22, gridColumn: "1/-1" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <div className="syne" style={{ fontWeight: 700, fontSize: 15 }}>Activity Heatmap</div>
              <div style={{ fontSize: 12, color: "#383838", marginTop: 2 }}>Live-updated on task, milestone & focus session completion</div>
            </div>
            <span className="syne" style={{ fontSize: 12, color: T.orange, fontWeight: 700 }}>{total} total</span>
          </div>
          <Heatmap log={actLog} />
        </div>

        {/* Tasks */}
        <div className="card" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div className="syne" style={{ fontWeight: 700, fontSize: 15 }}>Daily Tasks</div>
            <span className="syne" style={{ fontSize: 12, color: T.orange, fontWeight: 700 }}>{tPct}%</span>
          </div>
          <div className="progress-bar-track"><div className="progress-bar-fill" style={{ width: `${tPct}%`, background: T.orange }} /></div>
          <div style={{ display: "flex", gap: 8 }}>
            <input placeholder="Add a task…" value={newTask} onChange={(e) => setNewTask(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addTask()} />
            <button className="btn-icon" onClick={addTask}><Ic n="plus" s={14} /></button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 200, overflowY: "auto" }}>
            {todos.length === 0 && <div style={{ fontSize: 12, color: "#282828", textAlign: "center", padding: "12px 0" }}>No tasks yet</div>}
            {todos.map((t) => (
              <div key={t.id} className="hoverable" style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div onClick={() => toggleTask(t.id)} style={{ width: 17, height: 17, borderRadius: 5, flexShrink: 0, cursor: "pointer", border: `1.5px solid ${t.done ? T.orange : T.dim}`, background: t.done ? T.orange : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .2s" }}>
                  {t.done && <Ic n="check" s={10} c="#080808" />}
                </div>
                <span onClick={() => toggleTask(t.id)} style={{ flex: 1, fontSize: 13, cursor: "pointer", color: t.done ? "#383838" : T.text, textDecoration: t.done ? "line-through" : "none", transition: "color .2s" }}>{t.text}</span>
                <button className="btn-del" onClick={() => delTask(t.id)}><Ic n="trash" s={12} /></button>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones */}
        <div className="card" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div className="syne" style={{ fontWeight: 700, fontSize: 15 }}>Project Milestones</div>
            <span className="syne" style={{ fontSize: 12, color: T.orange, fontWeight: 700 }}>{mPct}%</span>
          </div>
          <div className="progress-bar-track"><div className="progress-bar-fill" style={{ width: `${mPct}%`, background: `linear-gradient(90deg,${T.orange},#FFB347)` }} /></div>
          <div style={{ display: "flex", gap: 8 }}>
            <input placeholder="Add a milestone…" value={newMile} onChange={(e) => setNewMile(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addMile()} />
            <button className="btn-icon" onClick={addMile}><Ic n="plus" s={14} /></button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 200, overflowY: "auto" }}>
            {milestones.length === 0 && <div style={{ fontSize: 12, color: "#282828", textAlign: "center", padding: "12px 0" }}>No milestones yet</div>}
            {milestones.map((m, i) => (
              <div key={m.id} className="hoverable" style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                  <div onClick={() => toggleMile(m.id)} style={{ width: 15, height: 15, borderRadius: "50%", marginTop: 2, cursor: "pointer", background: m.done ? T.orange : "transparent", border: `2px solid ${m.done ? T.orange : T.dim}`, boxShadow: m.done ? "0 0 8px #FF6B2B88" : "none", transition: "all .2s" }} />
                  {i < milestones.length - 1 && <div style={{ width: 2, height: 16, background: m.done ? "#FF6B2B44" : "#181818", marginTop: 3 }} />}
                </div>
                <span onClick={() => toggleMile(m.id)} style={{ flex: 1, fontSize: 13, cursor: "pointer", color: m.done ? "#383838" : T.text, textDecoration: m.done ? "line-through" : "none", paddingBottom: i < milestones.length - 1 ? 4 : 0 }}>{m.text}</span>
                <button className="btn-del" onClick={() => delMile(m.id)}><Ic n="trash" s={12} /></button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// AI CHATBOT — powered by Anthropic API (claude-sonnet-4-20250514)
// Falls back gracefully if API key is missing or request fails.
// ═══════════════════════════════════════════════════════════════════════════
const QUICK_PROMPTS = [
  "What should I learn next?",
  "Tips for consistency",
  "How do challenges work?",
  "Explain the Focus Station",
];

function buildContextMsg(tracks, todos) {
  const active = tracks.flatMap((t) => t.nodes.filter((n) => n.status === "in-progress").map((n) => `${t.name}→${n.title}`)).join(", ") || "none";
  const done = todos.filter((t) => t.done).length;
  return `You are SkillMax AI Coach — a smart, encouraging learning assistant. The user has ${tracks.length} roadmap tracks. Active nodes: ${active}. Tasks completed today: ${done}/${todos.length}. Be concise, practical, and specific. Use **bold** for key terms.`;
}

function ChatBot({ chatHistory, setChat, tracks, todos, userEmail }) {
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const botRef = useRef(null);

  useEffect(() => { botRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatHistory, typing]);

  const send = async () => {
    if (!input.trim() || typing) return;
    const txt = input.trim();
    setInput("");
    setChat((p) => [...p, { role: "user", text: txt, ts: Date.now() }]);
    setTyping(true);

    try {
      const systemPrompt = buildContextMsg(tracks, todos);
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages: [
            ...chatHistory.slice(-6).map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: m.text })),
            { role: "user", content: txt }
          ],
        }),
      });

      if (!response.ok) throw new Error(`API error ${response.status}`);
      const data = await response.json();
      const aiText = data.content?.[0]?.text || "I couldn't generate a response. Please try again.";
      setChat((p) => [...p, { role: "ai", text: aiText, ts: Date.now() }]);
    } catch (err) {
      const isKeyErr = err.message.includes("401") || err.message.includes("403");
      setChat((p) => [...p, {
        role: "ai",
        text: isKeyErr
          ? "⚠️ **API key issue** — the Anthropic API key isn't configured or is invalid. If you're running this locally, add `VITE_ANTHROPIC_API_KEY` to your `.env` file."
          : `⚠️ **Request failed** — ${err.message}. Check your network or API configuration and try again.`,
        ts: Date.now(),
        isError: true,
      }]);
    } finally {
      setTyping(false);
    }
  };

  const hl = (t) => ({ __html: t.replace(/\*\*(.*?)\*\*/g, `<strong style="color:${T.orange}">$1</strong>`) });

  return (
    <div className="slide-up card" style={{ height: "calc(100vh - 140px)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "14px 20px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: "#FF6B2B15", border: "1px solid #FF6B2B33", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Ic n="zap" s={15} c={T.orange} />
        </div>
        <div>
          <div className="syne" style={{ fontWeight: 700, fontSize: 14 }}>SkillMax AI Coach</div>
          <div style={{ fontSize: 11, color: "#383838" }}>Powered by Claude · Context-aware</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: T.cyan }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: T.cyan, animation: "glowRing 2s infinite" }} />
          Online
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
        {chatHistory.length === 0 && (
          <div className="chat-ai fade-in">
            Hey! I'm your SkillMax AI coach — powered by Claude. I know your roadmaps, tasks, and progress in real-time. Ask me anything 🚀
          </div>
        )}
        {chatHistory.map((m, i) => (
          <div
            key={i}
            className={m.role === "user" ? "chat-user" : "chat-ai"}
            style={{ animation: "slideUp .3s ease both", ...(m.isError ? { borderColor: "#ff444444", color: "#ff8888" } : {}) }}
            dangerouslySetInnerHTML={hl(m.text)}
          />
        ))}
        {typing && (
          <div className="chat-ai" style={{ display: "flex", gap: 5, padding: "12px 14px" }}>
            {[0, 180, 360].map((d) => (
              <div key={d} style={{ width: 6, height: 6, borderRadius: "50%", background: T.orange, animation: `pulse 1.1s ${d}ms infinite` }} />
            ))}
          </div>
        )}
        <div ref={botRef} />
      </div>

      <div style={{ padding: "7px 20px", display: "flex", gap: 6, flexWrap: "wrap", borderTop: `1px solid ${T.border}`, flexShrink: 0 }}>
        {QUICK_PROMPTS.map((q) => (
          <button key={q} onClick={() => setInput(q)} style={{ fontSize: 11, padding: "3px 10px", border: `1px solid ${T.border}`, borderRadius: 20, background: "transparent", color: T.muted, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", transition: "all .15s" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.orange; e.currentTarget.style.color = T.orange; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.muted; }}>
            {q}
          </button>
        ))}
      </div>

      <div style={{ padding: "12px 20px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 8, flexShrink: 0 }}>
        <input placeholder="Ask your AI coach anything…" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} style={{ flex: 1 }} />
        <button className="btn-orange" style={{ padding: "9px 13px" }} onClick={send} disabled={typing}>
          <Ic n="send" s={14} c="#080808" />
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// FOCUS STATION
// ═══════════════════════════════════════════════════════════════════════════
const PRESETS = [
  { label: "Pomodoro", secs: 25 * 60, icon: "🍅" },
  { label: "Short Break", secs: 6 * 60, icon: "☕" },
  { label: "Deep Work", secs: 3 * 60 * 60, icon: "🔥" },
];

function pad(n) { return String(n).padStart(2, "0"); }

function FocusStation({ actLog, setActLog, focusSessions, setFocusSessions }) {
  const [total, setTotal] = useState(25 * 60);
  const [left, setLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [custom, setCustom] = useState({ h: "0", m: "25", s: "0" });
  const [activePreset, setActivePreset] = useState(0);
  const intervalRef = useRef(null);

  const h = Math.floor(left / 3600);
  const m = Math.floor((left % 3600) / 60);
  const s = left % 60;
  const pct = total > 0 ? ((total - left) / total) * 100 : 0;

  const clearInt = () => { clearInterval(intervalRef.current); intervalRef.current = null; };

  const finish = useCallback(() => {
    clearInt();
    setRunning(false);
    setDone(true);
    logAct(setActLog);
    const duration = total;
    setFocusSessions((p) => [...p, { id: Date.now(), duration, label: activePreset >= 0 ? PRESETS[activePreset]?.label || "Custom" : "Custom", completedAt: Date.now() }]);
  }, [total, activePreset, setActLog, setFocusSessions]);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setLeft((l) => { if (l <= 1) { finish(); return 0; } return l - 1; });
      }, 1000);
    } else clearInt();
    return clearInt;
  }, [running, finish]);

  const setPreset = (i) => { clearInt(); setRunning(false); setDone(false); setTotal(PRESETS[i].secs); setLeft(PRESETS[i].secs); setActivePreset(i); };
  const applyCustom = () => {
    const secs = (parseInt(custom.h) || 0) * 3600 + (parseInt(custom.m) || 0) * 60 + (parseInt(custom.s) || 0);
    if (secs <= 0) return;
    clearInt(); setRunning(false); setDone(false); setTotal(secs); setLeft(secs); setActivePreset(-1);
  };
  const reset = () => { clearInt(); setRunning(false); setDone(false); setLeft(total); };

  const todaySessions = focusSessions.filter((s) => s.completedAt > Date.now() - 86400000);
  const totalFocusMins = Math.round(todaySessions.reduce((a, s) => a + s.duration, 0) / 60);

  return (
    <div className="slide-up" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {[
          { label: "Sessions Today", val: todaySessions.length, unit: "completed", color: T.orange },
          { label: "Focus Time Today", val: totalFocusMins, unit: "minutes", color: T.cyan },
          { label: "Total Sessions", val: focusSessions.length, unit: "all-time", color: T.violet },
        ].map(({ label, val, unit, color }) => (
          <div key={label} className="card card-glow" style={{ padding: "18px 20px" }}>
            <div style={{ fontSize: 10, color: "#383838", letterSpacing: ".08em", marginBottom: 7 }}>{label.toUpperCase()}</div>
            <div className="syne" style={{ fontSize: 26, fontWeight: 800, color }}>{val}</div>
            <div style={{ fontSize: 11, color: "#2E2E2E", marginTop: 3 }}>{unit}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 18 }}>
        <div className="card" style={{ padding: 32, display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
          <div style={{ display: "flex", gap: 8, alignSelf: "stretch" }}>
            {PRESETS.map((p, i) => (
              <button key={p.label} onClick={() => setPreset(i)} style={{ flex: 1, padding: "9px 6px", border: `1px solid ${activePreset === i ? T.orange : T.border}`, borderRadius: 9, background: activePreset === i ? "#FF6B2B10" : "#141414", color: activePreset === i ? T.orange : T.muted, fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 12, cursor: "pointer", transition: "all .2s", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <span style={{ fontSize: 18 }}>{p.icon}</span>
                <span>{p.label}</span>
                <span style={{ fontSize: 10, fontFamily: "'DM Mono',monospace", color: activePreset === i ? T.orange : "#383838" }}>{p.secs >= 3600 ? `${p.secs / 3600}h` : `${p.secs / 60}m`}</span>
              </button>
            ))}
          </div>

          <div style={{ position: "relative", width: 200, height: 200 }}>
            <svg width={200} height={200} style={{ position: "absolute", top: 0, left: 0, transform: "rotate(-90deg)" }}>
              <circle cx={100} cy={100} r={88} fill="none" stroke="#1A1A1A" strokeWidth={6} />
              <circle cx={100} cy={100} r={88} fill="none" stroke={done ? T.green : T.orange} strokeWidth={6} strokeDasharray={`${2 * Math.PI * 88}`} strokeDashoffset={`${2 * Math.PI * 88 * (1 - pct / 100)}`} strokeLinecap="round" style={{ transition: "stroke-dashoffset .8s ease, stroke .3s", filter: done ? "none" : `drop-shadow(0 0 8px ${T.orange}88)` }} />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
              {done ? (
                <><div style={{ fontSize: 36 }}>✅</div><div className="syne" style={{ fontSize: 13, fontWeight: 700, color: T.green }}>Session Complete!</div><div style={{ fontSize: 11, color: "#383838" }}>Heatmap updated</div></>
              ) : (
                <><div className="timer-digit" style={{ animation: running && left <= 10 ? "timerPulse .8s infinite" : "none", fontSize: h > 0 ? 48 : 64 }}>{h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`}</div><div style={{ fontSize: 11, color: "#383838", marginTop: 4 }}>{running ? "Focusing…" : left === total ? "Ready" : "Paused"}</div></>
              )}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <button className="btn-icon" style={{ width: 42, height: 42, borderRadius: "50%" }} onClick={reset}><Ic n="reset" s={16} /></button>
            <button onClick={() => { if (done) reset(); else setRunning((r) => !r); }} style={{ width: 58, height: 58, borderRadius: "50%", background: done ? T.green : T.orange, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 20px ${done ? T.green : T.orange}55`, transition: "all .2s" }}>
              {done ? <Ic n="reset" s={22} c="#080808" /> : running ? <Ic n="pause" s={22} c="#080808" fill="#080808" /> : <Ic n="play" s={22} c="#080808" fill="#080808" />}
            </button>
            <div style={{ width: 42, height: 42 }} />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="card" style={{ padding: 20 }}>
            <div className="syne" style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Custom Duration</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 12 }}>
              {[["h","Hours"],["m","Mins"],["s","Secs"]].map(([k, label]) => (
                <div key={k}>
                  <div style={{ fontSize: 10, color: "#383838", letterSpacing: ".06em", marginBottom: 5 }}>{label.toUpperCase()}</div>
                  <input className="mono" type="number" min="0" value={custom[k]} onChange={(e) => setCustom((p) => ({ ...p, [k]: e.target.value }))} style={{ textAlign: "center", fontSize: 18, padding: "8px 4px" }} />
                </div>
              ))}
            </div>
            <button className="btn-orange" style={{ width: "100%", justifyContent: "center" }} onClick={applyCustom}>Set Timer</button>
          </div>

          <div className="card" style={{ padding: 20, flex: 1 }}>
            <div className="syne" style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Session History</div>
            {focusSessions.length === 0 ? (
              <div style={{ fontSize: 12, color: "#282828", textAlign: "center", padding: "16px 0" }}>No sessions yet — complete a timer!</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 200, overflowY: "auto" }}>
                {[...focusSessions].reverse().slice(0, 10).map((s) => {
                  const mins = Math.round(s.duration / 60);
                  const dt = new Date(s.completedAt);
                  return (
                    <div key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", background: "#141414", borderRadius: 8, border: `1px solid ${T.border}` }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 500 }}>{s.label}</div>
                        <div style={{ fontSize: 11, color: "#383838" }}>{dt.toLocaleDateString()} {dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
                      </div>
                      <span className="syne" style={{ fontSize: 13, fontWeight: 700, color: T.orange }}>{mins}m</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// ROADMAP VIEW
// ═══════════════════════════════════════════════════════════════════════════
const DEFAULT_TRACKS = [
  {
    id: 1, name: "Full-Stack Web Dev", color: T.orange,
    nodes: [
      { id: 101, title: "HTML & CSS", status: "completed", skills: ["HTML5","CSS3","Flexbox"] },
      { id: 102, title: "JavaScript Core", status: "completed", skills: ["ES6+","Async/Await","DOM"] },
      { id: 103, title: "React Ecosystem", status: "in-progress", skills: ["React 18","Hooks","Router"] },
      { id: 104, title: "Node.js Backend", status: "not-started", skills: ["Node","Express","REST"] },
      { id: 105, title: "Database Layer", status: "not-started", skills: ["PostgreSQL","Prisma"] },
    ],
    challenges: [],
  },
  {
    id: 2, name: "Advanced DSA", color: T.cyan,
    nodes: [
      { id: 201, title: "Arrays & Strings", status: "completed", skills: ["Two Pointer","Sliding Window"] },
      { id: 202, title: "Trees & Graphs", status: "in-progress", skills: ["BFS","DFS","Topo Sort"] },
      { id: 203, title: "Dynamic Programming", status: "not-started", skills: ["Memoization","Tabulation"] },
    ],
    challenges: [],
  },
];

const STATUS_CFG = {
  "not-started":  { label: "Not Started", color: "#444",    bg: "#181818",       border: "#252525" },
  "in-progress":  { label: "In Progress", color: T.orange,  bg: "#FF6B2B10",     border: "#FF6B2B44" },
  "completed":    { label: "Completed",   color: T.cyan,    bg: "#22D3EE0D",     border: "#22D3EE33" },
};

const TRACK_COLORS = [T.orange, T.cyan, T.violet, T.green, "#F59E0B", "#EC4899", "#8B5CF6"];
const MOCK_FRIENDS = ["alex.chen@gmail.com","priya.s@gmail.com","jordan_k","tariq.r","yuki.t@dev.io"];

function mockFriendPct(trackId, friendHandle) {
  return (trackId * 137 + friendHandle.charCodeAt(0) * 31) % 100;
}

const SKILL_MAP = {
  react: ["TypeScript","React Query","Zustand","Next.js"],
  node: ["Express.js","Fastify","REST API Design","JWT Auth"],
  database: ["PostgreSQL","Prisma ORM","Redis","MongoDB"],
  python: ["FastAPI","Pandas","SQLAlchemy","Pydantic"],
  css: ["Tailwind CSS","Framer Motion","CSS Grid Mastery","Figma"],
  typescript: ["Zod Validation","tRPC","TypeScript Generics","Mapped Types"],
  fullstack: ["Docker","CI/CD Pipelines","Vercel Deployment","WebSockets"],
  default: ["TypeScript","System Design Basics","Testing (Vitest)","DSA Fundamentals"],
};

function getAIRecs(tracks) {
  const ctx = tracks.flatMap((t) => t.nodes.map((n) => n.title)).join(" ").toLowerCase();
  let matched = [];
  for (const [kw, skills] of Object.entries(SKILL_MAP)) if (ctx.includes(kw)) matched = [...new Set([...matched, ...skills])];
  return (matched.length ? matched : SKILL_MAP.default).slice(0, 4);
}

function NodeModal({ node, onSave, onClose }) {
  const isNew = !node?.id;
  const [form, setForm] = useState({ title: node?.title || "", status: node?.status || "not-started", skills: Array.isArray(node?.skills) ? node.skills.join(", ") : node?.skills || "" });
  const save = () => {
    if (!form.title.trim()) return;
    onSave({ id: node?.id || Date.now(), title: form.title.trim(), status: form.status, skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean) });
    onClose();
  };
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div className="syne" style={{ fontWeight: 700, fontSize: 16 }}>{isNew ? "Add Node" : "Edit Node"}</div>
          <button className="btn-icon" onClick={onClose}><Ic n="close" s={14} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
          <div>
            <div style={{ fontSize: 10, color: "#383838", letterSpacing: ".07em", marginBottom: 5 }}>MILESTONE TITLE</div>
            <input placeholder="e.g. React Ecosystem" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} onKeyDown={(e) => e.key === "Enter" && save()} autoFocus />
          </div>
          <div>
            <div style={{ fontSize: 10, color: "#383838", letterSpacing: ".07em", marginBottom: 5 }}>STATUS</div>
            <select value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}>
              <option value="not-started">Not Started</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div>
            <div style={{ fontSize: 10, color: "#383838", letterSpacing: ".07em", marginBottom: 5 }}>SKILLS (comma-separated)</div>
            <input placeholder="React, Hooks, Context API" value={form.skills} onChange={(e) => setForm((f) => ({ ...f, skills: e.target.value }))} />
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <button className="btn-orange" style={{ flex: 1, justifyContent: "center" }} onClick={save}>{isNew ? "Add Node" : "Save Changes"}</button>
            <button className="btn-ghost" onClick={onClose}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrackModal({ track, onSave, onClose }) {
  const isNew = !track?.id;
  const [name, setName] = useState(track?.name || "");
  const [colorIdx, setColorIdx] = useState(TRACK_COLORS.indexOf(track?.color) >= 0 ? TRACK_COLORS.indexOf(track?.color) : 0);
  const save = () => {
    if (!name.trim()) return;
    onSave({ id: track?.id || Date.now(), name: name.trim(), color: TRACK_COLORS[colorIdx], nodes: track?.nodes || [], challenges: track?.challenges || [] });
    onClose();
  };
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" style={{ width: 380 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div className="syne" style={{ fontWeight: 700, fontSize: 16 }}>{isNew ? "New Roadmap Track" : "Edit Track"}</div>
          <button className="btn-icon" onClick={onClose}><Ic n="close" s={14} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div style={{ fontSize: 10, color: "#383838", letterSpacing: ".07em", marginBottom: 5 }}>TRACK NAME</div>
            <input placeholder="e.g. Full-Stack Web Dev" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && save()} autoFocus />
          </div>
          <div>
            <div style={{ fontSize: 10, color: "#383838", letterSpacing: ".07em", marginBottom: 8 }}>ACCENT COLOR</div>
            <div style={{ display: "flex", gap: 8 }}>
              {TRACK_COLORS.map((c, i) => (
                <div key={c} onClick={() => setColorIdx(i)} style={{ width: 26, height: 26, borderRadius: "50%", background: c, cursor: "pointer", border: `2.5px solid ${colorIdx === i ? "#FFF" : "transparent"}`, boxShadow: colorIdx === i ? `0 0 10px ${c}88` : "none", transition: "all .2s" }} />
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <button className="btn-orange" style={{ flex: 1, justifyContent: "center" }} onClick={save}>{isNew ? "Create Track" : "Save Changes"}</button>
            <button className="btn-ghost" onClick={onClose}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChallengePanel({ track, onUpdate, onClose }) {
  const [newFriend, setNewFriend] = useState("");
  const challenges = track.challenges || [];
  const nodes = track.nodes || [];
  const myDone = nodes.filter((n) => n.status === "completed").length;
  const myPct = nodes.length ? Math.round((myDone / nodes.length) * 100) : 0;

  const addFriend = () => {
    const h = newFriend.trim();
    if (!h || challenges.find((c) => c.handle === h)) return;
    onUpdate({ ...track, challenges: [...challenges, { id: Date.now(), handle: h, addedAt: Date.now() }] });
    setNewFriend("");
  };
  const removeFriend = (id) => onUpdate({ ...track, challenges: challenges.filter((c) => c.id !== id) });
  const hasWinner = myPct === 100 || challenges.some((c) => mockFriendPct(track.id, c.handle) === 100);

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" style={{ width: 520 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Ic n="sword" s={18} c={track.color} />
            <div className="syne" style={{ fontWeight: 700, fontSize: 16 }}>Challenge Mode</div>
          </div>
          <button className="btn-icon" onClick={onClose}><Ic n="close" s={14} /></button>
        </div>
        <div style={{ fontSize: 12, color: T.muted, marginBottom: 22 }}>Track: <span style={{ color: track.color }}>{track.name}</span></div>

        {hasWinner && (
          <div style={{ background: "#FF6B2B10", border: "1px solid #FF6B2B33", borderRadius: 10, padding: "12px 16px", marginBottom: 18, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>🏆</span>
            <div>
              <div className="syne" style={{ fontWeight: 700, fontSize: 14, color: T.orange }}>{myPct === 100 ? "You won the challenge!" : `${challenges.find((c) => mockFriendPct(track.id, c.handle) === 100)?.handle} won!`}</div>
              <div style={{ fontSize: 11, color: T.muted }}>First to complete all nodes</div>
            </div>
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 120, fontSize: 13, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
              <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#FF6B2B18", border: `1.5px solid ${T.orange}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontFamily: "'Syne',sans-serif", fontWeight: 700, color: T.orange }}>YOU</div>
              <span style={{ fontSize: 12, color: T.text, fontWeight: 500 }}>You</span>
            </div>
            <div className="race-bar-track"><div className="race-bar-fill" style={{ width: `${myPct}%`, background: T.orange, boxShadow: myPct > 0 ? `0 0 8px ${T.orange}66` : "none" }} /></div>
            <span className="syne mono" style={{ fontSize: 13, fontWeight: 700, color: T.orange, width: 40, textAlign: "right", flexShrink: 0 }}>{myPct}%</span>
            {myPct === 100 && <span style={{ fontSize: 16 }}>🏆</span>}
          </div>
          {challenges.map((c) => {
            const fPct = mockFriendPct(track.id, c.handle);
            const color = TRACK_COLORS[(c.handle.charCodeAt(0) + 2) % TRACK_COLORS.length];
            return (
              <div key={c.id} className="hoverable" style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 120, fontSize: 13, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                  <div style={{ width: 26, height: 26, borderRadius: "50%", background: `${color}18`, border: `1.5px solid ${color}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontFamily: "'Syne',sans-serif", fontWeight: 700, color, flexShrink: 0 }}>{c.handle.slice(0, 2).toUpperCase()}</div>
                  <span style={{ fontSize: 12, color: T.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 70 }}>{c.handle.split("@")[0]}</span>
                </div>
                <div className="race-bar-track"><div className="race-bar-fill" style={{ width: `${fPct}%`, background: color }} /></div>
                <span className="syne mono" style={{ fontSize: 13, fontWeight: 700, color, width: 40, textAlign: "right", flexShrink: 0 }}>{fPct}%</span>
                {fPct === 100 && <span style={{ fontSize: 16 }}>🏆</span>}
                <button className="btn-del" style={{ opacity: 1 }} onClick={() => removeFriend(c.id)}><Ic n="close" s={11} /></button>
              </div>
            );
          })}
        </div>

        <div>
          <div style={{ fontSize: 10, color: "#383838", letterSpacing: ".07em", marginBottom: 8 }}>ADD FRIEND BY HANDLE / EMAIL</div>
          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
            <input placeholder="friend@gmail.com or @handle" value={newFriend} onChange={(e) => setNewFriend(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addFriend()} style={{ flex: 1 }} />
            <button className="btn-orange" onClick={addFriend}>Add</button>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {MOCK_FRIENDS.filter((f) => !challenges.find((c) => c.handle === f)).slice(0, 4).map((f) => (
              <button key={f} onClick={() => setNewFriend(f)} style={{ fontSize: 11, padding: "3px 10px", border: `1px solid ${T.border}`, borderRadius: 20, background: "transparent", color: T.muted, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", transition: "all .15s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.orange; e.currentTarget.style.color = T.orange; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.muted; }}>
                {f.split("@")[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RoadmapView({ tracks, setTracks, setActLog }) {
  const [activeTrackId, setActiveTrackId] = useState(tracks[0]?.id || null);
  const [nodeModal, setNodeModal] = useState(null);
  const [trackModal, setTrackModal] = useState(null);
  const [challengeOpen, setChallengeOpen] = useState(false);

  const activeTrack = tracks.find((t) => t.id === activeTrackId) || tracks[0];
  const updateTrack = useCallback((updated) => { setTracks((p) => p.map((t) => (t.id === updated.id ? updated : t))); }, [setTracks]);

  const saveNode = (node) => {
    if (!activeTrack) return;
    setTracks((p) => p.map((t) => {
      if (t.id !== activeTrack.id) return t;
      const exists = t.nodes.find((n) => n.id === node.id);
      if (exists) { if (node.status === "completed" && exists.status !== "completed") logAct(setActLog); return { ...t, nodes: t.nodes.map((n) => (n.id === node.id ? node : n)) }; }
      return { ...t, nodes: [...t.nodes, node] };
    }));
  };

  const deleteNode = (nodeId) => setTracks((p) => p.map((t) => t.id === activeTrack.id ? { ...t, nodes: t.nodes.filter((n) => n.id !== nodeId) } : t));

  const cycleStatus = (nodeId) => {
    const order = ["not-started","in-progress","completed"];
    setTracks((p) => p.map((t) => {
      if (t.id !== activeTrack.id) return t;
      return { ...t, nodes: t.nodes.map((n) => {
        if (n.id !== nodeId) return n;
        const next = order[(order.indexOf(n.status) + 1) % order.length];
        if (next === "completed") logAct(setActLog);
        return { ...n, status: next };
      })};
    }));
  };

  const saveTrack = (track) => {
    setTracks((p) => { const exists = p.find((t) => t.id === track.id); return exists ? p.map((t) => (t.id === track.id ? { ...t, ...track } : t)) : [...p, track]; });
    setActiveTrackId(track.id);
  };

  const deleteTrack = (id) => setTracks((p) => { const next = p.filter((t) => t.id !== id); if (activeTrackId === id) setActiveTrackId(next[0]?.id || null); return next; });

  const allRecs = useMemo(() => getAIRecs(tracks), [tracks]);

  if (!activeTrack) return (
    <div className="slide-up" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="card" style={{ padding: 48, textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 14 }}>🗺️</div>
        <div className="syne" style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>No roadmap tracks yet</div>
        <div style={{ fontSize: 13, color: T.muted, marginBottom: 20 }}>Create your first custom learning track</div>
        <button className="btn-orange" onClick={() => setTrackModal("new")}>Create First Track</button>
      </div>
      {trackModal && <TrackModal track={null} onSave={saveTrack} onClose={() => setTrackModal(null)} />}
    </div>
  );

  const done = activeTrack.nodes.filter((n) => n.status === "completed").length;
  const pct = activeTrack.nodes.length ? Math.round((done / activeTrack.nodes.length) * 100) : 0;

  return (
    <div className="slide-up" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        {tracks.map((t) => {
          const tDone = t.nodes.filter((n) => n.status === "completed").length;
          const tPct = t.nodes.length ? Math.round((tDone / t.nodes.length) * 100) : 0;
          return (
            <div key={t.id} onClick={() => setActiveTrackId(t.id)} className="hoverable" style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 10, cursor: "pointer", border: `1px solid ${activeTrackId === t.id ? t.color + "55" : T.border}`, background: activeTrackId === t.id ? `${t.color}10` : "#141414", transition: "all .2s" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: t.color, flexShrink: 0, boxShadow: activeTrackId === t.id ? `0 0 8px ${t.color}` : "none" }} />
              <span style={{ fontSize: 13, color: activeTrackId === t.id ? t.color : T.muted, fontWeight: activeTrackId === t.id ? 500 : 300 }}>{t.name}</span>
              <span style={{ fontSize: 11, color: activeTrackId === t.id ? t.color : "#383838", fontFamily: "'Syne',sans-serif", fontWeight: 700 }}>{tPct}%</span>
              <button className="btn-del" onClick={(e) => { e.stopPropagation(); deleteTrack(t.id); }} style={{ marginLeft: 2 }}><Ic n="close" s={10} /></button>
            </div>
          );
        })}
        <button className="btn-icon" onClick={() => setTrackModal("new")} style={{ height: 38 }}><Ic n="plus" s={14} /></button>
        <button className="btn-icon" onClick={() => setTrackModal(activeTrack)} style={{ height: 38 }}><Ic n="edit" s={14} /></button>
      </div>

      <div className="card" style={{ padding: "22px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: activeTrack.color, boxShadow: `0 0 10px ${activeTrack.color}` }} />
              <div className="syne" style={{ fontWeight: 800, fontSize: 18 }}>{activeTrack.name}</div>
            </div>
            <div style={{ fontSize: 12, color: "#383838", marginLeft: 20 }}>{activeTrack.nodes.length} nodes · {done} completed · click dot to cycle status</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ textAlign: "right" }}>
              <div className="syne" style={{ fontSize: 22, fontWeight: 800, color: activeTrack.color }}>{pct}%</div>
              <div style={{ fontSize: 11, color: "#383838" }}>complete</div>
            </div>
            <button onClick={() => setChallengeOpen(true)} style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px", border: `1px solid ${activeTrack.color}44`, borderRadius: 9, background: `${activeTrack.color}0D`, color: activeTrack.color, cursor: "pointer", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 12, transition: "all .2s", whiteSpace: "nowrap" }}>
              <Ic n="sword" s={13} c={activeTrack.color} /> Challenge Friends
            </button>
            <button className="btn-orange" onClick={() => setNodeModal("new")}><Ic n="plus" s={13} c="#080808" /> Add Node</button>
          </div>
        </div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg,${activeTrack.color},${activeTrack.color}99)`, boxShadow: pct > 0 ? `0 0 10px ${activeTrack.color}55` : "none" }} />
        </div>
      </div>

      {activeTrack.nodes.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: "center" }}>
          <div style={{ fontSize: 32, marginBottom: 10 }}>📍</div>
          <div className="syne" style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>No nodes yet</div>
          <div style={{ fontSize: 13, color: T.muted, marginBottom: 16 }}>Add your first milestone to this track</div>
          <button className="btn-orange" onClick={() => setNodeModal("new")}>Add First Node</button>
        </div>
      ) : (
        <div className="card" style={{ padding: "22px 24px" }}>
          {activeTrack.nodes.map((node, i) => {
            const sc = STATUS_CFG[node.status];
            return (
              <div key={node.id} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                  <div onClick={() => cycleStatus(node.id)} title="Click to cycle status" style={{ width: 22, height: 22, borderRadius: "50%", marginTop: 3, cursor: "pointer", background: node.status === "completed" ? activeTrack.color : node.status === "in-progress" ? "transparent" : "#181818", border: `2.5px solid ${node.status === "not-started" ? T.dim : activeTrack.color}`, boxShadow: node.status === "in-progress" ? `0 0 14px ${activeTrack.color}77` : node.status === "completed" ? `0 0 10px ${activeTrack.color}55` : "none", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .25s" }}>
                    {node.status === "completed" && <Ic n="check" s={11} c="#080808" />}
                    {node.status === "in-progress" && <div style={{ width: 8, height: 8, borderRadius: "50%", background: activeTrack.color }} />}
                  </div>
                  {i < activeTrack.nodes.length - 1 && <div style={{ width: 2, height: 36, background: node.status === "completed" ? `${activeTrack.color}44` : "#181818", marginTop: 3 }} />}
                </div>
                <div className="hoverable" style={{ flex: 1, paddingBottom: i < activeTrack.nodes.length - 1 ? 14 : 0, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                      <span className="syne" style={{ fontWeight: 700, fontSize: 14, color: node.status === "not-started" ? "#444" : T.text }}>{node.title}</span>
                      <span className="tag" style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>{sc.label.toUpperCase()}</span>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                      {(node.skills || []).map((s) => (
                        <span key={s} style={{ fontSize: 11, padding: "2px 7px", borderRadius: 4, background: node.status === "completed" ? `${activeTrack.color}10` : "#181818", color: node.status === "completed" ? activeTrack.color : node.status === "in-progress" ? "#888" : "#2A2A2A", border: `1px solid ${node.status === "completed" ? activeTrack.color + "22" : "#1A1A1A"}` }}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, marginLeft: 12, flexShrink: 0 }}>
                    <button className="btn-icon" onClick={() => setNodeModal(node)}><Ic n="edit" s={12} /></button>
                    <button className="btn-del" style={{ opacity: 1 }} onClick={() => deleteNode(node.id)}><Ic n="trash" s={12} /></button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* AI Skill Recommendations */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <Ic n="zap" s={14} c={T.orange} />
          <div className="syne" style={{ fontWeight: 700, fontSize: 15 }}>AI Skill Recommendations</div>
          <span style={{ fontSize: 12, color: "#2A2A2A" }}>— dynamically generated from your tracks</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {allRecs.map((skill) => (
            <div key={skill} className="card card-glow" style={{ padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <span style={{ fontSize: 20 }}>💡</span>
                <span className="tag" style={{ background: "#FF6B2B12", color: T.orange, border: "1px solid #FF6B2B28" }}>SUGGESTED</span>
              </div>
              <div className="syne" style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{skill}</div>
              <div style={{ fontSize: 12, color: "#484848", lineHeight: 1.55, marginBottom: 12 }}>High-demand skill worth adding to your learning path.</div>
              <button onClick={() => saveNode({ id: Date.now(), title: skill, status: "not-started", skills: [skill] })} style={{ background: "transparent", border: "none", padding: 0, color: T.orange, fontSize: 12, fontFamily: "'Syne',sans-serif", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                <Ic n="plus" s={11} c={T.orange} /> Add to {activeTrack.name}
              </button>
            </div>
          ))}
        </div>
      </div>

      {(nodeModal === "new" || (nodeModal && nodeModal.id)) && <NodeModal node={nodeModal === "new" ? null : nodeModal} onSave={saveNode} onClose={() => setNodeModal(null)} />}
      {(trackModal === "new" || (trackModal && trackModal.id)) && <TrackModal track={trackModal === "new" ? null : trackModal} onSave={saveTrack} onClose={() => setTrackModal(null)} />}
      {challengeOpen && <ChallengePanel track={activeTrack} onUpdate={updateTrack} onClose={() => setChallengeOpen(false)} />}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SIDEBAR
// ═══════════════════════════════════════════════════════════════════════════
const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "dash" },
  { id: "focus",     label: "Focus",     icon: "focus" },
  { id: "chat",      label: "AI Coach",  icon: "chat" },
  { id: "roadmap",   label: "Roadmap",   icon: "map" },
];

function Sidebar({ tab, setTab, user, onLogout, todos }) {
  const done = todos.filter((t) => t.done).length;
  const total = todos.length;
  return (
    <aside style={{ width: 210, flexShrink: 0, height: "100vh", position: "sticky", top: 0, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", padding: "22px 13px" }}>
      <div className="syne" style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-.02em", marginBottom: 26, paddingLeft: 5 }}>Skill<span style={{ color: T.orange }}>Max</span></div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
        {NAV.map((item) => (
          <div key={item.id} className={`nav-item ${tab === item.id ? "active" : ""}`} onClick={() => setTab(item.id)}>
            <Ic n={item.icon} s={14} c={tab === item.id ? T.orange : "#444"} />
            {item.label}
          </div>
        ))}
      </div>
      {total > 0 && (
        <div style={{ padding: "8px 8px 4px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#282828", marginBottom: 5 }}>
            <span>Today's tasks</span>
            <span style={{ color: T.orange }}>{done}/{total}</span>
          </div>
          <div className="progress-bar-track" style={{ height: 2 }}>
            <div className="progress-bar-fill" style={{ width: `${total ? (done / total) * 100 : 0}%`, background: T.orange }} />
          </div>
        </div>
      )}
      <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 12, marginTop: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 6px", marginBottom: 4 }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#FF6B2B15", border: "1.5px solid #FF6B2B33", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 11, color: T.orange, flexShrink: 0 }}>{user.avatar}</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12, color: T.text, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.name.split(" ")[0]}</div>
            <div style={{ fontSize: 10, color: "#282828" }}>Active learner</div>
          </div>
        </div>
        <div className="nav-item" onClick={onLogout} style={{ color: "#282828" }}>
          <Ic n="logout" s={13} c="#282828" />
          Sign Out
        </div>
      </div>
    </aside>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// ROOT APP
// All localStorage keys are prefixed by user email for full isolation.
// ═══════════════════════════════════════════════════════════════════════════
const TAB_TITLES = { dashboard: "Progress Dashboard", focus: "Focus Station", chat: "AI Coach", roadmap: "Roadmap & Skills" };

export default function App() {
  // Auth state — not namespaced (global session)
  const [user, setUser] = useLS("sm_v3_user", null);
  const [tab, setTab] = useState("dashboard");

  // All data keys are namespaced by email so users never share state
  const prefix = user ? `${user.email}_` : "sm_v3_";

  const [todos,        setTodos]  = useLS(`${prefix}todos`,   []);
  const [miles,        setMiles]  = useLS(`${prefix}miles`,   []);
  const [tracks,       setTracks] = useLS(`${prefix}tracks`,  DEFAULT_TRACKS);
  const [actLog,       setActLog] = useLS(`${prefix}heatmap`, {});
  const [chatHistory,  setChat]   = useLS(`${prefix}chat`,    []);
  const [focusSessions,setFocus]  = useLS(`${prefix}focus`,   []);

  const handleLogout = () => { setUser(null); setTab("dashboard"); };
  const handleLogin  = (profile) => setUser(profile);

  if (!user) return (<><GS /><Landing onLogin={handleLogin} /></>);

  return (
    <>
      <GS />
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar tab={tab} setTab={setTab} user={user} todos={todos} onLogout={handleLogout} />

        <main style={{ flex: 1, padding: "28px 32px", overflowY: "auto", minWidth: 0 }}>
          <div style={{ marginBottom: 22 }}>
            <div style={{ fontSize: 10, color: "#242424", letterSpacing: ".1em", marginBottom: 5, fontFamily: "'Syne',sans-serif", fontWeight: 600 }}>{TAB_TITLES[tab].toUpperCase()}</div>
            {tab === "dashboard" ? (
              <h1 className="syne" style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-.02em" }}>
                Hey {user.name.split(" ")[0]}, <span style={{ color: T.orange }}>Welcome to SkillMax</span>
              </h1>
            ) : (
              <h1 className="syne" style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-.02em" }}>{TAB_TITLES[tab]}</h1>
            )}
          </div>

          {tab === "dashboard" && <Dashboard todos={todos} setTodos={setTodos} milestones={miles} setMilestones={setMiles} actLog={actLog} setActLog={setActLog} />}
          {tab === "focus"     && <FocusStation actLog={actLog} setActLog={setActLog} focusSessions={focusSessions} setFocusSessions={setFocus} />}
          {tab === "chat"      && <ChatBot chatHistory={chatHistory} setChat={setChat} tracks={tracks} todos={todos} userEmail={user.email} />}
          {tab === "roadmap"   && <RoadmapView tracks={tracks} setTracks={setTracks} setActLog={setActLog} />}
        </main>
      </div>
    </>
  );
}
