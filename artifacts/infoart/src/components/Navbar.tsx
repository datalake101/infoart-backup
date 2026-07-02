import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Moon, Sun, Search, Github, Menu, X, ChevronDown } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const tutorialCategories = [
  { name: "R",          href: "/tutorials/r",          icon: "📊", desc: "Statistical computing & visualization" },
  { name: "Python",     href: "/tutorials/python",     icon: "🐍", desc: "Data science & machine learning" },
  { name: "SQL",        href: "/tutorials/sql",        icon: "🗃️", desc: "Analytical queries & data modeling" },
  { name: "JavaScript", href: "/tutorials/javascript", icon: "⚡", desc: "Data viz & web analytics" },
  { name: "Tableau",    href: "/tutorials/tableau",    icon: "📋", desc: "Visual analytics & dashboards" },
  { name: "Stata",      href: "/tutorials/stata",      icon: "📈", desc: "Econometrics & statistics" },
  { name: "Scala",      href: "/tutorials/scala",      icon: "🔥", desc: "Big data & Apache Spark" },
];

/* ──────────────────────────────────────────────
   LOGO: Data-constellation mark
   Five nodes connected by flowing lines —
   abstractly forming a scatter+trend shape.
   Nodes graduate from amber → lavender → cobalt.
────────────────────────────────────────────── */
function LogoIcon() {
  const nodes = [
    { cx: 5,  cy: 25, r: 2.8 },   // anchor low-left (amber)
    { cx: 11, cy: 16, r: 2.2 },   // mid-left
    { cx: 18, cy: 9,  r: 3.2 },   // peak (lavender)
    { cx: 26, cy: 13, r: 1.8 },   // high-right (cobalt)
    { cx: 24, cy: 23, r: 2.4 },   // low-right
  ];

  /* curved path through nodes for the trend line */
  const d = `M ${nodes[0].cx} ${nodes[0].cy}
             C 8 20, 14 18, ${nodes[1].cx} ${nodes[1].cy}
             C 14 14, 15 10, ${nodes[2].cx} ${nodes[2].cy}
             C 22 7,  26 10, ${nodes[3].cx} ${nodes[3].cy}
             C 27 18, 26 20, ${nodes[4].cx} ${nodes[4].cy}`;

  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="lg-node" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%"   stopColor="#f59e0b" />
          <stop offset="40%"  stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="lg-line" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%"   stopColor="#f59e0b" stopOpacity="0.7" />
          <stop offset="50%"  stopColor="#a78bfa" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.5" />
        </linearGradient>
        {/* Subtle glow filter */}
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="0.8" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Trend curve */}
      <path d={d} stroke="url(#lg-line)" strokeWidth="1.2" fill="none" strokeLinecap="round" />

      {/* Connector tick marks (mini horizontal lines on each node, data-chart feel) */}
      {nodes.map((n, i) => (
        <line key={`tick-${i}`}
          x1={n.cx - n.r * 0.7} y1={n.cy}
          x2={n.cx + n.r * 0.7} y2={n.cy}
          stroke="url(#lg-node)" strokeWidth="0.7" opacity="0.4" />
      ))}

      {/* Nodes */}
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.cx} cy={n.cy} r={n.r}
          fill="url(#lg-node)"
          filter="url(#glow)"
          opacity={0.8 + i * 0.04}
        />
      ))}

      {/* Small accent rings on peak node */}
      <circle cx={nodes[2].cx} cy={nodes[2].cy} r={nodes[2].r + 2.2} stroke="url(#lg-node)" strokeWidth="0.6" fill="none" opacity="0.25" />
      <circle cx={nodes[2].cx} cy={nodes[2].cy} r={nodes[2].r + 4}   stroke="url(#lg-node)" strokeWidth="0.3" fill="none" opacity="0.12" />
    </svg>
  );
}

/* "Info" lavender · "Art" cobalt — visible on the olive-yellow nav bg */
function LogoText() {
  return (
    <span className="text-2xl font-black tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <span style={{ color: "#c4b5fd" }}>Info</span>
      <span style={{ color: "#93c5fd" }}>Art</span>
    </span>
  );
}

