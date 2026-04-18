import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Projects from './sections/Projects.jsx';
import Contact from './sections/Contact.jsx';

const SECTION_IDS = ['about', 'projects', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('about');

  const observersRef = useRef([]);

  useEffect(() => {
    SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (!section) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: '-30% 0px -50% 0px',
          threshold: 0.1,
        }
      );

      observer.observe(section);
      observersRef.current.push(observer);
    });

    return () => {
      observersRef.current.forEach((observer) => observer.disconnect());
      observersRef.current = [];
    };
  }, []);

  return (
    <div className="min-h-screen bg-base text-white">
      <ScrollProgress />
      <Navbar activeSection={activeSection} />
      <motion.main
        className="relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Hero />
        <About />
        <Projects />
        <Contact />
      </motion.main>
    </div>
  );
}
