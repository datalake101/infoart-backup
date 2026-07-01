import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Clock, Calendar, Tag } from "lucide-react";
import { tutorials } from "@/data/tutorials";
import CodeBlock from "@/components/CodeBlock";
import TutorialCard from "@/components/TutorialCard";
import Footer from "@/components/Footer";

interface Props {
  category: string;
  slug: string;
}

function parseContent(content: string) {
  const lines = content.trim().split("\n");
  const blocks: Array<{ type: string; content: string; lang?: string }> = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("```")) {
      const lang = line.slice(3).trim() || "plaintext";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push({ type: "code", content: codeLines.join("\n"), lang });
    } else if (line.startsWith("# ")) {
      blocks.push({ type: "h1", content: line.slice(2) });
    } else if (line.startsWith("## ")) {
      blocks.push({ type: "h2", content: line.slice(3) });
    } else if (line.startsWith("### ")) {
      blocks.push({ type: "h3", content: line.slice(4) });
    } else if (line.trim()) {
      blocks.push({ type: "p", content: line });
    }
    i++;
  }
  return blocks;
}

const CATEGORY_COLORS: Record<string, string> = {
  R:          "bg-blue-100 text-blue-700",
  Python:     "bg-yellow-100 text-yellow-700",
  Stata:      "bg-purple-100 text-purple-700",
  Scala:      "bg-red-100 text-red-700",
  SQL:        "bg-emerald-100 text-emerald-700",
  JavaScript: "bg-amber-100 text-amber-700",
  Tableau:    "bg-sky-100 text-sky-700",
};

/* ── Reading progress bar ── */
function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);
  const smoothProgress = useSpring(0, { stiffness: 80, damping: 22, mass: 0.5 });
  const width = useTransform(smoothProgress, (v) => `${v}%`);

  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const scrollTop  = el.scrollTop  || document.body.scrollTop;
      const scrollable = el.scrollHeight - el.clientHeight;
      const pct = scrollable > 0 ? Math.min(100, (scrollTop / scrollable) * 100) : 0;
      setProgress(pct);
      smoothProgress.set(pct);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, [smoothProgress]);

  return (
    <>
      {/* Track */}
      <div
        className="fixed top-0 left-0 right-0 h-1 z-[60]"
        style={{ background: "rgba(118,148,76,0.12)" }}
      />
      {/* Animated fill */}
      <motion.div
        className="fixed top-0 left-0 h-1 z-[61] rounded-r-full"
        style={{
          width,
          background: "linear-gradient(90deg, #76944C 0%, #a3c463 45%, #C8DAA6 80%, #d4edaa 100%)",
          boxShadow: "0 0 10px rgba(118,148,76,0.6), 0 0 3px rgba(163,196,99,0.8)",
          transformOrigin: "left",
        }}
      />
      {/* Glowing tip dot */}
      <motion.div
        className="fixed top-0 h-3 w-3 z-[62] rounded-full -translate-y-1"
        style={{
          left: width,
          background: "#C8DAA6",
          boxShadow: "0 0 8px 2px rgba(118,148,76,0.7)",
          opacity: progress > 1 && progress < 99.5 ? 1 : 0,
        }}
      />
    </>
  );
}

