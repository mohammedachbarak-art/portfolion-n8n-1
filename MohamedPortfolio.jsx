"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useInView } from "framer-motion";
import {
  Zap, Server, Mail, Brain, Linkedin,
  ChevronDown, Globe, Database, Cpu,
  Shield, Activity, Send, User, MessageSquare,
  Check, Lock
} from "lucide-react";

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const CYAN = "#00FFFF";
const PURPLE = "#6200EA";
const BG = "#050505";

const TYPING_STRINGS = [
  "Automating Complexity.",
  "Scaling Revenue.",
  "Architecting Intelligence.",
  "Shipping the Future.",
];

const NODES = [
  { id: "n8n",      label: "n8n",       x: 50, y: 50, color: CYAN,      size: 22, icon: "⚡" },
  { id: "klaviyo",  label: "Klaviyo",   x: 18, y: 20, color: "#FF6B6B",  size: 14, icon: "K" },
  { id: "hubspot",  label: "HubSpot",   x: 82, y: 18, color: "#FF7A59",  size: 14, icon: "H" },
  { id: "openai",   label: "OpenAI",    x: 85, y: 72, color: "#74AA9C",  size: 14, icon: "AI" },
  { id: "python",   label: "Python",    x: 20, y: 78, color: "#FFE873",  size: 13, icon: "Py" },
  { id: "aws",      label: "AWS",       x: 52, y: 88, color: "#FF9900",  size: 13, icon: "☁" },
  { id: "postgres", label: "Postgres",  x: 8,  y: 50, color: "#336791",  size: 12, icon: "🐘" },
  { id: "webhooks", label: "Webhooks",  x: 92, y: 46, color: "#9B59B6",  size: 12, icon: "🔗" },
];

const EDGES = [
  ["n8n","klaviyo"], ["n8n","hubspot"], ["n8n","openai"],
  ["n8n","python"],  ["n8n","aws"],     ["n8n","postgres"],
  ["n8n","webhooks"],["klaviyo","hubspot"],["openai","python"],
];

const SERVICES = [
  {
    icon: <Server size={28}/>,
    tag: "INFRASTRUCTURE",
    title: "Enterprise n8n Orchestration",
    desc: "Self-hosted n8n infrastructure at scale. End-to-end workflow architecture, custom node development, webhook orchestration, and server hardening for mission-critical automation pipelines.",
    points: ["Self-hosted n8n.achbarrak.dev", "Custom Node Development", "Multi-environment CI/CD", "99.9% Uptime SLA"],
    accent: CYAN,
  },
  {
    icon: <Mail size={28}/>,
    tag: "REVENUE ENGINE",
    title: "Lifecycle Email Marketing",
    desc: "Data-driven segmentation and automated conversion flows. Klaviyo & HubSpot mastery — Certified — translating behavioral signals into revenue with surgical precision.",
    points: ["Klaviyo Certified (ID: 128747640)", "HubSpot Certified", "Behavioral Segmentation", "Revenue Attribution"],
    accent: "#a855f7",
  },
  {
    icon: <Brain size={28}/>,
    tag: "AI SYSTEMS",
    title: "AI Client Acquisition",
    desc: "GenAI agents embedded directly into business operations. LLM-powered lead scoring, outreach personalization at scale, and autonomous qualification pipelines that never sleep.",
    points: ["OpenAI / Claude Integration", "Autonomous Lead Agents", "Personalization at Scale", "n8n + AI Orchestration"],
    accent: "#00FFFF",
  },
];

const STATS = [
  { val: "99.9%", label: "Server Uptime", icon: <Activity size={16}/> },
  { val: "3+", label: "Certifications", icon: <Shield size={16}/> },
  { val: "80%", label: "Manual Work Eliminated", icon: <Zap size={16}/> },
  { val: "24/7", label: "Automated Pipelines", icon: <Cpu size={16}/> },
];

