import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "HealthPulse – Telehealth Platform",
    tags: ["React", "Node.js", "PostgreSQL", "WebRTC"],
    description:
      "Built a HIPAA-compliant telehealth platform enabling real-time video consultations, appointment scheduling, and secure patient records. Served 12,000+ monthly active users with 99.9% uptime.",
    highlights: ["Real-time video with WebRTC", "End-to-end encryption", "EHR integration via HL7 FHIR"],
  },
  {
    title: "FreightFlow – Logistics Dashboard",
    tags: ["Next.js", "TypeScript", "AWS", "Redis"],
    description:
      "Designed and developed a real-time fleet management dashboard for a mid-size logistics company. Reduced dispatch response time by 40% through live GPS tracking and automated route optimization.",
    highlights: ["Live GPS fleet tracking", "Route optimization engine", "Automated dispatch alerts"],
  },
  {
    title: "Mosaic – Multi-Tenant SaaS Starter",
    tags: ["React", "Supabase", "Stripe", "Tailwind"],
    description:
      "Architected a white-label SaaS boilerplate with multi-tenant auth, role-based access, Stripe billing, and a fully themed component library. Licensed to 6 startups as a foundation for their products.",
    highlights: ["Multi-tenant architecture", "Stripe subscriptions & invoicing", "Custom theming engine"],
  },
  {
    title: "Canopy – Environmental Data API",
    tags: ["Python", "FastAPI", "Docker", "GCP"],
    description:
      "Created a high-throughput REST API aggregating air quality, weather, and satellite imagery data from 15+ public sources. Processes 2M+ requests/day with sub-100ms p95 latency.",
    highlights: ["2M+ daily requests", "15+ data source integrations", "Auto-scaling on GCP Cloud Run"],
  },
  {
    title: "Vaultkey – Password Manager Extension",
    tags: ["TypeScript", "Chrome Extension", "AES-256"],
    description:
      "Developed a zero-knowledge browser extension for secure credential management. All encryption happens client-side with AES-256-GCM. Featured on Product Hunt with 800+ upvotes.",
    highlights: ["Zero-knowledge encryption", "Cross-browser support", "Biometric unlock"],
  },
  {
    title: "Plyto – E-commerce Analytics",
    tags: ["React", "D3.js", "Node.js", "MongoDB"],
    description:
      "Built a real-time analytics dashboard for Shopify merchants, visualizing sales funnels, customer cohorts, and inventory forecasting. Helped clients increase conversion rates by an average of 18%.",
    highlights: ["Real-time sales dashboards", "Cohort analysis engine", "Inventory forecasting ML model"],
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary uppercase tracking-widest">Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-foreground">Selected Projects</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            A selection of production applications I've architected and delivered for clients across industries.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group rounded-xl border border-border bg-card p-6 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex flex-wrap gap-2 mb-3">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-secondary px-2.5 py-0.5 text-[10px] font-mono text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="text-lg font-semibold text-foreground mb-2">{project.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>

              <ul className="space-y-1.5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-xs text-secondary-foreground">
                    <span className="h-1 w-1 rounded-full bg-primary shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
