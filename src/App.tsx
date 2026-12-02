import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import AdventProject from "./components/AdventProject";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Leadership from "./components/Leadership";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";

function App() {
  return (
    <main className="min-h-screen bg-[#0c0d0f] text-[#f0efe9] overflow-x-clip">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-12 md:pt-16 pb-12 md:pb-16" id="home">

        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="flex items-center gap-3 mb-8">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-zinc-400 tracking-wide">
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>

            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-[#8da9ff]" />
              <p className="text-[#8da9ff] text-xs font-semibold tracking-[0.25em] uppercase">
                Hello, I'm
              </p>
            </div>

            <h1 className="text-6xl md:text-8xl font-semibold tracking-[-0.065em] leading-[0.95]">
              Awais
              <br />
              Maqbool<span className="text-[#8da9ff]">.</span>
            </h1>

            <h2 className="text-xl md:text-2xl text-zinc-200 mt-8 font-medium tracking-tight">
              Full-Stack Developer
            </h2>

            <p className="text-zinc-500 mt-2 text-base tracking-wide">
              AI <span className="text-zinc-700 mx-1">/</span>
              Web <span className="text-zinc-700 mx-1">/</span>
              Mobile Development
            </p>

            <p className="text-zinc-400 leading-8 mt-7 max-w-lg text-[15px]">
              I build modern digital experiences, scalable web applications,
              and intelligent solutions. I enjoy turning complex ideas
              into practical products through clean code and thoughtful design.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">

              <a
                href="#projects"
                className="bg-[#8da9ff] hover:bg-[#a5baff] text-[#0c0d0f] px-7 py-3.5 rounded-full font-semibold transition"
              >
                View My Work <ArrowUpRight size={17} className="inline ml-2" />
              </a>

              <a
                href="#contact"
                className="border border-zinc-700 hover:border-white px-7 py-3.5 rounded-full font-medium transition"
              >
                Contact Me
              </a>

            </div>

            <div className="flex items-center gap-6 mt-12 text-zinc-500">
              <a
                href="https://github.com/awaisbhatti1010"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-white transition"
              >
                <FaGithub size={21} />
              </a>

              <a
                href="https://linkedin.com/in/awais-bhatti-9a5724211/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-white transition"
              >
                <FaLinkedin size={21} />
              </a>

              <a
                href="mailto:awaisbhatti1010@gmail.com"
                aria-label="Email"
                className="hover:text-white transition"
              >
                <Mail size={21} />
              </a>
            </div>

          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="group relative max-w-md mx-auto w-full"
            whileHover={{ y: -6 }}
          >

            <div className="absolute -inset-8 bg-blue-500/10 blur-[90px] rounded-full" />

            <div className="relative rounded-[2rem] overflow-hidden border border-white/[0.12] aspect-[4/5] bg-[#141619]">
              <img
                src="/images/profile.webp"
                alt="Awais Maqbool"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
            </div>

            <div className="flex items-center justify-between mt-5 px-1">
              <p className="text-sm text-zinc-500 tracking-wide">
                Software Engineer <span className="text-zinc-700 mx-2">/</span> 
                Web & Mobile
              </p>
            </div>

          </motion.div>

        </div>
      </section>

      {/* section anchors */}
      <About />
      <AdventProject />
      <Skills />
      <Experience />
      <Leadership />
      <Contact />

      <footer className="border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} Awais Maqbool. All rights reserved.
          </p>

          <a
            href="#home"
            className="text-sm text-zinc-400 hover:text-indigo-400 transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </footer>

    </main>
  );
}

export default App;