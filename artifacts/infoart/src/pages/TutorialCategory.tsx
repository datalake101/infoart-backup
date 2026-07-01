import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { tutorials } from "@/data/tutorials";
import TutorialCard from "@/components/TutorialCard";
import Footer from "@/components/Footer";

const CATEGORY_META: Record<string, { icon: string; desc: string; color: string }> = {
  r: { icon: "📊", desc: "Statistical computing, data visualization, and machine learning with R.", color: "from-blue-500/15 to-indigo-500/5" },
  python: { icon: "🐍", desc: "Data science, machine learning, NLP, and AI engineering with Python.", color: "from-yellow-500/15 to-orange-500/5" },
  stata: { icon: "📈", desc: "Econometrics, panel data analysis, and statistical modeling in Stata.", color: "from-purple-500/15 to-violet-500/5" },
  scala: { icon: "⚡", desc: "Big data engineering, Apache Spark, and distributed computing in Scala.", color: "from-red-500/15 to-rose-500/5" },
  sql: { icon: "🗃️", desc: "Advanced SQL for analytics, window functions, quantitative metrics, and data modeling.", color: "from-emerald-500/15 to-teal-500/5" },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

interface Props {
  category: string;
}

export default function TutorialCategory({ category }: Props) {
  const categoryKey = category.toLowerCase();
  const meta = CATEGORY_META[categoryKey];
  const displayName = category.charAt(0).toUpperCase() + category.slice(1).toUpperCase().slice(0, -1) + category.slice(-1).toLowerCase();
  const prettyName = categoryKey === "sql" ? "SQL" : category.charAt(0).toUpperCase() + category.slice(1);
  const categoryTutorials = tutorials.filter((t) => t.category.toLowerCase() === categoryKey);

  if (!meta) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Category not found</h1>
          <Link href="/tutorials">
            <span className="text-primary hover:underline cursor-pointer">Back to Tutorials</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className={`relative pt-32 pb-20 px-6 overflow-hidden bg-gradient-to-br ${meta.color}`}>
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/tutorials">
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer mb-8 group" data-testid="back-to-tutorials">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                All Tutorials
              </span>
            </Link>
            <div className="text-5xl mb-6">{meta.icon}</div>
            <h1
              className="text-5xl md:text-6xl font-black mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              data-testid="category-title"
            >
              {prettyName}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed mb-4">
              {meta.desc}
            </p>
            <p className="text-sm text-muted-foreground">
              {categoryTutorials.length} tutorial{categoryTutorials.length !== 1 ? "s" : ""} available
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tutorials Grid */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          {categoryTutorials.length === 0 ? (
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
              {categoryTutorials.map((t) => (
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
