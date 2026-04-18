import { useState } from 'react';
import { FiMenu, FiX, FiDownload } from 'react-icons/fi';
import { navigation } from '../data/content.js';
import resumeImage from '../assets/Sample_resume.png?url';

export default function Navbar({ activeSection }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-40 w-full border-b border-white/5 bg-base/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#" className="font-display text-lg tracking-wide">
          Ganesh A
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={`#${item.href}`}
              className={`text-sm font-medium transition ${
                activeSection === item.href
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={resumeImage}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-gray-200 transition hover:border-accent/60 hover:text-white"
            download="Ganesh_A_Resume.png"
          >
            <FiDownload />
            Resume
          </a>
        </nav>

        <button
          className="inline-flex items-center justify-center rounded-full border border-white/10 p-2 text-white md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 bg-base/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={`#${item.href}`}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium transition ${
                  activeSection === item.href
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={resumeImage}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-gray-200 transition hover:border-accent/60 hover:text-white"
              download="Ganesh_A_Resume.png"
            >
              <FiDownload />
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