export default function TutorialArticle({ category, slug }: Props) {
  const tutorial = tutorials.find(
    (t) => t.category.toLowerCase() === category.toLowerCase() && t.slug === slug
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!tutorial) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Tutorial not found</h1>
          <Link href="/tutorials">
            <span className="text-primary hover:underline cursor-pointer">Back to Tutorials</span>
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = tutorials.findIndex((t) => t.id === tutorial.id);
  const prev    = currentIndex > 0                    ? tutorials[currentIndex - 1] : null;
  const next    = currentIndex < tutorials.length - 1 ? tutorials[currentIndex + 1] : null;
  const related = tutorials
    .filter((t) => t.id !== tutorial.id && t.category === tutorial.category)
    .slice(0, 3);

  const blocks = parseContent(tutorial.content);

  return (
    <div className="min-h-screen">
      {/* Reading progress */}
      <ReadingProgressBar />

      {/* Hero Image */}
      <div className="relative h-[50vh] min-h-[360px] overflow-hidden pt-16">
        <img
          src={tutorial.featuredImage}
          alt={tutorial.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      {/* Article */}
      <div className="max-w-3xl mx-auto px-6 -mt-24 relative z-10">
        {/* Back Link */}
        <Link href={`/tutorials/${category.toLowerCase()}`}>
          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer mb-8 group" data-testid="back-to-category">
            <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
            {tutorial.category} Tutorials
          </span>
        </Link>

        {/* Title Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-wrap gap-2 mb-4">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${CATEGORY_COLORS[tutorial.category] ?? "bg-lime-100 text-lime-700"}`}>
              {tutorial.category}
            </span>
          </div>

          <h1
            className="text-4xl md:text-5xl font-black leading-tight mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            data-testid="article-title"
          >
            {tutorial.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground pb-8 mb-10"
            style={{ borderBottom: "1px solid rgba(118,148,76,0.2)" }}>
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: "rgba(118,148,76,0.15)", color: "#76944C" }}>
                IA
              </div>
              <span className="font-medium text-foreground">InfoArt</span>
            </div>
            <span className="flex items-center gap-1.5">
              <Calendar size={13} />
              {tutorial.publishDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              {tutorial.readingTime}
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {tutorial.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full"
                style={{ background: "rgba(118,148,76,0.1)", color: "#76944C", border: "1px solid rgba(118,148,76,0.2)" }}
                data-testid={`tag-${tag.toLowerCase()}`}
              >
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>

          {/* Content */}
          <div className="prose-like pb-16">
            {blocks.map((block, idx) => {
              if (block.type === "code") {
                return <CodeBlock key={idx} code={block.content} language={block.lang || "plaintext"} />;
              }
              if (block.type === "h1") {
                return (
                  <h1 key={idx} className="text-3xl font-black mt-12 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {block.content}
                  </h1>
                );
              }
              if (block.type === "h2") {
                return (
                  <h2 key={idx} className="text-2xl font-bold mt-10 mb-4 pb-2"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", borderBottom: "2px solid rgba(118,148,76,0.25)" }}>
                    {block.content}
                  </h2>
                );
              }
              if (block.type === "h3") {
                return (
                  <h3 key={idx} className="text-xl font-semibold mt-8 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#76944C" }}>
                    {block.content}
                  </h3>
                );
              }
              return (
                <p key={idx} className="text-base leading-[1.85] text-foreground/85 mb-5">
                  {block.content}
                </p>
              );
            })}
          </div>

          {/* Prev / Next */}
          <div className="grid grid-cols-2 gap-4 py-10 mb-4" style={{ borderTop: "1px solid rgba(118,148,76,0.2)" }}>
            {prev ? (
              <Link href={`/tutorials/${prev.category.toLowerCase()}/${prev.slug}`}>
                <div className="glass-card rounded-2xl p-5 cursor-pointer hover:shadow-lg transition-all group"
                  style={{ borderLeft: "3px solid #76944C" }}
                  data-testid="prev-article">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    <ArrowLeft size={12} />
                    Previous
                  </div>
                  <div className="text-sm font-semibold leading-snug transition-colors"
                    style={{ color: "inherit" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#76944C")}
                    onMouseLeave={e => (e.currentTarget.style.color = "inherit")}>
                    {prev.title}
                  </div>
                </div>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/tutorials/${next.category.toLowerCase()}/${next.slug}`}>
                <div className="glass-card rounded-2xl p-5 cursor-pointer hover:shadow-lg transition-all group text-right"
                  style={{ borderRight: "3px solid #76944C" }}
                  data-testid="next-article">
                  <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground mb-2">
                    Next
                    <ArrowRight size={12} />
                  </div>
                  <div className="text-sm font-semibold leading-snug transition-colors"
                    onMouseEnter={e => (e.currentTarget.style.color = "#76944C")}
                    onMouseLeave={e => (e.currentTarget.style.color = "inherit")}>
                    {next.title}
                  </div>
                </div>
              </Link>
            ) : <div />}
          </div>

          {/* Newsletter */}
          <div className="my-10 rounded-3xl p-8 text-center relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, rgba(118,148,76,0.08) 0%, rgba(200,218,166,0.12) 100%)", border: "1px solid rgba(118,148,76,0.2)" }}>
            <div className="absolute inset-0 -z-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-30"
                style={{ background: "radial-gradient(circle, #76944C, transparent)" }} />
              <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-20"
                style={{ background: "radial-gradient(circle, #C8DAA6, transparent)" }} />
            </div>
            <h3 className="font-black text-xl mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Enjoyed this tutorial?
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Subscribe to get new tutorials like this one delivered straight to your inbox.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-2xl text-sm focus:outline-none transition-all"
                style={{ border: "1px solid rgba(118,148,76,0.3)", background: "rgba(255,255,255,0.7)" }}
                data-testid="article-newsletter-input"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-2xl text-white text-sm font-semibold cursor-pointer hover:opacity-90 transition-opacity"
                style={{ background: "linear-gradient(135deg, #76944C, #a3c463)" }}
                data-testid="article-newsletter-submit"
              >
                Subscribe
              </button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="px-6 py-16" style={{ background: "rgba(118,148,76,0.04)" }}>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-black mb-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              More in {tutorial.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((t) => (
                <TutorialCard key={t.id} tutorial={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
