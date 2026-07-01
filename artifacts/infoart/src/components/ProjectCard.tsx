import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  demoUrl: string;
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group glass-card rounded-2xl overflow-hidden flex flex-col h-full"
      data-testid={`project-card-${project.id}`}
    >
      <div className="relative overflow-hidden h-52 flex-shrink-0">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-2">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-3 mt-auto">
          <a
            href={project.githubUrl}
            className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-xl border border-border hover:bg-secondary transition-colors duration-300"
            data-testid={`github-link-${project.id}`}
            target="_blank" rel="noreferrer"
          >
            <Github size={15} />
            GitHub
          </a>
          <a
            href={project.demoUrl}
            className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-opacity duration-300"
            data-testid={`demo-link-${project.id}`}
            target="_blank" rel="noreferrer"
          >
            <ExternalLink size={15} />
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}
