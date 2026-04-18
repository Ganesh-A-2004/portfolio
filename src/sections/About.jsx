import { motion } from 'framer-motion';
import {
  SiC,
  SiDart,
  SiExpress,
  SiGit,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiSpringboot,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import SectionHeading from '../components/SectionHeading.jsx';
import { about } from '../data/content.js';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const iconMap = {
  python: SiPython,
  java: FaJava,
  javascript: SiJavascript,
  dart: SiDart,
  c: SiC,
  sql: SiMysql,
  node: SiNodedotjs,
  express: SiExpress,
  react: SiReact,
  spring: SiSpringboot,
  git: SiGit,
  postman: SiPostman,
};

function SkillBadge({ name, icon }) {
  const Icon = icon ? iconMap[icon] : null;

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-200">
      {Icon && <Icon className="text-sm text-accent" />}
      {name}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="About"
          subtitle="A quick snapshot of my background, skills, and the values I bring to every project."
        />

        <div className="grid gap-8">
          <motion.div
            className="rounded-2xl border border-white/10 bg-surface/70 p-6 shadow-soft"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="font-display text-xl">Skills</h3>
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="mb-2 text-gray-400">Programming Languages</p>
                <div className="flex flex-wrap gap-2">
                  {about.skills.languages.map((item) => (
                    <SkillBadge key={item.name} name={item.name} icon={item.icon} />
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-gray-400">Frameworks & Platforms</p>
                <div className="space-y-3">
                  {about.skills.frameworks.map((group) => (
                    <div key={group.label}>
                      <p className="mb-2 text-xs uppercase tracking-[0.2em] text-gray-500">
                        {group.label}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <SkillBadge key={item.name} name={item.name} icon={item.icon} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-gray-400">Tools</p>
                <div className="flex flex-wrap gap-2">
                  {about.skills.tools.map((item) => (
                    <SkillBadge key={item.name} name={item.name} icon={item.icon} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <motion.div
            className="rounded-2xl border border-white/10 bg-surface/70 p-6"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="font-display text-xl">Experience</h3>
            <div className="mt-4 space-y-6">
              {about.experience.map((item) => (
                <div key={item.role} className="relative pl-5">
                  <span className="absolute left-0 top-1.5 h-2 w-2 rounded-full bg-accent" />
                  <p className="text-sm font-semibold">{item.role}</p>
                  <p className="text-xs text-gray-400">{item.company}</p>
                  <p className="text-xs text-gray-500">{item.period}</p>
                  {item.location && (
                    <p className="text-xs text-gray-600">{item.location}</p>
                  )}
                  <ul className="mt-2 space-y-1 text-xs text-gray-400">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>• {highlight}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="rounded-2xl border border-white/10 bg-surface/70 p-6"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="font-display text-xl">Achievements</h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-400">
              {about.achievements.map((achievement) => (
                <li key={achievement}>• {achievement}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="rounded-2xl border border-white/10 bg-surface/70 p-6"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="font-display text-xl">Certifications</h3>
            <div className="mt-4 space-y-4">
              {about.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-xl border border-white/10 bg-white/5 p-3"
                >
                  <p className="text-sm font-semibold">{cert.title}</p>
                  <p className="text-xs text-gray-400">
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              ))}
            </div>
            {about.publications.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-semibold">Publications</p>
                <div className="mt-3 space-y-3 text-sm">
                  {about.publications.map((pub) => (
                    <div
                      key={pub.title}
                      className="rounded-xl border border-white/10 bg-white/5 p-3"
                    >
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noreferrer"
                        className="block font-semibold text-accent hover:text-accentSoft"
                      >
                        {pub.title}
                      </a>
                      {pub.venue && (
                        <p className="mt-1 text-xs text-gray-400">{pub.venue}</p>
                      )}
                      {pub.description && (
                        <p className="mt-2 text-xs text-gray-500">{pub.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
