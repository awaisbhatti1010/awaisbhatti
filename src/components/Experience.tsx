import { motion } from "framer-motion";
import { BriefcaseBusiness, Rocket, ExternalLink } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Developer",
    company: "RT Logics",
    period: "October 2026 – Present",
    description:
      "Working on full-stack software development, contributing to web and mobile application development, backend systems, and API integrations.",
    icon: BriefcaseBusiness,
    number: "01",
  },
  {
    role: "Co-Founder",
    company: "Softway Labs",
    period: "January 2026 – Present",
    description:
      "Co-founding a technology venture focused on building digital products and software solutions.",
    website: "https://www.softwaylab.com/",
    icon: Rocket,
    number: "02",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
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
            Career
          </p>
        </div>

        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
          Professional Experience<span className="text-[#8da9ff]">.</span>
        </h2>

        <p className="text-zinc-400 mt-5 max-w-xl leading-7">
          My professional journey and the teams and ventures I contribute to.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="mt-16 border-t border-white/10">
        {experiences.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.15 }}
              className="grid md:grid-cols-[180px_1fr] gap-6 md:gap-12 py-10 md:py-12 border-b border-white/10"
            >
              {/* Timeline metadata */}
              <div className="flex md:flex-col items-center md:items-start justify-between md:justify-start gap-3">
                <span className="text-xs text-zinc-500 tracking-wider">
                  {item.number} / 02
                </span>

                <span className="text-sm text-zinc-500">
                  {item.period}
                </span>
              </div>

              {/* Experience details */}
              <div className="flex gap-5 md:gap-7">
                <div className="shrink-0">
                  <div className="w-11 h-11 border border-white/10 rounded-full flex items-center justify-center text-[#8da9ff]">
                    <Icon size={19} strokeWidth={1.6} />
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-zinc-100">
                    {item.role}
                  </h3>

                  <p className="text-[#8da9ff] font-medium mt-2">
                    {item.company}
                  </p>

                  <p className="text-zinc-400 leading-8 mt-5 max-w-2xl">
                    {item.description}
                  </p>

                  {item.website && (
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-[#8da9ff] mt-5 transition-colors"
                    >
                      Visit Website
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}