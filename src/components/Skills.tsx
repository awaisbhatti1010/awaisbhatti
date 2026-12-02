import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Server,
  Smartphone,
  BrainCircuit,
  Database,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Programming Languages",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "Python", "PHP"],
  },
  {
    number: "02",
    title: "Frontend Development",
    icon: Globe,
    skills: ["React", "Vite", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    number: "03",
    title: "Backend Development",
    icon: Server,
    skills: ["Django", "Django REST Framework", "Laravel", "REST APIs"],
  },
  {
    number: "04",
    title: "Mobile Development",
    icon: Smartphone,
    skills: ["Flutter", "Dart", "Android Studio"],
  },
  {
    number: "05",
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: ["PyTorch", "Hugging Face", "Transformers", "NLP"],
  },
  {
    number: "06",
    title: "Databases & Tools",
    icon: Database,
    skills: ["PostgreSQL", "Redis", "Git", "GitHub", "Docker", "Stripe"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-6 md:px-12 py-28 md:py-36"
    >
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-[#8da9ff]" />
          <p className="text-[#8da9ff] text-xs font-semibold tracking-[0.25em] uppercase">
            My Toolkit
          </p>
        </div>

        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
          Technical Skills<span className="text-[#8da9ff]">.</span>
        </h2>

        <p className="text-zinc-400 mt-5 max-w-xl leading-7">
          Technologies and tools I use to design, develop
          and deliver software solutions.
        </p>
      </motion.div>

      {/* Skills grid */}
      <div className="grid md:grid-cols-2 gap-x-16 mt-16 border-t border-white/10">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group border-b border-white/10 py-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-5">
                  <span className="text-xs text-zinc-600 pt-1">
                    {group.number}
                  </span>

                  <div>
                    <h3 className="text-lg font-medium text-zinc-200 group-hover:text-[#8da9ff] transition-colors">
                      {group.title}
                    </h3>

                    <div className="flex flex-wrap gap-x-3 gap-y-2 mt-4">
                      {group.skills.map((skill, skillIndex) => (
                        <span
                          key={skill}
                          className="text-sm text-zinc-500"
                        >
                          {skill}
                          {skillIndex !== group.skills.length - 1 && (
                            <span className="text-zinc-700 ml-3">/</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <Icon
                  size={21}
                  strokeWidth={1.5}
                  className="text-zinc-600 group-hover:text-[#8da9ff] transition-colors shrink-0"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}