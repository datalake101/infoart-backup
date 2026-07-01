import { Link } from "wouter";
import { ArrowUp, Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative mt-24 border-t border-border bg-secondary/30 dark:bg-secondary/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="text-2xl font-black mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <span className="text-primary">Info</span><span className="text-foreground">Art</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              A premium data science blog for tutorials, projects, and research in R, Python, Stata, and Scala.
            </p>
            <div className="flex gap-3">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300" data-testid="footer-github">
                <Github size={16} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300" data-testid="footer-twitter">
                <Twitter size={16} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300" data-testid="footer-linkedin">
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-muted-foreground">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Tutorials", href: "/tutorials" },
                { label: "Projects", href: "/projects" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tutorial Categories */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-muted-foreground">Categories</h4>
            <ul className="space-y-3">
              {[
                { label: "R", href: "/tutorials/r" },
                { label: "Python", href: "/tutorials/python" },
                { label: "Stata", href: "/tutorials/stata" },
                { label: "Scala", href: "/tutorials/scala" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-muted-foreground">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              Get the latest tutorials and project updates delivered to your inbox.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 text-sm px-4 py-2.5 rounded-xl border border-border bg-background/60 backdrop-blur focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                data-testid="footer-newsletter-input"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
                data-testid="footer-newsletter-submit"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} InfoArt. All rights reserved.
          </p>
          <button
            onClick={scrollTop}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer group"
            data-testid="back-to-top"
          >
            <span>Back to top</span>
            <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </footer>
  );
}
