import { useEffect, useRef, useState } from "react";
import hljs from "highlight.js/lib/core";
import r from "highlight.js/lib/languages/r";
import python from "highlight.js/lib/languages/python";
import scala from "highlight.js/lib/languages/scala";
import bash from "highlight.js/lib/languages/bash";
import sql from "highlight.js/lib/languages/sql";
import yaml from "highlight.js/lib/languages/yaml";
import json from "highlight.js/lib/languages/json";
import { Check, Copy } from "lucide-react";

hljs.registerLanguage("r", r);
hljs.registerLanguage("python", python);
hljs.registerLanguage("scala", scala);
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("sql", sql);
hljs.registerLanguage("yaml", yaml);
hljs.registerLanguage("json", json);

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
};

export default function CodeBlock({ code, language }: CodeBlockProps) {
  const codeRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const lang = language.toLowerCase();

  useEffect(() => {
    if (codeRef.current && lang !== "stata") {
      codeRef.current.removeAttribute("data-highlighted");
      hljs.highlightElement(codeRef.current);
    }
  }, [code, lang]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code.trim()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className="relative my-6 rounded-2xl overflow-hidden border border-white/10"
      style={{ background: "linear-gradient(135deg, #0f0c29 0%, #1a1440 50%, #0d1b3e 100%)" }}
      data-testid="code-block"
    >
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
        <span className="text-xs font-semibold tracking-widest uppercase text-indigo-300">
          {LANG_LABELS[lang] || lang}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-all duration-300 cursor-pointer"
          data-testid="copy-button"
        >
          {copied ? (
            <>
              <Check size={13} className="text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy size={13} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-5 text-sm leading-relaxed m-0">
        <code
          ref={codeRef}
          className={lang !== "stata" ? `language-${lang}` : "language-plaintext"}
          style={{ background: "transparent", fontFamily: "Menlo, Monaco, 'Courier New', monospace" }}
        >
          {code.trim()}
        </code>
      </pre>
    </div>
  );
}
