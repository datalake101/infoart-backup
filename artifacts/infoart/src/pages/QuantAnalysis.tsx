import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, TrendingUp, FlaskConical, Calculator, LineChart } from "lucide-react";
import { tutorials } from "@/data/tutorials";
import TutorialCard from "@/components/TutorialCard";
import Footer from "@/components/Footer";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const specialisms = [
  {
    icon: <TrendingUp size={22} />,
    name: "Econometrics",
    desc: "Panel data, instrumental variables, DiD, and causal inference methods applied to real-world policy questions.",
    color: "from-blue-500/20 to-blue-600/5",
    iconColor: "text-blue-500",
  },
  {
    icon: <LineChart size={22} />,
    name: "Time Series",
    desc: "ARIMA, VAR, GARCH, and state-space models for forecasting financial and macroeconomic data.",
    color: "from-emerald-500/20 to-emerald-600/5",
    iconColor: "text-emerald-500",
  },
  {
    icon: <FlaskConical size={22} />,
    name: "Bayesian Statistics",
    desc: "Probabilistic programming with Stan and PyMC — building models that quantify uncertainty honestly.",
    color: "from-purple-500/20 to-purple-600/5",
    iconColor: "text-purple-500",
  },
  {
    icon: <Calculator size={22} />,
    name: "SQL Analytics",
    desc: "Complex analytical queries — window functions, cohort analysis, funnel metrics, and financial aggregations.",
    color: "from-emerald-500/20 to-teal-600/5",
    iconColor: "text-teal-500",
  },
];

const tools = [
  { name: "R", level: 95 },
  { name: "Stata", level: 92 },
  { name: "Python (statsmodels, scipy)", level: 88 },
  { name: "SQL", level: 90 },
  { name: "Stan / PyMC", level: 78 },
  { name: "MATLAB", level: 70 },
];

const quantTutorials = tutorials.filter(
  (t) =>
    t.category === "R" ||
    t.category === "Stata" ||
    t.category === "SQL" ||
    t.tags.some((tag) =>
      ["Econometrics", "Statistics", "Time Series", "Quantitative", "Finance", "ARIMA", "Panel Data"].includes(tag)
    )
);

export default function QuantAnalysis() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, hsl(220 80% 60% / 0.08), transparent)" }}
          />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-blue-500/8 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-emerald-500/8 blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-blue-500 mb-6">
              <Calculator size={14} />
              Expertise
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-6xl font-black mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Quantitative{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, hsl(220 80% 60%), hsl(173 56% 50%))" }}
              >
                Analysis
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl text-muted-foreground max-w-2xl leading-relaxed mb-4">
              Applying rigorous statistical methods to answer economic, financial, and scientific questions — with code that is reproducible, documented, and production-ready.
            </motion.p>
            <motion.p variants={fadeUp} className="text-base text-muted-foreground max-w-2xl leading-relaxed">
              From causal inference and econometrics to Bayesian modeling and SQL-based financial analytics, this is where numbers tell stories.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Specialisms */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Methods</p>
            <h2 className="text-3xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Specialisms</h2>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {specialisms.map((s) => (
              <motion.div
                key={s.name}
                variants={fadeUp}
                className={`glass-card rounded-2xl p-6 bg-gradient-to-br ${s.color} flex items-start gap-4 h-full`}
                data-testid={`specialism-${s.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className={`p-2.5 rounded-xl bg-background/50 flex-shrink-0 ${s.iconColor}`}>{s.icon}</div>
                <div>
                  <h3 className="font-bold text-base mb-1">{s.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Proficiency */}
      <section className="px-6 py-20 bg-secondary/20">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Tools</p>
            <h2 className="text-3xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Proficiency</h2>
          </motion.div>
          <div className="space-y-5">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span>{tool.name}</span>
                  <span className="text-muted-foreground">{tool.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${tool.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.07 + 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full"
                    style={{ background: "linear-gradient(90deg, hsl(246 96% 70%), hsl(173 56% 50%))" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Tutorials */}
      {quantTutorials.length > 0 && (
        <section className="px-6 py-20">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-end justify-between mb-10"
            >
              <div>
                <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Learn</p>
                <h2 className="text-3xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Related Tutorials
                </h2>
              </div>
              <Link href="/tutorials">
                <span className="flex items-center gap-1 text-sm font-medium text-primary hover:underline cursor-pointer">
                  All Tutorials <ArrowRight size={14} />
                </span>
              </Link>
            </motion.div>
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {quantTutorials.slice(0, 6).map((t) => (
                <motion.div key={t.id} variants={fadeUp} className="h-full">
                  <TutorialCard tutorial={t} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
