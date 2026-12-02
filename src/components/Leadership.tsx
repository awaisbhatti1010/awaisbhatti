
import { motion } from "framer-motion";
import {
  Users,
  Mic,
  Award,
  GraduationCap,
} from "lucide-react";

const leadershipRoles = [
  {
    number: "01",
    role: "Vice President",
    organization: "AI Community Pakistan",
    institution: "Superior University",
    description:
      "Contributed to the leadership and activities of the university's AICP Chapter.",
    icon: Users,
  },
  {
    number: "02",
    role: "Student Voice Leader",
    abbreviation: "(SVL)",
    organization: "Superior University",
    institution: "2023 onwards",
    description:
      "Represented student perspectives and contributed to student engagement and university initiatives.",
    icon: Mic,
  },
  {
    number: "03",
    role: "University Ambassador",
    organization: "Superior University",
    institution: "2025",
    description:
      "Represented the university and supported its student-facing initiatives and activities.",
    icon: Award,
  },
  {
    number: "04",
    role: "Freshman Program Leadership",
    organization: "Superior University",
    institution: "Spring & Fall 2024",
    description:
      "Led freshman programs, helping new students engage with university life and activities.",
    icon: GraduationCap,
  },
];

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="max-w-7xl mx-auto px-6 md:px-12 py-28 md:py-36"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-2 gap-8 items-end"
      >
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-[#8da9ff]" />
            <p className="text-[#8da9ff] text-xs font-semibold tracking-[0.25em] uppercase">
              Beyond Development
            </p>
          </div>

          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Leadership & Community
            <span className="text-[#8da9ff]">.</span>
          </h2>
        </div>

        <p className="text-zinc-400 leading-7 max-w-lg md:justify-self-end">
          Experiences that shaped my leadership, communication,
          collaboration, and community-building skills.
        </p>
      </motion.div>

      {/* Leadership entries */}
      <div className="mt-16 border-t border-white/10">
        {leadershipRoles.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group grid md:grid-cols-[70px_1fr_1fr] gap-5 md:gap-10 py-9 md:py-11 border-b border-white/10"
            >
              {/* Number */}
              <span className="text-xs text-zinc-600 pt-1">
                {item.number}
              </span>

              {/* Role */}
              <div>
                <div className="flex items-center gap-3">
                  <Icon
                    size={19}
                    strokeWidth={1.5}
                    className="text-[#8da9ff] shrink-0"
                  />

                  <h3 className="text-xl md:text-2xl font-medium text-zinc-100 group-hover:text-[#8da9ff] transition-colors">
                    {item.role}{" "}
                    {item.abbreviation && (
                      <span className="text-zinc-500 text-base">
                        {item.abbreviation}
                      </span>
                    )}
                  </h3>
                </div>

                <p className="text-[#8da9ff] mt-3 ml-8 font-medium">
                  {item.organization}
                </p>
              </div>

              {/* Description and date */}
              <div className="md:pl-6">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="text-xs text-zinc-500 tracking-wide">
                    {item.institution}
                  </span>
                </div>

                <p className="text-sm text-zinc-400 leading-7">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
