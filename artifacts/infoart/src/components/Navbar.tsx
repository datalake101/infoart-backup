import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Search, Github, Menu, X, ChevronDown } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const tutorialCategories = [
  { name: "R", href: "/tutorials/r", icon: "📊", desc: "Statistical computing & visualization" },
  { name: "Python", href: "/tutorials/python", icon: "🐍", desc: "Data science & machine learning" },
  { name: "SQL", href: "/tutorials/sql", icon: "🗃️", desc: "Analytical queries & data modeling" },
  { name: "JavaScript", href: "/tutorials/javascript", icon: "⚡", desc: "Data viz & web analytics" },
  { name: "Tableau", href: "/tutorials/tableau", icon: "📋", desc: "Visual analytics & dashboards" },
  { name: "Stata", href: "/tutorials/stata", icon: "📈", desc: "Econometrics & statistics" },
  { name: "Scala", href: "/tutorials/scala", icon: "🔥", desc: "Big data & Apache Spark" },
];

interface NavbarProps {
  onSearchOpen: () => void;
}

/* BarChart logo icon */
function LogoIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="bar-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      {/* Bars: ascending left→right */}
      <rect x="1"  y="18" width="5" height="8"  rx="1.5" fill="url(#bar-grad)" opacity="0.75" />
      <rect x="8"  y="12" width="5" height="14" rx="1.5" fill="url(#bar-grad)" opacity="0.85" />
      <rect x="15" y="7"  width="5" height="19" rx="1.5" fill="url(#bar-grad)" />
      <rect x="22" y="2"  width="5" height="24" rx="1.5" fill="url(#bar-grad)" />
    </svg>
  );
}

/* Gradient logo text */
function LogoText() {
  return (
    <span
      className="text-2xl font-black tracking-tight bg-clip-text text-transparent"
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        backgroundImage: "linear-gradient(135deg, #f97316 0%, #ec4899 40%, #a855f7 70%, #6366f1 100%)",
      }}
    >
      InfoArt
    </span>
  );
}

export default function Navbar({ onSearchOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();
  const megaRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Big Data", href: "/big-data" },
    { label: "Quant", href: "/quantitative" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location.startsWith(href);

  const isTutorialsActive = location.startsWith("/tutorials");

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-panel shadow-xl" : "bg-transparent"
      }`}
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

        {/* Desktop Nav — Capsule pill container */}
        <div className="hidden lg:flex items-center">
          <div
            className="flex items-center p-1 rounded-full gap-0.5"
            style={{
              background: "linear-gradient(135deg, rgba(249,115,22,0.12) 0%, rgba(168,85,247,0.12) 100%)",
              border: "1px solid rgba(249,115,22,0.2)",
              backdropFilter: "blur(12px)",
            }}
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link key={link.href} href={link.href}>
                  <motion.span
                    layout
                    className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap block ${
                      active
                        ? "text-white shadow-lg"
                        : "text-foreground/70 hover:text-foreground"
                    }`}
                    style={
                      active
                        ? {
                            background:
                              "linear-gradient(135deg, #f97316 0%, #ec4899 50%, #a855f7 100%)",
                            boxShadow: "0 4px 16px rgba(249,115,22,0.35)",
                          }
                        : {}
                    }
                    data-testid={`nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </motion.span>
                </Link>
              );
            })}

            {/* Tutorials dropdown inside capsule */}
            <div
              className="relative"
              ref={megaRef}
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <motion.span
                layout
                className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer select-none whitespace-nowrap ${
                  isTutorialsActive
                    ? "text-white shadow-lg"
                    : "text-foreground/70 hover:text-foreground"
                }`}
                style={
                  isTutorialsActive
                    ? {
                        background:
                          "linear-gradient(135deg, #f97316 0%, #ec4899 50%, #a855f7 100%)",
                        boxShadow: "0 4px 16px rgba(249,115,22,0.35)",
                      }
                    : {}
                }
                data-testid="nav-tutorials"
              >
                Tutorials
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
                />
              </motion.span>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-full right-0 mt-3 w-72 rounded-2xl p-3 shadow-2xl border border-orange-200/20"
                    style={{
                      background: "rgba(255,255,255,0.92)",
                      backdropFilter: "blur(20px)",
                      boxShadow: "0 20px 60px rgba(249,115,22,0.15), 0 4px 20px rgba(0,0,0,0.1)",
                    }}
                  >
                    <div className="mb-2 pb-2 border-b border-orange-100 px-1">
                      <Link href="/tutorials">
                        <span
                          className="text-xs font-bold uppercase tracking-wider cursor-pointer bg-clip-text text-transparent"
                          style={{ backgroundImage: "linear-gradient(90deg, #f97316, #a855f7)" }}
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
                            whileHover={{ x: 3, backgroundColor: "rgba(249,115,22,0.06)" }}
                            transition={{ duration: 0.15 }}
                            className="flex items-center gap-3 p-2.5 rounded-xl transition-all duration-200 cursor-pointer group"
                            data-testid={`mega-menu-${cat.name.toLowerCase()}`}
                          >
                            <span className="text-lg flex-shrink-0 w-7 text-center">{cat.icon}</span>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-gray-800 group-hover:text-orange-500 transition-colors">
                                {cat.name}
                              </div>
                              <div className="text-xs text-gray-500 truncate">{cat.desc}</div>
                            </div>
                          </motion.div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right icons */}
        <div className="hidden lg:flex items-center gap-1 flex-shrink-0">
          <button
            onClick={onSearchOpen}
            className="p-2 rounded-xl text-foreground/70 hover:text-foreground hover:bg-orange-50/50 transition-all duration-300 cursor-pointer"
            data-testid="search-button"
          >
            <Search size={17} />
          </button>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl text-foreground/70 hover:text-foreground hover:bg-orange-50/50 transition-all duration-300"
            data-testid="github-nav-link"
          >
            <Github size={17} />
          </a>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-foreground/70 hover:text-foreground hover:bg-orange-50/50 transition-all duration-300 cursor-pointer"
            data-testid="theme-toggle"
          >
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2 rounded-xl hover:bg-secondary transition-all duration-300 cursor-pointer ml-auto"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-testid="mobile-menu-button"
        >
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
            className="lg:hidden glass-panel border-t border-border overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className={`block px-4 py-3 rounded-xl transition-colors cursor-pointer font-semibold text-sm ${
                      isActive(link.href)
                        ? "text-white"
                        : "text-foreground/70 hover:text-foreground hover:bg-secondary"
                    }`}
                    style={
                      isActive(link.href)
                        ? { background: "linear-gradient(135deg, #f97316, #a855f7)" }
                        : {}
                    }
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
              <Link href="/tutorials">
                <span className="block px-4 py-3 rounded-xl hover:bg-secondary transition-colors cursor-pointer font-semibold text-sm">
                  Tutorials
                </span>
              </Link>
              <div className="pl-4 space-y-0.5">
                {tutorialCategories.map((c) => (
                  <Link key={c.name} href={c.href}>
                    <span className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-secondary transition-colors cursor-pointer text-sm text-muted-foreground">
                      <span>{c.icon}</span>
                      {c.name}
                    </span>
                  </Link>
                ))}
              </div>
              <div className="flex items-center gap-3 pt-3 px-4 border-t border-border mt-2">
                <button onClick={onSearchOpen} className="p-2 rounded-xl hover:bg-secondary transition-colors cursor-pointer">
                  <Search size={18} />
                </button>
                <button onClick={toggleTheme} className="p-2 rounded-xl hover:bg-secondary transition-colors cursor-pointer">
                  {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
                </button>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-xl hover:bg-secondary transition-colors">
                  <Github size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
