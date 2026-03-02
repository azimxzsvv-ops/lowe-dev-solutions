import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    tagline: "Basic Fix & Small Task",
    features: [
      "Bug fixing & debugging",
      "UI/UX improvements",
      "Small feature development",
      "Code review & optimization",
      "3–5 day delivery",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    tagline: "Full Development Package",
    features: [
      "Custom application development",
      "API integration & automation",
      "Performance optimization",
      "Database design & setup",
      "7–20 day delivery",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    tagline: "Complex Engineering Solution",
    features: [
      "System architecture design",
      "Large-scale application development",
      "Security hardening & audits",
      "Priority support & communication",
      "Custom timeline & roadmap",
    ],
    highlighted: false,
  },
];

const Pricing = ({ onBooking }: { onBooking: () => void }) => {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary uppercase tracking-widest">Pricing</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-foreground">Engagement Models</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Flexible pricing based on project scope. Every engagement starts with a free consultation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-xl border p-8 flex flex-col ${
                tier.highlighted
                  ? "border-primary/50 bg-card glow-sm"
                  : "border-border bg-card"
              }`}
            >
              {tier.highlighted && (
                <span className="text-xs font-mono text-primary mb-4">Most Popular</span>
              )}
              <h3 className="text-xl font-bold text-foreground">{tier.name}</h3>
              <p className="text-sm text-muted-foreground mt-1 mb-6">{tier.tagline}</p>
              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-secondary-foreground">
                    <Check size={16} className="text-primary mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={onBooking}
                className={`w-full rounded-lg py-3 text-sm font-semibold transition-all ${
                  tier.highlighted
                    ? "bg-primary text-primary-foreground hover:opacity-90 glow-sm"
                    : "border border-border bg-secondary text-secondary-foreground hover:bg-muted"
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          * Final cost depends on project complexity. A detailed quote is provided after consultation.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
