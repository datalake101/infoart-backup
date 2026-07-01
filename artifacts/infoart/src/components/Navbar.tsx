import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Search, Github, Menu, X, ChevronDown } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const tutorialCategories = [
  { name: "R", href: "/tutorials/r", icon: "📊", desc: "Statistical computing & visualization" },
  { name: "Python", href: "/tutorials/python", icon: "🐍", desc: "Data science & machine learning" },
  { name: "SQL", href: "/tutorials/sql", icon: "🗃️", desc: "Analytical queries & data modeling" },
  { name: "Stata", href: "/tutorials/stata", icon: "📈", desc: "Econometrics & statistics" },
  { name: "Scala", href: "/tutorials/scala", icon: "⚡", desc: "Big data & Apache Spark" },
];

interface NavbarProps {
  onSearchOpen: () => void;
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
    { label: "Quantitative", href: "/quantitative" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location.startsWith(href);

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
          <span className="flex items-center gap-0.5 cursor-pointer flex-shrink-0" data-testid="logo">
            <span
              className="text-2xl font-black tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <span className="text-primary">I</span>
              <span className="text-foreground">nfo</span>
              <span className="text-primary">A</span>
              <span className="text-foreground">rt</span>
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  isActive(link.href)
                    ? "text-primary bg-primary/10"
                    : "text-foreground/70 hover:text-foreground hover:bg-secondary"
                }`}
                data-testid={`nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {link.label}
              </span>
            </Link>
          ))}

          {/* Tutorials with Mega Menu */}
          <div
            className="relative"
            ref={megaRef}
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <span
              className={`flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer select-none ${
                location.startsWith("/tutorials")
                  ? "text-primary bg-primary/10"
                  : "text-foreground/70 hover:text-foreground hover:bg-secondary"
              }`}
              data-testid="nav-tutorials"
            >
              Tutorials
              <ChevronDown
                size={13}
                className={`transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
              />
            </span>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-full right-0 mt-3 w-72 glass-panel rounded-2xl p-3 shadow-2xl border border-white/20"
                >
                  <div className="mb-2 pb-2 border-b border-border px-1">
                    <Link href="/tutorials">
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-primary transition-colors cursor-pointer" data-testid="all-tutorials-link">
                        All Tutorials →
                      </span>
                    </Link>
                  </div>
                  <div className="space-y-0.5">
                    {tutorialCategories.map((cat) => (
                      <Link key={cat.name} href={cat.href}>
                        <motion.div
                          whileHover={{ x: 2 }}
                          transition={{ duration: 0.15 }}
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-secondary/80 transition-all duration-200 cursor-pointer group"
                          data-testid={`mega-menu-${cat.name.toLowerCase()}`}
                        >
                          <span className="text-lg flex-shrink-0 w-7 text-center">{cat.icon}</span>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold group-hover:text-primary transition-colors">
                              {cat.name}
                            </div>
                            <div className="text-xs text-muted-foreground truncate">
                              {cat.desc}
                            </div>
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

        {/* Icons */}
        <div className="hidden lg:flex items-center gap-1 flex-shrink-0">
          <button
            onClick={onSearchOpen}
            className="p-2 rounded-xl text-foreground/70 hover:text-foreground hover:bg-secondary transition-all duration-300 cursor-pointer"
            data-testid="search-button"
          >
            <Search size={17} />
          </button>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl text-foreground/70 hover:text-foreground hover:bg-secondary transition-all duration-300"
            data-testid="github-nav-link"
          >
            <Github size={17} />
          </a>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-foreground/70 hover:text-foreground hover:bg-secondary transition-all duration-300 cursor-pointer"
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
                    className={`block px-4 py-3 rounded-xl transition-colors cursor-pointer font-medium ${
                      isActive(link.href)
                        ? "text-primary bg-primary/10"
                        : "hover:bg-secondary"
                    }`}
                    data-testid={`mobile-nav-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
              <Link href="/tutorials">
                <span className="block px-4 py-3 rounded-xl hover:bg-secondary transition-colors cursor-pointer font-medium">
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
                <button onClick={onSearchOpen} className="p-2 rounded-xl hover:bg-secondary transition-colors cursor-pointer" data-testid="mobile-search-button">
                  <Search size={18} />
                </button>
                <button onClick={toggleTheme} className="p-2 rounded-xl hover:bg-secondary transition-colors cursor-pointer" data-testid="mobile-theme-toggle">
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
