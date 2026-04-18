import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading.jsx';
import { projects } from '../data/content.js';
import { FiExternalLink, FiGithub, FiX } from 'react-icons/fi';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="scroll-mt-24 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Projects"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className="rounded-2xl border border-white/10 bg-surface/70 p-6 shadow-soft transition hover:-translate-y-1 hover:border-accent/40"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl">{project.title}</h3>
                  {project.subtitle && (
                    <p className="mt-1 text-xs uppercase tracking-[0.12em] text-accent/80">
                      {project.subtitle}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-gray-400">{project.problem}</p>
                </div>
                <button
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300 transition hover:border-accent/60 hover:text-white"
                  onClick={() => setActiveProject(project)}
                >
                  Details
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 md:items-center md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative my-8 w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-surface p-5 shadow-soft md:max-h-[88vh] md:p-6"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <button
                className="absolute right-4 top-4 text-gray-400 transition hover:text-white"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                <FiX />
              </button>
              <h3 className="pr-8 font-display text-2xl">{activeProject.title}</h3>
              {activeProject.subtitle && (
                <p className="mt-1 pr-8 text-xs uppercase tracking-[0.12em] text-accent/80">
                  {activeProject.subtitle}
                </p>
              )}
              <p className="mt-3 text-sm text-gray-400">
                {activeProject.solution}
              </p>
              {activeProject.responsibilities?.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm text-gray-500">Responsibilities:</p>
                  <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-gray-300">
                    {activeProject.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mt-4 space-y-3 text-sm text-gray-300">
                <p>
                  <span className="text-gray-500">Role:</span> {activeProject.role}
                </p>
                <p>
                  <span className="text-gray-500">Impact:</span> {activeProject.impact}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {(activeProject.links?.github || activeProject.links?.demo) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {activeProject.links?.github && (
                    <a
                      href={activeProject.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-gray-200 transition hover:border-accent/60 hover:text-white"
                    >
                      <FiGithub />
                      GitHub
                    </a>
                  )}
                  {activeProject.links?.demo && (
                    <a
                      href={activeProject.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black"
                    >
                      <FiExternalLink />
                      {activeProject.links.demoLabel || 'Live Demo'}
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
