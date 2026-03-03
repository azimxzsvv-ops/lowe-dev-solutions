import { motion } from "framer-motion";
import portraitImg from "/profile.avif";

const skills = [
  "React / Next.js",
  "Node.js / Express",
  "TypeScript",
  "Python / FastAPI",
  "PostgreSQL / MongoDB",
  "AWS / GCP / Docker",
];

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden border border-border glow-sm">
              <img
                src={portraitImg}
                alt="Christopher Lowe — Software Engineer"
                className="w-full aspect-square object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 rounded-xl border border-border bg-card px-5 py-3 shadow-lg">
              <span className="text-2xl font-bold text-foreground">8+</span>
              <span className="text-xs text-muted-foreground ml-1.5">
                years of experience
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-mono text-primary uppercase tracking-widest">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 text-foreground">
              Building software that solves real problems.
            </h2>
            <p className="text-muted-foreground mt-5 leading-relaxed">
              I'm Christopher Lowe, a software engineer based in Maple Valley,
              Washington. I specialize in designing and building
              production-grade applications — from high-performance APIs and
              scalable backends to polished, responsive frontends.
            </p>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              Over the past 8 years, I've worked with startups and mid-size
              companies across healthcare, logistics, fintech, and e-commerce —
              helping them ship faster, scale reliably, and maintain codebases
              they're proud of. I care deeply about clean architecture,
              developer experience, and writing code that lasts.
            </p>

            <div className="mt-8">
              <h3 className="text-sm font-semibold text-foreground mb-3">
                Core Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-mono text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
