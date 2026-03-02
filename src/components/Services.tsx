import { motion } from "framer-motion";
import { Code2, Globe, Bug, Plug, Gauge, Server } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "Bespoke applications built from the ground up with scalable architecture and clean, maintainable code.",
    delivery: "7–20 days",
  },
  {
    icon: Globe,
    title: "Full Stack Web Development",
    description: "End-to-end web applications using modern frameworks — from responsive frontends to robust backend systems.",
    delivery: "10–30 days",
  },
  {
    icon: Bug,
    title: "Bug Fixing & Technical Support",
    description: "Rapid diagnosis and resolution of software issues. Debugging, refactoring, and stabilizing existing codebases.",
    delivery: "1–5 days",
  },
  {
    icon: Plug,
    title: "API Integration & Automation",
    description: "Seamless third-party API integrations and workflow automation to streamline your business operations.",
    delivery: "3–10 days",
  },
  {
    icon: Gauge,
    title: "Website Performance Optimization",
    description: "Speed audits, lazy loading, caching strategies, and code splitting to deliver sub-second load times.",
    delivery: "3–7 days",
  },
  {
    icon: Server,
    title: "Deployment & Infrastructure Setup",
    description: "CI/CD pipelines, cloud provisioning, containerization, and production-ready deployment configurations.",
    delivery: "3–10 days",
  },
];

const Services = ({ onBooking }: { onBooking: () => void }) => {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary uppercase tracking-widest">What I Do</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-foreground">Engineering Services</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            From concept to deployment — I deliver production-quality software solutions tailored to your business needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group rounded-xl border border-border bg-card p-6 hover:border-primary/30 hover:glow-sm transition-all duration-300"
            >
              <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                <service.icon size={20} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-primary">{service.delivery}</span>
                <button
                  onClick={onBooking}
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Hire Christopher Lowe →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
