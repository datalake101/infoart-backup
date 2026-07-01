import { useState } from "react";
import { motion } from "framer-motion";
import { Search, BookOpen } from "lucide-react";
import { tutorials } from "@/data/tutorials";
import TutorialCard from "@/components/TutorialCard";
import Footer from "@/components/Footer";

const CATEGORIES = ["All", "R", "Python", "SQL", "Stata", "Scala"];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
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
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-accent/8 blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-6">
              <BookOpen size={14} />
              Knowledge Base
            </div>
            <h1
              className="text-5xl md:text-6xl font-black mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              All Tutorials
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
              Deep-dive guides on R, Python, SQL, Stata, and Scala — from fundamentals to production-ready techniques.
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

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                      : "glass-card text-foreground/70 hover:text-foreground hover:shadow-md"
                  }`}
                  data-testid={`filter-${cat.toLowerCase()}`}
                >
                  {cat}
                  <span className="ml-2 text-xs opacity-70">
                    ({cat === "All" ? tutorials.length : tutorials.filter((t) => t.category === cat).length})
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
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
