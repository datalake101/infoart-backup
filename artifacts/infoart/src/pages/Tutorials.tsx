import { useState } from "react";
import { motion } from "framer-motion";
import { Search, BookOpen, TrendingUp, Code2, Database, Activity, LayoutDashboard, BarChart2, Layers, MessageSquare, PieChart } from "lucide-react";
import { tutorials } from "@/data/tutorials";
import TutorialCard from "@/components/TutorialCard";
import Footer from "@/components/Footer";

const CATEGORIES = ["All", "R", "Python", "SQL", "JavaScript", "Tableau", "Stata", "Scala", "NLP", "Data Viz"];

const CATEGORY_META: Record<string, { icon: JSX.Element; color: string; softBg: string; textColor: string }> = {
  R:          { icon: <TrendingUp size={15} />,     color: "#3b82f6", softBg: "rgba(59,130,246,0.08)",   textColor: "#3b82f6" },
  Python:     { icon: <Code2 size={15} />,          color: "#eab308", softBg: "rgba(234,179,8,0.08)",    textColor: "#ca8a04" },
  SQL:        { icon: <Database size={15} />,        color: "#10b981", softBg: "rgba(16,185,129,0.08)",   textColor: "#059669" },
  JavaScript: { icon: <Activity size={15} />,        color: "#f59e0b", softBg: "rgba(245,158,11,0.08)",   textColor: "#d97706" },
  Tableau:    { icon: <LayoutDashboard size={15} />, color: "#0ea5e9", softBg: "rgba(14,165,233,0.08)",   textColor: "#0284c7" },
  Stata:      { icon: <BarChart2 size={15} />,       color: "#a855f7", softBg: "rgba(168,85,247,0.08)",   textColor: "#9333ea" },
  Scala:      { icon: <Layers size={15} />,          color: "#ef4444", softBg: "rgba(239,68,68,0.08)",    textColor: "#dc2626" },
  NLP:        { icon: <MessageSquare size={15} />,   color: "#8b5cf6", softBg: "rgba(139,92,246,0.08)",   textColor: "#7c3aed" },
  "Data Viz": { icon: <PieChart size={15} />,        color: "#06b6d4", softBg: "rgba(6,182,212,0.08)",    textColor: "#0891b2" },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Tutorials() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = tutorials.filter((t) => {
    const matchesCat = activeCategory === "All" || t.category === activeCategory;
    const q = query.toLowerCase();
    const matchesSearch =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-accent/8 blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-6">
              <BookOpen size={14} />
              Knowledge Base
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              All Tutorials
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
              Deep-dive guides on R, Python, SQL, JavaScript, Tableau, Stata, and Scala — from fundamentals to production-ready techniques.
            </p>

            {/* Search */}
            <div className="relative max-w-lg mx-auto mb-10">
              <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tutorials..."
                className="w-full pl-12 pr-5 py-4 rounded-2xl border border-border bg-background/60 backdrop-blur focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-base"
                data-testid="tutorials-search"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category grid — 3-col, soft bg */}
      <section className="px-6 pb-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* "All" pill */}
            <div className="flex flex-wrap gap-2 mb-6 justify-center">
              {CATEGORIES.map((cat) => {
                const meta = CATEGORY_META[cat];
                const active = activeCategory === cat;
                const count = cat === "All" ? tutorials.length : tutorials.filter(t => t.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className="px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 cursor-pointer flex items-center gap-2"
                    style={
                      active
                        ? {
                            background: cat === "All"
                              ? "linear-gradient(135deg, #f97316, #a855f7)"
                              : meta?.color ?? "#888",
                            color: "#fff",
                            boxShadow: cat === "All"
                              ? "0 4px 16px rgba(249,115,22,0.3)"
                              : `0 4px 16px ${meta?.color ?? "#888"}40`,
                          }
                        : {
                            background: cat === "All" ? "rgba(249,115,22,0.07)" : (meta?.softBg ?? "rgba(100,100,100,0.07)"),
                            color: cat === "All" ? "#f97316" : (meta?.textColor ?? "#666"),
                            border: `1px solid ${cat === "All" ? "rgba(249,115,22,0.2)" : (meta ? meta.color + "30" : "rgba(100,100,100,0.2)")}`,
                          }
                    }
                    data-testid={`filter-${cat.toLowerCase()}`}
                  >
                    {meta && <span style={{ color: active ? "#fff" : meta.textColor }}>{meta.icon}</span>}
                    {cat}
                    <span className="text-xs opacity-70 font-normal">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Category showcase cards in 3-col soft bg grid */}
            <div
              className="rounded-3xl p-6 mb-8"
              style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.04) 0%, rgba(168,85,247,0.04) 100%)", border: "1px solid rgba(249,115,22,0.1)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-5 px-1">Browse by category</p>
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {Object.entries(CATEGORY_META).map(([cat, meta]) => {
                  const count = tutorials.filter(t => t.category === cat).length;
                  const active = activeCategory === cat;
                  return (
                    <motion.button
                      key={cat}
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setActiveCategory(active ? "All" : cat)}
                      className="flex flex-col items-center gap-2 p-3 rounded-2xl text-center transition-all duration-300 cursor-pointer"
                      style={{
                        background: active ? meta.color : meta.softBg,
                        border: `1px solid ${active ? meta.color : meta.color + "30"}`,
                        boxShadow: active ? `0 6px 20px ${meta.color}40` : "none",
                      }}
                      data-testid={`cat-card-${cat.toLowerCase()}`}
                    >
                      <div className="w-7 h-7 flex items-center justify-center" style={{ color: active ? "#fff" : meta.textColor }}>
                        {meta.icon}
                      </div>
                      <div>
                        <div className="text-xs font-bold" style={{ color: active ? "#fff" : meta.textColor }}>{cat}</div>
                        <div className="text-xs opacity-70" style={{ color: active ? "rgba(255,255,255,0.8)" : meta.textColor }}>{count} tuts</div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Results grid — 3 columns */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filtered.length}</span> tutorial{filtered.length !== 1 ? "s" : ""}
              {activeCategory !== "All" && ` in ${activeCategory}`}
              {query && ` for "${query}"`}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No tutorials found. Try a different search or category.</p>
            </div>
          ) : (
            <motion.div
              key={`${activeCategory}-${query}`}
              variants={stagger}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
            >
              {filtered.map((t) => (
                <motion.div key={t.id} variants={fadeUp} className="h-full">
                  <TutorialCard tutorial={t} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
