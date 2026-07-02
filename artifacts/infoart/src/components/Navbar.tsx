import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Moon, Sun, Search, Github, Menu, X, ChevronDown, TrendingUp, Code2, Database, Activity, LayoutDashboard, BarChart2, Layers, MessageSquare, PieChart } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const tutorialCategories = [
  { name: "R",          href: "/tutorials/r",          icon: <TrendingUp size={15} />,     color: "#818cf8" },
  { name: "Python",     href: "/tutorials/python",     icon: <Code2 size={15} />,          color: "#60a5fa" },
  { name: "SQL",        href: "/tutorials/sql",        icon: <Database size={15} />,       color: "#a78bfa" },
  { name: "JavaScript", href: "/tutorials/javascript", icon: <Activity size={15} />,       color: "#38bdf8" },
  { name: "Tableau",    href: "/tutorials/tableau",    icon: <LayoutDashboard size={15} />, color: "#818cf8" },
  { name: "Stata",      href: "/tutorials/stata",      icon: <BarChart2 size={15} />,      color: "#6366f1" },
  { name: "Scala",      href: "/tutorials/scala",      icon: <Layers size={15} />,         color: "#60a5fa" },
  { name: "NLP",        href: "/tutorials/nlp",        icon: <MessageSquare size={15} />,  color: "#a78bfa" },
  { name: "Data Viz",   href: "/tutorials/dataviz",    icon: <PieChart size={15} />,       color: "#38bdf8" },
];

/* ──────────────────────────────────────────────
   LOGO: Six-petal organic bloom
   Overlapping ellipses rotated around center —
   gradient lavender → cobalt, Claude-inspired.
────────────────────────────────────────────── */
function LogoIcon() {
  const angles = [0, 30, 60, 90, 120, 150];
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="lg-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
        <linearGradient id="lg-b" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#a5b4fc" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
        <filter id="logo-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.6" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {angles.map((deg, i) => (
        <ellipse
          key={i}
          cx={16} cy={16}
          rx={4.2} ry={9.5}
          fill={i % 2 === 0 ? "url(#lg-a)" : "url(#lg-b)"}
          opacity={0.68}
          filter="url(#logo-blur)"
          transform={`rotate(${deg} 16 16)`}
        />
      ))}
      <circle cx={16} cy={16} r={2.8} fill="white" opacity={0.92} />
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

/* ── Active capsule: off-white with soft emboss ── */
const ACTIVE_PILL_STYLE: React.CSSProperties = {
  background: "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(250,249,255,0.96) 60%, rgba(241,239,252,0.94) 100%)",
  boxShadow: [
    "inset 0 1px 0 rgba(255,255,255,1)",
    "inset 0 -1px 0 rgba(120,100,220,0.08)",
    "0 2px 10px rgba(120,100,220,0.14)",
    "0 1px 3px rgba(0,0,0,0.07)",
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
                      style={{ color: active ? "#312e81" : "rgba(30,20,80,0.72)" }}
                      whileHover={{ color: active ? "#312e81" : "rgba(30,20,80,1)" }}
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
                  style={{ color: isTutorialsActive ? "#312e81" : "rgba(30,20,80,0.72)" }}
                  whileHover={{ color: isTutorialsActive ? "#312e81" : "rgba(30,20,80,1)" }}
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
                      className="absolute top-full right-0 mt-3 w-80 rounded-2xl p-3 shadow-2xl"
                      style={{
                        background: "rgba(255,255,255,0.97)",
                        border: "1px solid rgba(165,180,252,0.25)",
                        backdropFilter: "blur(20px)",
                        boxShadow: "0 24px 60px rgba(165,180,252,0.2), 0 4px 20px rgba(0,0,0,0.08)",
                      }}
                    >
                      <div className="mb-2.5 pb-2 border-b px-1 flex items-center justify-between" style={{ borderColor: "rgba(165,180,252,0.2)" }}>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Topics</span>
                        <Link href="/tutorials">
                          <span
                            className="text-xs font-bold cursor-pointer bg-clip-text text-transparent"
                            style={{ backgroundImage: "linear-gradient(90deg,#a78bfa,#60a5fa)" }}
                            data-testid="all-tutorials-link"
                          >
                            View all →
                          </span>
                        </Link>
                      </div>
                      <div className="grid grid-cols-3 gap-1">
                        {tutorialCategories.map((cat) => (
                          <Link key={cat.name} href={cat.href}>
                            <motion.div
                              whileHover={{ scale: 1.04, backgroundColor: "rgba(165,180,252,0.1)" }}
                              transition={{ duration: 0.15 }}
                              className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl cursor-pointer text-center"
                              data-testid={`mega-menu-${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
                            >
                              <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                                style={{ background: `${cat.color}18`, color: cat.color }}
                              >
                                {cat.icon}
                              </div>
                              <span className="text-xs font-semibold text-gray-700 leading-tight">{cat.name}</span>
                            </motion.div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Contact — after Tutorials */}
              <Link href="/contact">
                <motion.span
                  className="relative block px-4 py-1.5 rounded-full cursor-pointer select-none whitespace-nowrap text-sm font-semibold"
                  style={{ color: isActive("/contact") ? "#312e81" : "rgba(30,20,80,0.72)" }}
                  whileHover={{ color: isActive("/contact") ? "#312e81" : "rgba(30,20,80,1)" }}
                  data-testid="nav-contact"
                >
                  {isActive("/contact") && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 rounded-full"
                      style={ACTIVE_PILL_STYLE}
                      transition={{ type: "spring", stiffness: 220, damping: 28, mass: 0.9 }}
                    />
                  )}
                  <span className="relative z-10">Contact</span>
                </motion.span>
              </Link>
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
                    style={isActive(link.href) ? { ...ACTIVE_PILL_STYLE, color: "#312e81" } : { color: "rgba(30,20,80,0.75)" }}>
                    {link.label}
                  </span>
                </Link>
              ))}
              <Link href="/tutorials">
                <span className="block px-4 py-3 rounded-2xl cursor-pointer font-semibold text-sm transition-all"
                  style={isTutorialsActive ? { ...ACTIVE_PILL_STYLE, color: "#312e81" } : { color: "rgba(30,20,80,0.75)" }}>
                  Tutorials
                </span>
              </Link>
              <Link href="/contact">
                <span className="block px-4 py-3 rounded-2xl cursor-pointer font-semibold text-sm transition-all"
                  style={isActive("/contact") ? { ...ACTIVE_PILL_STYLE, color: "#312e81" } : { color: "rgba(30,20,80,0.75)" }}>
                  Contact
                </span>
              </Link>
              <div className="pl-4 space-y-0.5 pt-1">
                {tutorialCategories.map((c) => (
                  <Link key={c.name} href={c.href}>
                    <span className="flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer text-sm" style={{ color: "rgba(30,20,80,0.65)" }}>
                      <span style={{ color: c.color }}>{c.icon}</span>{c.name}
                    </span>
                  </Link>
                ))}
              </div>
              <div className="flex items-center gap-3 pt-3 px-4 border-t mt-2" style={{ borderColor: "rgba(200,190,240,0.3)" }}>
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
