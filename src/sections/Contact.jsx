import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading.jsx';
import { socials } from '../data/content.js';
import { FiMail } from 'react-icons/fi';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';

const iconMap = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  leetcode: SiLeetcode,
  email: FiMail,
};

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Contact"
          subtitle="Open to collaborations, internships, and product challenges. Let's connect."
        />

        <motion.div
          className="flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          {socials.map((social) => {
            const Icon = iconMap[social.icon];
            const isEmail = social.icon === 'email';
            if (isEmail) {
              return (
                <div
                  key={social.name}
                  className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/10 bg-surface/70 px-5 text-sm text-gray-300 shadow-soft"
                  aria-label="ganeshpathy2004@gmail.com"
                >
                  <FiMail className="shrink-0 text-lg text-accent" aria-hidden="true" />
                  <span>ganeshpathy2004@gmail.com</span>
                </div>
              );
            }

            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-surface/70 text-xl text-gray-300 shadow-soft transition hover:-translate-y-1 hover:border-accent/60 hover:text-white"
                aria-label={social.name}
              >
                <Icon />
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
