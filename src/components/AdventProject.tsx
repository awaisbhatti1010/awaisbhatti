import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Code2,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";

const screenshots = [
  {
    title: "Admin & Course Management",
    description: "Course administration and platform analytics",
    src: "/images/projects/advent-lms/admin-course-management.webp",
    type: "Desktop",
  },
  {
    title: "Learner Dashboard",
    description: "Learning analytics and course progress",
    src: "/images/projects/advent-lms/learner-dashboard.webp",
    type: "Desktop",
  },
  {
    title: "Shopping Cart",
    description: "Course purchasing experience",
    src: "/images/projects/advent-lms/shopping-cart.webp",
    type: "Desktop",
  },
  {
    title: "Mobile Dashboard",
    description: "Learning overview on iPhone",
    src: "/images/projects/advent-lms/mobile-dashboard.webp",
    type: "Mobile",
  },
  {
    title: "Mobile Course Contents",
    description: "Modules, lessons and assessments",
    src: "/images/projects/advent-lms/mobile-course-contents.webp",
    type: "Mobile",
  },
];

const technologies = [
  "Python",
  "Django",
  "Django REST Framework",
  "React",
  "TypeScript",
  "Flutter",
  "PostgreSQL",
  "Stripe",
];

const highlights = [
  {
    number: "01",
    title: "Learning Management",
    description:
      "Course catalogues, course creation, modules, lessons and learning progress.",
  },
  {
    number: "02",
    title: "Assessment System",
    description:
      "Question banks, quizzes, assignments and assessment workflows.",
  },
  {
    number: "03",
    title: "Payments & Subscriptions",
    description:
      "Stripe checkout, course purchases, billing plans and payment management.",
  },
  {
    number: "04",
    title: "Cross-Platform Mobile",
    description:
      "Flutter application development for iOS and Android using the Django backend APIs.",
  },
];

