import { motion } from "framer-motion";
import {
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  Lightbulb,
} from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    number: "01",
    title: "Education",
    description: "BS Computer Science",
    detail: "Superior University, Lahore",
  },
  {
    icon: BriefcaseBusiness,
    number: "02",
    title: "Professional Work",
    description: "RT Logics",
    detail: "Full-stack development",
  },
  {
    icon: Code2,
    number: "03",
    title: "Development",
    description: "Web & Mobile Applications",
    detail: "React, Django, Flutter and more",
  },
  {
    icon: Lightbulb,
    number: "04",
    title: "Interests",
    description: "AI & Software Engineering",
    detail: "Building practical, intelligent solutions",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 md:px-12 py-28 md:py-36"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-[#8da9ff]" />
          <p className="text-[#8da9ff] text-xs font-semibold tracking-[0.25em] uppercase">
            A Little About Me
          </p>
        </div>

        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
          Beyond the Code<span className="text-[#8da9ff]">.</span>
        </h2>

        <div className="grid md:grid-cols-[1.05fr_0.95fr] gap-16 mt-16">

          {/* Introduction */}
          <div>
            <p className="text-zinc-200 text-xl md:text-2xl leading-relaxed tracking-tight">
              I'm Awais Maqbool, a Computer Science graduate and
              Full-Stack Developer interested in building meaningful
              software products.
            </p>

            <p className="text-zinc-400 leading-8 mt-7">
              My experience spans frontend and backend engineering,
              API development, database design and cross-platform
              mobile application development.
            </p>

            <p className="text-zinc-400 leading-8 mt-5">
              I work with modern technologies to develop scalable
              web applications, intuitive user interfaces and
              reliable backend systems.
            </p>

            <p className="text-zinc-400 leading-8 mt-5">
              Beyond development, I'm interested in artificial
              intelligence, emerging technologies and solving
              real-world problems through software engineering.
            </p>
          </div>

          {/* Highlights */}
          <div className="border-t border-white/10">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group grid grid-cols-[36px_1fr_auto] gap-4 items-start py-6 border-b border-white/10"
                >
                  <span className="text-xs text-zinc-600 pt-1">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="text-white font-medium text-base">
                      {item.title}
                    </h3>

                    <p className="text-zinc-300 text-sm mt-2">
                      {item.description}
                    </p>

                    <p className="text-zinc-500 text-xs mt-1">
                      {item.detail}
                    </p>
                  </div>

                  <Icon
                    size={20}
                    className="text-zinc-600 group-hover:text-[#8da9ff] transition-colors mt-1"
                  />
                </motion.div>
              );
            })}
          </div>

        </div>
      </motion.div>
    </section>
  );
}