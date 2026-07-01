import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Sparkles, BookOpen, Code2, BarChart3 } from "lucide-react";
import { tutorials } from "@/data/tutorials";
import { projects } from "@/data/projects";
import TutorialCard from "@/components/TutorialCard";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const CATEGORIES = [
  { name: "R", icon: <BarChart3 size={22} />, desc: "Statistical computing & visualization", href: "/tutorials/r", color: "from-blue-500/20 to-blue-600/10" },
  { name: "Python", icon: <Code2 size={22} />, desc: "Data science & machine learning", href: "/tutorials/python", color: "from-yellow-500/20 to-yellow-600/10" },
  { name: "Stata", icon: <BarChart3 size={22} />, desc: "Econometrics & statistics", href: "/tutorials/stata", color: "from-purple-500/20 to-purple-600/10" },
  { name: "Scala", icon: <Sparkles size={22} />, desc: "Big data & Spark", href: "/tutorials/scala", color: "from-red-500/20 to-red-600/10" },
];

export default function Home() {
  const featured = tutorials.slice(0, 3);
  const latest = tutorials.slice(0, 6);
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-16">
        {/* Animated background shapes */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-pulse" style={{ animationDuration: "4s" }} />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/10 blur-3xl animate-pulse" style={{ animationDuration: "6s", animationDelay: "1s" }} />
          <div className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-purple-500/8 blur-3xl animate-pulse" style={{ animationDuration: "5s", animationDelay: "2s" }} />
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse 80% 60% at 50% -20%, hsl(246 96% 70% / 0.12), transparent)" }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-24 w-full">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="max-w-4xl"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-8">
              <Sparkles size={14} />
              Premium Data Science Blog
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-7xl font-black leading-[1.05] mb-8"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Where Data Meets{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, hsl(246 96% 70%), hsl(173 56% 50%))" }}
              >
                Artistry
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10">
              In-depth tutorials on R, Python, Stata, and Scala. From statistical modeling to large-scale data pipelines — written for practitioners who care about craft.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Link href="/tutorials">
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-primary-foreground font-semibold text-base cursor-pointer"
                  style={{ background: "linear-gradient(135deg, hsl(246 96% 70%), hsl(260 80% 60%))", boxShadow: "0 8px 32px hsl(246 96% 70% / 0.3)" }}
                  data-testid="hero-cta-primary"
                >
                  Explore Tutorials <ArrowRight size={18} />
                </motion.span>
              </Link>
              <Link href="/projects">
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-base glass-card cursor-pointer hover:bg-secondary/80 transition-colors"
                  data-testid="hero-cta-secondary"
                >
                  <BookOpen size={18} />
                  View Projects
                </motion.span>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-border/50">
              {[
                { value: `${tutorials.length}+`, label: "Tutorials" },
                { value: `${projects.length}+`, label: "Projects" },
                { value: "4", label: "Languages" },
              ].map((stat) => (
                <div key={stat.label} data-testid={`stat-${stat.label.toLowerCase()}`}>
                  <div className="text-2xl font-black text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Tutorials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Featured</p>
              <h2 className="text-3xl md:text-4xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Editor's Picks
              </h2>
            </div>
            <Link href="/tutorials">
              <span className="flex items-center gap-1 text-sm font-medium text-primary hover:underline cursor-pointer" data-testid="see-all-tutorials">
                See all <ArrowRight size={14} />
              </span>
            </Link>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {featured.map((t) => (
              <motion.div key={t.id} variants={fadeUp}>
                <TutorialCard tutorial={t} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Categories</p>
            <h2 className="text-3xl md:text-4xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Pick Your Language
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {CATEGORIES.map((cat) => (
              <motion.div key={cat.name} variants={fadeUp}>
                <Link href={cat.href}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                    className={`glass-card rounded-2xl p-6 cursor-pointer group bg-gradient-to-br ${cat.color} hover:shadow-xl transition-shadow duration-300`}
                    data-testid={`category-card-${cat.name.toLowerCase()}`}
                  >
                    <div className="text-primary mb-3 group-hover:scale-110 transition-transform duration-300">
                      {cat.icon}
                    </div>
                    <div className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{cat.name}</div>
                    <div className="text-xs text-muted-foreground leading-snug">{cat.desc}</div>
                    <div className="text-xs text-muted-foreground mt-3">
                      {tutorials.filter(t => t.category === cat.name).length} tutorials
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Latest Tutorials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Latest</p>
              <h2 className="text-3xl md:text-4xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Recent Tutorials
              </h2>
            </div>
            <Link href="/tutorials">
              <span className="flex items-center gap-1 text-sm font-medium text-primary hover:underline cursor-pointer" data-testid="see-latest-tutorials">
                View all <ArrowRight size={14} />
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
            {latest.map((t) => (
              <motion.div key={t.id} variants={fadeUp}>
                <TutorialCard tutorial={t} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Projects</p>
              <h2 className="text-3xl md:text-4xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Featured Work
              </h2>
            </div>
            <Link href="/projects">
              <span className="flex items-center gap-1 text-sm font-medium text-primary hover:underline cursor-pointer" data-testid="see-all-projects">
                See all <ArrowRight size={14} />
              </span>
            </Link>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {featuredProjects.map((p) => (
              <motion.div key={p.id} variants={fadeUp}>
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-12 relative overflow-hidden"
          >
            <div className="absolute inset-0 -z-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full bg-accent/10 blur-3xl" />
            </div>
            <Sparkles className="mx-auto mb-4 text-primary" size={32} />
            <h2 className="text-3xl font-black mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Stay in the Loop
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Get new tutorials, projects, and data science insights delivered weekly. No spam — just quality content.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-5 py-3.5 rounded-2xl border border-border bg-background/60 backdrop-blur focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                data-testid="newsletter-input"
              />
              <button
                type="submit"
                className="px-6 py-3.5 rounded-2xl text-primary-foreground font-semibold cursor-pointer hover:opacity-90 transition-opacity"
                style={{ background: "linear-gradient(135deg, hsl(246 96% 70%), hsl(260 80% 60%))" }}
                data-testid="newsletter-submit"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