// ─── CUSTOM CURSOR ────────────────────────────────────────────────────────────
function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState([]);
  const [hovered, setHovered] = useState(false);
  const trailRef = useRef([]);
  const frameRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const move = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setPos({ x: e.clientX, y: e.clientY });
      trailRef.current = [
        { x: e.clientX, y: e.clientY, id: Date.now() + Math.random() },
        ...trailRef.current.slice(0, 14),
      ];
    };
    const enter = (e) => { if (e.target.closest("a,button,[data-hover]")) setHovered(true); };
    const leave = () => setHovered(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", enter);
    window.addEventListener("mouseout", leave);

    const animate = () => {
      trailRef.current = trailRef.current.filter(p => (Date.now() - p.id) < 400);
      setTrail([...trailRef.current]);
      frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", enter);
      window.removeEventListener("mouseout", leave);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <div style={{ pointerEvents: "none", position: "fixed", inset: 0, zIndex: 9999 }}>
      {trail.map((p, i) => {
        const age = (Date.now() - p.id) / 400;
        const opacity = Math.max(0, (1 - age) * 0.5 * (1 - i / trail.length));
        const size = Math.max(1, 4 * (1 - age) * (1 - i / trail.length));
        return (
          <div key={p.id} style={{
            position: "absolute", left: p.x, top: p.y,
            width: size, height: size, borderRadius: "50%",
            background: CYAN, opacity,
            transform: "translate(-50%,-50%)",
            boxShadow: `0 0 ${size * 3}px ${CYAN}`,
          }} />
        );
      })}
      <motion.div
        animate={{ scale: hovered ? 2.2 : 1, opacity: hovered ? 0.6 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{
          position: "absolute", left: pos.x, top: pos.y,
          width: 10, height: 10, borderRadius: "50%",
          background: CYAN, transform: "translate(-50%,-50%)",
          boxShadow: `0 0 12px ${CYAN}, 0 0 24px ${CYAN}55`,
        }}
      />
      <motion.div
        animate={{ scale: hovered ? 1.8 : 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 18 }}
        style={{
          position: "absolute", left: pos.x, top: pos.y,
          width: 32, height: 32, borderRadius: "50%",
          border: `1px solid ${CYAN}66`,
          transform: "translate(-50%,-50%)",
          boxShadow: `0 0 8px ${CYAN}33`,
        }}
      />
    </div>
  );
}

// ─── NETWORK BACKGROUND ───────────────────────────────────────────────────────
function NetworkBg() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let t = 0;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const pts = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.008;
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 160) {
            const alpha = (1 - d / 160) * 0.18;
            const pulse = 0.5 + 0.5 * Math.sin(t + i * 0.3);
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(0,255,255,${alpha * pulse})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      pts.forEach((p, i) => {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2 + i * 0.5);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5 + pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,255,255,${0.15 + 0.2 * pulse})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <canvas ref={canvasRef} style={{
      position: "fixed", inset: 0, zIndex: 0,
      pointerEvents: "none", opacity: 0.7,
    }} />
  );
}

// ─── TYPING HERO ──────────────────────────────────────────────────────────────
function TypingText() {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause) { setTimeout(() => setPause(false), 1400); return; }
    const full = TYPING_STRINGS[idx];
    if (!deleting && displayed.length < full.length) {
      const t = setTimeout(() => setDisplayed(full.slice(0, displayed.length + 1)), 68);
      return () => clearTimeout(t);
    }
    if (!deleting && displayed.length === full.length) {
      setPause(true); setDeleting(true); return;
    }
    if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 34);
      return () => clearTimeout(t);
    }
    if (deleting && displayed.length === 0) {
      setDeleting(false); setIdx((idx + 1) % TYPING_STRINGS.length);
    }
  }, [displayed, deleting, pause, idx]);

  return (
    <span style={{ color: CYAN, textShadow: `0 0 30px ${CYAN}88, 0 0 60px ${CYAN}44` }}>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ repeat: Infinity, duration: 0.7, ease: "steps(1)" }}
        style={{ display: "inline-block", width: "3px", height: "0.85em", background: CYAN, marginLeft: "4px", verticalAlign: "middle" }}
      />
    </span>
  );
}

// ─── SECTION WRAPPER ─────────────────────────────────────────────────────────
function Section({ children, id, style = {} }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      id={id} ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: "relative", zIndex: 2, ...style }}
    >
      {children}
    </motion.section>
  );
}

