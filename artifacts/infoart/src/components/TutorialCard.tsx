import { Link } from "wouter";
import { motion } from "framer-motion";
import { Clock, Calendar, ArrowRight } from "lucide-react";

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

const CATEGORY_COLORS: Record<string, string> = {
  R: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  Python: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  Stata: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  Scala: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  SQL: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
};

export default function TutorialCard({ tutorial }: { tutorial: Tutorial }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full"
      data-testid={`tutorial-card-${tutorial.id}`}
    >
      <Link href={`/tutorials/${tutorial.category.toLowerCase()}/${tutorial.slug}`}>
        <div className="glass-card rounded-2xl overflow-hidden cursor-pointer h-full flex flex-col">
          <div className="relative overflow-hidden h-48 flex-shrink-0">
            <img
              src={tutorial.featuredImage}
              alt={tutorial.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <span
              className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${
                CATEGORY_COLORS[tutorial.category] || "bg-gray-100 text-gray-700"
              }`}
            >
              {tutorial.category}
            </span>
          </div>
          <div className="p-6 flex flex-col flex-1">
            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
              <span className="flex items-center gap-1">
                <Clock size={11} />
                {tutorial.readingTime}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={11} />
                {tutorial.publishDate}
              </span>
            </div>
            <h3 className="font-bold text-base leading-snug mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-2">
              {tutorial.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">
              {tutorial.description}
            </p>
            <div className="flex items-center gap-1.5 mt-4 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Read article <ArrowRight size={14} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
