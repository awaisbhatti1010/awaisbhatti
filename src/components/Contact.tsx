import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contactLinks = [
  {
    label: "Email",
    value: "awaisbhatti1010@gmail.com",
    href: "mailto:awaisbhatti1010@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: "https://linkedin.com/in/awais-bhatti-9a5724211/",
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "Explore my code",
    href: "https://github.com/awaisbhatti1010",
    icon: FaGithub,
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-white/10 bg-[#111114] p-8 md:p-14"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Introduction */}
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-400 mb-4">
              Get In Touch
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Let's build something
              <span className="text-indigo-400"> meaningful.</span>
            </h2>

            <p className="text-zinc-400 leading-7 mt-6 max-w-lg">
              Have a project, opportunity, or idea in mind?
              I'd be happy to connect and explore how we can
              work together.
            </p>

            <a
              href="mailto:awaisbhatti1010@gmail.com"
              className="inline-flex items-center gap-2 mt-8 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white px-6 py-3 font-semibold transition"
            >
              Say Hello
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Contact links */}
          <div className="flex flex-col gap-4">
            {contactLinks.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group flex items-center justify-between gap-4 p-5 rounded-2xl border border-white/10 bg-black/20 hover:border-indigo-500/50 hover:bg-white/[0.03] transition"
                >
                    <div className="flex items-center gap-4 min-w-0">
                        <div className="w-12 h-12 shrink-0 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                            <Icon size={22} />
                        </div>

                        <div className="min-w-0">
                            <h3 className="font-semibold text-white">
                            {item.label}
                            </h3>

                            <p className="text-sm text-zinc-500 mt-1 break-all">
                            {item.value}
                            </p>
                        </div>
                    </div>

                  <ArrowUpRight
                    size={19}
                    className="text-zinc-500 group-hover:text-indigo-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                  />
                </motion.a>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}