// ─── GLASSY CARD ─────────────────────────────────────────────────────────────
function GlassCard({ children, accent = CYAN, className = "", style = {}, delay = 0 }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-hover
      style={{
        background: "rgba(255,255,255,0.03)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: `1px solid ${hovered ? accent : "rgba(255,255,255,0.06)"}`,
        borderRadius: "16px",
        boxShadow: hovered
          ? `0 0 30px ${accent}33, 0 0 60px ${accent}11, inset 0 0 30px ${accent}06`
          : "0 4px 24px rgba(0,0,0,0.4)",
        transition: "border-color 0.35s, box-shadow 0.35s",
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
      className={className}
    >
      {hovered && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: `radial-gradient(ellipse at 50% 0%, ${accent}10 0%, transparent 60%)`,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}

// ─── NETWORK DIAGRAM ─────────────────────────────────────────────────────────
function NetworkDiagram() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 60);
    return () => clearInterval(id);
  }, []);

  const t = tick * 0.04;

  return (
    <div style={{ position: "relative", width: "100%", paddingTop: "75%", maxWidth: 520 }}>
      <svg
        viewBox="0 0 100 80"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-strong">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {EDGES.map(([a, b], i) => {
          const na = NODES.find(n => n.id === a);
          const nb = NODES.find(n => n.id === b);
          if (!na || !nb) return null;
          const pulse = 0.3 + 0.5 * Math.sin(t + i * 0.8);
          const dashOffset = -((t * 30 + i * 15) % 20);

          // Animated data packet along edge
          const packetPos = (Math.sin(t * 0.8 + i) * 0.5 + 0.5);
          const px = na.x + (nb.x - na.x) * packetPos;
          const py = na.y + (nb.y - na.y) * packetPos;

          return (
            <g key={`${a}-${b}`}>
              <line
                x1={`${na.x}%`} y1={`${na.y * 1.25}%`}
                x2={`${nb.x}%`} y2={`${nb.y * 1.25}%`}
                stroke={CYAN} strokeWidth="0.3" opacity={0.15}
              />
              <line
                x1={`${na.x}%`} y1={`${na.y * 1.25}%`}
                x2={`${nb.x}%`} y2={`${nb.y * 1.25}%`}
                stroke={CYAN} strokeWidth="0.4" opacity={pulse * 0.5}
                strokeDasharray="3 4" strokeDashoffset={dashOffset}
                filter="url(#glow)"
              />
              <circle
                cx={`${px}%`} cy={`${py * 1.25}%`}
                r="0.7" fill={CYAN} opacity={0.9 * pulse}
                filter="url(#glow)"
              />
            </g>
          );
        })}

        {/* Nodes */}
        {NODES.map((node, i) => {
          const pulse = 0.7 + 0.3 * Math.sin(t * 1.2 + i * 0.7);
          const isCore = node.id === "n8n";
          const nx = node.x;
          const ny = node.y * 1.25;

          return (
            <g key={node.id}>
              {/* Outer ring */}
              <circle
                cx={`${nx}%`} cy={`${ny}%`}
                r={isCore ? node.size * 0.7 : node.size * 0.55}
                fill="none"
                stroke={node.color}
                strokeWidth="0.3"
                opacity={pulse * 0.4}
              />
              {/* Inner circle */}
              <circle
                cx={`${nx}%`} cy={`${ny}%`}
                r={isCore ? node.size * 0.45 : node.size * 0.38}
                fill={`${node.color}18`}
                stroke={node.color}
                strokeWidth={isCore ? "0.6" : "0.4"}
                opacity={0.9}
                filter={isCore ? "url(#glow-strong)" : "url(#glow)"}
              />
              {/* Label */}
              <text
                x={`${nx}%`} y={`${ny + (isCore ? node.size * 0.58 : node.size * 0.5)}%`}
                textAnchor="middle" fontSize={isCore ? "3.2" : "2.4"}
                fill={node.color} opacity={0.9} fontWeight="600"
                fontFamily="monospace"
              >
                {node.label}
              </text>
              {/* Icon */}
              <text
                x={`${nx}%`} y={`${ny + (isCore ? node.size * 0.14 : node.size * 0.12)}%`}
                textAnchor="middle" fontSize={isCore ? "5" : "3.5"}
                dominantBaseline="middle" opacity={0.95}
              >
                {node.icon}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ─── STAT COUNTER ────────────────────────────────────────────────────────────
function StatCard({ val, label, icon, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.5, ease: "backOut" }}
      style={{
        background: "rgba(0,255,255,0.04)",
        border: "1px solid rgba(0,255,255,0.15)",
        borderRadius: 12,
        padding: "20px 16px",
        textAlign: "center",
        backdropFilter: "blur(12px)",
      }}
    >
      <div style={{ color: CYAN, marginBottom: 6, display: "flex", justifyContent: "center" }}>{icon}</div>
      <div style={{
        fontFamily: "monospace", fontSize: "clamp(22px,4vw,32px)", fontWeight: 700,
        color: CYAN, textShadow: `0 0 20px ${CYAN}88`, letterSpacing: "-0.02em",
      }}>{val}</div>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 }}>{label}</div>
    </motion.div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function Portfolio() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [activeService, setActiveService] = useState(null);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setFormState({ name: "", email: "", message: "" });
  };

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#architecture", label: "Architecture" },
    { href: "#deployment", label: "Deployment" },
    { href: "#contact", label: "Initialize" },
  ];

  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'DM Sans', system-ui, sans-serif", cursor: "none", overflowX: "hidden" }}>

      {/* GLOBAL STYLES */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
        * { box-sizing: border-box; cursor: none !important; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050505; }
        ::-webkit-scrollbar-thumb { background: #00FFFF33; border-radius: 4px; }
        ::selection { background: #00FFFF33; color: #00FFFF; }
        .mono { font-family: 'JetBrains Mono', monospace; }
        .display { font-family: 'Space Grotesk', sans-serif; }
        a, button { cursor: none !important; }
      `}</style>

      {/* CURSOR */}
      <Cursor />

      {/* NETWORK BACKGROUND */}
      <NetworkBg />

      {/* RADIAL GLOW BG */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        background: `radial-gradient(ellipse 80% 60% at 50% -10%, ${PURPLE}22 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 100%, ${CYAN}0a 0%, transparent 50%)`,
      }} />

      {/* NAV */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          padding: "0 clamp(16px,4vw,48px)",
          background: "rgba(5,5,5,0.7)", backdropFilter: "blur(24px)",
          borderBottom: "1px solid rgba(0,255,255,0.06)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: 64,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: `linear-gradient(135deg, ${CYAN}33, ${PURPLE}44)`,
            border: `1px solid ${CYAN}44`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Zap size={14} color={CYAN} />
          </div>
          <span className="mono" style={{ fontSize: 13, color: CYAN, letterSpacing: "0.05em", fontWeight: 500 }}>
            m.achbarrak
          </span>
        </div>

        <div style={{ display: "flex", gap: "clamp(16px,3vw,36px)", alignItems: "center" }}>
          {navLinks.map(l => (
            <a key={l.href} href={l.href} data-hover style={{
              color: "rgba(255,255,255,0.5)", fontSize: 12, fontWeight: 600,
              letterSpacing: "0.1em", textTransform: "uppercase",
              textDecoration: "none", transition: "color 0.2s",
            }}
              onMouseEnter={e => e.target.style.color = CYAN}
              onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.5)"}
            >{l.label}</a>
          ))}
          <a
            href="#contact" data-hover
            style={{
              padding: "8px 18px", borderRadius: 8,
              border: `1px solid ${CYAN}55`,
              background: `${CYAN}0d`,
              color: CYAN, fontSize: 11, fontWeight: 700,
              letterSpacing: "0.12em", textTransform: "uppercase",
              textDecoration: "none", transition: "all 0.2s",
              backdropFilter: "blur(8px)",
            }}
            onMouseEnter={e => { e.target.style.background = `${CYAN}22`; e.target.style.boxShadow = `0 0 20px ${CYAN}44`; }}
            onMouseLeave={e => { e.target.style.background = `${CYAN}0d`; e.target.style.boxShadow = "none"; }}
          >
            Connect →
          </a>
        </div>
      </motion.nav>

      {/* ── HERO ────────────────────────────────────────────────────── */}
      <motion.div ref={heroRef} style={{ y: heroY, opacity: heroOpacity }}>
        <section style={{
          minHeight: "100vh", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: "120px clamp(16px,5vw,80px) 80px",
          position: "relative", zIndex: 2,
        }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              border: `1px solid ${CYAN}33`,
              background: `${CYAN}0a`, borderRadius: 100,
              padding: "6px 16px", marginBottom: 36,
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: CYAN, boxShadow: `0 0 8px ${CYAN}` }} />
            <span className="mono" style={{ fontSize: 11, color: CYAN, letterSpacing: "0.15em" }}>
              AVAILABLE · ENTERPRISE AUTOMATION ARCHITECT
            </span>
          </motion.div>

          <div style={{ textAlign: "center", maxWidth: 900 }}>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="display"
              style={{
                fontSize: "clamp(38px,7vw,88px)", fontWeight: 700,
                lineHeight: 1.0, letterSpacing: "-0.03em",
                marginBottom: 28, color: "#fff",
              }}
            >
              <TypingText />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              style={{
                fontSize: "clamp(14px,2vw,18px)", color: "rgba(255,255,255,0.45)",
                lineHeight: 1.7, maxWidth: 640, margin: "0 auto 48px",
                fontWeight: 300,
              }}
            >
              Architecting Self-Hosted <span style={{ color: CYAN }}>n8n Infrastructure</span> &{" "}
              High-Converting <span style={{ color: "#a855f7" }}>Lifecycle Marketing Systems</span> for
              businesses that refuse to stay small.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.7 }}
              style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}
            >
              <a href="#services" data-hover style={{
                padding: "14px 32px", borderRadius: 10,
                background: `linear-gradient(135deg, ${CYAN}dd, ${CYAN}99)`,
                color: "#000", fontWeight: 700, fontSize: 13,
                letterSpacing: "0.08em", textDecoration: "none",
                textTransform: "uppercase",
                boxShadow: `0 0 30px ${CYAN}55, 0 4px 20px rgba(0,0,0,0.4)`,
                transition: "all 0.3s",
              }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = `0 0 50px ${CYAN}88, 0 4px 30px rgba(0,0,0,0.4)`}
                onMouseLeave={e => e.currentTarget.style.boxShadow = `0 0 30px ${CYAN}55, 0 4px 20px rgba(0,0,0,0.4)`}
              >
                See the Architecture
              </a>
              <a href="#contact" data-hover style={{
                padding: "14px 32px", borderRadius: 10,
                border: `1px solid rgba(255,255,255,0.15)`,
                background: "rgba(255,255,255,0.04)",
                color: "rgba(255,255,255,0.8)", fontWeight: 600, fontSize: 13,
                letterSpacing: "0.08em", textDecoration: "none",
                textTransform: "uppercase", backdropFilter: "blur(8px)",
                transition: "all 0.3s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${CYAN}55`; e.currentTarget.style.color = CYAN; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "rgba(255,255,255,0.8)"; }}
              >
                Initialize Connection →
              </a>
            </motion.div>
          </div>

          {/* STATS ROW */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: 16, marginTop: 80,
              width: "100%", maxWidth: 800,
            }}
          >
            {STATS.map((s, i) => <StatCard key={s.label} {...s} delay={i * 0.1} />)}
          </motion.div>

          {/* SCROLL CUE */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            style={{ marginTop: 60, color: "rgba(255,255,255,0.25)" }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </section>
      </motion.div>

      {/* ── SERVICES ────────────────────────────────────────────────── */}
      <Section id="services" style={{ padding: "100px clamp(16px,5vw,80px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 64 }}>
            <div className="mono" style={{ fontSize: 11, color: CYAN, letterSpacing: "0.2em", marginBottom: 16 }}>
              ◈ CORE LOGIC
            </div>
            <h2 className="display" style={{ fontSize: "clamp(28px,5vw,52px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              Three Systems.<br /><span style={{ color: CYAN }}>One Mission.</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
            {SERVICES.map((svc, i) => (
              <GlassCard key={svc.title} accent={svc.accent} delay={i * 0.12}>
                <div style={{ padding: "32px 28px" }}>
                  <div style={{
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    width: 56, height: 56, borderRadius: 14,
                    background: `${svc.accent}15`, border: `1px solid ${svc.accent}33`,
                    marginBottom: 20, color: svc.accent,
                  }}>
                    {svc.icon}
                  </div>
                  <div className="mono" style={{ fontSize: 9, color: svc.accent, letterSpacing: "0.2em", marginBottom: 10, fontWeight: 600 }}>
                    {svc.tag}
                  </div>
                  <h3 className="display" style={{ fontSize: "clamp(18px,2.5vw,22px)", fontWeight: 700, marginBottom: 14, lineHeight: 1.2 }}>
                    {svc.title}
                  </h3>
                  <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, marginBottom: 24 }}>
                    {svc.desc}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {svc.points.map(pt => (
                      <div key={pt} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: svc.accent, flexShrink: 0, boxShadow: `0 0 6px ${svc.accent}` }} />
                        <span className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", letterSpacing: "0.04em" }}>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </Section>

      {/* ── ARCHITECTURE ────────────────────────────────────────────── */}
      <Section id="architecture" style={{ padding: "100px clamp(16px,5vw,80px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: "clamp(32px,6vw,80px)", alignItems: "center",
          }}>
            {/* Left */}
            <div>
              <div className="mono" style={{ fontSize: 11, color: CYAN, letterSpacing: "0.2em", marginBottom: 16 }}>
                ◈ THE ARCHITECTURE
              </div>
              <h2 className="display" style={{ fontSize: "clamp(26px,4vw,46px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 24 }}>
                n8n at the Core.<br />
                <span style={{ color: "rgba(255,255,255,0.45)", fontWeight: 400 }}>Everything Else</span>
                <br /><span style={{ color: CYAN }}>Orbits It.</span>
              </h2>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.8, marginBottom: 32 }}>
                The n8n node sits at the center of a self-hosted automation universe.
                Every tool — Klaviyo, HubSpot, OpenAI, AWS, Postgres — is a satellite
                feeding data through encrypted pipelines, triggering flows, and pushing
                revenue on autopilot.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { icon: <Server size={14}/>, text: "Self-hosted on n8n.achbarrak.dev" },
                  { icon: <Lock size={14}/>, text: "Encrypted webhook endpoints" },
                  { icon: <Database size={14}/>, text: "Postgres-backed workflow state" },
                  { icon: <Globe size={14}/>, text: "Multi-cloud AWS orchestration" },
                ].map(item => (
                  <div key={item.text} style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "12px 16px",
                    background: "rgba(0,255,255,0.04)",
                    border: "1px solid rgba(0,255,255,0.1)",
                    borderRadius: 8,
                  }}>
                    <span style={{ color: CYAN }}>{item.icon}</span>
                    <span className="mono" style={{ fontSize: 12, color: "rgba(255,255,255,0.65)" }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Network diagram */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <GlassCard accent={CYAN} style={{ padding: 24, width: "100%" }}>
                <NetworkDiagram />
              </GlassCard>
            </div>
          </div>
        </div>
      </Section>

      {/* ── DEPLOYMENT ──────────────────────────────────────────────── */}
      <Section id="deployment" style={{ padding: "100px clamp(16px,5vw,80px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="mono" style={{ fontSize: 11, color: CYAN, letterSpacing: "0.2em", marginBottom: 16 }}>
            ◈ FEATURED DEPLOYMENT
          </div>

          <GlassCard accent={CYAN}>
            <div style={{ padding: "clamp(28px,4vw,52px)", display: "grid", gridTemplateColumns: "1fr auto", gap: 32, alignItems: "center" }}>
              <div>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: "rgba(0,255,255,0.08)", border: "1px solid rgba(0,255,255,0.2)",
                  borderRadius: 6, padding: "5px 12px", marginBottom: 22,
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e" }} />
                  <span className="mono" style={{ fontSize: 10, color: "#22c55e", letterSpacing: "0.12em" }}>LIVE PRODUCTION</span>
                </div>

                <h3 className="display" style={{ fontSize: "clamp(22px,3.5vw,38px)", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 18, lineHeight: 1.2 }}>
                  Engineered &amp; Deployed a Scalable<br />
                  <span style={{ color: CYAN }}>Self-Hosted Automation Server</span>
                </h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.8, maxWidth: 600, marginBottom: 28 }}>
                  Designed, provisioned, and hardened a production-grade n8n server at{" "}
                  <span style={{ color: CYAN, fontFamily: "monospace" }}>n8n.achbarrak.dev</span>.
                  The infrastructure handles massive, multi-step data pipelines — ingesting,
                  transforming, routing, and triggering downstream services across Klaviyo,
                  HubSpot, OpenAI, and custom REST APIs — without a single point of failure.
                </p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {["Self-hosted n8n", "Custom SSL", "Reverse Proxy", "Process Manager", "Automated Backups", "Scalable VPS"].map(tag => (
                    <span key={tag} className="mono" style={{
                      padding: "5px 12px", borderRadius: 6,
                      background: "rgba(0,255,255,0.06)",
                      border: "1px solid rgba(0,255,255,0.15)",
                      fontSize: 10, color: CYAN, letterSpacing: "0.08em",
                    }}>{tag}</span>
                  ))}
                </div>
              </div>

              {/* Terminal mockup */}
              <div style={{ minWidth: "clamp(220px,28vw,320px)" }}>
                <div style={{
                  background: "#0a0a0a", borderRadius: 12,
                  border: "1px solid rgba(0,255,255,0.15)",
                  overflow: "hidden",
                  boxShadow: `0 0 40px ${CYAN}15`,
                }}>
                  <div style={{ padding: "10px 14px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", gap: 6 }}>
                    {["#ff5f56","#ffbd2e","#27c93f"].map(c => (
                      <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                    ))}
                    <span className="mono" style={{ marginLeft: 8, fontSize: 10, color: "rgba(255,255,255,0.3)" }}>n8n.achbarrak.dev</span>
                  </div>
                  <div style={{ padding: "16px 14px", fontFamily: "monospace", fontSize: 11 }}>
                    {[
                      { c: CYAN, t: "$ systemctl status n8n" },
                      { c: "#22c55e", t: "● n8n.service — Active (running)" },
                      { c: "#22c55e", t: "  Uptime: 99.9% ↑ 127d 14h" },
                      { c: CYAN, t: "$ n8n workflow:list" },
                      { c: "rgba(255,255,255,0.5)", t: "  ✓ Email Revenue Engine" },
                      { c: "rgba(255,255,255,0.5)", t: "  ✓ AI Lead Scoring" },
                      { c: "rgba(255,255,255,0.5)", t: "  ✓ CRM Sync Pipeline" },
                      { c: "rgba(255,255,255,0.5)", t: "  ✓ Data Extraction Agent" },
                      { c: CYAN, t: "$ _" },
                    ].map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.12 }}
                        style={{ color: line.c, marginBottom: 4 }}
                      >{line.t}</motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </Section>

      {/* ── CERTIFICATIONS ──────────────────────────────────────────── */}
      <Section style={{ padding: "80px clamp(16px,5vw,80px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="mono" style={{ fontSize: 11, color: CYAN, letterSpacing: "0.2em", marginBottom: 40 }}>
            ◈ VERIFIED CREDENTIALS
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
            {[
              { title: "Klaviyo Product Certificate", org: "Klaviyo", id: "128747640", exp: "Jan 2025 – Jan 2027", color: "#FF6B6B" },
              { title: "HubSpot Marketing Hub", org: "HubSpot Academy", id: "Verified", exp: "Dec 2024 – Jan 2026", color: "#FF7A59" },
              { title: "Email Marketing Certification", org: "HubSpot Academy", id: "Verified", exp: "Dec 2024 – Jan 2027", color: "#a855f7" },
            ].map((cert, i) => (
              <GlassCard key={cert.title} accent={cert.color} delay={i * 0.1}>
                <div style={{ padding: "24px 22px" }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: `${cert.color}18`, border: `1px solid ${cert.color}33`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 16,
                  }}>
                    <Check size={18} color={cert.color} />
                  </div>
                  <div className="mono" style={{ fontSize: 9, color: cert.color, letterSpacing: "0.16em", marginBottom: 8 }}>{cert.org}</div>
                  <div className="display" style={{ fontSize: 15, fontWeight: 700, marginBottom: 10, lineHeight: 1.3 }}>{cert.title}</div>
                  <div className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.35)" }}>
                    ID: {cert.id} · {cert.exp}
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CONTACT ─────────────────────────────────────────────────── */}
      <Section id="contact" style={{ padding: "100px clamp(16px,5vw,80px) 120px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="mono" style={{ fontSize: 11, color: CYAN, letterSpacing: "0.2em", marginBottom: 18 }}>
              ◈ INITIALIZE CONNECTION
            </div>
            <h2 className="display" style={{ fontSize: "clamp(28px,5vw,52px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 16 }}>
              Ready to{" "}<span style={{ color: CYAN }}>Automate?</span>
            </h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.7 }}>
              Describe your automation goal. I'll architect the system.
            </p>
          </div>

          <GlassCard accent={CYAN}>
            <div style={{ padding: "clamp(28px,4vw,44px)" }}>
              <div style={{ display: "flex", gap: 14, marginBottom: 44, flexWrap: "wrap" }}>
                {[
                  { icon: <Mail size={13}/>, text: "mohammed.achbarak@gmail.com" },
                  { icon: <Globe size={13}/>, text: "n8n.achbarrak.dev" },
                  { icon: <Linkedin size={13}/>, text: "Mohamed Achbarrak" },
                ].map(item => (
                  <div key={item.text} style={{
                    display: "flex", alignItems: "center", gap: 7,
                    background: "rgba(0,255,255,0.05)",
                    border: "1px solid rgba(0,255,255,0.12)",
                    borderRadius: 8, padding: "8px 14px",
                  }}>
                    <span style={{ color: CYAN }}>{item.icon}</span>
                    <span className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.55)" }}>{item.text}</span>
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ textAlign: "center", padding: "48px 0" }}
                  >
                    <div style={{
                      width: 60, height: 60, borderRadius: "50%",
                      background: `${CYAN}15`, border: `1px solid ${CYAN}44`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      margin: "0 auto 20px",
                      boxShadow: `0 0 30px ${CYAN}44`,
                    }}>
                      <Check size={24} color={CYAN} />
                    </div>
                    <div className="display" style={{ fontSize: 22, fontWeight: 700, color: CYAN, marginBottom: 8 }}>
                      Signal Received.
                    </div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
                      I'll respond within 24h.
                    </div>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                      {[
                        { field: "name", label: "Your Name", icon: <User size={13}/>, type: "text", placeholder: "John Smith" },
                        { field: "email", label: "Email", icon: <Mail size={13}/>, type: "email", placeholder: "john@company.com" },
                      ].map(({ field, label, icon, type, placeholder }) => (
                        <div key={field}>
                          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8, fontFamily: "monospace" }}>
                            <span style={{ color: CYAN }}>{icon}</span>{label}
                          </label>
                          <input
                            type={type} placeholder={placeholder} required
                            value={formState[field]}
                            onChange={e => setFormState(s => ({ ...s, [field]: e.target.value }))}
                            style={{
                              width: "100%", background: "rgba(255,255,255,0.03)",
                              border: "1px solid rgba(255,255,255,0.08)",
                              borderRadius: 8, padding: "12px 14px",
                              color: "#fff", fontSize: 13, outline: "none",
                              fontFamily: "'DM Sans', sans-serif",
                              transition: "border-color 0.2s, box-shadow 0.2s",
                            }}
                            onFocus={e => { e.target.style.borderColor = `${CYAN}55`; e.target.style.boxShadow = `0 0 0 3px ${CYAN}12`; }}
                            onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
                          />
                        </div>
                      ))}
                    </div>
                    <div>
                      <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8, fontFamily: "monospace" }}>
                        <span style={{ color: CYAN }}><MessageSquare size={13}/></span>Automation Goal
                      </label>
                      <textarea
                        rows={4} required
                        placeholder="Describe your workflow, system, or automation challenge..."
                        value={formState.message}
                        onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                        style={{
                          width: "100%", background: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          borderRadius: 8, padding: "12px 14px",
                          color: "#fff", fontSize: 13, outline: "none",
                          fontFamily: "'DM Sans', sans-serif", resize: "none",
                          transition: "border-color 0.2s, box-shadow 0.2s",
                        }}
                        onFocus={e => { e.target.style.borderColor = `${CYAN}55`; e.target.style.boxShadow = `0 0 0 3px ${CYAN}12`; }}
                        onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
                      />
                    </div>
                    <button
                      type="submit" data-hover
                      style={{
                        width: "100%", padding: "15px", borderRadius: 10,
                        background: `linear-gradient(135deg, ${CYAN}cc, ${CYAN}88)`,
                        color: "#000", fontWeight: 700, fontSize: 13,
                        letterSpacing: "0.1em", textTransform: "uppercase",
                        border: "none", fontFamily: "'Space Grotesk', sans-serif",
                        boxShadow: `0 0 30px ${CYAN}44`,
                        transition: "all 0.25s",
                        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      }}
                      onMouseEnter={e => e.currentTarget.style.boxShadow = `0 0 50px ${CYAN}77`}
                      onMouseLeave={e => e.currentTarget.style.boxShadow = `0 0 30px ${CYAN}44`}
                    >
                      <Send size={14} /> Transmit Signal
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </GlassCard>
        </div>
      </Section>

      {/* FOOTER */}
      <footer style={{
        position: "relative", zIndex: 2,
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "32px clamp(16px,5vw,80px)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: 16,
      }}>
        <div className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.25)" }}>
          © 2025 · Mohamed Achbarrak · Morocco
        </div>
        <div className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.2)" }}>
          AI Integration · n8n Architect · Email Revenue Systems
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {[
            { icon: <Linkedin size={15}/>, href: "https://www.linkedin.com/in/mohamed-achbarrak-468421343" },
            { icon: <Globe size={15}/>, href: "https://n8n.achbarrak.dev" },
            { icon: <Mail size={15}/>, href: "mailto:mohammed.achbarak@gmail.com" },
          ].map(({ icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" data-hover
              style={{
                color: "rgba(255,255,255,0.3)", transition: "color 0.2s",
                display: "flex", alignItems: "center",
              }}
              onMouseEnter={e => e.currentTarget.style.color = CYAN}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.3)"}
            >{icon}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
