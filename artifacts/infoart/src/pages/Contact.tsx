import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Mail, MapPin, ChevronDown, ChevronUp, Send } from "lucide-react";
import Footer from "@/components/Footer";

const faqs = [
  { q: "Do you offer consulting?", a: "Yes — reach out via the form below for data science consulting, mentorship, or collaboration inquiries." },
  { q: "Can I contribute a tutorial?", a: "Absolutely. I'm open to guest contributions. Send your article idea and a short bio through the contact form." },
  { q: "Are tutorials free?", a: "All tutorials on InfoArt are freely available. No paywalls, no newsletters required to read." },
  { q: "What stack does this blog use?", a: "InfoArt is built with React, TypeScript, Tailwind CSS, and Framer Motion. The tutorials cover R, Python, Stata, and Scala." },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

function FAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="glass-card rounded-2xl overflow-hidden cursor-pointer"
      onClick={() => setOpen(!open)}
      data-testid={`faq-${q.slice(0, 20).toLowerCase().replace(/[^a-z]/g, "-")}`}
    >
      <div className="flex items-center justify-between px-6 py-5">
        <p className="font-semibold text-sm">{q}</p>
        {open ? <ChevronUp size={16} className="text-muted-foreground flex-shrink-0" /> : <ChevronDown size={16} className="text-muted-foreground flex-shrink-0" />}
      </div>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4"
        >
          {a}
        </motion.div>
      )}
    </div>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-1/3 w-80 h-80 rounded-full bg-primary/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-accent/8 blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-6">
              <Mail size={14} />
              Get in Touch
            </div>
            <h1
              className="text-5xl md:text-6xl font-black mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Contact
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Questions, collaboration ideas, or just want to say hello — the inbox is open.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-5 gap-10"
          >
            {/* Profile & Info */}
            <motion.div variants={fadeUp} className="md:col-span-2 space-y-6">
              {/* Profile Card */}
              <div className="glass-card rounded-3xl p-8 text-center">
                <div
                  className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-black text-primary-foreground"
                  style={{ background: "linear-gradient(135deg, hsl(246 96% 70%), hsl(173 56% 50%))" }}
                >
                  IA
                </div>
                <h2 className="font-bold text-xl mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  InfoArt Author
                </h2>
                <p className="text-sm text-muted-foreground mb-4">Data Scientist & Educator</p>
                <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-6">
                  <MapPin size={13} />
                  <span>San Francisco, CA</span>
                </div>
                <a
                  href="mailto:hello@infoart.dev"
                  className="flex items-center justify-center gap-2 text-sm font-medium text-primary hover:underline"
                  data-testid="contact-email"
                >
                  <Mail size={14} />
                  hello@infoart.dev
                </a>
              </div>

              {/* Social */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-4">Connect</h3>
                <div className="space-y-3">
                  {[
                    { icon: <Github size={16} />, label: "GitHub", href: "https://github.com" },
                    { icon: <Twitter size={16} />, label: "Twitter / X", href: "https://twitter.com" },
                    { icon: <Linkedin size={16} />, label: "LinkedIn", href: "https://linkedin.com" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors group"
                      data-testid={`social-${s.label.toLowerCase().replace(/[^a-z]/g, "")}`}
                    >
                      <span className="text-muted-foreground group-hover:text-primary transition-colors">{s.icon}</span>
                      <span className="text-sm font-medium">{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="glass-card rounded-2xl overflow-hidden h-40 relative flex items-center justify-center bg-secondary/40">
                <div className="text-center">
                  <MapPin size={24} className="mx-auto mb-2 text-primary" />
                  <p className="text-xs text-muted-foreground">San Francisco, CA</p>
                </div>
              </div>
            </motion.div>

            {/* Form + FAQ */}
            <motion.div variants={fadeUp} className="md:col-span-3 space-y-8">
              {/* Contact Form */}
              <div className="glass-card rounded-3xl p-8">
                <h2 className="font-bold text-xl mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Send a Message
                </h2>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                      <Send size={24} className="text-accent" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground text-sm">I'll get back to you within 48 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Jane Smith"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                          data-testid="contact-name"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Email</label>
                        <input
                          type="email"
                          required
                          placeholder="jane@example.com"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                          data-testid="contact-email-input"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Subject</label>
                      <input
                        type="text"
                        placeholder="Collaboration, question, feedback..."
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                        data-testid="contact-subject"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Message</label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell me about your project or question..."
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm resize-none"
                        data-testid="contact-message"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-primary-foreground font-semibold cursor-pointer hover:opacity-90 transition-opacity"
                      style={{ background: "linear-gradient(135deg, hsl(246 96% 70%), hsl(260 80% 60%))" }}
                      data-testid="contact-submit"
                    >
                      <Send size={16} />
                      Send Message
                    </button>
                  </form>
                )}
              </div>

              {/* FAQ */}
              <div>
                <h2 className="font-bold text-xl mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {faqs.map((faq) => (
                    <FAQ key={faq.q} q={faq.q} a={faq.a} />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
