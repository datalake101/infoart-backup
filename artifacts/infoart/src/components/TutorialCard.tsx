import { Link } from "wouter";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";

interface Tutorial {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  readingTime: string;
  publishDate: string;
  tags: string[];
  featuredImage: string;
}

const CATEGORY_BADGE: Record<string, { bg: string; text: string }> = {
  R:          { bg: "rgba(59,130,246,0.85)",  text: "#fff" },
  Python:     { bg: "rgba(234,179,8,0.90)",   text: "#1a1a1a" },
  Stata:      { bg: "rgba(168,85,247,0.85)",  text: "#fff" },
  Scala:      { bg: "rgba(239,68,68,0.85)",   text: "#fff" },
  SQL:        { bg: "rgba(16,185,129,0.85)",  text: "#fff" },
  JavaScript: { bg: "rgba(245,158,11,0.90)",  text: "#1a1a1a" },
  Tableau:    { bg: "rgba(14,165,233,0.85)",  text: "#fff" },
  NLP:        { bg: "rgba(139,92,246,0.85)",  text: "#fff" },
  "Data Viz": { bg: "rgba(6,182,212,0.85)",   text: "#fff" },
};

export default function TutorialCard({ tutorial }: { tutorial: Tutorial }) {
  const badge = CATEGORY_BADGE[tutorial.category] ?? { bg: "rgba(100,100,100,0.8)", text: "#fff" };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full"
      data-testid={`tutorial-card-${tutorial.id}`}
    >
      <Link href={`/tutorials/${tutorial.category.toLowerCase()}/${tutorial.slug}`}>
        <div className="rounded-2xl overflow-hidden cursor-pointer h-full flex flex-col relative"
          style={{
            background: "linear-gradient(160deg, #1e1b4b 0%, #0f172a 50%, #1e1b4b 100%)",
            boxShadow: "0 4px 24px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.07)",
          }}
        >
          {/* Image */}
          <div className="relative overflow-hidden h-44 flex-shrink-0">
            <img
              src={tutorial.featuredImage}
              alt={tutorial.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-70"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/30 to-transparent" />
            {/* Category badge */}
            <span
              className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm"
              style={{ background: badge.bg, color: badge.text, letterSpacing: "0.04em" }}
            >
              {tutorial.category}
            </span>
          </div>

          {/* Body */}
          <div className="p-5 flex flex-col flex-1">
            {/* Reading time only — no date */}
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
              <Clock size={11} />
              <span>{tutorial.readingTime}</span>
            </div>

            <h3 className="font-bold text-base leading-snug mb-2 text-white group-hover:text-orange-300 transition-colors duration-300 line-clamp-2">
              {tutorial.title}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed flex-1 line-clamp-3">
              {tutorial.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {tutorial.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded-full text-slate-300"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-1.5 mt-4 text-sm font-semibold text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Read article <ArrowRight size={14} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
