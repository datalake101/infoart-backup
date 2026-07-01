import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Search, X, Clock, ArrowRight } from "lucide-react";
import { tutorials } from "@/data/tutorials";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setQuery("");
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const results = query.length > 1
    ? tutorials.filter((t) => {
        const q = query.toLowerCase();
        return (
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
        );
      })
    : [];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-6"
          onClick={onClose}
          data-testid="search-overlay"
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl glass-panel rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
              <Search size={18} className="text-muted-foreground flex-shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tutorials, categories, tags..."
                className="flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground"
                data-testid="search-input"
              />
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-secondary transition-colors cursor-pointer"
                data-testid="search-close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {query.length <= 1 && (
                <div className="px-6 py-8 text-center text-sm text-muted-foreground">
                  Start typing to search tutorials...
                </div>
              )}
              {query.length > 1 && results.length === 0 && (
                <div className="px-6 py-8 text-center text-sm text-muted-foreground">
                  No results found for "{query}"
                </div>
              )}
              {results.map((t) => (
                <Link key={t.id} href={`/tutorials/${t.category.toLowerCase()}/${t.slug}`}>
                  <div
                    className="flex items-center gap-4 px-6 py-4 hover:bg-secondary/50 transition-colors cursor-pointer border-b border-border/50 last:border-0 group"
                    onClick={onClose}
                    data-testid={`search-result-${t.id}`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          {t.category}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock size={10} />
                          {t.readingTime}
                        </span>
                      </div>
                      <div className="font-semibold text-sm truncate group-hover:text-primary transition-colors">
                        {t.title}
                      </div>
                      <div className="text-xs text-muted-foreground truncate mt-0.5">
                        {t.description}
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-muted-foreground flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="px-6 py-3 border-t border-border bg-secondary/20 flex items-center gap-4 text-xs text-muted-foreground">
              <span>↵ to open</span>
              <span>Esc to close</span>
              <span>{tutorials.length} tutorials indexed</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
