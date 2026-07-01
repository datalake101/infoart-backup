import { Link } from "wouter";
import { ArrowUp, Github, Twitter, Linkedin, Quote } from "lucide-react";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative mt-24 overflow-hidden">

      {/* ── Data-science quote band ── */}
      <div
        className="relative px-6 py-12 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1e1b4b 0%, #0f172a 40%, #1a1035 70%, #0d1a3a 100%)",
        }}
      >
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #a78bfa, transparent)" }} />
        <div className="absolute bottom-0 right-0 w-56 h-56 rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }} />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <Quote size={36} className="mx-auto mb-4 opacity-40" style={{ color: "#c4b5fd" }} />
          <blockquote
            className="text-2xl md:text-3xl font-black leading-snug mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#f1f5f9" }}
          >
            "With big data comes{" "}
            <span className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(90deg, #a78bfa, #93c5fd)" }}>
              big responsibility
            </span>."
          </blockquote>
          <p className="text-sm font-medium" style={{ color: "#94a3b8" }}>
            — The InfoArt Manifesto
          </p>
        </div>
      </div>

      {/* ── Main footer body ── */}
      <div
        style={{
          background: "linear-gradient(180deg, #0f172a 0%, #111827 60%, #0d1117 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">

            {/* Brand */}
            <div className="md:col-span-1">
              <div className="text-2xl font-black mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <span style={{ color: "#c4b5fd" }}>Info</span>
                <span style={{ color: "#93c5fd" }}>Art</span>
              </div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "#64748b" }}>
                A premium data science blog for tutorials, projects, and research in R, Python, SQL, Scala, and more.
              </p>
              <div className="flex gap-2">
                {[
                  { href: "https://github.com",   Icon: Github,   testid: "footer-github",   hoverBg: "#a78bfa" },
                  { href: "https://twitter.com",  Icon: Twitter,  testid: "footer-twitter",  hoverBg: "#38bdf8" },
                  { href: "https://linkedin.com", Icon: Linkedin, testid: "footer-linkedin", hoverBg: "#3b82f6" },
                ].map(({ href, Icon, testid, hoverBg }) => (
                  <a key={testid} href={href} target="_blank" rel="noreferrer"
                    className="p-2.5 rounded-xl transition-all duration-300 group"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                    onMouseEnter={e => (e.currentTarget.style.background = hoverBg + "30")}
                    onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
                    data-testid={testid}
                  >
                    <Icon size={16} style={{ color: "#94a3b8" }} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4
                className="text-xs font-bold uppercase tracking-widest mb-5"
                style={{ color: "#c4b5fd" }}
              >
                Quick Links
              </h4>
              <ul className="space-y-3">
                {[
                  { label: "Home",     href: "/" },
                  { label: "Tutorials", href: "/tutorials" },
                  { label: "Projects", href: "/projects" },
                  { label: "Contact",  href: "/contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <span className="text-sm transition-colors duration-300 cursor-pointer"
                        style={{ color: "#64748b" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#e2e8f0")}
                        onMouseLeave={e => (e.currentTarget.style.color = "#64748b")}
                      >
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4
                className="text-xs font-bold uppercase tracking-widest mb-5"
                style={{ color: "#93c5fd" }}
              >
                Categories
              </h4>
              <ul className="space-y-3">
                {[
                  { label: "R",          href: "/tutorials/r" },
                  { label: "Python",     href: "/tutorials/python" },
                  { label: "SQL",        href: "/tutorials/sql" },
                  { label: "JavaScript", href: "/tutorials/javascript" },
                  { label: "Tableau",    href: "/tutorials/tableau" },
                  { label: "Scala",      href: "/tutorials/scala" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <span className="text-sm transition-colors duration-300 cursor-pointer"
                        style={{ color: "#64748b" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#e2e8f0")}
                        onMouseLeave={e => (e.currentTarget.style.color = "#64748b")}
                      >
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4
                className="text-xs font-bold uppercase tracking-widest mb-5"
                style={{ color: "#f59e0b" }}
              >
                Newsletter
              </h4>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "#64748b" }}>
                Get the latest tutorials and project updates delivered to your inbox.
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 text-sm px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 transition-all"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    color: "#e2e8f0",
                    border: "none",
                  }}
                  data-testid="footer-newsletter-input"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-opacity hover:opacity-90"
                  style={{
                    background: "linear-gradient(135deg, #a78bfa, #3b82f6)",
                    color: "#fff",
                  }}
                  data-testid="footer-newsletter-submit"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* Bottom bar — colored divider instead of thin border */}
          <div
            className="h-px w-full mb-8 rounded-full"
            style={{ background: "linear-gradient(90deg, transparent, #a78bfa40, #3b82f640, transparent)" }}
          />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm" style={{ color: "#374151" }}>
              © {new Date().getFullYear()}{" "}
              <span style={{ color: "#c4b5fd" }}>Info</span>
              <span style={{ color: "#93c5fd" }}>Art</span>.{" "}
              <span style={{ color: "#374151" }}>All rights reserved.</span>
            </p>
            <button
              onClick={scrollTop}
              className="flex items-center gap-2 text-sm transition-colors duration-300 cursor-pointer group"
              style={{ color: "#4b5563" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#e2e8f0")}
              onMouseLeave={e => (e.currentTarget.style.color = "#4b5563")}
              data-testid="back-to-top"
            >
              <span>Back to top</span>
              <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
