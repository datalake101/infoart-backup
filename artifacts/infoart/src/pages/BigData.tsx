import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Database, Zap, Layers, BarChart2 } from "lucide-react";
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

const techStack = [
  { icon: <Zap size={22} />, name: "Apache Spark", desc: "Distributed data processing across clusters at petabyte scale.", color: "from-orange-500/20 to-orange-600/5" },
  { icon: <Database size={22} />, name: "Apache Kafka", desc: "Real-time event streaming with millions of messages per second.", color: "from-blue-500/20 to-blue-600/5" },
  { icon: <Layers size={22} />, name: "Scala & Akka", desc: "Type-safe, concurrent systems built for throughput and reliability.", color: "from-red-500/20 to-red-600/5" },
  { icon: <BarChart2 size={22} />, name: "Databricks", desc: "Lakehouse architecture unifying batch and streaming analytics.", color: "from-purple-500/20 to-purple-600/5" },
];

const bigDataTutorials = tutorials.filter(
  (t) => t.category === "Scala" || t.tags.some((tag) => ["Spark", "Big Data", "Kafka", "Streaming", "DataFrames"].includes(tag))
);

const caseStudies = [
  {
    title: "10B Events/Day Pipeline",
    metric: "10B+",
    unit: "events/day",
    desc: "Designed a Kafka → Spark Structured Streaming → Delta Lake pipeline that processes 10 billion click events daily with sub-5-second latency.",
    tags: ["Kafka", "Spark", "Delta Lake", "Scala"],
  },
  {
    title: "Distributed Feature Store",
    metric: "2×",
    unit: "faster training",
    desc: "Built a distributed feature store in Databricks that reduced ML training data preparation time from 4 hours to under 90 minutes.",
    tags: ["Databricks", "Python", "MLflow", "Delta"],
  },
  {
    title: "Real-Time Fraud Detection",
    metric: "<50ms",
    unit: "latency",
    desc: "Deployed a streaming fraud detection system processing card transactions in under 50ms using Flink and a custom rule engine.",
    tags: ["Flink", "Kafka", "Java", "Redis"],
  },
];

export default function BigData() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, hsl(15 90% 60% / 0.08), transparent)" }}
          />
          <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-orange-500/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-64 h-64 rounded-full bg-red-500/8 blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-orange-500 mb-6">
              <Zap size={14} />
              Expertise
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-6xl font-black mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Big Data{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, hsl(15 90% 60%), hsl(0 80% 60%))" }}
              >
                Analysis
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl text-muted-foreground max-w-2xl leading-relaxed mb-4">
              Engineering and analyzing datasets at petabyte scale — from streaming ingestion with Kafka to distributed computation with Apache Spark and Databricks.
            </motion.p>
            <motion.p variants={fadeUp} className="text-base text-muted-foreground max-w-2xl leading-relaxed">
              I specialize in designing data-intensive systems that are performant, fault-tolerant, and cost-effective. Below are the technologies, tutorials, and case studies from this area.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Technology</p>
            <h2 className="text-3xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Core Stack</h2>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {techStack.map((tech) => (
              <motion.div
                key={tech.name}
                variants={fadeUp}
                className={`glass-card rounded-2xl p-6 bg-gradient-to-br ${tech.color} flex items-start gap-4`}
              >
                <div className="p-2.5 rounded-xl bg-background/50 text-primary flex-shrink-0">{tech.icon}</div>
                <div>
                  <h3 className="font-bold text-base mb-1">{tech.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tech.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="px-6 py-20 bg-secondary/20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Work</p>
            <h2 className="text-3xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Case Studies</h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {caseStudies.map((c) => (
              <motion.div
                key={c.title}
                variants={fadeUp}
                className="glass-card rounded-2xl p-6 flex flex-col h-full"
                data-testid={`case-study-${c.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="mb-4">
                  <div className="text-3xl font-black text-primary">{c.metric}</div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{c.unit}</div>
                </div>
                <h3 className="font-bold text-base mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">{c.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {c.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Related Tutorials */}
      {bigDataTutorials.length > 0 && (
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
              <Link href="/tutorials/scala">
                <span className="flex items-center gap-1 text-sm font-medium text-primary hover:underline cursor-pointer">
                  All Scala <ArrowRight size={14} />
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
              {bigDataTutorials.slice(0, 3).map((t) => (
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