export default function AdventProject() {
  const [selectedImage, setSelectedImage] = useState<
    (typeof screenshots)[number] | null
  >(null);

  const desktopImages = screenshots.filter(
    (image) => image.type === "Desktop"
  );

  const mobileImages = screenshots.filter(
    (image) => image.type === "Mobile"
  );

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 md:px-12 pt-20 md:pt-24 pb-28 md:pb-36"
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
            Selected Work
          </p>
        </div>

        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
          Featured Project<span className="text-[#8da9ff]">.</span>
        </h2>

        <p className="text-zinc-400 mt-5 max-w-xl leading-7">
          A closer look at a real-world software product I've worked on.
        </p>
      </motion.div>

      {/* Project introduction */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-[1fr_0.8fr] gap-8 md:gap-20 items-end mt-16"
      >
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs tracking-[0.2em] text-[#8da9ff] uppercase font-semibold">
              01 / Featured Work
            </span>
            <span className="w-10 h-px bg-white/15" />
            <span className="text-xs text-zinc-500">RT Logics</span>
          </div>

          <h3 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Advent LMS<span className="text-[#8da9ff]">.</span>
          </h3>

          <p className="text-xl md:text-2xl text-zinc-300 mt-5 tracking-tight">
            A complete learning management ecosystem.
          </p>
        </div>

        <p className="text-zinc-400 leading-8">
          A full-stack learning management platform designed to connect
          administrators, content publishers and learners through
          web and mobile experiences.
        </p>
      </motion.div>

      {/* Desktop gallery */}
      <div className="mt-16">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Monitor size={18} className="text-[#8da9ff]" />
            <h4 className="text-sm font-semibold text-zinc-200">
              Desktop Experience
            </h4>
          </div>

          <span className="text-xs text-zinc-600">
            03 Screenshots
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {desktopImages.map((image, index) => (
            <motion.button
              key={image.src}
              onClick={() => setSelectedImage(image)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group text-left overflow-hidden rounded-xl border border-white/10 bg-[#141619] hover:border-[#8da9ff]/50 transition-colors duration-300 ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="overflow-hidden bg-[#101113]">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>

              <div className="px-5 py-4 flex justify-between items-center gap-4">
                <div>
                  <p className="text-sm font-medium text-zinc-200">
                    {image.title}
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">
                    {image.description}
                  </p>
                </div>

                <ExternalLink
                  size={17}
                  className="text-zinc-600 group-hover:text-[#8da9ff] transition-colors shrink-0"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Mobile gallery */}
      <div className="mt-20">
        <div className="flex items-center justify-between mb-7">
          <div className="flex items-center gap-3">
            <Smartphone size={18} className="text-[#8da9ff]" />
            <h4 className="text-sm font-semibold text-zinc-200">
              Mobile Experience
            </h4>
          </div>

          <span className="text-xs text-zinc-600">
            02 Screenshots
          </span>
        </div>

        <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
          {mobileImages.map((image, index) => (
            <motion.button
              key={image.src}
              onClick={() => setSelectedImage(image)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="group text-left"
            >
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#141619] p-2 group-hover:border-[#8da9ff]/50 transition-colors">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-auto rounded-xl transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>

              <p className="text-sm font-medium text-zinc-200 mt-4">
                {image.title}
              </p>

              <p className="text-xs text-zinc-500 mt-1">
                {image.description}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Project capabilities */}
      <div className="grid md:grid-cols-[0.7fr_1.3fr] gap-10 md:gap-20 mt-24 pt-12 border-t border-white/10">
        <div>
          <p className="text-xs tracking-[0.25em] uppercase text-[#8da9ff] font-semibold">
            Platform Overview
          </p>

          <h4 className="text-3xl md:text-4xl font-semibold tracking-tight mt-5">
            Built around the learning experience.
          </h4>

          <p className="text-zinc-500 leading-7 mt-5">
            Key capabilities across administration, learning,
            assessment and payments.
          </p>
        </div>

        <div className="border-t border-white/10">
          {highlights.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="grid grid-cols-[36px_1fr] gap-4 py-6 border-b border-white/10"
            >
              <span className="text-xs text-zinc-600 pt-1">
                {item.number}
              </span>

              <div>
                <h5 className="font-medium text-zinc-200">
                  {item.title}
                </h5>

                <p className="text-sm text-zinc-500 leading-7 mt-2">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Technology stack */}
      <div className="mt-16 pt-10 border-t border-white/10">
        <div className="flex items-center gap-3 mb-6">
          <Code2 size={18} className="text-[#8da9ff]" />
          <h4 className="font-semibold text-zinc-200">
            Technology Stack
          </h4>
        </div>

        <div className="flex flex-wrap gap-x-3 gap-y-3">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="text-sm text-zinc-400 border border-white/10 px-4 py-2 rounded-full hover:text-[#8da9ff] hover:border-[#8da9ff]/40 transition-colors"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      {/* Project footer */}
      <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-5">
        <div>
          <p className="font-semibold text-zinc-200">
            Interested in this project?
          </p>
          <p className="text-sm text-zinc-500 mt-2">
            Get in touch to discuss my contribution.
          </p>
        </div>

        <a
          href="#contact"
          className="group inline-flex items-center gap-2 bg-[#8da9ff] hover:bg-[#a5baff] text-[#0c0d0f] px-6 py-3 rounded-full text-sm font-semibold transition-colors"
        >
          Discuss Project
          <ArrowUpRight
            size={16}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </a>
      </div>

      {/* Screenshot lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 p-5 md:p-10 flex items-center justify-center"
          onClick={() => setSelectedImage(null)}
        >
          <button
            aria-label="Close image"
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white hover:text-[#8da9ff] transition-colors"
          >
            <X size={30} />
          </button>

          <div
            className="max-w-6xl w-full"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="max-h-[80vh] w-full object-contain rounded-xl"
            />

            <p className="text-center mt-4 font-semibold text-zinc-200">
              {selectedImage.title}
            </p>

            <p className="text-center text-sm text-zinc-500 mt-1">
              {selectedImage.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}