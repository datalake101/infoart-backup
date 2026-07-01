import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { tutorials } from "@/data/tutorials";
import TutorialCard from "@/components/TutorialCard";
import Footer from "@/components/Footer";

const CATEGORY_META: Record<string, { icon: string; desc: string; color: string; softBg: string }> = {
  r:          { icon: "📊", desc: "Statistical computing, data visualization, and machine learning with R.", color: "#3b82f6", softBg: "rgba(59,130,246,0.07)" },
  python:     { icon: "🐍", desc: "Data science, machine learning, NLP, and AI engineering with Python.", color: "#eab308", softBg: "rgba(234,179,8,0.07)" },
  stata:      { icon: "📈", desc: "Econometrics, panel data analysis, and statistical modeling in Stata.", color: "#a855f7", softBg: "rgba(168,85,247,0.07)" },
  scala:      { icon: "🔥", desc: "Big data engineering, Apache Spark, and distributed computing in Scala.", color: "#ef4444", softBg: "rgba(239,68,68,0.07)" },
  sql:        { icon: "🗃️", desc: "Advanced SQL for analytics, window functions, quantitative metrics, and data modeling.", color: "#10b981", softBg: "rgba(16,185,129,0.07)" },
  javascript: { icon: "⚡", desc: "D3.js, Observable Plot, and web-based data visualization with JavaScript.", color: "#f59e0b", softBg: "rgba(245,158,11,0.07)" },
  tableau:    { icon: "📋", desc: "Visual analytics, LOD expressions, dashboard actions, and storytelling in Tableau.", color: "#0ea5e9", softBg: "rgba(14,165,233,0.07)" },
};

const PRETTY: Record<string, string> = {
  r: "R", python: "Python", stata: "Stata", scala: "Scala",
  sql: "SQL", javascript: "JavaScript", tableau: "Tableau",
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

interface Props { category: string; }

export default function TutorialCategory({ category }: Props) {
  const key = category.toLowerCase();
  const meta = CATEGORY_META[key];
  const name = PRETTY[key] ?? (category.charAt(0).toUpperCase() + category.slice(1));
  const catTutorials = tutorials.filter(t => t.category.toLowerCase() === key);

  if (!meta) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Category not found</h1>
          <Link href="/tutorials"><span className="text-primary hover:underline cursor-pointer">Back to Tutorials</span></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero with soft category bg */}
      <section
        className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{ background: `linear-gradient(160deg, ${meta.softBg} 0%, transparent 60%)` }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link href="/tutorials">
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer mb-8 group" data-testid="back-to-tutorials">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                All Tutorials
              </span>
            </Link>
            <div className="text-5xl mb-5">{meta.icon}</div>
            <h1 className="text-5xl md:text-6xl font-black mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }} data-testid="category-title">
              {name}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed mb-4">{meta.desc}</p>
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold text-white"
                style={{ background: meta.color }}
              >
                {catTutorials.length} tutorial{catTutorials.length !== 1 ? "s" : ""} available
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tutorials — always 3 col */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          {catTutorials.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No tutorials in this category yet. Check back soon!</p>
            </div>
          ) : (
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
            >
              {catTutorials.map(t => (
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
