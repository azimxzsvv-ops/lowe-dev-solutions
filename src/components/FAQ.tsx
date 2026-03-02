import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What technologies do you specialize in?",
    a: "I work across the modern web stack — React, Next.js, Node.js, TypeScript, Python, PostgreSQL, AWS, and more. I choose the best tools for each project's requirements.",
  },
  {
    q: "How do you handle project communication?",
    a: "I provide regular updates via your preferred channel (Slack, email, or video calls). You'll have full visibility into progress with weekly reports and milestone reviews.",
  },
  {
    q: "What's your typical turnaround time?",
    a: "Small tasks take 3–5 days. Full development projects range from 1–4 weeks depending on complexity. I provide a detailed timeline during our initial consultation.",
  },
  {
    q: "Do you offer ongoing support after delivery?",
    a: "Yes. I offer post-delivery support packages for bug fixes, feature additions, and maintenance. Enterprise clients receive priority support included in their plan.",
  },
  {
    q: "How does the consultation process work?",
    a: "Book a free consultation through the website. We'll discuss your project requirements, timeline, and budget. I'll then provide a detailed proposal with a fixed quote.",
  },
  {
    q: "Can you work with my existing team?",
    a: "Absolutely. I integrate seamlessly with existing development teams, following your workflows, code standards, and version control practices.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary uppercase tracking-widest">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-foreground">Common Questions</h2>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border bg-card overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-sm font-medium text-foreground">{faq.q}</span>
                <ChevronDown
                  size={16}
                  className={`text-muted-foreground transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