const NAV_BG = {
  background: "linear-gradient(135deg, #c4b5fd 0%, #a5b4fc 50%, #93c5fd 100%)",
  border: "1px solid rgba(255,255,255,0.35)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  boxShadow: "0 4px 20px rgba(165,180,252,0.4), inset 0 1px 0 rgba(255,255,255,0.25)",
};

/* ── Active capsule: #C8DAA6 with crafted emboss ── */
const ACTIVE_PILL_STYLE: React.CSSProperties = {
  background: "linear-gradient(180deg, #d6e8b4 0%, #C8DAA6 60%, #bccf98 100%)",
  boxShadow: [
    "inset 0 1px 0 rgba(255,255,255,0.75)",
    "inset 0 -2px 0 rgba(0,0,0,0.1)",
    "inset 2px 0 0 rgba(255,255,255,0.5)",
    "inset -2px 0 0 rgba(0,0,0,0.06)",
    "0 2px 8px rgba(0,0,0,0.15)",
    "0 1px 3px rgba(0,0,0,0.1)",
  ].join(", "),
};

interface NavbarProps { onSearchOpen: () => void; }

export default function Navbar({ onSearchOpen }: NavbarProps) {
  const [scrolled, setScrolled]   = useState(false);
  const [megaOpen, setMegaOpen]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();
  const megaRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setMegaOpen(false); }, [location]);

  const navLinks = [
    { label: "Home",     href: "/" },
    { label: "About",    href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Big Data", href: "/big-data" },
    { label: "Quant",    href: "/quantitative" },
    { label: "Contact",  href: "/contact" },
  ];

  const isActive = (href: string) => href === "/" ? location === "/" : location.startsWith(href);
  const isTutorialsActive = location.startsWith("/tutorials");

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "shadow-xl" : ""}`}
      style={scrolled ? { background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)" } : { background: "transparent" }}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/">
          <span className="flex items-center gap-2 cursor-pointer flex-shrink-0" data-testid="logo">
            <LogoIcon />
            <LogoText />
          </span>
        </Link>

        {/* Desktop nav — olive-yellow capsule */}
        <div className="hidden lg:block">
          <div className="flex items-center px-1.5 py-1.5 rounded-full gap-0.5" style={NAV_BG}>
            <LayoutGroup id="main-nav">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link key={link.href} href={link.href}>
                    <motion.span
                      className="relative block px-4 py-1.5 rounded-full cursor-pointer select-none whitespace-nowrap text-sm font-semibold"
                      style={{ color: active ? "#2d4a1e" : "rgba(30,20,80,0.72)" }}
                      whileHover={{ color: active ? "#2d4a1e" : "rgba(30,20,80,1)" }}
                      data-testid={`nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {active && (
                        <motion.div
                          layoutId="active-pill"
                          className="absolute inset-0 rounded-full"
                          style={ACTIVE_PILL_STYLE}
                          transition={{ type: "spring", stiffness: 220, damping: 28, mass: 0.9 }}
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </motion.span>
                  </Link>
                );
              })}

              {/* Tutorials dropdown */}
              <div
                ref={megaRef}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <motion.span
                  className="relative flex items-center gap-1 px-4 py-1.5 rounded-full cursor-pointer select-none whitespace-nowrap text-sm font-semibold"
                  style={{ color: isTutorialsActive ? "#2d4a1e" : "rgba(30,20,80,0.72)" }}
                  whileHover={{ color: isTutorialsActive ? "#2d4a1e" : "rgba(30,20,80,1)" }}
                  data-testid="nav-tutorials"
                >
                  {isTutorialsActive && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 rounded-full"
                      style={ACTIVE_PILL_STYLE}
                      transition={{ type: "spring", stiffness: 220, damping: 28, mass: 0.9 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1">
                    Tutorials
                    <ChevronDown size={12} className={`transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`} />
                  </span>
                </motion.span>

                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-full right-0 mt-3 w-72 rounded-2xl p-3 shadow-2xl"
                      style={{
                        background: "rgba(255,255,255,0.97)",
                        border: "1px solid rgba(165,180,252,0.25)",
                        backdropFilter: "blur(20px)",
                        boxShadow: "0 24px 60px rgba(165,180,252,0.2), 0 4px 20px rgba(0,0,0,0.08)",
                      }}
                    >
                      <div className="mb-2 pb-2 border-b px-1" style={{ borderColor: "rgba(165,180,252,0.2)" }}>
                        <Link href="/tutorials">
                          <span
                            className="text-xs font-bold uppercase tracking-wider cursor-pointer bg-clip-text text-transparent"
                            style={{ backgroundImage: "linear-gradient(90deg,#a78bfa,#60a5fa)" }}
                            data-testid="all-tutorials-link"
                          >
                            All Tutorials →
                          </span>
                        </Link>
                      </div>
                      <div className="space-y-0.5">
                        {tutorialCategories.map((cat) => (
                          <Link key={cat.name} href={cat.href}>
                            <motion.div
                              whileHover={{ x: 3, backgroundColor: "rgba(180,160,30,0.06)" }}
                              transition={{ duration: 0.15 }}
                              className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer group"
                              data-testid={`mega-menu-${cat.name.toLowerCase()}`}
                            >
                              <span className="text-lg w-7 text-center flex-shrink-0">{cat.icon}</span>
                              <div>
                                <div className="text-sm font-semibold text-gray-800 group-hover:text-amber-700 transition-colors">{cat.name}</div>
                                <div className="text-xs text-gray-500">{cat.desc}</div>
                              </div>
                            </motion.div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </LayoutGroup>
          </div>
        </div>

        {/* Right icons */}
        <div className="hidden lg:flex items-center gap-1 flex-shrink-0">
          <button onClick={onSearchOpen} className="p-2 rounded-xl text-foreground/60 hover:text-foreground hover:bg-amber-50/60 transition-all duration-300 cursor-pointer" data-testid="search-button">
            <Search size={17} />
          </button>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-xl text-foreground/60 hover:text-foreground hover:bg-amber-50/60 transition-all duration-300" data-testid="github-nav-link">
            <Github size={17} />
          </a>
          <button onClick={toggleTheme} className="p-2 rounded-xl text-foreground/60 hover:text-foreground hover:bg-amber-50/60 transition-all duration-300 cursor-pointer" data-testid="theme-toggle">
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </div>

        {/* Mobile burger */}
        <button className="lg:hidden p-2 rounded-xl hover:bg-secondary transition-all duration-300 cursor-pointer ml-auto" onClick={() => setMobileOpen(!mobileOpen)} data-testid="mobile-menu-button">
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden border-t overflow-hidden"
            style={{ background: "linear-gradient(135deg, rgba(196,181,253,0.97) 0%, rgba(147,197,253,0.97) 100%)", backdropFilter: "blur(16px)", borderColor: "rgba(255,255,255,0.2)" }}
          >
            <div className="px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span className="block px-4 py-3 rounded-2xl cursor-pointer font-semibold text-sm transition-all"
                    style={isActive(link.href) ? { ...ACTIVE_PILL_STYLE, color: "#2d4a1e" } : { color: "rgba(30,20,80,0.75)" }}>
                    {link.label}
                  </span>
                </Link>
              ))}
              <Link href="/tutorials">
                <span className="block px-4 py-3 rounded-2xl cursor-pointer font-semibold text-sm transition-all"
                  style={isTutorialsActive ? { ...ACTIVE_PILL_STYLE, color: "#2d4a1e" } : { color: "rgba(30,20,80,0.75)" }}>
                  Tutorials
                </span>
              </Link>
              <div className="pl-4 space-y-0.5 pt-1">
                {tutorialCategories.map((c) => (
                  <Link key={c.name} href={c.href}>
                    <span className="flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer text-sm" style={{ color: "rgba(255,230,140,0.8)" }}>
                      <span>{c.icon}</span>{c.name}
                    </span>
                  </Link>
                ))}
              </div>
              <div className="flex items-center gap-3 pt-3 px-4 border-t mt-2" style={{ borderColor: "rgba(255,220,80,0.15)" }}>
                <button onClick={onSearchOpen} className="p-2 rounded-xl cursor-pointer" style={{ color: "rgba(255,240,180,0.8)" }}><Search size={18} /></button>
                <button onClick={toggleTheme} className="p-2 rounded-xl cursor-pointer" style={{ color: "rgba(255,240,180,0.8)" }}>{theme === "light" ? <Moon size={18} /> : <Sun size={18} />}</button>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-xl" style={{ color: "rgba(255,240,180,0.8)" }}><Github size={18} /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
