import { useEffect, useRef, useState } from "react";
import hljs from "highlight.js/lib/core";
import r from "highlight.js/lib/languages/r";
import python from "highlight.js/lib/languages/python";
import scala from "highlight.js/lib/languages/scala";
import bash from "highlight.js/lib/languages/bash";
import sql from "highlight.js/lib/languages/sql";
import yaml from "highlight.js/lib/languages/yaml";
import json from "highlight.js/lib/languages/json";
import javascript from "highlight.js/lib/languages/javascript";
import { Check, Copy } from "lucide-react";

hljs.registerLanguage("r", r);
hljs.registerLanguage("python", python);
hljs.registerLanguage("scala", scala);
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("sql", sql);
hljs.registerLanguage("yaml", yaml);
hljs.registerLanguage("json", json);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("js", javascript);

interface CodeBlockProps {
  code: string;
  language: string;
}

const LANG_LABELS: Record<string, string> = {
  r: "R",
  python: "Python",
  stata: "Stata",
  scala: "Scala",
  bash: "Bash",
  sql: "SQL",
  yaml: "YAML",
  json: "JSON",
  javascript: "JavaScript",
  js: "JavaScript",
  tableau: "Tableau",
};

/* Cobalt blue palette */
const COBALT = {
  bg: "#0d2137",           /* deep cobalt */
  headerBg: "#0a1c2e",     /* darker header strip */
  border: "rgba(30,144,255,0.18)",
  labelColor: "#60a8fb",   /* electric blue label */
};

export default function CodeBlock({ code, language }: CodeBlockProps) {
  const codeRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const lang = language.toLowerCase();
  const noHighlight = lang === "stata" || lang === "tableau";

  useEffect(() => {
    if (codeRef.current && !noHighlight) {
      codeRef.current.removeAttribute("data-highlighted");
      hljs.highlightElement(codeRef.current);
    }
  }, [code, lang, noHighlight]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code.trim()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className="relative my-6 rounded-2xl overflow-hidden"
      style={{
        background: COBALT.bg,
        border: `1px solid ${COBALT.border}`,
        boxShadow: "0 8px 32px rgba(13,33,55,0.6), inset 0 1px 0 rgba(96,168,251,0.08)",
      }}
      data-testid="code-block"
    >
      {/* Header bar */}
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{ background: COBALT.headerBg, borderBottom: `1px solid ${COBALT.border}` }}
      >
        {/* Traffic light dots */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full" style={{ background: "#ff5f57" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
          </div>
          <span
            className="text-xs font-bold tracking-widest uppercase"
            style={{ color: COBALT.labelColor }}
          >
            {LANG_LABELS[lang] ?? lang}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs transition-all duration-300 cursor-pointer"
          style={{ color: copied ? "#34d399" : "#94a3b8" }}
          data-testid="copy-button"
        >
          {copied ? (
            <>
              <Check size={13} />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy size={13} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code body */}
      <pre className="overflow-x-auto p-5 text-sm leading-[1.75] m-0">
        <code
          ref={codeRef}
          className={!noHighlight ? `language-${lang}` : "language-plaintext"}
          style={{
            background: "transparent",
            fontFamily: "'JetBrains Mono', 'Fira Code', Menlo, Monaco, 'Courier New', monospace",
            color: "#cdd9e5",
          }}
        >
          {code.trim()}
        </code>
      </pre>
    </div>
  );
}
