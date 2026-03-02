import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";

const Hero = ({ onBooking }: { onBooking: () => void }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid bg-radial-top pt-20">
      <div className="container mx-auto px-6 py-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 mb-8">
            <Terminal size={14} className="text-primary" />
            <span className="text-xs font-mono text-muted-foreground">Available for new projects</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Engineering software{" "}
            <span className="text-gradient">that scales.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            I'm Christopher Lowe — a software engineer building production-grade applications 
            with clean architecture, robust APIs, and performance-first design.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onBooking}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-all glow-md"
            >
              Book a Consultation
              <ArrowRight size={16} />
            </button>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-secondary px-8 py-3.5 text-sm font-medium text-secondary-foreground hover:bg-muted transition-colors"
            >
              View Services
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            {[
              { value: "50+", label: "Projects Delivered" },
              { value: "99%", label: "Client Satisfaction" },
              { value: "8+", label: "Years Experience" },
              { value: "24h", label: "Response Time" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <div className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
