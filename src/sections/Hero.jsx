import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { hero } from '../data/content.js';
import profileImage from '../assets/IMG_2959_optimized.jpg?url';

const typingText =
  'I solve real-world problems with analytical thinking and practical engineering.\n\nFor me, coding is about building reliable systems that go beyond test cases to deliver meaningful impact.\n\nI focus on AI to automate repetitive work so people can think bigger, create more, and innovate faster.\n\nAI will not replace humans, but people who leverage AI will lead.\n\nI continuously learn, experiment, and build solutions that matter.';

function useTypewriter(textValue, speed = 16, pause = 2000) {
  const [text, setText] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let timeout;

    if (!done && text.length < textValue.length) {
      timeout = setTimeout(() => {
        setText(textValue.slice(0, text.length + 1));
      }, speed);
    } else if (!done && text.length === textValue.length) {
      timeout = setTimeout(() => setDone(true), pause);
    }

    return () => clearTimeout(timeout);
  }, [text, done, textValue, speed, pause]);

  return { text, done };
}

export default function Hero() {
  const { text: typedText, done } = useTypewriter(typingText, 16, 1200);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
      <div className="absolute inset-0 -z-10 bg-radial-fade" />
      <motion.div
        className="absolute -right-24 top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
        animate={{ y: [0, 20, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute left-10 bottom-10 h-40 w-40 rounded-full bg-accentSoft/20 blur-3xl"
        animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="mx-auto w-full max-w-6xl">
        <div>
          <motion.p
            className="text-sm uppercase tracking-[0.3em] text-gray-400"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Welcome
          </motion.p>
          <motion.h1
            className="mt-4 font-display text-4xl md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Hi, I'm <span className="text-accent">{hero.name}</span>
          </motion.h1>
          <motion.h2
            className="mt-4 text-xl text-gray-300 md:text-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {hero.title}
          </motion.h2>
          <div className="mt-6 rounded-3xl border border-white/10 bg-surface/40 p-5 backdrop-blur-sm md:p-7">
            <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
              <motion.div
                className="mx-auto h-44 w-44 overflow-hidden rounded-full border-2 border-accent/40 bg-surface/70 shadow-soft md:mx-0 md:h-48 md:w-48"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <img
                  src={profileImage}
                  alt={`${hero.name} portrait`}
                  width="768"
                  height="1024"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </motion.div>

              <motion.p
                className="text-base text-gray-400"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
              >
                <span className="block whitespace-pre-line text-base leading-relaxed text-gray-300">
                  {typedText}
                  {!done && (
                    <span className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-accent align-middle" />
                  )}
                </span>
              </motion.p>
            </div>
          </div>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black shadow-glow transition hover:-translate-y-0.5"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-accent/60 hover:text-accent"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
