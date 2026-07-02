import { motion } from "framer-motion";
import { Link } from "wouter";
import { Github, Twitter, Linkedin, Mail, ArrowRight, Download, Server, MessageSquare, TrendingUp, Database, PieChart, Cpu } from "lucide-react";
import Footer from "@/components/Footer";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const skills = [
  { area: "Big Data Engineering",        tools: ["Apache Spark", "Kafka", "Hadoop", "Scala", "Databricks"],      icon: <Server size={16} />,       iconBg: "rgba(239,68,68,0.1)",    iconColor: "#ef4444" },
  { area: "Natural Language Processing", tools: ["Transformers", "BERT", "spaCy", "HuggingFace", "LLMs"],        icon: <MessageSquare size={16} />, iconBg: "rgba(234,179,8,0.1)",    iconColor: "#ca8a04" },
  { area: "Quantitative Analysis",       tools: ["R", "Stata", "Econometrics", "Time Series", "Bayesian Stats"],  icon: <TrendingUp size={16} />,   iconBg: "rgba(59,130,246,0.1)",   iconColor: "#3b82f6" },
  { area: "SQL & Data Modeling",         tools: ["PostgreSQL", "dbt", "BigQuery", "Window Functions", "CTEs"],    icon: <Database size={16} />,     iconBg: "rgba(16,185,129,0.1)",   iconColor: "#10b981" },
  { area: "Data Visualization",          tools: ["ggplot2", "Plotly", "D3.js", "Tableau", "Observable"],         icon: <PieChart size={16} />,     iconBg: "rgba(168,85,247,0.1)",   iconColor: "#a855f7" },
  { area: "Machine Learning",            tools: ["scikit-learn", "PyTorch", "XGBoost", "MLflow", "Feature Eng."], icon: <Cpu size={16} />,          iconBg: "rgba(249,115,22,0.1)",   iconColor: "#f97316" },
];

const timeline = [
  { year: "2024", title: "Senior Data Scientist", org: "Tech Corp", desc: "Leading big data pipelines processing 10B+ events daily using Spark on Databricks." },
  { year: "2022", title: "Data Scientist", org: "Analytics Co", desc: "Built NLP models for document classification and quantitative risk models in R." },
  { year: "2020", title: "Research Analyst", org: "University Lab", desc: "Published research on panel data econometrics and causal inference methods." },
  { year: "2018", title: "M.Sc. Statistics", org: "State University", desc: "Specialized in statistical computing, time series, and Bayesian methods." },
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-24 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-primary/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-72 h-72 rounded-full bg-accent/8 blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex flex-col md:flex-row items-center md:items-start gap-10"
          >
            {/* Profile Image — top of circle aligns with h1 title (offset past "About Me" label) */}
            <motion.div variants={fadeUp} className="flex-shrink-0 md:mt-8">
              <div className="relative">
                <div
                  className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl bg-secondary/40 flex items-center justify-center"
                  data-testid="profile-image-container"
                >
                  {/* Placeholder — user can replace src with their own photo */}
                  <img
                    src="https://picsum.photos/200/200?random=99"
                    alt="Profile photo — replace this image"
                    className="w-full h-full object-cover"
                    data-testid="profile-image"
                  />
                </div>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div variants={fadeUp} className="flex-1 text-center md:text-left">
              <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">About Me</p>
              <h1
                className="text-4xl md:text-5xl font-black mb-4"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                data-testid="about-title"
              >
                Data Scientist &<br />
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: "linear-gradient(135deg, hsl(246 96% 70%), hsl(173 56% 50%))" }}
                >
                  Educator
                </span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6 max-w-xl">
                I build data systems at scale and teach the craft behind them. From econometric models in R to petabyte-scale pipelines in Spark, I share everything I learn through in-depth tutorials and open-source projects.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-xl">
                My work spans big data engineering, NLP, quantitative analysis, and data visualization. I believe great data science is equal parts rigorous statistics, clean code, and clear communication.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 justify-center md:justify-start mb-8">
                <Link href="/contact">
                  <motion.span
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-primary-foreground font-semibold text-sm cursor-pointer"
                    style={{ background: "linear-gradient(135deg, hsl(246 96% 70%), hsl(260 80% 60%))", boxShadow: "0 6px 24px hsl(246 96% 70% / 0.3)" }}
                    data-testid="contact-cta"
                  >
                    <Mail size={15} />
                    Get in Touch
                  </motion.span>
                </Link>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm glass-card hover:bg-secondary/80 transition-colors cursor-pointer"
                  data-testid="download-cv"
                >
                  <Download size={15} />
                  Download CV
                </a>
              </div>

              {/* Socials */}
              <div className="flex gap-3 justify-center md:justify-start">
                {[
                  { icon: <Github size={18} />, href: "https://github.com", label: "GitHub" },
                  { icon: <Twitter size={18} />, href: "https://twitter.com", label: "Twitter" },
                  { icon: <Linkedin size={18} />, href: "https://linkedin.com", label: "LinkedIn" },
                  { icon: <Mail size={18} />, href: "mailto:hello@infoart.dev", label: "Email" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="p-2.5 rounded-xl glass-card hover:text-primary hover:shadow-md transition-all duration-300"
                    aria-label={s.label}
                    data-testid={`social-${s.label.toLowerCase()}`}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="px-6 pb-12">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          >
            {[
              { value: "12+", label: "Tutorials Published" },
              { value: "5+", label: "Open Source Projects" },
              { value: "6+", label: "Years Experience" },
              { value: "5", label: "Core Specialisms" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-black text-primary mb-1">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-6 py-16 bg-secondary/20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Expertise</p>
            <h2 className="text-3xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Skills & Tools
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {skills.map((skill) => (
              <motion.div
                key={skill.area}
                variants={fadeUp}
                className="glass-card rounded-2xl p-5 h-full flex flex-col"
                data-testid={`skill-card-${skill.area.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: skill.iconBg, color: skill.iconColor }}>
                    {skill.icon}
                  </div>
                  <h3 className="font-bold text-sm leading-tight" style={{ color: skill.iconColor }}>{skill.area}</h3>
                </div>
                <div className="flex flex-wrap gap-2 flex-1">
                  {skill.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-foreground/80"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Journey</p>
            <h2 className="text-3xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Experience
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-[76px] top-0 bottom-0 w-px bg-border" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-16 text-right">
                    <span className="text-sm font-bold text-primary">{item.year}</span>
                  </div>
                  <div className="relative flex-shrink-0 flex items-start justify-center w-4 mt-1">
                    <div className="w-3 h-3 rounded-full bg-primary ring-4 ring-background flex-shrink-0" />
                  </div>
                  <div className="glass-card rounded-2xl p-5 flex-1 pb-6">
                    <div className="font-bold text-base">{item.title}</div>
                    <div className="text-xs text-primary font-semibold mb-2">{item.org}</div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-10 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 -z-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-48 h-48 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-accent/10 blur-3xl" />
            </div>
            <h2 className="text-2xl font-black mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Want to Collaborate?
            </h2>
            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
              I'm open to consulting projects, research collaborations, and guest tutorials.
            </p>
            <Link href="/contact">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-primary-foreground font-semibold text-sm cursor-pointer hover:opacity-90 transition-opacity"
                style={{ background: "linear-gradient(135deg, hsl(246 96% 70%), hsl(260 80% 60%))" }}>
                Let's Talk <ArrowRight size={15} />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
