import { useState } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const allTechs = Array.from(new Set(projects.flatMap((p) => p.technologies))).sort();

export default function Projects() {
  const [activeTech, setActiveTech] = useState("All");

  const filtered =
    activeTech === "All"
      ? projects
      : projects.filter((p) => p.technologies.includes(activeTech));

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-10 right-1/3 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-primary/8 blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-6">
              <Layers size={14} />
              Portfolio
            </div>
            <h1
              className="text-5xl md:text-6xl font-black mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Projects
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              End-to-end data science and engineering projects — from exploratory analysis to production-deployed systems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="px-6 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setActiveTech("All")}
              className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeTech === "All"
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "glass-card text-foreground/70 hover:text-foreground"
              }`}
              data-testid="filter-all"
            >
              All ({projects.length})
            </button>
            {allTechs.map((tech) => (
              <button
                key={tech}
                onClick={() => setActiveTech(tech)}
                className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeTech === tech
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "glass-card text-foreground/70 hover:text-foreground"
                }`}
                data-testid={`filter-${tech.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No projects found with this technology.</p>
            </div>
          ) : (
            <motion.div
              key={activeTech}
              variants={stagger}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((p) => (
                <motion.div key={p.id} variants={fadeUp}>
                  <ProjectCard project={p} />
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
